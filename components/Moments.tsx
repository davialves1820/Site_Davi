'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { MOMENTS } from '@/lib/data'
import RevealLine from '@/components/RevealLine'

const ANGLES = [-5, 3, -2, 5]

export default function Moments() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [picked, setPicked] = useState<number | null>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.2 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="moments" className="py-16" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container-editorial">
        <h2 className="display text-[--text] mb-12" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
          <RevealLine>Fora da tela,</RevealLine>
          <RevealLine delay={0.12}>
            <span className="display-italic" style={{ color: 'var(--accent)' }}>alguns momentos</span>
          </RevealLine>
        </h2>

        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {MOMENTS.map((m, i) => (
            <button
              key={m.src}
              type="button"
              onClick={() => setPicked(picked === i ? null : i)}
              aria-pressed={picked === i}
              className={`polaroid${visible ? ' in' : ''}${picked === i ? ' picked' : ''}`}
              style={{ '--angle': `${ANGLES[i % ANGLES.length]}deg`, '--delay': `${i * 0.12}s` } as React.CSSProperties}
            >
              <span className="relative block overflow-hidden" style={{ aspectRatio: '3 / 4' }}>
                <Image src={m.src} alt={m.title} fill sizes="(max-width: 1024px) 50vw, 260px" style={{ objectFit: 'cover' }} />
              </span>
              <span className="display-italic block mt-3" style={{ fontSize: '1rem' }}>{m.title}</span>
              <span className="mono block mt-1" style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{m.meta}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
