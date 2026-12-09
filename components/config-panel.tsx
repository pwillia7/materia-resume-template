'use client'

import { RadioGroup, RadioGroupItem, Slider, Switch, useSound } from '@bruceblay/materia-ui'
import { useMusic, useSfxVolume } from '@/components/providers'
import { THEMES, THEME_KEY, type ThemeId } from '@/lib/themes'
import { useStored } from '@/lib/use-stored'

function applyTheme(id: ThemeId) {
  const root = document.documentElement
  if (id === 'classic') delete root.dataset.makoTheme
  else root.dataset.makoTheme = id
}

export function ConfigPanel() {
  const sfx = useSound()
  const [sfxVolume, setSfxVolume] = useSfxVolume()
  const music = useMusic()
  const [theme, setTheme] = useStored<ThemeId>(THEME_KEY, 'classic')

  return (
    <div className="config-grid">
      <section aria-labelledby="window-color" className="config-row">
        <h2 id="window-color" className="mako-label">
          Window color
        </h2>
        <RadioGroup
          aria-label="Window color"
          value={theme}
          onValueChange={(value) => {
            const id = value as ThemeId
            setTheme(id)
            applyTheme(id)
          }}
          className="theme-options"
        >
          {THEMES.map((t) => (
            <RadioGroupItem key={t.id} value={t.id}>
              <span className="theme-swatch" data-swatch={t.id} aria-hidden="true" />
              {t.label}
            </RadioGroupItem>
          ))}
        </RadioGroup>
      </section>

      <section aria-labelledby="music" className="config-row">
        <h2 id="music" className="mako-label">
          Music
        </h2>
        <div className="config-controls">
          <Switch aria-label="Music" checked={music.enabled} onCheckedChange={music.setEnabled} offLabel="Off" onLabel="On" />
          <Slider
            aria-label="Music volume"
            min={0}
            max={100}
            step={5}
            value={Math.round(music.volume * 100)}
            onValueChange={(v) => music.setVolume(v / 100)}
            minLabel="Quiet"
            maxLabel="Loud"
            disabled={!music.enabled}
          />
        </div>
      </section>

      <section aria-labelledby="sound" className="config-row">
        <h2 id="sound" className="mako-label">
          Sound effects
        </h2>
        <div className="config-controls">
          <Switch aria-label="Sound effects" checked={sfx.enabled} onCheckedChange={sfx.setEnabled} offLabel="Off" onLabel="On" />
          <Slider
            aria-label="Sound effects volume"
            min={0}
            max={100}
            step={5}
            value={Math.round(sfxVolume * 100)}
            onValueChange={(v) => {
              setSfxVolume(v / 100)
              sfx.play('cursor')
            }}
            minLabel="Quiet"
            maxLabel="Loud"
            disabled={!sfx.enabled}
          />
        </div>
      </section>
    </div>
  )
}
