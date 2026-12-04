"""Focused unit tests for workflow signing invitations."""

from contextlib import asynccontextmanager
from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock, patch
from uuid import uuid4

import pytest

from app.core.exceptions import NotFoundException
from app.models.notification import NotificationStatus, NotificationType
from app.models.workflow import StepStatus, WorkflowStatus, WorkflowType
from app.services.services import NotificationService, TokenService
from app.services.workflow_service import WorkflowService
from app.utils.crypto_utils import hash_token
from app.workers import email_tasks


def _step(order: int = 1) -> SimpleNamespace:
    return SimpleNamespace(
        id=uuid4(),
        step_order=order,
        step_group=0,
        status=StepStatus.PENDING,
        signatory=SimpleNamespace(email=f"signer-{order}@example.test", name=f"Signer {order}"),
    )


@pytest.mark.asyncio
async def test_parallel_launch_creates_hashed_tokens_and_queues_one_invitation_per_step() -> None:
    """The raw token is used only in the email URL and never in the result."""
    steps = [_step(1), _step(2)]
    workflow = SimpleNamespace(
        id=uuid4(),
        org_id=uuid4(),
        created_by=uuid4(),
        status=WorkflowStatus.DRAFT,
        workflow_type=WorkflowType.PARALLEL,
        steps=steps,
        document=SimpleNamespace(title="Board approval"),
    )
    service = WorkflowService(AsyncMock())
    service.wf_repo = SimpleNamespace(
        get_with_steps=AsyncMock(return_value=workflow),
        update=AsyncMock(),
    )
    service.step_repo = SimpleNamespace(update_status=AsyncMock())
    service.audit_repo = SimpleNamespace(create_entry=AsyncMock())
    service.token_service = SimpleNamespace(
        token_repo=SimpleNamespace(get_active_by_step=AsyncMock(return_value=None)),
        generate_signing_token=AsyncMock(side_effect=["raw-token-one", "raw-token-two"]),
    )
    notifications = [SimpleNamespace(id=uuid4()), SimpleNamespace(id=uuid4())]
    service.notification_service = SimpleNamespace(
        send_sign_request=AsyncMock(side_effect=notifications),
    )

    with patch("app.services.workflow_service.get_settings", return_value=SimpleNamespace(
        app_frontend_url="https://sign.example.test/"
    )):
        result = await service.launch_workflow(workflow.id)

    assert result["steps_activated"] == 2
    assert result["notification_ids"] == [item.id for item in notifications]
    assert "raw-token-one" not in str(result)
    assert "raw-token-two" not in str(result)
    assert service.token_service.generate_signing_token.await_count == 2
    assert service.notification_service.send_sign_request.await_count == 2
    urls = [call.kwargs["signing_url"] for call in service.notification_service.send_sign_request.await_args_list]
    assert urls == [
        "https://sign.example.test/sign/raw-token-one",
        "https://sign.example.test/sign/raw-token-two",
    ]


@pytest.mark.asyncio
async def test_repeated_launch_is_idempotent_and_does_not_send_another_invitation() -> None:
    step = _step()
    step.status = StepStatus.IN_PROGRESS
    workflow = SimpleNamespace(
        id=uuid4(),
        status=WorkflowStatus.ACTIVE,
        launched_at=object(),
        steps=[step],
    )
    service = WorkflowService(AsyncMock())
    existing_notification = SimpleNamespace(id=uuid4())
    service.wf_repo = SimpleNamespace(get_with_steps=AsyncMock(return_value=workflow))
    service.notification_repo = SimpleNamespace(
        get_sign_requests_for_steps=AsyncMock(return_value=[existing_notification])
    )
    service.token_service = SimpleNamespace(generate_signing_token=AsyncMock())
    service.notification_service = SimpleNamespace(send_sign_request=AsyncMock())

    result = await service.launch_workflow(workflow.id)

    assert result["steps_activated"] == 0
    assert result["notification_ids"] == [existing_notification.id]
    assert result["pending_notification_ids"] == []
    service.token_service.generate_signing_token.assert_not_awaited()
    service.notification_service.send_sign_request.assert_not_awaited()


@pytest.mark.asyncio
async def test_token_service_persists_only_the_token_hash() -> None:
    token_service = TokenService(AsyncMock())
    token_service.token_repo = SimpleNamespace(create=AsyncMock())

    raw_token = await token_service.generate_signing_token(uuid4())

    create_kwargs = token_service.token_repo.create.await_args.kwargs
    assert create_kwargs["token_hash"] == hash_token(raw_token)
    assert create_kwargs["token_hash"] != raw_token


@pytest.mark.asyncio
async def test_broker_dispatch_failure_marks_notification_failed_without_raising() -> None:
    notification_id = uuid4()
    notification_service = NotificationService(AsyncMock())
    notification_service.notif_repo = SimpleNamespace(update_status=AsyncMock())
    task = SimpleNamespace(delay=lambda _notification_id: (_ for _ in ()).throw(RuntimeError("broker down")))

    with patch("app.workers.email_tasks.send_email_task", task):
        dispatched = await notification_service.dispatch_notifications([notification_id])

    assert dispatched == []
    notification_service.notif_repo.update_status.assert_awaited_once()


