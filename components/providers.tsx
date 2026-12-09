"use client";

import { createContext, useContext, useEffect } from "react";
import { SoundProvider, useSound } from "@bruceblay/materia-ui";
import { getMusicPlayer } from "@/lib/music-player";
import {
  MUSIC_KEY,
  MUSIC_VOLUME_KEY,
  SFX_VOLUME_KEY,
  SOUND_KEY,
} from "@/lib/themes";
import { useStored } from "@/lib/use-stored";
import { CursorSounds } from "@/components/cursor-sounds";

type Music = {
  enabled: boolean;
  setEnabled: (on: boolean) => void;
  volume: number;
  setVolume: (volume: number) => void;
};

const MusicContext = createContext<Music | null>(null);

export function useMusic() {
  const music = useContext(MusicContext);
  if (!music) throw new Error("useMusic needs <Providers>");
  return music;
}

export function useSfxVolume() {
  const [stored, setStored] = useStored<string>(SFX_VOLUME_KEY, "40");
  const { setVolume } = useSound();
  return [
    Number(stored) / 100,
    (v: number) => {
      setStored(String(Math.round(v * 100)));
      setVolume(v);
    },
  ] as const;
}

function SfxVolumeSync() {
  const [volume] = useSfxVolume();
  const { setVolume } = useSound();
  useEffect(() => setVolume(volume), [volume, setVolume]);
  return null;
}

// Menu sounds start on; music waits for an explicit choice.
export function Providers({ children }: { children: React.ReactNode }) {
  const [sfx, setSfx] = useStored<"on" | "off">(SOUND_KEY, "on");
  const [music, setMusic] = useStored<"on" | "off">(MUSIC_KEY, "off");
  const [musicVolume, setMusicVolume] = useStored<string>(
    MUSIC_VOLUME_KEY,
    "40",
  );

  useEffect(() => {
    const player = getMusicPlayer();
    if (music === "on") player?.start();
    else player?.stop();
  }, [music]);

  useEffect(() => {
    getMusicPlayer()?.setVolume(Number(musicVolume) / 100);
  }, [musicVolume]);

  const value: Music = {
    enabled: music === "on",
    setEnabled: (on) => setMusic(on ? "on" : "off"),
    volume: Number(musicVolume) / 100,
    setVolume: (v) => setMusicVolume(String(Math.round(v * 100))),
  };

  return (
    <SoundProvider
      enabled={sfx === "on"}
      onEnabledChange={(on) => setSfx(on ? "on" : "off")}
      autoCursorSound={false}
    >
      <SfxVolumeSync />
      <CursorSounds />
      <MusicContext value={value}>{children}</MusicContext>
    </SoundProvider>
  );
}
