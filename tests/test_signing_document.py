"""Focused tests for token-authorized public signing document delivery."""

from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch
from uuid import uuid4

import pytest

from app.api.v1 import signatures
from app.core.exceptions import BadRequestException, InvalidTokenException, NotFoundException
from app.models.workflow import WorkflowStatus


def _context():
    step = SimpleNamespace(id=uuid4())
    return SimpleNamespace(workflow_step_id=step.id), step, SimpleNamespace(name="Signer", email="signer@example.test")


@pytest.mark.asyncio
async def test_document_endpoint_streams_only_the_token_workflow_document(tmp_path: Path) -> None:
    token_record, step, signatory = _context()
    document = SimpleNamespace(id=uuid4(), file_name="agreement.pdf")
    pdf_path = tmp_path / "agreement.pdf"
    pdf_path.write_bytes(b"%PDF-1.4\n")
    document_service = SimpleNamespace(download_document=AsyncMock(return_value=pdf_path))

    with (
        patch(
            "app.api.v1.signatures._get_signing_context", new=AsyncMock(return_value=(token_record, step, signatory))
        ),
        patch("app.api.v1.signatures._get_active_signing_document", new=AsyncMock(return_value=(step, document))),
        patch("app.api.v1.signatures._check_public_document_rate_limit", new=AsyncMock()),
        patch("app.api.v1.signatures.DocumentService", return_value=document_service),
    ):
        response = await signatures.download_signing_document("valid-token", AsyncMock())

    assert response.media_type == "application/pdf"
    document_service.download_document.assert_awaited_once_with(document.id)


@pytest.mark.asyncio
@pytest.mark.parametrize(
    "token_error",
    [
        InvalidTokenException(message="Invalid signing token."),
        InvalidTokenException(message="Token has expired."),
        InvalidTokenException(message="Token has been revoked."),
        InvalidTokenException(message="Token has already been used."),
    ],
)
async def test_invalid_expired_revoked_or_used_token_never_resolves_a_document(token_error) -> None:
    with (
        patch("app.api.v1.signatures._get_signing_context", new=AsyncMock(side_effect=token_error)),
        pytest.raises(InvalidTokenException),
    ):
        await signatures.download_signing_document("invalid-token", AsyncMock())


@pytest.mark.asyncio
async def test_inactive_step_does_not_resolve_a_document() -> None:
    with (
        patch(
            "app.api.v1.signatures._get_signing_context",
            new=AsyncMock(side_effect=BadRequestException(message="This signing step is not currently available.")),
        ),
        pytest.raises(BadRequestException),
    ):
        await signatures.download_signing_document("inactive-step-token", AsyncMock())


@pytest.mark.asyncio
async def test_missing_document_is_not_exposed() -> None:
    token_record, step, signatory = _context()
    missing_document = SimpleNamespace(id=uuid4(), file_name="missing.pdf")
    document_service = SimpleNamespace(download_document=AsyncMock(return_value=Path("missing.pdf")))

    with (
        patch(
            "app.api.v1.signatures._get_signing_context", new=AsyncMock(return_value=(token_record, step, signatory))
        ),
        patch(
            "app.api.v1.signatures._get_active_signing_document", new=AsyncMock(return_value=(step, missing_document))
        ),
        patch("app.api.v1.signatures._check_public_document_rate_limit", new=AsyncMock()),
        patch("app.api.v1.signatures.DocumentService", return_value=document_service),
        pytest.raises(NotFoundException),
    ):
        await signatures.download_signing_document("valid-token", AsyncMock())


@pytest.mark.asyncio
async def test_cross_document_relationship_is_rejected() -> None:
    workflow = SimpleNamespace(
        status=WorkflowStatus.ACTIVE,
        document_id=uuid4(),
        org_id=uuid4(),
        document=SimpleNamespace(id=uuid4(), org_id=uuid4()),
    )
    step = SimpleNamespace(workflow=workflow)
    repository = SimpleNamespace(get_with_workflow_and_document=AsyncMock(return_value=step))

    with (
        patch("app.api.v1.signatures.WorkflowStepRepository", return_value=repository),
        pytest.raises(NotFoundException),
    ):
        await signatures._get_active_signing_document(uuid4(), AsyncMock())


@pytest.mark.asyncio
async def test_validation_returns_safe_document_metadata_without_document_id() -> None:
    token_record, step, signatory = _context()
    workflow = SimpleNamespace(title="Approval workflow")
    workflow_step = SimpleNamespace(workflow=workflow)
    document = SimpleNamespace(title="Agreement")
    signature_service = SimpleNamespace(get_fields_for_step=AsyncMock(return_value=[]))

    with (
        patch(
            "app.api.v1.signatures._get_signing_context", new=AsyncMock(return_value=(token_record, step, signatory))
        ),
        patch(
            "app.api.v1.signatures._get_active_signing_document", new=AsyncMock(return_value=(workflow_step, document))
        ),
        patch("app.api.v1.signatures.SignatureService", return_value=signature_service),
    ):
        response = await signatures.validate_signing_link("valid-token", AsyncMock())

    data = response["data"]
    assert data["document_title"] == "Agreement"
    assert data["workflow_title"] == "Approval workflow"
    assert data["document_url"] == "/api/v1/signing/valid-token/document"
    assert "document_id" not in data