@pytest.mark.asyncio
@pytest.mark.parametrize(
    ("workflow_type", "groups", "expected_activated"),
    [
        (WorkflowType.SEQUENTIAL, [0, 0], 1),
        (WorkflowType.PARALLEL, [0, 0], 2),
        (WorkflowType.HYBRID, [1, 1, 2], 2),
    ],
)
async def test_each_workflow_type_only_invites_initially_activated_steps(
    workflow_type: WorkflowType, groups: list[int], expected_activated: int
) -> None:
    steps = [_step(index + 1) for index in range(len(groups))]
    for step, group in zip(steps, groups, strict=True):
        step.step_group = group
    workflow = SimpleNamespace(
        id=uuid4(),
        org_id=uuid4(),
        created_by=uuid4(),
        status=WorkflowStatus.DRAFT,
        workflow_type=workflow_type,
        steps=steps,
        document=SimpleNamespace(title="Agreement"),
    )
    service = WorkflowService(AsyncMock())
    service.wf_repo = SimpleNamespace(get_with_steps=AsyncMock(return_value=workflow), update=AsyncMock())
    service.step_repo = SimpleNamespace(update_status=AsyncMock())
    service.audit_repo = SimpleNamespace(create_entry=AsyncMock())
    service.token_service = SimpleNamespace(
        token_repo=SimpleNamespace(get_active_by_step=AsyncMock(return_value=None)),
        generate_signing_token=AsyncMock(side_effect=[f"token-{index}" for index in range(len(steps))]),
    )
    service.notification_service = SimpleNamespace(
        send_sign_request=AsyncMock(side_effect=[SimpleNamespace(id=uuid4()) for _ in steps])
    )

    with patch("app.services.workflow_service.get_settings", return_value=SimpleNamespace(
        app_frontend_url="https://sign.example.test"
    )):
        result = await service.launch_workflow(workflow.id, workflow.org_id)

    assert result["steps_activated"] == expected_activated
    assert service.token_service.generate_signing_token.await_count == expected_activated
    assert service.notification_service.send_sign_request.await_count == expected_activated
    service.wf_repo.get_with_steps.assert_awaited_once_with(workflow.id, for_update=True)


@pytest.mark.asyncio
async def test_cross_organization_launch_is_not_found_before_state_changes() -> None:
    workflow = SimpleNamespace(id=uuid4(), org_id=uuid4())
    service = WorkflowService(AsyncMock())
    service.wf_repo = SimpleNamespace(get_with_steps=AsyncMock(return_value=workflow), update=AsyncMock())

    with pytest.raises(NotFoundException):
        await service.launch_workflow(workflow.id, uuid4())

    service.wf_repo.update.assert_not_awaited()


@pytest.mark.asyncio
async def test_smtp_failure_is_recorded_and_remains_retryable() -> None:
    notification = SimpleNamespace(
        id=uuid4(),
        recipient_email="signer@example.test",
        subject="Please sign",
        body="body",
        status=NotificationStatus.PENDING,
        notification_type=NotificationType.OTP,
    )
    repo = SimpleNamespace(get_for_delivery=AsyncMock(return_value=notification), update_status=AsyncMock())

    @asynccontextmanager
    async def fake_db_context():
        yield AsyncMock()

    with (
        patch("app.workers.email_tasks.get_db_context", fake_db_context),
        patch("app.workers.email_tasks.NotificationRepository", return_value=repo),
        patch("app.workers.email_tasks.send_email", new=AsyncMock(return_value=False)),
    ):
        delivered = await email_tasks._send_email(str(notification.id))

    assert delivered is False
    repo.update_status.assert_awaited_once_with(notification.id, NotificationStatus.FAILED, error="SMTP send failed")


@pytest.mark.asyncio
async def test_sent_or_exhausted_notification_is_not_delivered_again() -> None:
    repo = SimpleNamespace(get_for_delivery=AsyncMock(return_value=None), update_status=AsyncMock())

    @asynccontextmanager
    async def fake_db_context():
        yield AsyncMock()

    with (
        patch("app.workers.email_tasks.get_db_context", fake_db_context),
        patch("app.workers.email_tasks.NotificationRepository", return_value=repo),
        patch("app.workers.email_tasks.send_email", new=AsyncMock()),
    ):
        delivered = await email_tasks._send_email(str(uuid4()))

    assert delivered is None
    repo.update_status.assert_not_awaited()


@pytest.mark.asyncio
async def test_retry_sweep_requeues_durable_pending_and_failed_notifications() -> None:
    pending = SimpleNamespace(id=uuid4())
    failed = SimpleNamespace(id=uuid4())
    repo = SimpleNamespace(
        get_pending=AsyncMock(return_value=[pending]),
        get_failed=AsyncMock(return_value=[failed]),
    )
    task = SimpleNamespace(delay=MagicMock())

    @asynccontextmanager
    async def fake_db_context():
        yield AsyncMock()

    with (
        patch("app.workers.email_tasks.get_db_context", fake_db_context),
        patch("app.workers.email_tasks.NotificationRepository", return_value=repo),
        patch("app.workers.email_tasks.send_email_task", task),
    ):
        await email_tasks._dispatch_retryable_notifications()

    assert task.delay.call_args_list[0].args == (str(pending.id),)
    assert task.delay.call_args_list[1].args == (str(failed.id),)


@pytest.mark.asyncio
async def test_sign_request_persists_no_plaintext_raw_token() -> None:
    notification_service = NotificationService(AsyncMock())
    notification_service.queue_notification = AsyncMock(return_value=SimpleNamespace(id=uuid4()))
    encryptor = SimpleNamespace(encrypt_field=MagicMock(return_value="ciphertext"))

    with patch("app.services.services.EncryptionService", return_value=encryptor):
        await notification_service.send_sign_request(
            recipient_email="signer@example.test",
            recipient_name="Signer",
            document_title="Confidential agreement",
            signing_url="https://sign.example.test/sign/raw-token-must-not-persist",
            org_id=uuid4(),
            workflow_id=uuid4(),
            step_id=uuid4(),
        )

    stored = notification_service.queue_notification.await_args.kwargs
    assert "raw-token-must-not-persist" not in stored["body"]
    assert stored["metadata_"]["encrypted_email_body"] == "ciphertext"
