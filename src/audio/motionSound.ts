export type MotionSoundCue = {
  frequency: number
  gain: number
  duration: number
}

export function getMotionSoundCue(
  speed: number,
  nowSeconds: number,
  lastPlayedSeconds: number,
): MotionSoundCue | null {
  if (speed < 90 || nowSeconds - lastPlayedSeconds < 0.09) return null

  const energy = Math.min(1, Math.max(0, (speed - 90) / 700))
  return {
    frequency: 165 + energy * 520,
    gain: 0.012 + energy * 0.045,
    duration: 0.055 + energy * 0.045,
  }
}

export function playMotionCue(
  context: AudioContext,
  cue: MotionSoundCue,
  pan = 0,
) {
  const start = context.currentTime
  const end = start + cue.duration
  const oscillator = context.createOscillator()
  const envelope = context.createGain()
  const panner = context.createStereoPanner()

  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(cue.frequency, start)
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, cue.frequency * 0.58), end)
  envelope.gain.setValueAtTime(0.0001, start)
  envelope.gain.exponentialRampToValueAtTime(cue.gain, start + 0.008)
  envelope.gain.exponentialRampToValueAtTime(0.0001, end)
  panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), start)

  oscillator.connect(envelope)
  envelope.connect(panner)
  panner.connect(context.destination)
  oscillator.start(start)
  oscillator.stop(end + 0.01)
}
