"""Generates the official Influencer Verified certificate PDF."""
from __future__ import annotations

import io
from datetime import date

from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4, landscape
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont


BG = HexColor("#080C0E")
CARD = HexColor("#0F1519")
BORDER = HexColor("#1E2A30")
ACCENT = HexColor("#00D37F")
GOLD = HexColor("#D4A017")
TEXT = HexColor("#E8EDF0")
DIM = HexColor("#7A8B94")


def _draw_check_seal(c: canvas.Canvas, x: float, y: float, r: float) -> None:
    c.setStrokeColor(ACCENT)
    c.setLineWidth(2)
    c.circle(x, y, r, stroke=1, fill=0)
    c.setStrokeColor(GOLD)
    c.circle(x, y, r - 6, stroke=1, fill=0)
    c.setFillColor(ACCENT)
    path = c.beginPath()
    path.moveTo(x - r * 0.4, y)
    path.lineTo(x - r * 0.1, y - r * 0.3)
    path.lineTo(x + r * 0.45, y + r * 0.35)
    c.setLineWidth(4)
    c.setStrokeColor(ACCENT)
    c.drawPath(path, stroke=1, fill=0)


def generate_certificate(
    *,
    case_id: str,
    name: str,
    niche: str,
    score: int,
    issued: str,
    valid_until: str,
) -> bytes:
    buf = io.BytesIO()
    page = landscape(A4)
    w, h = page
    c = canvas.Canvas(buf, pagesize=page)

    # Background
    c.setFillColor(BG)
    c.rect(0, 0, w, h, stroke=0, fill=1)

    # Outer border with accent
    margin = 30
    c.setStrokeColor(BORDER)
    c.setLineWidth(1)
    c.rect(margin, margin, w - 2 * margin, h - 2 * margin, stroke=1, fill=0)
    c.setStrokeColor(ACCENT)
    c.setLineWidth(0.5)
    c.rect(margin + 6, margin + 6, w - 2 * (margin + 6), h - 2 * (margin + 6), stroke=1, fill=0)

    # Header ribbon
    c.setFillColor(CARD)
    c.rect(margin + 6, h - margin - 70, w - 2 * (margin + 6), 64, stroke=0, fill=1)

    c.setFillColor(ACCENT)
    c.setFont("Helvetica-Bold", 18)
    c.drawString(margin + 30, h - margin - 45, "✓ INFLUENCER VERIFIED")
    c.setFillColor(DIM)
    c.setFont("Helvetica", 10)
    c.drawString(margin + 30, h - margin - 60, "Certificado de Verificación Profesional · RealFluencers")

    c.setFillColor(DIM)
    c.setFont("Helvetica", 9)
    c.drawRightString(w - margin - 30, h - margin - 45, f"Certificado N° {case_id}")
    c.drawRightString(w - margin - 30, h - margin - 60, f"Emitido: {issued}  ·  Válido hasta: {valid_until}")

    # Central content
    c.setFillColor(TEXT)
    c.setFont("Helvetica", 11)
    c.drawCentredString(w / 2, h / 2 + 110, "Se certifica que")

    c.setFillColor(white)
    c.setFont("Helvetica-Bold", 36)
    c.drawCentredString(w / 2, h / 2 + 60, name.upper())

    c.setFillColor(TEXT)
    c.setFont("Helvetica", 12)
    c.drawCentredString(
        w / 2,
        h / 2 + 20,
        "ha completado satisfactoriamente el proceso de",
    )
    c.drawCentredString(
        w / 2,
        h / 2 + 2,
        "verificación profesional de Influencer Verified.",
    )

    # Score card
    box_w = 260
    box_h = 84
    bx = w / 2 - box_w / 2
    by = h / 2 - 110
    c.setFillColor(CARD)
    c.setStrokeColor(BORDER)
    c.roundRect(bx, by, box_w, box_h, 10, stroke=1, fill=1)
    c.setFillColor(DIM)
    c.setFont("Helvetica", 9)
    c.drawString(bx + 16, by + box_h - 18, "SCORE GLOBAL")
    c.setFillColor(ACCENT)
    c.setFont("Helvetica-Bold", 36)
    c.drawString(bx + 16, by + 18, f"{score}/100")
    c.setFillColor(GOLD)
    c.setFont("Helvetica-Bold", 10)
    c.drawRightString(bx + box_w - 16, by + box_h - 18, "VERIFICADO ✓")
    c.setFillColor(DIM)
    c.setFont("Helvetica", 9)
    c.drawRightString(bx + box_w - 16, by + 22, f"Nicho: {niche}")

    # Seal (right side)
    _draw_check_seal(c, w - margin - 110, h / 2 - 40, 44)
    c.setFillColor(DIM)
    c.setFont("Helvetica", 8)
    c.drawCentredString(w - margin - 110, h / 2 - 100, "Sello oficial")

    # QR placeholder (left side)
    qr_size = 66
    qx = margin + 90
    qy = h / 2 - 70
    c.setFillColor(CARD)
    c.setStrokeColor(BORDER)
    c.rect(qx, qy, qr_size, qr_size, stroke=1, fill=1)
    # Fake QR grid
    import random as _r
    _r.seed(case_id)
    cell = qr_size / 10
    c.setFillColor(TEXT)
    for i in range(10):
        for j in range(10):
            if _r.random() > 0.55:
                c.rect(qx + i * cell, qy + j * cell, cell, cell, stroke=0, fill=1)
    c.setFillColor(DIM)
    c.setFont("Helvetica", 8)
    c.drawCentredString(qx + qr_size / 2, qy - 14, "Verificación QR")

    # Footer
    c.setFillColor(DIM)
    c.setFont("Helvetica", 9)
    c.drawCentredString(
        w / 2,
        margin + 24,
        "RealFluencers · Influencer Verified · Colombia — Todo el análisis de esta plataforma es ejecutado por agentes de IA especializados.",
    )

    c.showPage()
    c.save()
    return buf.getvalue()
