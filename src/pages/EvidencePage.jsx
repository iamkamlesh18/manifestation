import { useState } from "react";
import { ArrowUpRight, Check, NotebookPen } from "lucide-react";
import { EmptyState } from "./GoalsPage.jsx";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";

export default function EvidencePage() {
  const { data, actions } = useAppData();
  return (
    <>
      <PageHeading eyebrow="EVIDENCE OF YOUR JOURNEY" title={<>Notice what<br /><em>you’re learning.</em></>} subtitle="An attempt, an observation, a moment of gratitude, or a lesson can all be meaningful evidence." action={<span className="heading-stamp"><NotebookPen size={15} /> YOUR NOTES</span>} />
      <section className="evidence-feed">
        <div className="section-title-row"><div><div className="eyebrow">YOUR SAVED SESSIONS</div><h2>One moment at a time.</h2></div><span className="list-count">{data.sessions.length} SAVED</span></div>
        {data.sessions.length === 0 && <EmptyState title="Your first note can begin here." copy="Save a reflection on Today. Return here to record an action, a moment of gratitude, or something you learned." />}
        {data.sessions.map((session) => <EvidenceEntry key={session.id} session={session} goal={data.goals.find((goal) => goal.id === session.goalId)} updateSession={actions.updateSession} />)}
      </section>
    </>
  );
}

function EvidenceEntry({ session, goal, updateSession }) {
  const [evidence, setEvidence] = useState(session.evidence ?? "");
  const [saved, setSaved] = useState(false);
  const date = new Date(session.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

  function saveEvidence(event) {
    event.preventDefault();
    updateSession(session.id, { evidence: evidence.trim() });
    setSaved(true);
  }

  return (
    <article className="evidence-entry">
      <div className="evidence-entry-head"><span className="intention-category">{session.themeLabel}</span><time dateTime={session.createdAt}>{date}</time></div>
      {goal && <p className="evidence-linked-goal">GOAL · {goal.title}</p>}
      {session.mood && <span className="evidence-mood">OPTIONAL CHECK-IN · {session.mood}</span>}
      <blockquote>{session.affirmation}</blockquote>
      {session.prompt && <p className="evidence-question">{session.prompt}</p>}
      {(session.visualization || session.feltQuality || session.visualizationGuided) && <div className="evidence-reflection"><span>VISUALIZATION {session.visualizationGuided ? "· GUIDED" : ""}</span>{session.visualization && <p>{session.visualization}</p>}{session.feltQuality && <p>Felt quality: {session.feltQuality}</p>}</div>}
      {session.gratitude && <div className="evidence-reflection"><span>GRATITUDE</span><p>{session.gratitude}</p></div>}
      {session.reflection && <div className="evidence-reflection"><span>YOUR REFLECTION</span><p>{session.reflection}</p></div>}
      {session.evidencePrompt && <div className="evidence-suggestion"><span>YOU MIGHT NOTICE</span><p>{session.evidencePrompt}</p></div>}
      {session.selectedAction ? (
        <div className="evidence-action">
          <div><span className="eyebrow">NEXT STEP</span><p>{session.selectedAction}</p></div>
          <button type="button" className={`action-complete ${session.actionCompleted ? "completed" : ""}`} onClick={() => updateSession(session.id, { actionCompleted: !session.actionCompleted })}>
            {session.actionCompleted ? <><Check size={15} /> Done</> : <><ArrowUpRight size={15} /> Mark tried</>}
          </button>
        </div>
      ) : <p className="action-skipped">This reflection focused on the moment itself.</p>}
      <form className="evidence-note-form" onSubmit={saveEvidence}>
        <label className="field-label">WHAT DID YOU NOTICE OR LEARN? <span className="field-hint">Optional</span>
          <textarea maxLength={1000} rows={2} value={evidence} onChange={(event) => { setEvidence(event.target.value); setSaved(false); }} placeholder="An attempt, observation, question, or small win…" />
        </label>
        <button className="text-button" type="submit">Save note <Check size={14} /></button>
        {saved && <span className="saved-inline" role="status">Saved on this device</span>}
      </form>
    </article>
  );
}
