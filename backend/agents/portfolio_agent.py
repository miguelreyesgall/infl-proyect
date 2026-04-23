"""Portfolio verification agent — drafts and "sends" emails to brands."""
from __future__ import annotations

import asyncio
from typing import AsyncGenerator

from ._common import sse, stream_script
from ..mock_data import PORTFOLIO_RESULT

AGENT = "Agente de Portafolio"


LINES_SEND = [
    f"[{AGENT}] Analizando historial de colaboraciones...",
    "→ Identificando 3 marcas declaradas para verificación...",
    "→ Buscando contactos verificables de cada marca...",
    "→ Generando correo personalizado para Natura Colombia...",
    "→ Generando correo personalizado para Totto...",
    "→ Generando correo personalizado para Grupo Éxito / Carulla...",
    "→ Correos listos para envío. Iniciando despacho...",
    "[3 CORREOS ENVIADOS]",
]

LINES_RESPONSES = [
    f"[{AGENT}] Esperando respuestas de las marcas contactadas...",
    "→ Respuesta recibida de Natura Colombia ✓",
    "→ Respuesta recibida de Totto ✓",
    "→ Respuesta recibida de Grupo Éxito / Carulla ⚠",
    "→ Consolidando referencias y calculando score de portafolio...",
    "[PORTAFOLIO VERIFICADO]",
]


async def run() -> AsyncGenerator[str, None]:
    yield sse({"type": "start", "agent": AGENT})
    async for chunk in stream_script(AGENT, LINES_SEND, per_line_delay=0.45):
        yield chunk

    yield sse({"type": "emails_sent", "agent": AGENT, "payload": PORTFOLIO_RESULT["emails"]})
    await asyncio.sleep(1.4)

    async for chunk in stream_script(AGENT, LINES_RESPONSES, per_line_delay=0.55):
        yield chunk

    yield sse({
        "type": "result",
        "agent": AGENT,
        "payload": {
            "responses": PORTFOLIO_RESULT["responses"],
            "score": PORTFOLIO_RESULT["score"],
            "nota_agente": PORTFOLIO_RESULT["nota_agente"],
            "decision": PORTFOLIO_RESULT["decision"],
        },
    })
    yield sse({"type": "end", "agent": AGENT})
