"""
Evolex eSign — Dashboard & Reporting Schemas.
"""

from __future__ import annotations

from datetime import date

from pydantic import BaseModel


class TimeSeriesPoint(BaseModel):
    date: date
    count: int = 0


class WorkflowMetrics(BaseModel):
    by_status: dict[str, int] = {}
    by_type: dict[str, int] = {}
    avg_completion_days: float = 0.0


class SignatureMetrics(BaseModel):
    total_signed: int = 0
    pending: int = 0
    declined: int = 0
    avg_sign_time_hours: float = 0.0


class UserActivityMetrics(BaseModel):
    total_users: int = 0
    active_users: int = 0
    logins_today: int = 0
    top_users: list[dict] = []


class DashboardMetrics(BaseModel):
    total_workflows: int = 0
    active_workflows: int = 0
    completed_workflows: int = 0
    total_documents: int = 0
    pending_signatures: int = 0
    completion_rate: float = 0.0


class DashboardResponse(BaseModel):
    metrics: DashboardMetrics = DashboardMetrics()
    workflows: WorkflowMetrics = WorkflowMetrics()
    signatures: SignatureMetrics = SignatureMetrics()
    activity: list[TimeSeriesPoint] = []
