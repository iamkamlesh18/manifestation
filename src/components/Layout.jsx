import { Headphones, Pause, Play, ShieldCheck, Sprout, Volume2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppData } from "../context/AppData.jsx";
import { useSoundscape } from "../context/Soundscape.jsx";

export function Header() {
  const { playing, scene, stop, play, volume, setVolume, error } = useSoundscape();

  return (
    <header className="topbar">
      <Link className="wordmark" to="/" aria-label="Manifest home">
        <span className="wordmark-icon"><Sprout size={19} /></span>
        manifest<span className="wordmark-period">.</span>
      </Link>
      <div className="topbar-right">
        <div className="global-sound">
          <Headphones size={15} aria-hidden="true" />
          <button type="button" className="sound-toggle" onClick={() => playing ? void stop() : void play(scene)} aria-label={playing ? "Pause soundscape" : "Play soundscape"}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <label className="global-volume"><Volume2 size={14} /><span className="sr-only">Sound volume</span><input type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></label>
        </div>
        <span className="privacy-chip"><ShieldCheck size={15} /> PRIVATE TO THIS BROWSER</span>
      </div>
      {error && <span className="audio-error" role="status">{error}</span>}
    </header>
  );
}

export function NoticeBanner() {
  const { storageError, actions } = useAppData();
  return storageError ? (
    <div className="storage-notice" role="alert">
      {storageError}
      <button type="button" onClick={actions.dismissStorageError}>Close message</button>
    </div>
  ) : null;
}

export function PageHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="page-heading journey-page-heading" id="top">
      <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      {action}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <span>manifest<span className="wordmark-period">.</span> <span className="footer-note">Words · Vision · Vibration · Gratitude</span></span>
      <span className="footer-disclaimer">A practice of intentional becoming.</span>
    </footer>
  );
}
