// Swap the track by replacing public/music/theme.wav (or point this at another file).
export const MUSIC_SRC = '/music/theme.wav'

class MusicPlayer {
  private audio: HTMLAudioElement | null = null
  private volume = 0.4
  private wanted = false

  private ensure() {
    if (!this.audio) {
      // preload='none' keeps the track off the network until someone turns music on.
      this.audio = new Audio()
      this.audio.preload = 'none'
      this.audio.loop = true
      this.audio.src = MUSIC_SRC
      this.audio.volume = this.volume
    }
    return this.audio
  }

  // A saved "on" preference can't autoplay; the first gesture on the page starts it.
  private retryOnGesture = () => {
    window.removeEventListener('pointerdown', this.retryOnGesture)
    window.removeEventListener('keydown', this.retryOnGesture)
    if (this.wanted) this.ensure().play().catch(() => {})
  }

  start() {
    this.wanted = true
    this.ensure()
      .play()
      .catch(() => {
        window.addEventListener('pointerdown', this.retryOnGesture)
        window.addEventListener('keydown', this.retryOnGesture)
      })
  }

  stop() {
    this.wanted = false
    window.removeEventListener('pointerdown', this.retryOnGesture)
    window.removeEventListener('keydown', this.retryOnGesture)
    this.audio?.pause()
  }

  setVolume(volume: number) {
    this.volume = volume
    if (this.audio) this.audio.volume = volume
  }
}

let player: MusicPlayer | null = null

export function getMusicPlayer() {
  if (typeof window === 'undefined') return null
  player ??= new MusicPlayer()
  return player
}
