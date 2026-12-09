'use client'

import { Switch, useSound } from '@bruceblay/materia-ui'
import { useMusic } from '@/components/providers'

export function AudioToggles() {
  const music = useMusic()
  const sfx = useSound()

  return (
    <div className="audio-toggles">
      <div className="audio-row">
        <span className="mako-label" aria-hidden="true">
          Music
        </span>
        <Switch aria-label="Music" checked={music.enabled} onCheckedChange={music.setEnabled} offLabel="Off" onLabel="On" />
      </div>
      <div className="audio-row">
        <span className="mako-label" aria-hidden="true">
          Sound
        </span>
        <Switch aria-label="Sound effects" checked={sfx.enabled} onCheckedChange={sfx.setEnabled} offLabel="Off" onLabel="On" />
      </div>
    </div>
  )
}
