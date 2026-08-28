import type { Point } from './trail'

export type DropParticle = Point & {
  vx: number
  vy: number
  delay: number
}

export function createDropParticle(target: Point, index: number): DropParticle {
  return {
    x: target.x + Math.sin(index * 2.17) * 72,
    y: -110 - index * 34,
    vx: 0,
    vy: 0,
    delay: index * 0.045,
  }
}

export function stepDropParticle(
  particle: DropParticle,
  target: Point,
  deltaSeconds: number,
  elapsedSeconds: number,
): DropParticle {
  if (elapsedSeconds < particle.delay) return particle

  const dt = Math.min(Math.max(deltaSeconds, 0), 1 / 30)
  const damping = Math.exp(-7.2 * dt)
  const vx = (particle.vx + (target.x - particle.x) * 30 * dt) * damping
  const vy = (particle.vy + (target.y - particle.y) * 42 * dt) * damping

  return {
    ...particle,
    x: particle.x + vx * dt,
    y: particle.y + vy * dt,
    vx,
    vy,
  }
}
