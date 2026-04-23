import { useEffect, useRef, useState } from 'react'
import { streamAgent } from './api'

// Shared hook that wires an agent SSE endpoint into React state.
// onEvent(data) gives step-specific handlers access to typed payloads.
export default function useAgentStream(path, { enabled = true, onEvent } = {}) {
  const [text, setText] = useState('')
  const [active, setActive] = useState(false)
  const [done, setDone] = useState(false)
  const [result, setResult] = useState(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    setText('')
    setActive(true)
    setDone(false)
    setResult(null)

    const close = streamAgent(path, {
      token: (d) => setText((t) => t + (d.text || '')),
      result: (d) => setResult(d.payload),
      any: (d) => {
        if (d.type !== 'token') onEvent?.(d)
      },
      closed: () => {
        setActive(false)
        setDone(true)
      },
    })
    closeRef.current = close
    return () => close()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, enabled])

  return { text, active, done, result }
}
