"""Evolex eSign — PDF Utilities."""

from __future__ import annotations

from pathlib import Path

from pypdf import PdfReader


def is_valid_pdf(file_path: Path) -> bool:
    """Check if the file is a valid PDF."""
    try:
        reader = PdfReader(str(file_path))
        _ = len(reader.pages)
        return True
    except Exception:
        return False


def get_pdf_page_count(file_path: Path) -> int:
    """Return the number of pages in a PDF."""
    reader = PdfReader(str(file_path))
    return len(reader.pages)


def get_pdf_metadata(file_path: Path) -> dict:
    """Extract PDF metadata."""
    reader = PdfReader(str(file_path))
    meta = reader.metadata or {}
    return {
        "title": getattr(meta, "title", None),
        "author": getattr(meta, "author", None),
        "subject": getattr(meta, "subject", None),
        "creator": getattr(meta, "creator", None),
        "pages": len(reader.pages),
    }


def is_valid_pdf_bytes(data: bytes) -> bool:
    """Check if bytes represent a valid PDF (magic number check)."""
    return data[:5] == b"%PDF-"
