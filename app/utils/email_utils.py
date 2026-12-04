"""Evolex eSign — Email Utilities (Gmail SMTP)."""

from __future__ import annotations

import asyncio
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from pathlib import Path

from jinja2 import Environment, FileSystemLoader

from app.core.config import get_settings
from app.core.logging import get_logger

logger = get_logger(__name__)

# Template directory
TEMPLATE_DIR = Path(__file__).resolve().parent.parent / "templates"
_jinja_env = Environment(loader=FileSystemLoader(str(TEMPLATE_DIR)), autoescape=True)


def render_template(template_name: str, context: dict) -> str:
    """Render a Jinja2 email template."""
    template = _jinja_env.get_template(template_name)
    return template.render(**context)


async def send_email(to: str, subject: str, html_body: str) -> bool:
    """Send an email via Gmail SMTP (runs sync SMTP in executor)."""
    settings = get_settings()
    if settings.email_mock_mode:
        logger.info("email_mocked", recipient=to, subject=subject)
        return True
    loop = asyncio.get_event_loop()

    def _send() -> bool:
        try:
            msg = MIMEMultipart("alternative")
            msg["From"] = f"{settings.smtp_from_name} <{settings.smtp_from_email}>"
            msg["To"] = to
            msg["Subject"] = subject
            msg.attach(MIMEText(html_body, "html"))

            with smtplib.SMTP(settings.smtp_host, settings.smtp_port) as server:
                if settings.smtp_use_tls:
                    server.starttls()
                if settings.smtp_username and settings.smtp_password:
                    server.login(settings.smtp_username, settings.smtp_password)
                server.sendmail(settings.smtp_from_email, to, msg.as_string())
            logger.info("email_sent", to=to, subject=subject)
            return True
        except Exception as exc:
            logger.error("email_send_failed", to=to, error=str(exc))
            return False

    return await loop.run_in_executor(None, _send)
