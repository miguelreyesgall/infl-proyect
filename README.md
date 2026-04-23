# Influencer Verified — Demo

Sistema agéntico de verificación profesional de influencers con IA. Demo
interactivo, single-page, con 5 agentes especializados que ejecutan en
streaming (SSE) cada etapa del flujo. Preparado para presentarse en vivo.

> Todo el análisis de esta plataforma es ejecutado por agentes de inteligencia
> artificial especializados. Los humanos solo toman la decisión final.

---

## Stack

- **Backend** — Python 3.10+ · FastAPI · SSE (`sse-starlette` opcional, usamos `StreamingResponse`) · SQLite · ReportLab
- **Frontend** — React 18 · Vite · Tailwind CSS · Recharts · Framer Motion (opcional)
- **LLM** — Anthropic Claude Sonnet (`claude-sonnet-4-20250514`). Si no hay
  `ANTHROPIC_API_KEY` disponible, el demo corre 100% con streaming simulado
  (no requiere internet).

## Estructura

```
influencer-verified-demo/
├── backend/
│   ├── main.py                 # FastAPI app — endpoints SSE + PDF + advisor
│   ├── models.py               # Pydantic models
│   ├── mock_data.py            # Caso Camila Serrano precargado
│   ├── pdf_generator.py        # Certificado PDF con ReportLab
│   ├── requirements.txt
│   └── agents/
│       ├── _common.py          # Helpers de streaming (mock + Claude)
│       ├── background_agent.py
│       ├── social_agent.py
│       ├── portfolio_agent.py
│       ├── scheduling_agent.py
│       └── report_agent.py
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx              # Orquestador de pasos + timeline
        ├── api.js               # Fetch + SSE client
        ├── useAgentStream.js    # Hook compartido para consumir SSE
        ├── index.css
        └── components/
            ├── Navbar.jsx
            ├── ProgressBar.jsx
            ├── AgentConsole.jsx
            ├── Timeline.jsx
            ├── Counter.jsx
            ├── Particles.jsx
            ├── StepHeader.jsx
            ├── StepLanding.jsx
            ├── StepRegistration.jsx
            ├── StepBackground.jsx
            ├── StepSocialMedia.jsx
            ├── StepPortfolio.jsx
            ├── StepScheduling.jsx
            ├── StepAdvisor.jsx
            └── StepCertificate.jsx
```

---

## Puesta en marcha

### 1 · Backend

```bash
cd influencer-verified-demo
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt

# opcional — para usar Claude real en vez del streaming simulado
export ANTHROPIC_API_KEY=sk-ant-...

# arrancar API
uvicorn backend.main:app --reload --port 8000
```

Health check: <http://localhost:8000/api/health>

### 2 · Frontend

```bash
cd frontend
npm install
npm run dev
```

Abrir <http://localhost:5173>. Vite proxea `/api` al backend en `:8000`, no
hace falta configurar CORS manualmente.

---

## Flujo de la demo

| # | Paso                            | Agente responsable                 |
|---|---------------------------------|------------------------------------|
| 0 | Landing                         | —                                  |
| 1 | Registro del influencer         | — (input humano, pre-cargado)      |
| 2 | Verificación de antecedentes    | Agente de Antecedentes             |
| 3 | Auditoría de redes sociales     | Agente de Redes Sociales           |
| 4 | Portafolio & referencias        | Agente de Portafolio               |
| 5 | Agendamiento con psicólogo      | Agente de Agendamiento             |
| 6 | Revisión del asesor humano      | Agente de Reporte (consolida)      |
| 7 | Certificado & diagnóstico       | —                                  |

Cada paso abre una conexión SSE a `/api/agents/<name>/stream`. El backend
stream-ea razonamiento línea por línea (token a token) seguido de eventos
`result`/`emails_sent`/`availability` con el payload estructurado que el
frontend usa para pintar métricas, gráficos y tarjetas.

### Endpoints clave

- `GET  /api/case` — datos del caso Camila Serrano
- `POST /api/case/start` — persiste el caso en SQLite
- `GET  /api/agents/{background|social|portfolio|scheduling|report}/stream`
- `POST /api/advisor/decide` — registra aprobación/rechazo
- `GET  /api/certificate.pdf` — descarga certificado (ReportLab)
- `GET  /api/diagnostic/rejection` — caso alternativo de rechazo

---

## Caso ficticio precargado

- **Agencia** — Talent House Colombia (Valentina Ríos)
- **Influencer** — Camila Serrano · 28 · Medellín · Lifestyle / bienestar / moda sostenible
- **Redes** — Instagram @camilaserrano.co (487k) · TikTok @camilaserrano (312k) · YouTube (45.2k)
- **Marcas declaradas** — Natura Colombia · Totto · Grupo Éxito / Carulla
- **Score global** — 89/100 → aprobado

---

## Notas de implementación

- Todos los agentes corren en el backend usando `StreamingResponse` con
  `media_type="text/event-stream"`. El frontend consume con `EventSource`.
- Si `ANTHROPIC_API_KEY` está presente, `agents/_common.py` expone
  `stream_claude()` para ejecutar razonamiento real. Por defecto se usa
  `stream_script()` — determinístico, realista y offline.
- El certificado PDF se genera con ReportLab en `pdf_generator.py`; incluye
  sello, QR (placeholder), score y fechas de vigencia.
- Todos los datos provienen de `backend/mock_data.py`. Modificar ahí para
  adaptar a otro caso.
- Zoom recomendado para demo en vivo: 90%–100% en navegador con pestaña
  maximizada.

---

Demo preparado por **Appdor** para **RealFluencers** · 2026
