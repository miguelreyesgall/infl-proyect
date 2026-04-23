import { useEffect, useRef, useState } from 'react'

export default function Counter({ value = 0, duration = 1200, suffix = '', decimals = 0, className = '' }) {
  const [n, setN] = useState(0)
  const startRef = useRef(null)
  useEffect(() => {
    let raf
    startRef.current = null
    const tick = (t) => {
      if (!startRef.current) startRef.current = t
      const p = Math.min(1, (t - startRef.current) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, duration])

  const formatted =
    decimals > 0
      ? n.toFixed(decimals)
      : Math.round(n).toLocaleString('es-CO')
  return <span className={className}>{formatted}{suffix}</span>
}
