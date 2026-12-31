'use client'
import { useEffect, useState } from 'react'

export default function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setIndex(i => (i + 1) % words.length), 2400)
    return () => clearInterval(timer)
  }, [words.length])

  // a key reinicia a animação a cada troca
  return <span key={index} className="rotating-word">{words[index]}</span>
}
