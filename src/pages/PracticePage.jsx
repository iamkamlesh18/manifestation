import { useState } from "react";
import { ArrowDownRight, ArrowRight, AudioLines, Check, Leaf, Target } from "lucide-react";
import { PageHeading } from "../components/Layout.jsx";

export default function PracticePage() {
  const [started, setStarted] = useState(false);

  return (
    <>
      <PageHeading eyebrow="YOUR DAILY RITUAL" title={<>Come back to<br /><em>yourself.</em></>} subtitle="No perfect routine required. Just a few minutes that belong to you." action={<span className="heading-stamp"><AudioLines size={16} /> YOUR PRACTICE</span>} />
      <section className="practice-feature">
        <div className="feature-art" role="img" aria-label="Sun rising over calm concentric paths">
          <div className="feature-sun" /><div className="feature-line line-one" /><div className="feature-line line-two" />
          <span className="feature-spark">✳</span><span className="feature-art-note">A softer start<br />changes everything.</span>
        </div>
        <div className="feature-copy">
          <div className="eyebrow">TODAY · 5 MINUTES</div><h2>Meet the you<br />who <em>already knows.</em></h2>
          <p>Close your eyes and picture a moment in the future you’re creating. Not just what it looks like—notice the ease in your shoulders, the quiet confidence, the feeling of being exactly where you belong.</p>
          <div className="practice-meta"><span><span className="status-dot" /> GUIDED VISUALIZATION</span><span>5 MIN</span></div>
          <button className="button button-dark" onClick={() => setStarted((value) => !value)}>
            {started ? <><Check size={16} /> You showed up</> : <>Begin this practice <ArrowRight size={16} /></>}
          </button>
          {started && <p className="practice-feedback">Take a slow breath in. You’re right where you need to be.</p>}
        </div>
      </section>
      <section className="ritual-section">
        <div className="section-title-row"><div><div className="eyebrow">A FEW WAYS TO BEGIN</div><h2>Find your own rhythm.</h2></div></div>
        <div className="ritual-grid">
          <Ritual number="01" title="Set an intention" time="2 MIN" text="Name what matters today. Keep it simple, and let it be enough." icon={Target} />
          <Ritual number="02" title="Write it out" time="5 MIN" text="Give your hopes somewhere to land. No editing, no rules." icon={Leaf} />
          <Ritual number="03" title="Take one small step" time="10 MIN" text="Let belief meet action. Choose one thing you can do today." icon={ArrowDownRight} />
        </div>
      </section>
    </>
  );
}

function Ritual({ number, title, time, text, icon: Icon }) {
  return (
    <article className="ritual-card">
      <div className="ritual-top"><span>{number}</span><Icon size={19} /></div>
      <div className="eyebrow">{time} · AT YOUR PACE</div><h3>{title}</h3><p>{text}</p>
    </article>
  );
}
