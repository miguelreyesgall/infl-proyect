"""Pydantic models for Influencer Verified API."""
from pydantic import BaseModel
from typing import Optional


class AdvisorDecision(BaseModel):
    case_id: str
    decision: str  # "approve" | "reject"
    reviewer: Optional[str] = "Asesor — RealFluencers"
