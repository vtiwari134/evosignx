"""
Evolex eSign — FastAPI Application Factory.

Creates and configures the FastAPI app with all middleware, routers, and
lifecycle hooks.
"""

from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

from app.core.config import get_settings
from app.core.events import lifespan


def create_app() -> FastAPI:
    """Build and return the configured FastAPI application."""
    settings = get_settings()

    app = FastAPI(
        title=settings.app_name,
        description="Enterprise Digital Signature Workflow Management System",
        version=settings.app_version,
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    # ------------------------------------------------------------------
    # Middleware (order matters — outermost first)
    # ------------------------------------------------------------------
    # CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=settings.cors_allow_credentials,
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["X-Correlation-ID"],
    )

    # Trusted hosts (production)
    if settings.is_production:
        app.add_middleware(
            TrustedHostMiddleware,
            allowed_hosts=["*"],  # Restrict in production via env
        )

    # Custom middleware — imported lazily to avoid circular deps
    from app.middleware.correlation_id import CorrelationIdMiddleware
    from app.middleware.security_headers import SecurityHeadersMiddleware
    from app.middleware.error_handler import ErrorHandlerMiddleware

    app.add_middleware(CorrelationIdMiddleware)
    app.add_middleware(SecurityHeadersMiddleware)
    app.add_middleware(ErrorHandlerMiddleware)

    # ------------------------------------------------------------------
    # Routers
    # ------------------------------------------------------------------
    from app.api.v1.router import api_v1_router

    app.include_router(api_v1_router, prefix="/api/v1")

    return app


# Module-level app instance for uvicorn
app = create_app()
