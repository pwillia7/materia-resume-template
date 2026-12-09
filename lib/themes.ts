export const THEMES = [
  { id: 'classic', label: 'Classic Blue' },
  { id: 'mako', label: 'Mako Green' },
  { id: 'crimson', label: 'Crimson' },
  { id: 'amethyst', label: 'Amethyst' },
  { id: 'midnight', label: 'Midnight' },
  { id: 'gold', label: 'Gold' },
] as const

export type ThemeId = (typeof THEMES)[number]['id']

export const THEME_KEY = 'mako-theme'
export const SOUND_KEY = 'mako-sound'

// Runs in <head> before paint so a saved window color never flashes the default.
export const themeBootScript = `try{var t=localStorage.getItem('${THEME_KEY}');if(t&&t!=='classic')document.documentElement.dataset.makoTheme=t}catch(e){}`
export const MUSIC_KEY = 'mako-music'
export const MUSIC_VOLUME_KEY = 'mako-music-volume'
export const SFX_VOLUME_KEY = 'mako-sfx-volume'
