import logging
from datetime import datetime, timezone
from uuid import uuid4

from .models import LeadSubmission, StoredLead
from .storage import JsonStore

LOGGER = logging.getLogger(__name__)


class LeadService:
    def __init__(self, store: JsonStore):
        self.store = store

    def save_lead(self, payload: LeadSubmission) -> StoredLead:
        stored = StoredLead(
            lead_id=f"lead_{uuid4().hex[:12]}",
            submitted_at=datetime.now(timezone.utc),
            **payload.model_dump(),
        )
        self.store.append(stored.model_dump(mode="json"))
        LOGGER.info("Saved lead submission %s for %s", stored.lead_id, stored.work_email)
        return stored


def send_lead_email_placeholder(_stored_lead: StoredLead) -> None:
    # Future email integration placeholder:
    # Wire this function to SendGrid, SES, SMTP, or a workflow tool later.
    return None
