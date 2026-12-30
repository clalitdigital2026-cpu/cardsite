import { memo, useEffect, useState } from 'react'
import { LOGO } from '../lib/logo'

const PARTS = ['body', 'eyes', 'mouth', 'browL', 'browR'] as const

export const Logo = memo(function Logo({ blinkKey, className }: { blinkKey?: string; className?: string }) {
  const [blink, setBlink] = useState(false)
  useEffect(() => {
    if (!blinkKey) return
    setBlink(true)
    const t = setTimeout(() => setBlink(false), 300)
    return () => clearTimeout(t)
  }, [blinkKey])

  return (
    <svg viewBox="30 40 1720 820" className={`logo ${className ?? ''}`} data-blink={blink} role="img" aria-label="In Your Face">
      {PARTS.map((part) => (
        <g key={part} className={`logo-${part}`}>
          {LOGO.layers.filter((l) => l.part === part).map((l, i) => <path key={i} d={l.d} fill={l.fill} />)}
        </g>
      ))}
      <path d={LOGO.word} fill="#171717" />
    </svg>
  )
})
