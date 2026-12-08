import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Download, Heart, ShieldCheck, Trash2 } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { intentions, nextActions } from "../data/journey.js";

const moods = ["Peaceful", "Hopeful", "Grounded", "Energized", "Reflective"];

export default function AlignmentPage() {
  const { data, actions } = useAppData();
  const draft = data.activeJourney;
  const [cleared, setCleared] = useState(false);

  if (draft) return <AlignmentForm draft={draft} sessions={data.sessions} actions={actions} />;

  function clearData() {
    if (!window.confirm("Permanently clear saved intentions, reflections, and settings from this browser?")) return;
    actions.clearSavedData();
    setCleared(true);
  }

  return (
    <>
      <PageHeading eyebrow="YOUR THREE-PAGE JOURNEY · 03" title={<>Let your practice<br /><em>meet the world.</em></>} subtitle="Return to your saved intentions, gratitude, and aligned actions. Each entry is part of your unfolding story." action={<span className="heading-stamp"><Heart size={15} /> YOUR ALIGNMENT</span>} />
      {data.sessions[0] && <div className="success-message"><Check size={16} /> Your practice is saved here in this browser.</div>}
      <div className="alignment-finish-cta">
        <div><div className="eyebrow">BEGIN ANOTHER MOMENT</div><h2>Choose what you’d like to welcome next.</h2></div>
        <Link className="button button-dark" to="/">Start with sound <ArrowRight size={15} /></Link>
      </div>
      <SessionList sessions={data.sessions} updateSession={actions.updateSession} />
      <section className="data-controls">
        <div><ShieldCheck size={18} /><div><strong>Your practice lives in this browser.</strong><p>Export a backup, or clear this browser’s saved entries.</p></div></div>
        <button type="button" className="button button-outline" onClick={actions.exportData}><Download size={15} /> Export my data</button>
        <button type="button" className="button button-outline" onClick={clearData}><Trash2 size={15} /> Clear saved data</button>
      </section>
      {cleared && <p className="saved-inline" role="status">Your browser’s saved data has been cleared.</p>}
    </>
  );
}

