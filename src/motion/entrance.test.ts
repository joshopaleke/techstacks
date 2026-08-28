import { describe, expect, it } from 'vitest'
import { createDropParticle, stepDropParticle } from './entrance'

describe('tag entrance fall', () => {
  it('starts each tag above the viewport with a staggered delay', () => {
    const first = createDropParticle({ x: 320, y: 500 }, 0)
    const third = createDropParticle({ x: 420, y: 600 }, 2)

    expect(first.y).toBeLessThan(0)
    expect(third.y).toBeLessThan(first.y)
    expect(third.delay).toBeGreaterThan(first.delay)
  })

  it('falls, overshoots, and settles on its target', () => {
    const target = { x: 360, y: 520 }
    let particle = createDropParticle(target, 0)
    let elapsed = 0
    let overshot = false

    for (let frame = 0; frame < 360; frame += 1) {
      elapsed += 1 / 60
      particle = stepDropParticle(particle, target, 1 / 60, elapsed)
      if (particle.y > target.y) overshot = true
    }

    expect(overshot).toBe(true)
    expect(particle.x).toBeCloseTo(target.x, 1)
    expect(particle.y).toBeCloseTo(target.y, 1)
  })
})
