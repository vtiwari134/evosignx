"""
Evolex eSign — Model Registry.

Imports every model so that Alembic and the ORM can discover them.
"""

from app.models.base import Base, BaseModel, ImmutableBaseModel
from app.models.organization import Organization
from app.models.role import Permission, Role, RolePermission
from app.models.user import User, UserRole, UserSession
Session = UserSession  # backward-compat alias
from app.models.signatory import Signatory, SignatoryType
from app.models.document import Document, DocumentStatus, DocumentVersion
from app.models.workflow import (
    ActionType,
    StepStatus,
    Workflow,
    WorkflowStatus,
    WorkflowStep,
    WorkflowType,
)
from app.models.signature import (
    CapturedSignature,
    SignatureField,
    SignatureFieldType,
    SignatureType,
)
from app.models.security import OTPPurpose, OTPRecord, SecureToken, TokenType
from app.models.notification import Notification, NotificationStatus, NotificationType
from app.models.audit import AuditAction, AuditTrail

__all__ = [
    "Base",
    "BaseModel",
    "ImmutableBaseModel",
    # Organizations
    "Organization",
    # RBAC
    "Permission",
    "Role",
    "RolePermission",
    # Users
    "User",
    "UserRole",
    "Session",  # backward-compat alias
    "UserSession",
    # Signatories
    "Signatory",
    "SignatoryType",
    # Documents
    "Document",
    "DocumentVersion",
    "DocumentStatus",
    # Workflows
    "Workflow",
    "WorkflowStep",
    "WorkflowType",
    "WorkflowStatus",
    "StepStatus",
    "ActionType",
    # Signatures
    "SignatureField",
    "SignatureFieldType",
    "CapturedSignature",
    "SignatureType",
    # Security
    "SecureToken",
    "TokenType",
    "OTPRecord",
    "OTPPurpose",
    # Notifications
    "Notification",
    "NotificationType",
    "NotificationStatus",
    # Audit
    "AuditTrail",
    "AuditAction",
]
