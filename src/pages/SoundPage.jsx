import { useState } from "react";
import { ArrowRight, Headphones, Heart, Leaf, Moon, Waves } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { useSoundscape } from "../context/Soundscape.jsx";
import { intentions, soundscapes } from "../data/journey.js";

const icons = [Waves, Leaf, Heart, ArrowRight, Moon, Headphones];

export default function SoundPage() {
  const { data, actions } = useAppData();
  const sound = useSoundscape();
  const navigate = useNavigate();
  const [intentionId, setIntentionId] = useState(data.activeJourney?.intentionId ?? "money");
  const [intentionStatement, setIntentionStatement] = useState(data.activeJourney?.intentionStatement ?? "");

  function chooseSoundscape(id) {
    void sound.selectScene(id);
    actions.updateSettings({ soundscape: id });
    if (data.activeJourney) actions.updateJourney({ soundscape: id });
  }

  function chooseIntention(id) {
    setIntentionId(id);
    if (data.activeJourney) {
      const affirmations = { ...data.activeJourney.affirmations };
      delete affirmations[2];
      actions.updateJourney({ intentionId: id, affirmations, step: 0 });
    }
    else actions.beginJourney({ intentionId: id, soundscape: sound.scene });
  }

  async function beginPractice() {
    if (data.activeJourney) {
      actions.updateJourney({ intentionId, intentionStatement: intentionStatement.trim(), soundscape: sound.scene });
    } else {
      actions.beginJourney({ intentionId, soundscape: sound.scene });
      actions.updateJourney({ intentionStatement: intentionStatement.trim() });
    }
    await sound.play(sound.scene);
    navigate("/practice");
  }

  return (
    <>
      <PageHeading
        eyebrow="YOUR THREE-PAGE JOURNEY · 01"
        title={<>Arrive in your<br /><em>own rhythm.</em></>}
        subtitle="Settle into a soundscape, choose what matters to you, and move through a practice of words, vision, gratitude, and action."
        action={<span className="heading-stamp"><Headphones size={15} /> SOUND · INTENTION</span>}
      />

      <section className="arrival-grid">
        <div className="arrival-copy">
          <div className="eyebrow">BEGIN WITH A SOUND</div>
          <h2>Let the outside world<br />become a little quieter.</h2>
          <p>Choose soulful tones, an ocean-like soundscape, or a forest ambience with birdlike calls. Each sound is created in your browser and begins with your tap.</p>
        </div>
        <div className="soundscape-grid">
          {soundscapes.map((scene) => (
            <button key={scene.id} type="button" className={`soundscape-card ${sound.scene === scene.id ? "selected" : ""}`} onClick={() => chooseSoundscape(scene.id)} aria-pressed={sound.scene === scene.id}>
              <span className="soundscape-symbol" aria-hidden="true">{scene.icon}</span>
              <span className="soundscape-name">{scene.label}</span>
              <span className="soundscape-note">{scene.note}</span>
              {sound.scene === scene.id && <span className="soundscape-selected">SELECTED</span>}
            </button>
          ))}
        </div>
      </section>

      {sound.error && <p className="audio-error-inline" role="status">{sound.error}</p>}

      <section className="intention-picker">
        <div className="intention-picker-heading">
          <div><div className="eyebrow">CHOOSE WHAT YOU’RE CALLING IN</div><h2>What matters to you today?</h2></div>
          <span className="soft-label">YOUR FOCUS CAN CHANGE ANYTIME</span>
        </div>
        <div className="intention-choice-grid">
          {intentions.map((item, index) => {
            const Icon = icons[index];
            return (
              <button key={item.id} type="button" className={`intention-choice ${intentionId === item.id ? "selected" : ""}`} onClick={() => chooseIntention(item.id)} aria-pressed={intentionId === item.id}>
                <span className="intention-choice-icon"><Icon size={17} /></span>
                <span className="intention-choice-title">{item.label}</span>
                <span className="intention-choice-note">{item.note}</span>
              </button>
            );
          })}
        </div>
        <label className="intention-statement field-label">YOUR INTENTION IN YOUR OWN WORDS
          <input value={intentionStatement} maxLength={180} onChange={(event) => setIntentionStatement(event.target.value)} placeholder="I welcome… / I am becoming… / I am grateful for…" />
        </label>
      </section>

      <section className="arrival-footer">
        <div className="arrival-privacy"><span className="status-dot" /> YOUR WORDS AND PRACTICE STAY IN THIS BROWSER</div>
        <button className="button button-dark begin-journey-button" type="button" onClick={beginPractice}>
          {sound.playing ? "Continue with this sound" : "Begin with sound"} <ArrowRight size={16} />
        </button>
      </section>
    </>
  );
}
