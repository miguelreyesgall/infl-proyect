"""Social media audit agent."""
from __future__ import annotations

from typing import AsyncGenerator

from ._common import sse, stream_script
from ..mock_data import SOCIAL_RESULT

AGENT = "Agente de Redes Sociales"


LINES = [
    f"[{AGENT}] Iniciando auditoría para @camilaserrano.co",
    "→ Accediendo a perfil de Instagram...",
    "→ Extrayendo métricas de los últimos 90 días (180 posts analizados)...",
    "→ Calculando engagement rate real vs. promedio del nicho...",
    "→ Analizando composición de audiencia (geografía, género, edad)...",
    "→ Detectando patrones de bots y seguidores no auténticos...",
    "→ Clasificando tipos de comentarios (real, genérico, spam, bot)...",
    "→ Analizando calidad visual del contenido...",
    "→ Cruzando con TikTok y YouTube...",
    "→ Generando diagnóstico consolidado...",
    "[AUDITORÍA COMPLETADA — 3 plataformas analizadas]",
]


async def run() -> AsyncGenerator[str, None]:
    yield sse({"type": "start", "agent": AGENT})
    async for chunk in stream_script(AGENT, LINES, per_line_delay=0.5):
        yield chunk
    yield sse({"type": "result", "agent": AGENT, "payload": SOCIAL_RESULT})
    yield sse({"type": "end", "agent": AGENT})
