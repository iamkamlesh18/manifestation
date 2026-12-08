import { useState } from "react";
import { ArrowRight, Brain, Check } from "lucide-react";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { themes } from "../data/content.js";

export default function BlockHelperPage() {
  const { data, actions } = useAppData();
  const [themeId, setThemeId] = useState(data.settings.theme);
  const [thought, setThought] = useState("");
  const [trigger, setTrigger] = useState("");
  const [nextMove, setNextMove] = useState("");
  const [saved, setSaved] = useState(false);
  const theme = themes.find((item) => item.id === themeId) ?? themes[0];
  const affirmation = theme.affirmations.find((item) => item.level === data.settings.level) ?? theme.affirmations[0];

  function saveBlock(event) {
    event.preventDefault();
    actions.addSession({
      theme: theme.id,
      themeLabel: theme.label,
      affirmation: affirmation.text,
      level: affirmation.level,
      tone: data.settings.tone,
      prompt: theme.prompt,
      evidencePrompt: theme.evidence,
      reflection: [thought.trim() && `Thought: ${thought.trim()}`, trigger.trim() && `Trigger: ${trigger.trim()}`].filter(Boolean).join("\n"),
      selectedAction: nextMove.trim() || null,
      mood: null,
      goalId: null,
      duration: 2,
    });
    setSaved(true);
    setThought("");
    setTrigger("");
    setNextMove("");
  }

  return (
    <>
      <PageHeading eyebrow="THOUGHT PRACTICE" title={<>Meet a thought<br /><em>with curiosity.</em></>} subtitle="Notice what matters, welcome a wider perspective, and choose a next move that feels supportive." action={<span className="heading-stamp"><Brain size={16} /> CURIOUS & KIND</span>} />
      <form className="panel block-helper-form" onSubmit={saveBlock}>
        <label className="field-label">WHAT AREA IS THIS ABOUT?
          <select value={themeId} onChange={(event) => setThemeId(event.target.value)}>{themes.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select>
        </label>
        <label className="field-label">A THOUGHT YOU’D LIKE TO EXPLORE
          <textarea rows={3} maxLength={800} value={thought} onChange={(event) => setThought(event.target.value)} placeholder={theme.thoughtStarter} />
        </label>
        <label className="field-label">WHAT MOMENT OR VALUE IS CONNECTED? <span className="field-hint">Optional</span>
          <textarea rows={2} maxLength={600} value={trigger} onChange={(event) => setTrigger(event.target.value)} placeholder="A situation, conversation, or something else…" />
        </label>
        <div className="reframe-card"><div className="eyebrow">A THOUGHT TO CARRY FORWARD</div><p>{theme.reframe}</p><span>Shape these words to match your own experience.</span></div>
        <label className="field-label">ONE SUPPORTIVE NEXT MOVE
          <textarea rows={2} maxLength={400} value={nextMove} onChange={(event) => setNextMove(event.target.value)} placeholder={theme.action} />
        </label>
        <div className="session-submit"><button className="button button-dark" type="submit">Save this note <ArrowRight size={15} /></button><span>Private to this browser.</span></div>
        {saved && <div className="success-message" role="status"><Check size={15} /> Saved to your <a href="#/evidence">Evidence</a>.</div>}
      </form>
    </>
  );
}
