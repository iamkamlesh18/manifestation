import { ArrowLeft, ArrowRight, Check, Heart, Sparkles } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { calmAffirmations, journeyContent, intentions, hoOponoponoPhrases, spiritualAffirmations } from "../data/journey.js";

export default function AlignmentPage() {
  const { data, actions } = useAppData();
  const draft = data.activeJourney;

  if (draft) return <AlignmentPractice draft={draft} finishJourney={actions.finishJourney} />;
  if (!data.sessions.length) return <Navigate to="/" replace />;

  return <PracticeComplete session={data.sessions[0]} />;
}

function AlignmentPractice({ draft, finishJourney }) {
  const intention = intentions.find((item) => item.id === draft.intentionId) ?? intentions[0];
  const content = journeyContent[intention.id] ?? journeyContent.peace;
  const affirmations = [...calmAffirmations, ...spiritualAffirmations, content.affirmation];

  function completePractice() {
    finishJourney({
      affirmation: affirmations.join("\n"),
      affirmations: Object.fromEntries(affirmations.map((line, index) => [String(index), line])),
      visualization: content.visualization,
      feltQuality: content.feeling,
      gratitude: content.gratitude,
      forgiveness: hoOponoponoPhrases.join("\n"),
      selectedAction: content.alignedAction,
    });
  }

  return (
    <>
      <PageHeading
        eyebrow={`YOUR PRACTICE · 03 / 03 · ${intention.label.toUpperCase()}`}
        title={<>Give thanks.<br /><em>Live in alignment.</em></>}
        subtitle="Let gratitude open your heart. Carry your vision into the world through one thoughtful step."
        action={<span className="heading-stamp"><Heart size={15} /> GRATITUDE · ACTION</span>}
      />

      <section className="gratitude-page-section">
        <div className="eyebrow">04 / THANK THE UNIVERSE · THANK GOD</div>
        <div className="gratitude-page-emblem"><Sparkles size={22} strokeWidth={1.4} /></div>
        <p className="gratitude-page-quote">“{content.gratitude}”</p>
        <p className="gratitude-page-note">Feel the gratitude in your heart. Let every breath become a quiet thank you for the life you are living and the life unfolding.</p>
      </section>

      <section className="hooponopono-section" aria-labelledby="hooponopono-title">
        <div className="eyebrow">05 / A MOMENT OF LOVE</div>
        <h2 id="hooponopono-title">A gentle practice<br /><em>of the heart.</em></h2>
        <p className="ritual-lede">Let each phrase move through you with tenderness and care.</p>
        <div className="hooponopono-grid">
          {hoOponoponoPhrases.map((phrase, index) => (
            <div className="hooponopono-card" key={phrase}>
              <span>0{index + 1}</span><p>{phrase}</p>
            </div>
          ))}
        </div>
        <p className="hooponopono-note">A personal reflection inspired by the four English phrases you shared.</p>
      </section>

      <section className="alignment-bridge">
        <div className="alignment-bridge-top"><span className="eyebrow">06 / YOUR ALIGNED ACTION</span><span className="alignment-sun" aria-hidden="true">✳</span></div>
        <h2>Your energy meets<br />the world through action.</h2>
        <p className="alignment-action-affirmation">“{content.alignedAction}”</p>
        <p className="alignment-bridge-note">Carry this intention with you. Your practice is complete; your next step belongs to your day.</p>
        {content.careNote && <p className="alignment-bridge-note health-care-note">{content.careNote}</p>}
        <button className="button button-lime" type="button" onClick={completePractice}>
          Complete my practice <Check size={16} />
        </button>
      </section>
      <div className="alignment-back-link"><Link to="/practice"><ArrowLeft size={14} /> Return to your visualization</Link></div>
    </>
  );
}

function PracticeComplete({ session }) {
  const intention = intentions.find((item) => item.id === session.theme) ?? intentions[0];
  const content = journeyContent[intention.id] ?? journeyContent.peace;
  return (
    <>
      <PageHeading
        eyebrow="YOUR PRACTICE · COMPLETE"
        title={<>You are aligned<br /><em>with what you welcome.</em></>}
        subtitle="You have given your words, vision, and gratitude a place in your day. Carry the feeling gently with you."
        action={<span className="heading-stamp"><Check size={15} /> COMPLETE</span>}
      />
      <section className="completion-card">
        <span className="eyebrow">A THOUGHT TO CARRY</span>
        <p>“{content.affirmation}”</p>
        <div className="completion-divider" />
        <span className="eyebrow">YOUR ALIGNED ACTION</span>
        <p className="completion-action">{content.alignedAction}</p>
        <div className="completion-thanks"><Heart size={15} /> I am grateful for this moment and the life unfolding.</div>
      </section>
      <div className="completion-actions">
        <Link className="button button-dark" to="/">Begin another practice <ArrowRight size={15} /></Link>
        <span>{intention.label} · {new Date(session.createdAt).toLocaleDateString(undefined, { dateStyle: "long" })}</span>
      </div>
    </>
  );
}
