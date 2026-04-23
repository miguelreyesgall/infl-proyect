"""Final report / synthesis agent."""
from __future__ import annotations

from typing import AsyncGenerator

from ._common import sse, stream_script
from ..mock_data import (
    DIAGNOSTIC_ATTENTION,
    DIAGNOSTIC_RECOMMENDATIONS,
    DIAGNOSTIC_STRENGTHS,
    REPORT_RESULT,
)

AGENT = "Agente de Reporte"


LINES = [
    f"[{AGENT}] Consolidando hallazgos de los 4 agentes previos...",
    "→ Normalizando scores por dimensión (antecedentes, redes, portafolio, psicología)...",
    "→ Calculando score global ponderado...",
    "→ Identificando fortalezas y áreas de atención...",
    "→ Generando recomendaciones estratégicas para la agencia...",
    "→ Preparando briefing ejecutivo para el asesor humano...",
    "[INFORME LISTO PARA REVISIÓN]",
]


async def run() -> AsyncGenerator[str, None]:
    yield sse({"type": "start", "agent": AGENT})
    async for chunk in stream_script(AGENT, LINES, per_line_delay=0.5):
        yield chunk
    yield sse({
        "type": "result",
        "agent": AGENT,
        "payload": {
            "report": REPORT_RESULT,
            "strengths": DIAGNOSTIC_STRENGTHS,
            "attention": DIAGNOSTIC_ATTENTION,
            "recommendations": DIAGNOSTIC_RECOMMENDATIONS,
        },
    })
    yield sse({"type": "end", "agent": AGENT})
