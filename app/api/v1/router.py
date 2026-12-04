"""
Evolex eSign — API v1 Router Aggregator.

Includes all sub-routers under /api/v1.
"""

from fastapi import APIRouter

from app.api.v1.auth import router as auth_router
from app.api.v1.users import router as users_router
from app.api.v1.organizations import router as orgs_router
from app.api.v1.roles import router as roles_router
from app.api.v1.signatories import router as signatories_router
from app.api.v1.documents import router as documents_router
from app.api.v1.workflows import router as workflows_router
from app.api.v1.signatures import router as signatures_router
from app.api.v1.signing import router as signing_router
from app.api.v1.notifications import router as notifications_router
from app.api.v1.audit import router as audit_router
from app.api.v1.dashboard import router as dashboard_router
from app.api.v1.health import router as health_router

api_v1_router = APIRouter()

api_v1_router.include_router(health_router, prefix="/health", tags=["Health"])
api_v1_router.include_router(auth_router, prefix="/auth", tags=["Authentication"])
api_v1_router.include_router(users_router, prefix="/users", tags=["Users"])
api_v1_router.include_router(orgs_router, prefix="/organizations", tags=["Organizations"])
api_v1_router.include_router(roles_router, prefix="/roles", tags=["Roles & Permissions"])
api_v1_router.include_router(signatories_router, prefix="/signatories", tags=["Signatories"])
api_v1_router.include_router(documents_router, prefix="/documents", tags=["Documents"])
api_v1_router.include_router(workflows_router, prefix="/workflows", tags=["Workflows"])
api_v1_router.include_router(signatures_router, prefix="/signatures", tags=["Signatures"])
api_v1_router.include_router(signing_router, prefix="/signing", tags=["Public Signing"])
api_v1_router.include_router(notifications_router, prefix="/notifications", tags=["Notifications"])
api_v1_router.include_router(audit_router, prefix="/audit", tags=["Audit Trail"])
api_v1_router.include_router(dashboard_router, prefix="/dashboard", tags=["Dashboard"])
