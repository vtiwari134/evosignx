"""
Evolex eSign — SQLAlchemy Base Model.

Provides the declarative base and common columns inherited by all models.
"""

from __future__ import annotations

import uuid
import enum
from datetime import datetime, timezone
from decimal import Decimal
from typing import Any

from sqlalchemy import Boolean, DateTime, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.inspection import inspect
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    """SQLAlchemy declarative base."""
    pass


class BaseModel(Base):
    """
    Abstract base model providing common columns.

    Every table inherits ``id``, ``created_at``, ``updated_at``, and
    ``deleted_at`` (soft-delete timestamp).
    """

    __abstract__ = True

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
    deleted_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
        default=None,
    )

    @property
    def is_deleted(self) -> bool:
        """Convenience property: ``True`` when the record is soft-deleted."""
        return self.deleted_at is not None

    def __repr__(self) -> str:
        return f"<{self.__class__.__name__}(id={self.id})>"

    def soft_delete(self) -> None:
        """Mark this record as deleted."""
        self.deleted_at = datetime.now(timezone.utc)

    def to_dict(self) -> dict[str, Any]:
        """Serialise mapped columns using JSON-friendly values."""
        result: dict[str, Any] = {}
        for attr in inspect(self).mapper.column_attrs:
            column = attr.columns[0]
            result[column.name] = self._to_json_value(getattr(self, attr.key))
        return result

    @classmethod
    def _to_json_value(cls, value: Any) -> Any:
        if isinstance(value, enum.Enum):
            return value.value
        if isinstance(value, uuid.UUID):
            return str(value)
        if isinstance(value, datetime):
            return value.isoformat()
        if isinstance(value, Decimal):
            return float(value)
        if isinstance(value, dict):
            return {key: cls._to_json_value(item) for key, item in value.items()}
        if isinstance(value, (list, tuple, set)):
            return [cls._to_json_value(item) for item in value]
        return value


class ImmutableBaseModel(Base):
    """
    Abstract base for immutable records (e.g. audit trail).

    No ``updated_at`` or ``is_deleted`` — records cannot be modified or
    soft-deleted once created.
    """

    __abstract__ = True

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        index=True,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    def __repr__(self) -> str:
        return f"<{self.__class__.__name__}(id={self.id})>"
