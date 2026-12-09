import type { MateriaKind } from '@/lib/types'

export function Orb({ kind, dim = false }: { kind: MateriaKind; dim?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mako-materia-orb mako-materia-orb--${kind}${dim ? ' orb-dim' : ''}`}
    />
  )
}

export function OrbStars({ kind, level, max = 5 }: { kind: MateriaKind; level: number; max?: number }) {
  return (
    <span className="orb-stars" role="img" aria-label={`Level ${level} of ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <Orb key={i} kind={kind} dim={i >= level} />
      ))}
    </span>
  )
}
