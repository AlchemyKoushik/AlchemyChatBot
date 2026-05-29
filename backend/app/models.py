from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class LeadSubmission(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    company_name: str = Field(..., min_length=2, max_length=120)
    work_email: EmailStr
    phone_number: str = Field(..., min_length=6, max_length=40)
    support_type: str = Field(..., min_length=2, max_length=120)
    timeline: str = Field(..., min_length=2, max_length=120)
    project_description: str = Field(..., min_length=10, max_length=4000)
    source: str = Field(default="website-chatbot", min_length=2, max_length=80)

    model_config = ConfigDict(populate_by_name=True)


class LeadSubmissionResponse(BaseModel):
    status: Literal["success"]
    message: str
    lead_id: str


class StoredLead(LeadSubmission):
    lead_id: str
    submitted_at: datetime


class HealthResponse(BaseModel):
    status: Literal["ok"]


class ChatbotConfigResponse(BaseModel):
    greeting: str
    ctaTitle: str
    ctaButtonLabel: str
    successMessage: str
    leadPrompt: str
    aiPlaceholderTitle: str
    aiPlaceholderDescription: str
    questions: list[dict[str, str]]
