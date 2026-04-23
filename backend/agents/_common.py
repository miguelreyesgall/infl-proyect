"""Shared streaming helpers for agents.

Emits Server-Sent Event (SSE) payloads. Supports two modes:
  · real → use Anthropic Claude API if ANTHROPIC_API_KEY is present.
  · mock → stream a deterministic reasoning script (default for demo).

The SSE event format used through the app is plain JSON strings with
fields: {type, agent, text?, payload?}.
"""
from __future__ import annotations

import asyncio
import json
import os
import random
from typing import AsyncGenerator, Iterable

try:
    from anthropic import AsyncAnthropic
    _HAS_ANTHROPIC = True
except Exception:  # pragma: no cover
    _HAS_ANTHROPIC = False

CLAUDE_MODEL = "claude-sonnet-4-20250514"


def sse(event: dict) -> str:
    """Format an SSE event line."""
    return f"data: {json.dumps(event, ensure_ascii=False)}\n\n"


async def stream_script(
    agent: str,
    lines: Iterable[str],
    *,
    per_line_delay: float = 0.45,
    per_char_delay: float = 0.012,
) -> AsyncGenerator[str, None]:
    """Stream a list of reasoning lines token-by-token to mimic live thinking."""
    for line in lines:
        # Stream in small chunks (fake tokens) for a ChatGPT-like feel
        buffer = ""
        words = line.split(" ")
        for i, word in enumerate(words):
            chunk = word + (" " if i < len(words) - 1 else "")
            buffer += chunk
            yield sse({"type": "token", "agent": agent, "text": chunk})
            await asyncio.sleep(per_char_delay * max(1, len(chunk) // 3))
        yield sse({"type": "token", "agent": agent, "text": "\n"})
        await asyncio.sleep(per_line_delay + random.uniform(0, 0.25))


async def stream_claude(
    agent: str,
    system: str,
    user: str,
) -> AsyncGenerator[str, None]:
    """Stream real Claude output if API key is configured."""
    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key or not _HAS_ANTHROPIC:
        return
    client = AsyncAnthropic(api_key=api_key)
    async with client.messages.stream(
        model=CLAUDE_MODEL,
        max_tokens=800,
        system=system,
        messages=[{"role": "user", "content": user}],
    ) as stream:
        async for text in stream.text_stream:
            yield sse({"type": "token", "agent": agent, "text": text})
