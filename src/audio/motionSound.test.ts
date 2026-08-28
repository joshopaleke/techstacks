import { describe, expect, it } from 'vitest'
import { getMotionSoundCue, playMotionCue } from './motionSound'

describe('motion sound mapping', () => {
  it('stays silent below the motion threshold', () => {
    expect(getMotionSoundCue(30, 1, 0)).toBeNull()
  })

  it('maps faster snake movement to a brighter, louder cue', () => {
    const slow = getMotionSoundCue(180, 1, 0)
    const fast = getMotionSoundCue(700, 1, 0)

    expect(fast?.frequency).toBeGreaterThan(slow?.frequency ?? 0)
    expect(fast?.gain).toBeGreaterThan(slow?.gain ?? 0)
  })

  it('rate-limits repeated movement sounds', () => {
    expect(getMotionSoundCue(500, 1.04, 1)).toBeNull()
    expect(getMotionSoundCue(500, 1.12, 1)).not.toBeNull()
  })

  it('schedules a short descending tone with stereo position', () => {
    const events: string[] = []
    const parameter = {
      setValueAtTime: (value: number) => events.push(`set:${value}`),
      exponentialRampToValueAtTime: (value: number) => events.push(`ramp:${value}`),
    }
    const context = {
      currentTime: 2,
      destination: {},
      createOscillator: () => ({
        type: 'sine',
        frequency: parameter,
        connect: () => events.push('oscillator:connect'),
        start: () => events.push('oscillator:start'),
        stop: () => events.push('oscillator:stop'),
      }),
      createGain: () => ({
        gain: parameter,
        connect: () => events.push('gain:connect'),
      }),
      createStereoPanner: () => ({
        pan: parameter,
        connect: () => events.push('panner:connect'),
      }),
    }

    playMotionCue(
      context as unknown as AudioContext,
      { frequency: 420, gain: 0.04, duration: 0.08 },
      0.5,
    )

    expect(events).toContain('oscillator:start')
    expect(events).toContain('oscillator:stop')
    expect(events).toContain('set:0.5')
    expect(events).toContain('ramp:0.0001')
  })
})