function AlignmentForm({ draft, sessions, actions }) {
  const intention = intentions.find((item) => item.id === draft.intentionId) ?? intentions[0];
  const [action, setAction] = useState(draft.selectedAction || nextActions[draft.intentionId] || nextActions.peace);
  const [mood, setMood] = useState(draft.mood || "");
  const [evidence, setEvidence] = useState(draft.evidence || "");
  const [saved, setSaved] = useState(false);
  const activeGoals = sessions.filter((session) => session.theme === draft.intentionId);

  function saveJourney(event) {
    event.preventDefault();
    actions.updateJourney({ selectedAction: action.trim(), mood, evidence: evidence.trim() });
    actions.finishJourney();
    setSaved(true);
  }

  function setActionText(value) {
    setAction(value);
    actions.updateJourney({ selectedAction: value });
  }

  function setEvidenceText(value) {
    setEvidence(value);
    actions.updateJourney({ evidence: value });
  }

  return (
    <>
      <PageHeading eyebrow="YOUR THREE-PAGE JOURNEY · 03" title={<>Let your practice<br /><em>meet the world.</em></>} subtitle="Carry your words, visualization, and gratitude into a practical step that feels aligned with your intention." action={<span className="heading-stamp"><Heart size={15} /> YOUR ALIGNMENT</span>} />
      <section className="alignment-layout">
        <form className="panel alignment-action-panel" onSubmit={saveJourney}>
          <div className="eyebrow">YOUR INTENTION</div>
          <h2>{draft.intentionStatement || intention.label}</h2>
          <p className="alignment-summary">You have made space for affirmations, a personal visualization, gratitude, and a loving reflection.</p>

          <div className="practice-recap">
            {Object.entries(draft.affirmations ?? {}).filter(([, text]) => text).map(([step, text]) => (
              <blockquote key={step}>{text}</blockquote>
            ))}
            {draft.visualization && <div className="recap-gratitude"><span>YOUR VISUALIZATION</span><p>{draft.visualization}</p></div>}
            {draft.feltQuality && <span className="felt-quality"><Heart size={14} /> {draft.feltQuality}</span>}
            {draft.gratitude && <div className="recap-gratitude"><span>YOUR GRATITUDE</span><p>{draft.gratitude}</p></div>}
            {draft.forgiveness && <div className="recap-gratitude"><span>YOUR REFLECTION</span><p>{draft.forgiveness}</p></div>}
          </div>

          <label className="field-label aligned-action-label">A PRACTICAL STEP THAT FEELS ALIGNED
            <span className="prompt-text">Your inner practice meets the world through one choice you can make.</span>
            <textarea value={action} onChange={(event) => setActionText(event.target.value)} placeholder="Choose a step that feels right for this moment…" rows={3} maxLength={700} />
          </label>

          <label className="field-label">WHAT DID YOU NOTICE OR LEARN? <span className="field-hint">Optional</span>
            <textarea value={evidence} onChange={(event) => setEvidenceText(event.target.value)} placeholder="A conversation, a useful insight, a moment of care, or a step taken…" rows={2} maxLength={700} />
          </label>

          <fieldset className="mood-field">
            <legend>HOW DOES THIS MOMENT FEEL? <span>Optional</span></legend>
            <div className="mood-options">
              {moods.map((item) => <button key={item} type="button" className={`mood-option ${mood === item ? "selected" : ""}`} onClick={() => { const next = mood === item ? "" : item; setMood(next); actions.updateJourney({ mood: next }); }} aria-pressed={mood === item}>{item}</button>)}
            </div>
          </fieldset>

          <div className="session-submit">
            <Link to="/practice" className="button button-outline"><ArrowLeft size={15} /> Return to practice</Link>
            <button type="submit" className="button button-dark">Save this alignment <Check size={15} /></button>
          </div>
          {saved && <p className="saved-inline" role="status">Your practice is saved. The next step is yours to take in your own time.</p>}
        </form>

        <aside className="alignment-aside">
          <div className="panel alignment-note">
            <div className="eyebrow">A THOUGHT TO CARRY</div>
            <h3>“I choose an intention and give it a thoughtful action today.”</h3>
            <p>Your attention, spiritual practice, and everyday choices come together here.</p>
          </div>
          <div className="panel alignment-note">
            <div className="eyebrow">THE WIDER JOURNEY</div>
            <p>Let gratitude connect you with your body, your relationships, your community, the living world, and the support around you.</p>
            <p>Intention gives direction. Practice and action create your part of the journey.</p>
          </div>
          <p className="health-note"><strong>Health & care</strong><br />For personal health decisions, a qualified care professional can offer support shaped for you.</p>
        </aside>
      </section>
      <section className="alignment-history"><div className="section-title-row"><div><div className="eyebrow">YOUR PREVIOUS MOMENTS</div><h2>Each practice adds to your story.</h2></div><span className="list-count">{activeGoals.length} IN THIS INTENTION</span></div><SessionList sessions={sessions} updateSession={actions.updateSession} limit={3} /></section>
    </>
  );
}

function SessionList({ sessions, updateSession, limit }) {
  const visibleSessions = limit ? sessions.slice(0, limit) : sessions;
  if (visibleSessions.length === 0) {
    return <p className="empty-inline">Your saved practice will appear here.</p>;
  }

  return (
    <div className="alignment-session-list">
      {visibleSessions.map((session) => (
        <article className="alignment-session-card" key={session.id}>
          <div className="evidence-entry-head"><span className="intention-category">{session.themeLabel}</span><time dateTime={session.createdAt}>{new Date(session.createdAt).toLocaleDateString(undefined, { dateStyle: "medium" })}</time></div>
          {session.intentionStatement && <h3>{session.intentionStatement}</h3>}
          {Object.entries(session.affirmations ?? {}).filter(([, affirmation]) => affirmation).map(([step, affirmation]) => <blockquote key={step}>{affirmation}</blockquote>)}
          {!session.affirmations && session.affirmation && <blockquote>{session.affirmation.split("\n")[0]}</blockquote>}
          {session.visualization && <div className="recap-gratitude"><span>YOUR VISUALIZATION</span><p>{session.visualization}</p></div>}
          {session.feltQuality && <span className="felt-quality"><Heart size={13} /> {session.feltQuality}</span>}
          {session.gratitude && <div className="recap-gratitude"><span>GRATITUDE</span><p>{session.gratitude}</p></div>}
          {session.forgiveness && <div className="recap-gratitude"><span>FOUR PHRASE REFLECTION</span><p>{session.forgiveness}</p></div>}
          {session.evidence && <div className="recap-gratitude"><span>WHAT YOU NOTICED</span><p>{session.evidence}</p></div>}
          {session.selectedAction && (
            <div className="alignment-saved-action">
              <p>{session.selectedAction}</p>
              <button type="button" className={`action-complete ${session.actionCompleted ? "completed" : ""}`} onClick={() => updateSession(session.id, { actionCompleted: !session.actionCompleted })}>
                <Check size={14} /> {session.actionCompleted ? "Action completed" : "Mark action completed"}
              </button>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
