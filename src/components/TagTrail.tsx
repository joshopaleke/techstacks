import { useEffect, useRef } from 'react'
import { stepFloater, stepTrail, type FloaterParticle, type TrailParticle } from '../motion/trail'

type Tag = {
  label: string
  background: string
  foreground: string
  x: number
  y: number
}

const tags: Tag[] = [
  { label: 'Claude', background: '#e0db96', foreground: '#484301', x: 0.316, y: 0.474 },
  { label: 'AI thinking', background: '#96c6e0', foreground: '#023855', x: 0.288, y: 0.525 },
  { label: 'Design', background: '#1d1ec2', foreground: '#dbdcff', x: 0.28, y: 0.572 },
  { label: 'AI thinking', background: '#e0db96', foreground: '#565103', x: 0.267, y: 0.601 },
  { label: 'Interaction', background: '#eec275', foreground: '#6f4907', x: 0.257, y: 0.661 },
  { label: 'Design Engineer', background: '#c2781d', foreground: '#ffdeb6', x: 0.254, y: 0.707 },
  { label: 'Animation', background: '#ac4f9c', foreground: '#ffe5fa', x: 0.278, y: 0.76 },
  { label: 'Animation', background: '#b4c754', foreground: '#445004', x: 0.327, y: 0.813 },
  { label: 'Website design', background: '#000000', foreground: '#ffffff', x: 0.404, y: 0.839 },
  { label: 'AI thinking', background: '#96c6e0', foreground: '#023855', x: 0.424, y: 0.793 },
  { label: 'Antigravity', background: '#7584ee', foreground: '#001295', x: 0.486, y: 0.849 },
  { label: 'Cursor', background: '#000000', foreground: '#ffffff', x: 0.522, y: 0.818 },
  { label: 'Figma Make', background: '#ac4f9c', foreground: '#ffffff', x: 0.556, y: 0.777 },
  { label: 'AI thinking', background: '#96c6e0', foreground: '#023855', x: 0.582, y: 0.741 },
  { label: 'Prompting', background: '#adffc6', foreground: '#005d1c', x: 0.588, y: 0.696 },
]

function placeTag(element: HTMLDivElement | null, x: number, y: number, rotation: number) {
  if (!element) return
  element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${rotation}deg)`
}

export function TagTrail() {
  const layerRef = useRef<HTMLDivElement>(null)
  const tagRefs = useRef<Array<HTMLDivElement | null>>([])

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktopPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 700px)')
    let animationFrame = 0
    let lastTime = performance.now()
    let elapsed = 0
    let particles: TrailParticle[] = []
    let floaters: FloaterParticle[] = []
    let target = { x: 0, y: 0 }
    let hasPointer = false

    const seedPositions = () => {
      const bounds = layer.getBoundingClientRect()
      particles = tags.map((tag) => ({ x: tag.x * bounds.width, y: tag.y * bounds.height, vx: 0, vy: 0 }))
      floaters = tags.map((tag, index) => ({
        x: tag.x * bounds.width,
        y: tag.y * bounds.height,
        vx: 12 + (index % 4) * 3.5,
        vy: (index % 2 === 0 ? 1 : -1) * (9 + (index % 5) * 2.2),
        phase: index * 0.83,
      }))
      particles.forEach((particle, index) => placeTag(tagRefs.current[index], particle.x, particle.y, 0))
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!desktopPointer.matches) return
      const bounds = layer.getBoundingClientRect()
      target = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      hasPointer = true
    }

    const animate = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 1 / 30)
      lastTime = time
      elapsed += delta
      const bounds = layer.getBoundingClientRect()

      if (desktopPointer.matches) {
        if (hasPointer) particles = stepTrail(particles, target, delta)
        particles.forEach((particle, index) => {
          const velocity = Math.hypot(particle.vx, particle.vy)
          const rotation = Math.max(-7, Math.min(7, particle.vx * 0.025))
          placeTag(tagRefs.current[index], particle.x, particle.y, rotation)
          const element = tagRefs.current[index]
          if (element) element.style.setProperty('--lift', `${Math.min(1, velocity / 450)}`)
        })
      } else {
        floaters = floaters.map((particle, index) => {
          const element = tagRefs.current[index]
          const halfWidth = (element?.offsetWidth ?? 110) / 2
          const halfHeight = (element?.offsetHeight ?? 44) / 2
          const next = stepFloater(
            particle,
            { width: bounds.width, height: bounds.height, padding: Math.max(halfWidth, halfHeight) + 8 },
            delta,
            elapsed,
          )
          placeTag(element, next.x, next.y, Math.sin(elapsed * 0.5 + next.phase) * 4)
          return next
        })
      }

      animationFrame = requestAnimationFrame(animate)
    }

    seedPositions()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', seedPositions)
    if (!reducedMotion) animationFrame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', seedPositions)
    }
  }, [])

  return (
    <div className="tag-layer" ref={layerRef} aria-hidden="true">
      {tags.map((tag, index) => (
        <div
          className="trail-tag"
          data-testid="trail-tag"
          key={`${tag.label}-${index}`}
          ref={(element) => {
            tagRefs.current[index] = element
          }}
          style={{
            '--tag-background': tag.background,
            '--tag-foreground': tag.foreground,
            '--delay': `${index * 28}ms`,
          } as React.CSSProperties}
        >
          {tag.label}
        </div>
      ))}
    </div>
  )
}
