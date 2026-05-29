import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import LEADS_FILE, load_chatbot_config
from .models import ChatbotConfigResponse, HealthResponse, LeadSubmission, LeadSubmissionResponse
from .services import LeadService, send_lead_email_placeholder
from .storage import JsonStore

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)

app = FastAPI(
    title="Alchemy Chatbot Backend",
    version="0.1.0",
    description="Lead capture and config APIs for the Alchemy website assistant.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

lead_service = LeadService(JsonStore(LEADS_FILE))


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok")


@app.get("/api/config", response_model=ChatbotConfigResponse)
def chatbot_config() -> ChatbotConfigResponse:
    return ChatbotConfigResponse(**load_chatbot_config())


@app.post("/api/submit-lead", response_model=LeadSubmissionResponse)
def submit_lead(payload: LeadSubmission) -> LeadSubmissionResponse:
    stored = lead_service.save_lead(payload)
    send_lead_email_placeholder(stored)
    return LeadSubmissionResponse(
        status="success",
        message="Lead submitted successfully.",
        lead_id=stored.lead_id,
    )


@app.get("/")
def root() -> dict[str, str]:
    return {
        "name": "Alchemy Chatbot Backend",
        "health": "/health",
        "config": "/api/config",
        "submit_lead": "/api/submit-lead",
    }
