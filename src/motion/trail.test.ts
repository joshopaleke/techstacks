import { describe, expect, it } from 'vitest'
import { createTrailState, stepFloater, stepTrail } from './trail'

describe('cursor trail physics', () => {
  it('moves each tag toward the point in front of it while preserving order', () => {
    const state = createTrailState(3, { x: 0, y: 0 })

    const next = stepTrail(state, { x: 120, y: 80 }, 1 / 60)

    expect(next[0].x).toBeGreaterThan(next[1].x)
    expect(next[1].x).toBeGreaterThan(next[2].x)
    expect(next[0].y).toBeGreaterThan(next[1].y)
    expect(next[1].y).toBeGreaterThan(next[2].y)
  })
})

describe('mobile tag motion', () => {
  it('keeps a drifting tag inside its viewport and reflects its velocity at an edge', () => {
    const next = stepFloater(
      { x: 98, y: 40, vx: 50, vy: 0, phase: 0 },
      { width: 100, height: 80, padding: 8 },
      1 / 10,
      0,
    )

    expect(next.x).toBeLessThanOrEqual(92)
    expect(next.vx).toBeLessThan(0)
  })
})
