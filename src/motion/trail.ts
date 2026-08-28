export type Point = { x: number; y: number }

export type TrailParticle = Point & {
  vx: number
  vy: number
}

export type FloaterParticle = TrailParticle & {
  phase: number
}

export type FloatBounds = {
  width: number
  height: number
  padding: number
}

export function createTrailState(count: number, origin: Point): TrailParticle[] {
  return Array.from({ length: count }, () => ({ ...origin, vx: 0, vy: 0 }))
}

export function stepTrail(
  state: TrailParticle[],
  target: Point,
  deltaSeconds: number,
): TrailParticle[] {
  const dt = Math.min(Math.max(deltaSeconds, 0), 1 / 30)
  const stiffness = 88
  const damping = 14
  const next: TrailParticle[] = []

  for (let index = 0; index < state.length; index += 1) {
    const particle = state[index]
    const leader = index === 0 ? target : next[index - 1]
    const vx = (particle.vx + (leader.x - particle.x) * stiffness * dt) * Math.exp(-damping * dt)
    const vy = (particle.vy + (leader.y - particle.y) * stiffness * dt) * Math.exp(-damping * dt)

    next.push({
      x: particle.x + vx * dt,
      y: particle.y + vy * dt,
      vx,
      vy,
    })
  }

  return next
}

export function stepFloater(
  particle: FloaterParticle,
  bounds: FloatBounds,
  deltaSeconds: number,
  elapsedSeconds: number,
): FloaterParticle {
  const dt = Math.min(Math.max(deltaSeconds, 0), 1 / 20)
  const driftX = Math.sin(elapsedSeconds * 0.72 + particle.phase) * 7
  const driftY = Math.cos(elapsedSeconds * 0.58 + particle.phase * 1.37) * 6
  let vx = particle.vx + driftX * dt
  let vy = particle.vy + driftY * dt
  let x = particle.x + vx * dt
  let y = particle.y + vy * dt
  const min = bounds.padding
  const maxX = Math.max(min, bounds.width - bounds.padding)
  const maxY = Math.max(min, bounds.height - bounds.padding)

  if (x < min || x > maxX) {
    x = Math.min(maxX, Math.max(min, x))
    vx = -Math.sign(vx || 1) * Math.max(Math.abs(vx), 8)
  }

  if (y < min || y > maxY) {
    y = Math.min(maxY, Math.max(min, y))
    vy = -Math.sign(vy || 1) * Math.max(Math.abs(vy), 8)
  }

  return { x, y, vx, vy, phase: particle.phase }
}
