import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createSoundscape } from "../utils/soundscape.js";
import { useAppData } from "./AppData.jsx";

const SoundscapeContext = createContext(null);

export function SoundscapeProvider({ children }) {
  const { data } = useAppData();
  const player = useRef(null);
  const [scene, setScene] = useState(() => data.activeJourney?.soundscape ?? data.settings.soundscape ?? "resonance");
  const [playing, setPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.55);
  const [error, setError] = useState("");

  const stop = useCallback(async () => {
    const active = player.current;
    player.current = null;
    setPlaying(false);
    if (active) await active.stop();
  }, []);

  const play = useCallback(async (nextScene = scene) => {
    if (player.current) await stop();
    setScene(nextScene);
    setError("");
    try {
      const active = await createSoundscape(nextScene, volume);
      player.current = active;
      setPlaying(true);
    } catch (playError) {
      console.error("Could not start the selected soundscape.", playError);
      setError("Audio playback is unavailable in this browser. You can continue with the guided practice.");
      setPlaying(false);
    }
  }, [scene, stop, volume]);

  const selectScene = useCallback(async (nextScene) => {
    setScene(nextScene);
    if (player.current) await play(nextScene);
  }, [play]);

  const setVolume = useCallback((nextVolume) => {
    const safeVolume = Math.max(0, Math.min(1, nextVolume));
    setVolumeState(safeVolume);
    player.current?.setVolume(safeVolume);
  }, []);

  useEffect(() => () => {
    if (player.current) void player.current.stop();
  }, []);

  const value = useMemo(() => ({
    scene,
    playing,
    volume,
    error,
    play,
    stop,
    selectScene,
    setVolume,
  }), [error, play, playing, scene, selectScene, setVolume, stop, volume]);

  return <SoundscapeContext.Provider value={value}>{children}</SoundscapeContext.Provider>;
}

export function useSoundscape() {
  const context = useContext(SoundscapeContext);
  if (!context) throw new Error("useSoundscape must be used within SoundscapeProvider.");
  return context;
}
