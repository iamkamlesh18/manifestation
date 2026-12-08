import { ArrowRight, AudioLines, CircleDot, Heart, Moon, Sparkles } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { useSoundscape } from "../context/Soundscape.jsx";
import { calmAffirmations, journeyContent, intentions, spiritualAffirmations } from "../data/journey.js";

export default function PracticePage() {
  const { data } = useAppData();
  const sound = useSoundscape();
  const navigate = useNavigate();
  const draft = data.activeJourney;

  if (!draft) return <Navigate to="/" replace />;

  const intention = intentions.find((item) => item.id === draft.intentionId) ?? intentions[0];
  const content = journeyContent[intention.id] ?? journeyContent.peace;
  const soundscape = sound.scene;

  return (
    <>
      <PageHeading
        eyebrow={`YOUR PRACTICE · 02 / 03 · ${intention.label.toUpperCase()}`}
        title={<>Words become<br /><em>your world.</em></>}
        subtitle="Read each phrase slowly. See your life as you desire it. Let the feeling settle into your body."
        action={<span className="heading-stamp"><Moon size={15} /> BREATHE · BELIEVE</span>}
      />

      <section className="practice-opening">
        <div className="opening-label"><Heart size={15} /> BEGIN WITH THANKS</div>
        <p>“{content.gratitude}”</p>
        <span>Let gratitude be the first feeling you welcome.</span>
      </section>

      <section className="ritual-section words-section" aria-labelledby="words-title">
        <div className="ritual-index"><span>01</span><i /></div>
        <div className="ritual-copy">
          <div className="eyebrow">WORDS · SET YOUR INTENTION</div>
          <h2 id="words-title">Speak the life<br />you welcome.</h2>
          <p className="ritual-lede">Start with peace. Remember who you are. Then welcome what matters to you as if it is already unfolding.</p>
          <div className="calm-lines">
            {calmAffirmations.map((line) => <p key={line}><span>✳</span>{line}</p>)}
          </div>
          <div className="paramshiva-card">
            <span className="eyebrow">YOUR DIVINE IDENTITY</span>
            <p className="paramshiva-main">{spiritualAffirmations[0]}</p>
            <p className="paramshiva-support">{spiritualAffirmations[1]}</p>
          </div>
          <div className="intention-mantra">
            <span className="eyebrow">YOUR {intention.label.toUpperCase()} AFFIRMATION</span>
            <p>“{content.affirmation}”</p>
            <span className="mantra-caption"><Sparkles size={14} /> SPEAK IT · FEEL IT · RECEIVE IT</span>
          </div>
        </div>
      </section>

      <section className="ritual-section visualization-section" aria-labelledby="visualization-title">
        <div className="ritual-index"><span>02</span><i /></div>
        <div className="ritual-copy">
          <div className="eyebrow">THOUGHTS · SEE YOURSELF THERE</div>
          <h2 id="visualization-title">See it in detail.<br /><em>Feel it now.</em></h2>
          <p className="ritual-lede">Let the words become a living scene. Picture it in first person, as though this moment is happening now.</p>
          <div className="visualization-card">
            <div className="visualization-art" role="img" aria-label="Golden sun rising over layered green hills, representing a new beginning">
              <div className="visual-sun" />
              <div className="visual-hill hill-back" />
              <div className="visual-hill hill-mid" />
              <div className="visual-hill hill-front" />
              <span className="visual-art-caption">SEE YOURSELF THERE</span>
            </div>
            <div className="visualization-script">
              <span className="eyebrow">A MOMENT IN YOUR LIFE</span>
              <p>“{content.visualization}”</p>
              <div className="sense-tags"><span>SIGHT</span><span>SOUND</span><span>FEELING</span><span>GRATITUDE</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="ritual-section energy-section" aria-labelledby="energy-title">
        <div className="ritual-index"><span>03</span><i /></div>
        <div className="ritual-copy">
          <div className="eyebrow">ENERGY · FREQUENCY · VIBRATION</div>
          <h2 id="energy-title">Feel the frequency<br />of your becoming.</h2>
          <p className="ritual-lede">Let your chosen sound carry this feeling. Breathe into the state you are calling forward and let it move through you.</p>
          <div className={`frequency-card frequency-${soundscape}`}>
            <div className="frequency-visual" role="img" aria-label={`A soft animated sound wave for ${intention.label}`}>
              <div className="frequency-rings"><i /><i /><i /><i /></div>
              <div className="frequency-orb"><AudioLines size={31} strokeWidth={1.3} /></div>
              <div className="frequency-wave" aria-hidden="true">{Array.from({ length: 25 }, (_, index) => <i key={index} />)}</div>
            </div>
            <div className="frequency-message">
              <span className="eyebrow">YOUR INNER FREQUENCY</span>
              <p>“{content.feeling}”</p>
              <span className="frequency-description">Think of frequency as a feeling you carry into your day.</span>
              <span className="frequency-sound"><CircleDot size={12} /> {soundscapesName(soundscape)} · A FEELING TO CARRY</span>
            </div>
          </div>
        </div>
      </section>

      <div className="practice-finish">
        <span><Heart size={15} /> Carry this feeling forward.</span>
        <button className="button button-dark" type="button" onClick={() => navigate("/alignment")}>
          Continue to gratitude <ArrowRight size={16} />
        </button>
      </div>
    </>
  );
}

function soundscapesName(id) {
  return { resonance: "SOULFUL TONES", ocean: "OCEAN", forest: "JUNGLE DAWN" }[id] ?? "SOULFUL TONES";
}
