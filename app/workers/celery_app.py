"""
Evolex eSign — Celery Application Factory.
"""

from celery import Celery
from celery.schedules import crontab

from app.core.config import get_settings

settings = get_settings()

celery_app = Celery(
    "evolex_esign",
    broker=settings.celery_broker_url,
    backend=settings.celery_result_backend,
    include=[
        "app.workers.email_tasks",
        "app.workers.reminder_tasks",
        "app.workers.pdf_tasks",
        "app.workers.workflow_tasks",
        "app.workers.cleanup_tasks",
    ],
)

celery_app.conf.update(
    task_serializer="json",
    accept_content=["json"],
    result_serializer="json",
    timezone="UTC",
    enable_utc=True,
    task_track_started=True,
    task_acks_late=True,
    worker_prefetch_multiplier=1,
    task_default_retry_delay=60,
    task_max_retries=3,
)

# Beat schedule
celery_app.conf.beat_schedule = {
    "dispatch-pending-email-notifications": {
        "task": "app.workers.email_tasks.dispatch_pending_notifications_task",
        "schedule": crontab(minute="*/1"),
    },
    "check-expired-workflows": {
        "task": "app.workers.workflow_tasks.check_expired_workflows_task",
        "schedule": crontab(minute="*/15"),
    },
    "send-reminders": {
        "task": "app.workers.reminder_tasks.send_pending_reminders_task",
        "schedule": crontab(minute=0),  # Every hour
    },
    "cleanup-expired-tokens": {
        "task": "app.workers.cleanup_tasks.cleanup_expired_tokens_task",
        "schedule": crontab(hour=2, minute=0),  # Daily at 2 AM
    },
    "cleanup-expired-sessions": {
        "task": "app.workers.cleanup_tasks.cleanup_expired_sessions_task",
        "schedule": crontab(hour=3, minute=0),  # Daily at 3 AM
    },
}
