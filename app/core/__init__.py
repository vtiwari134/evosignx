"""
Evolex eSign — Application Configuration.

Centralised Pydantic Settings sourced from environment variables / .env file.
Supports schema-per-tenant multi-tenancy and local filesystem storage.
"""

from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path
from typing import Any

from pydantic import AliasChoices, Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

# ---------------------------------------------------------------------------
# Resolve project root (two levels up from this file)
# ---------------------------------------------------------------------------
BASE_DIR: Path = Path(__file__).resolve().parent.parent.parent


class Settings(BaseSettings):
    """Application-wide configuration loaded from env vars / .env."""

    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR / ".env"),
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # --- Application ----------------------------------------------------------
    app_name: str = "evolex-esign"
    app_env: str = "development"
    app_debug: bool = False
    app_version: str = "1.0.0"
    app_host: str = "0.0.0.0"
    app_port: int = 8000
    app_base_url: str = "http://localhost:8000"
    app_frontend_url: str = "http://localhost:3000"

    # --- Database (PostgreSQL) ------------------------------------------------
    db_host: str = "localhost"
    db_port: int = 5432
    db_name: str = "db_evolaxis_esign"
    db_user: str = "vikash"
    db_password: str = "vikas@123"
    database_url_override: str | None = Field(
        default=None,
        validation_alias=AliasChoices("DATABASE_URL", "database_url_override"),
    )
    db_echo: bool = False
    db_pool_size: int = 20
    db_max_overflow: int = 10
    db_default_schema: str = "esign"

    # --- Redis ----------------------------------------------------------------
    redis_host: str = "localhost"
    redis_port: int = 6379
    redis_db: int = 0
    redis_password: str = ""
    redis_url: str = "redis://localhost:6379/0"

    # --- JWT ------------------------------------------------------------------
    jwt_secret_key: str = "change-me-in-production"
    jwt_algorithm: str = "HS256"
    jwt_access_token_expire_minutes: int = 30
    jwt_refresh_token_expire_days: int = 7

    # --- Encryption (AES-256) -------------------------------------------------
    encryption_key: str = "change-me-32-byte-key-for-prod!!"

    # --- SMTP (Gmail) ---------------------------------------------------------
    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 587
    smtp_username: str = ""
    smtp_password: str = ""
    smtp_from_email: str = "noreply@evolex-esign.com"
    smtp_from_name: str = "Evolex eSign"
    smtp_use_tls: bool = True
    email_mock_mode: bool = False

    # --- File Storage ---------------------------------------------------------
    storage_backend: str = "local"
    storage_local_path: str = "./storage"
    storage_max_file_size_mb: int = 25
    storage_allowed_extensions: str = ".pdf"

    # --- OTP ------------------------------------------------------------------
    otp_length: int = 6
    otp_expiry_seconds: int = 300
    otp_max_attempts: int = 3

    # --- Celery ---------------------------------------------------------------
    celery_broker_url: str = "redis://localhost:6379/1"
    celery_result_backend: str = "redis://localhost:6379/2"

    # --- Rate Limiting --------------------------------------------------------
    rate_limit_per_minute: int = 60
    rate_limit_burst: int = 10

    # --- CORS -----------------------------------------------------------------
    cors_origins: list[str] = ["http://localhost:3000", "http://localhost:8000"]
    cors_allow_credentials: bool = True

    # --- Logging --------------------------------------------------------------
    log_level: str = "INFO"
    log_format: str = "json"

    # --- Monitoring -----------------------------------------------------------
    enable_metrics: bool = True
    enable_tracing: bool = False
    otel_exporter_endpoint: str = "http://localhost:4317"

    # ------------------------------------------------------------------
    # Derived helpers
    # ------------------------------------------------------------------
    @property
    def database_url(self) -> str:
        """Async PostgreSQL DSN."""
        if self.database_url_override:
            # Supabase and most providers expose a standard PostgreSQL URL;
            # SQLAlchemy's async engine needs the asyncpg dialect explicitly.
            url = self.database_url_override
            if url.startswith("postgres://"):
                return "postgresql+asyncpg://" + url.removeprefix("postgres://")
            if url.startswith("postgresql://"):
                return "postgresql+asyncpg://" + url.removeprefix("postgresql://")
            return url
        from urllib.parse import quote_plus
        password = quote_plus(self.db_password)
        return (
            f"postgresql+asyncpg://{self.db_user}:{password}"
            f"@{self.db_host}:{self.db_port}/{self.db_name}"
        )

    @property
    def database_url_sync(self) -> str:
        """Sync PostgreSQL DSN (for Alembic)."""
        from urllib.parse import quote_plus
        password = quote_plus(self.db_password)
        return (
            f"postgresql://{self.db_user}:{password}"
            f"@{self.db_host}:{self.db_port}/{self.db_name}"
        )

    @property
    def storage_path(self) -> Path:
        """Resolved local storage path."""
        path = Path(self.storage_local_path)
        if not path.is_absolute():
            path = BASE_DIR / path
        path.mkdir(parents=True, exist_ok=True)
        return path

    @property
    def max_file_size_bytes(self) -> int:
        return self.storage_max_file_size_mb * 1024 * 1024

    @property
    def allowed_extensions(self) -> list[str]:
        return [ext.strip() for ext in self.storage_allowed_extensions.split(",")]

    @property
    def is_production(self) -> bool:
        return self.app_env.lower() == "production"

    # ------------------------------------------------------------------
    # Validators
    # ------------------------------------------------------------------
    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, v: Any) -> list[str]:
        if isinstance(v, str):
            try:
                return json.loads(v)
            except json.JSONDecodeError:
                return [origin.strip() for origin in v.split(",")]
        return v  # type: ignore[return-value]


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    """Cached singleton accessor for application settings."""
    return Settings()
