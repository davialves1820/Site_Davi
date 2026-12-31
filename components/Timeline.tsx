'use client'
import { ReactNode, useEffect, useRef } from 'react'

// Linha lateral que vai sendo preenchida conforme a lista passa pela tela
export default function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => {
      const el = ref.current
      if (!el || !fillRef.current) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height))
      fillRef.current.style.transform = `scaleY(${p})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div ref={ref} className="relative pl-6">
      <div aria-hidden className="absolute left-0 top-0 bottom-0 w-px" style={{ background: 'var(--border)' }}>
        <div ref={fillRef} className="h-full w-full" style={{ background: 'var(--accent)', transformOrigin: 'top', transform: 'scaleY(0)' }} />
      </div>
      {children}
    </div>
  )
}
