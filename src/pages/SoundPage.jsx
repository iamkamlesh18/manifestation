import { useState } from "react";
import { ArrowDown, ArrowRight, Headphones, Heart, Leaf, Moon, Sparkles, Waves } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { useSoundscape } from "../context/Soundscape.jsx";
import { intentions, soundscapes } from "../data/journey.js";

const icons = [Waves, Leaf, Heart, Sparkles, Moon, Headphones];

export default function SoundPage() {
  const { data, actions } = useAppData();
  const sound = useSoundscape();
  const navigate = useNavigate();
  const [intentionId, setIntentionId] = useState(data.activeJourney?.intentionId ?? data.settings.theme ?? "money");

  function chooseSoundscape(id) {
    void sound.selectScene(id);
    actions.updateSettings({ soundscape: id });
    if (data.activeJourney) actions.updateJourney({ soundscape: id });
  }

  function chooseIntention(id) {
    setIntentionId(id);
    actions.updateSettings({ theme: id });
    if (data.activeJourney) actions.updateJourney({ intentionId: id });
    else actions.beginJourney({ intentionId: id, soundscape: sound.scene });
  }

  async function beginPractice() {
    if (!data.activeJourney) actions.beginJourney({ intentionId, soundscape: sound.scene });
    else actions.updateJourney({ intentionId, soundscape: sound.scene });
    await sound.play(sound.scene);
    navigate("/practice");
  }

  return (
    <>
      <PageHeading
        eyebrow="A PRACTICE OF INTENTION · 01"
        title={<>Begin with a<br /><em>feeling.</em></>}
        subtitle="Choose the sound that brings you inward. Welcome what you desire. Let your words, vision, and gratitude bring it close."
        action={<span className="heading-stamp"><Sparkles size={15} /> SOUND · FOCUS</span>}
      />

      <section className="arrival-grid">
        <div className="arrival-copy">
          <div className="eyebrow">01 / SETTLE INTO SOUND</div>
          <h2>Let the sound<br />lead you inward.</h2>
          <p>Choose soulful tones, the hush of the ocean, or a dawn chorus among the trees. Your sound begins with your tap and stays with you throughout the practice.</p>
        </div>
        <div className="soundscape-grid">
          {soundscapes.map((scene, index) => {
            const SceneIcon = [Sparkles, Waves, Leaf][index];
            return (
              <button key={scene.id} type="button" className={`soundscape-card ${sound.scene === scene.id ? "selected" : ""} scene-${scene.id}`} onClick={() => chooseSoundscape(scene.id)} aria-pressed={sound.scene === scene.id}>
                <span className="soundscape-symbol" aria-hidden="true"><SceneIcon size={22} strokeWidth={1.4} /></span>
                <span className="soundscape-name">{scene.label}</span>
                <span className="soundscape-note">{scene.detail}</span>
                {sound.scene === scene.id && <span className="soundscape-selected">YOUR SOUND</span>}
              </button>
            );
          })}
        </div>
      </section>

      {sound.error && <p className="audio-error-inline" role="status">{sound.error}</p>}

      <section className="intention-picker">
        <div className="intention-picker-heading">
          <div><div className="eyebrow">02 / NAME WHAT YOU WELCOME</div><h2>Choose your focus.</h2></div>
          <span className="soft-label">A COMPLETE PRACTICE FOR EVERY FOCUS</span>
        </div>
        <div className="intention-choice-grid">
          {intentions.map((item, index) => {
            const Icon = icons[index];
            return (
              <button key={item.id} type="button" className={`intention-choice ${intentionId === item.id ? "selected" : ""}`} onClick={() => chooseIntention(item.id)} aria-pressed={intentionId === item.id}>
                <span className="intention-choice-icon"><Icon size={18} strokeWidth={1.5} /></span>
                <span className="intention-choice-title">{item.label}</span>
                <span className="intention-choice-note">{item.detail}</span>
                <span className="intention-index">{item.symbol}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="arrival-footer">
        <div className="arrival-privacy"><span className="status-dot" /> YOUR PRACTICE STAYS IN THIS BROWSER</div>
        <button className="button button-dark begin-journey-button" type="button" onClick={beginPractice}>
          Begin my practice <ArrowRight size={16} />
        </button>
      </section>

      <div className="scroll-cue" aria-hidden="true"><ArrowDown size={13} /> A MOMENT FOR YOU</div>
    </>
  );
}
