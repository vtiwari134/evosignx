"""Evolex eSign — File Storage Utilities."""

from __future__ import annotations

import hashlib
import shutil
import uuid
from pathlib import Path

import aiofiles

from app.core.config import get_settings
from app.core.exceptions import FileValidationException


async def save_upload_file(file_content: bytes, original_name: str, dest_dir: Path) -> Path:
    """Save uploaded file bytes to disk with a UUID-based filename."""
    dest_dir.mkdir(parents=True, exist_ok=True)
    ext = Path(original_name).suffix.lower()
    filename = f"{uuid.uuid4().hex}{ext}"
    dest_path = dest_dir / filename
    async with aiofiles.open(dest_path, "wb") as f:
        await f.write(file_content)
    return dest_path


def get_file_hash(file_path: Path) -> str:
    """Compute SHA-256 hash of a file."""
    sha256 = hashlib.sha256()
    with open(file_path, "rb") as f:
        for chunk in iter(lambda: f.read(8192), b""):
            sha256.update(chunk)
    return sha256.hexdigest()


def get_file_hash_from_bytes(data: bytes) -> str:
    """Compute SHA-256 hash from bytes."""
    return hashlib.sha256(data).hexdigest()


def validate_file_type(filename: str, allowed: list[str] | None = None) -> bool:
    """Validate file extension against allowed list."""
    if allowed is None:
        allowed = get_settings().allowed_extensions
    ext = Path(filename).suffix.lower()
    return ext in allowed


def validate_file_size(size: int, max_bytes: int | None = None) -> bool:
    """Validate file size against maximum."""
    if max_bytes is None:
        max_bytes = get_settings().max_file_size_bytes
    return size <= max_bytes


def generate_storage_path(org_id: uuid.UUID, doc_id: uuid.UUID) -> Path:
    """Generate a structured storage path: storage/{org_id}/{doc_id}/"""
    settings = get_settings()
    path = settings.storage_path / str(org_id) / str(doc_id)
    path.mkdir(parents=True, exist_ok=True)
    return path


def cleanup_file(file_path: Path) -> None:
    """Safely delete a file."""
    try:
        if file_path.exists():
            file_path.unlink()
    except OSError:
        pass
