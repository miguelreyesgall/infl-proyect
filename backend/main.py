"""FastAPI application for the Influencer Verified demo.

Endpoints
---------
GET  /api/case                         → seeded case (agency + influencer)
POST /api/case/start                   → create a case row in SQLite (idempotent)
GET  /api/agents/background/stream     → SSE reasoning + result
GET  /api/agents/social/stream         → SSE reasoning + result
GET  /api/agents/portfolio/stream      → SSE reasoning + result
GET  /api/agents/scheduling/stream     → SSE reasoning + result
GET  /api/agents/report/stream         → SSE reasoning + result
POST /api/advisor/decide               → record approve/reject decision
GET  /api/certificate.pdf              → download certificate PDF
GET  /api/diagnostic/rejection         → alternative rejection diagnostic
"""
from __future__ import annotations

import json
import sqlite3
from contextlib import asynccontextmanager
from datetime import date, timedelta
from pathlib import Path
from typing import AsyncGenerator

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response, StreamingResponse

from .agents import (
    background_agent,
    portfolio_agent,
    report_agent,
    scheduling_agent,
    social_agent,
)
from .mock_data import (
    AGENCY,
    CASE_ID,
    DIAGNOSTIC_ATTENTION,
    DIAGNOSTIC_RECOMMENDATIONS,
    DIAGNOSTIC_STRENGTHS,
    INFLUENCER,
    REJECTION_DIAGNOSTIC,
    REPORT_RESULT,
)
from .models import AdvisorDecision
from .pdf_generator import generate_certificate

DB_PATH = Path(__file__).parent / "demo.db"


def _db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def _init_db() -> None:
    with _db() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS cases (
                case_id TEXT PRIMARY KEY,
                influencer TEXT NOT NULL,
                agency TEXT NOT NULL,
                decision TEXT,
                score INTEGER,
                payload TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
            """
        )


@asynccontextmanager
async def lifespan(_: FastAPI):
    _init_db()
    yield


app = FastAPI(title="Influencer Verified Demo", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------- case endpoints ----------


@app.get("/api/case")
async def get_case() -> dict:
    return {
        "case_id": CASE_ID,
        "agency": AGENCY,
        "influencer": INFLUENCER,
    }


@app.post("/api/case/start")
async def start_case() -> dict:
    with _db() as conn:
        conn.execute(
            """
            INSERT OR IGNORE INTO cases (case_id, influencer, agency, payload)
            VALUES (?, ?, ?, ?)
            """,
            (CASE_ID, INFLUENCER["full_name"], AGENCY["name"], json.dumps({})),
        )
    return {"case_id": CASE_ID, "status": "created"}


# ---------- SSE helpers ----------


def _sse_response(gen: AsyncGenerator[str, None]) -> StreamingResponse:
    return StreamingResponse(
        gen,
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )


@app.get("/api/agents/background/stream")
async def stream_background() -> StreamingResponse:
    return _sse_response(background_agent.run())


@app.get("/api/agents/social/stream")
async def stream_social() -> StreamingResponse:
    return _sse_response(social_agent.run())


@app.get("/api/agents/portfolio/stream")
async def stream_portfolio() -> StreamingResponse:
    return _sse_response(portfolio_agent.run())


@app.get("/api/agents/scheduling/stream")
async def stream_scheduling() -> StreamingResponse:
    return _sse_response(scheduling_agent.run())


@app.get("/api/agents/report/stream")
async def stream_report() -> StreamingResponse:
    return _sse_response(report_agent.run())


# ---------- advisor decision ----------


@app.post("/api/advisor/decide")
async def advisor_decide(decision: AdvisorDecision) -> dict:
    if decision.decision not in {"approve", "reject"}:
        raise HTTPException(status_code=400, detail="decision must be 'approve' or 'reject'")
    with _db() as conn:
        conn.execute(
            """
            UPDATE cases SET decision = ?, score = ?, updated_at = CURRENT_TIMESTAMP
            WHERE case_id = ?
            """,
            (decision.decision, REPORT_RESULT["global_score"], decision.case_id),
        )
    return {
        "case_id": decision.case_id,
        "decision": decision.decision,
        "score": REPORT_RESULT["global_score"],
        "strengths": DIAGNOSTIC_STRENGTHS,
        "attention": DIAGNOSTIC_ATTENTION,
        "recommendations": DIAGNOSTIC_RECOMMENDATIONS,
    }


@app.get("/api/diagnostic/rejection")
async def rejection_diagnostic() -> dict:
    return REJECTION_DIAGNOSTIC


# ---------- certificate PDF ----------


@app.get("/api/certificate.pdf")
async def certificate_pdf() -> Response:
    issued = date.today()
    valid = issued + timedelta(days=365)
    pdf = generate_certificate(
        case_id=CASE_ID,
        name=INFLUENCER["full_name"],
        niche=INFLUENCER["niche"],
        score=REPORT_RESULT["global_score"],
        issued=issued.strftime("%d de %B de %Y"),
        valid_until=valid.strftime("%d de %B de %Y"),
    )
    return Response(
        content=pdf,
        media_type="application/pdf",
        headers={
            "Content-Disposition": f'inline; filename="{CASE_ID}-certificado.pdf"',
        },
    )


@app.get("/api/health")
async def health() -> dict:
    return {"ok": True}
