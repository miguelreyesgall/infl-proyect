"""Background / reputation verification agent."""
from __future__ import annotations

from typing import AsyncGenerator

from ._common import sse, stream_script
from ..mock_data import BACKGROUND_RESULT, INFLUENCER

AGENT = "Agente de Antecedentes"


LINES = [
    f"[{AGENT}] Iniciando análisis para: {INFLUENCER['full_name']}",
    "→ Consultando base de datos judicial Colombia (Rama Judicial)...",
    "→ Verificando Policía Nacional — certificado de antecedentes...",
    "→ Analizando menciones en medios digitales (últimos 36 meses)...",
    "→ Escaneando historial de escándalos en redes sociales...",
    "→ Buscando controversias, cancelaciones o denuncias públicas...",
    "→ Cruzando con base de datos de marcas con inconvenientes previos...",
    "→ Analizando sentimiento en menciones de prensa...",
    "→ Ponderando hallazgos y calculando score reputacional...",
    "[ANÁLISIS COMPLETADO]",
]


async def run() -> AsyncGenerator[str, None]:
    yield sse({"type": "start", "agent": AGENT})
    async for chunk in stream_script(AGENT, LINES, per_line_delay=0.55):
        yield chunk
    yield sse({"type": "result", "agent": AGENT, "payload": BACKGROUND_RESULT})
    yield sse({"type": "end", "agent": AGENT})
