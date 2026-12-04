"""
Compatibility entry point for running Uvicorn from the project root.

The actual FastAPI application factory lives in ``app.main``.
"""

from app.main import app, create_app

__all__ = ["app", "create_app"]
