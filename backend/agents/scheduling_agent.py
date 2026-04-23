"""Scheduling agent — picks a slot and "sends" the calendar invite."""
from __future__ import annotations

from typing import AsyncGenerator

from ._common import sse, stream_script
from ..mock_data import SCHEDULING_RESULT

AGENT = "Agente de Agendamiento"


LINES = [
    f"[{AGENT}] Iniciando proceso de scheduling...",
    "→ Cargando agenda disponible del equipo de psicólogos...",
    "→ Analizando zonas horarias (Camila: Medellín / COT UTC-5)...",
    "→ Evaluando slots disponibles próximos 7 días...",
    "→ Seleccionando slot óptimo considerando tiempo mínimo de preparación...",
    "→ Slot seleccionado: Martes 29 de abril · 10:00 AM (COT)",
    "→ Generando invitación Google Meet...",
    "→ Enviando confirmación a camila.serrano@gmail.com...",
    "→ Enviando confirmación a valentina@talenthouse.co (agencia)...",
    "→ Notificando al psicólogo asignado: Dr. Andrés Molina...",
    "→ Generando email de preparación con temas de la entrevista...",
    "[CITA AGENDADA EXITOSAMENTE]",
]


async def run() -> AsyncGenerator[str, None]:
    yield sse({"type": "start", "agent": AGENT})
    yield sse({"type": "availability", "agent": AGENT, "payload": SCHEDULING_RESULT["availability"]})
    async for chunk in stream_script(AGENT, LINES, per_line_delay=0.5):
        yield chunk
    yield sse({
        "type": "result",
        "agent": AGENT,
        "payload": {
            "appointment": SCHEDULING_RESULT["appointment"],
            "decision": SCHEDULING_RESULT["decision"],
        },
    })
    yield sse({"type": "end", "agent": AGENT})
