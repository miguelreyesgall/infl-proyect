// Thin API client. All calls go through the Vite proxy → FastAPI :8000.

export async function fetchCase() {
  const r = await fetch('/api/case')
  return r.json()
}

export async function startCase() {
  const r = await fetch('/api/case/start', { method: 'POST' })
  return r.json()
}

export async function submitDecision(caseId, decision) {
  const r = await fetch('/api/advisor/decide', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ case_id: caseId, decision }),
  })
  return r.json()
}

export async function fetchRejectionDiagnostic() {
  const r = await fetch('/api/diagnostic/rejection')
  return r.json()
}

export const certificateUrl = '/api/certificate.pdf'

// ============================================================
// streamAgent
// Opens an SSE connection to a given agent endpoint and invokes
// handlers for each event type emitted by the backend.
// Returns a function that closes the stream.
// ============================================================
export function streamAgent(path, handlers = {}) {
  const es = new EventSource(path)
  es.onmessage = (ev) => {
    try {
      const data = JSON.parse(ev.data)
      const fn = handlers[data.type]
      if (fn) fn(data)
      if (handlers.any) handlers.any(data)
      if (data.type === 'end') {
        es.close()
        handlers.closed && handlers.closed()
      }
    } catch (e) {
      console.error('SSE parse error', e, ev.data)
    }
  }
  es.onerror = () => {
    es.close()
    handlers.closed && handlers.closed()
  }
  return () => es.close()
}
