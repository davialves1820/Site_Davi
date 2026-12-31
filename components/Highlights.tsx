'use client'
import { useEffect, useRef, useState } from 'react'
import { HIGHLIGHTS } from '@/lib/data'

const DURATION = 1400

export default function Highlights() {
  const ref = useRef<HTMLDListElement>(null)
  // 0 → 1; começa em 1 para o número certo aparecer mesmo sem JavaScript
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setProgress(0)
    let raf = 0
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / DURATION))
        setProgress(1 - Math.pow(1 - t, 3))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => { obs.disconnect(); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="container-editorial pt-24" style={{ position: 'relative', zIndex: 1 }}>
      <dl ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-10 m-0">
        {HIGHLIGHTS.map(h => (
          <div key={h.label} className="flex flex-col-reverse justify-end">
            <dt className="label mt-3">{h.label}</dt>
            <dd className="display-italic m-0" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'var(--accent)' }}>
              {Math.round(h.value * progress)}{h.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
