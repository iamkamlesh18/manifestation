import { useMemo, useState } from "react";
import { ArrowRight, Check, Clock3, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppData } from "../context/AppData.jsx";
import { levels, themes, tones } from "../data/content.js";
import { Metric, PageHeading } from "../components/Layout.jsx";

const moods = ["Low", "In the middle", "Steady", "Good"];
const toneOpeners = {
  calm: "No rush. If it feels useful, try this thought:",
  gentle: "Take what fits and leave the rest:",
  encouraging: "You can begin from where you are:",
  direct: "Keep it simple. Consider this:",
};

export default function Dashboard() {
  const { data, actions } = useAppData();
  const [mood, setMood] = useState("");
  const [reflection, setReflection] = useState("");
  const [actionText, setActionText] = useState(null);
  const [includeAction, setIncludeAction] = useState(true);
  const [saved, setSaved] = useState(false);
  const theme = themes.find((item) => item.id === data.settings.theme) ?? themes[0];
  const affirmation = theme.affirmations.find((item) => item.level === data.settings.level) ?? theme.affirmations[0];
  const affirmationKey = `${theme.id}:${affirmation.level}`;
  const affirmationText = data.customAffirmations[affirmationKey] ?? affirmation.text;

  const recentSessions = useMemo(() => {
    const start = new Date();
    start.setDate(start.getDate() - 6);
    start.setHours(0, 0, 0, 0);
    return data.sessions.filter((session) => new Date(session.createdAt) >= start).length;
  }, [data.sessions]);
  const completedActions = data.sessions.filter((session) => session.actionCompleted).length;
  const activeGoals = data.goals.filter((goal) => goal.status === "active").length;

  function changeTheme(id) {
    actions.updateSettings({ theme: id });
    setActionText(null);
    setSaved(false);
  }

  function saveSession(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    actions.addSession({
      theme: theme.id,
      themeLabel: theme.label,
      affirmation: affirmationText.trim(),
      level: affirmation.level,
      tone: data.settings.tone,
      prompt: theme.prompt,
      evidencePrompt: theme.evidence,
      reflection: reflection.trim(),
      mood: mood || null,
      selectedAction: includeAction ? (actionText ?? theme.action).trim() || null : null,
      goalId: formData.get("goalId") || null,
      duration: data.settings.duration,
    });
    setSaved(true);
    setMood("");
    setReflection("");
  }

  return (
    <>
      <PageHeading
        eyebrow={new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase()}
        title={<>Start where<br /><em>you are.</em></>}
        subtitle="A small reflection can help you choose a practical next step. No perfect mood or outcome required."
        action={<span className="heading-stamp"><ShieldCheck size={16} /> PRIVATE BY DEFAULT</span>}
      />

      <section className="metrics-grid" aria-label="Your activity, from saved sessions">
        <Metric icon={Clock3} label="Reflections saved" value={data.sessions.length} note="Only on this device" trend={`${recentSessions} this week`} accent="lime" />
        <Metric icon={Check} label="Actions followed through" value={completedActions} note="Attempts count, too" trend="No streaks" accent="green" />
        <Metric icon={ArrowRight} label="Goals in progress" value={activeGoals} note="Your pace, your way" trend="No deadlines needed" accent="coral" />
      </section>

      <section className="today-layout">
        <form className="panel session-panel" onSubmit={saveSession}>
          <div className="panel-heading">
            <div><div className="eyebrow">YOUR {data.settings.duration}-MINUTE RESET</div><h2>Today, with intention</h2></div>
            <label className="duration-select"> <span className="sr-only">Session length</span>
              <select aria-label="Session length" value={data.settings.duration} onChange={(event) => actions.updateSettings({ duration: Number(event.target.value) })}>
                {[2, 5, 10].map((minutes) => <option key={minutes} value={minutes}>{minutes} min</option>)}
              </select>
            </label>
          </div>

          <div className="form-grid">
            <label className="field-label">WHAT MATTERS TODAY?
              <select value={theme.id} onChange={(event) => changeTheme(event.target.value)}>
                {themes.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
            <label className="field-label">AFFIRMATION STRETCH
              <select value={affirmation.level} onChange={(event) => actions.updateSettings({ level: event.target.value })}>
                {levels.map((level) => <option key={level.id} value={level.id}>{level.label}</option>)}
              </select>
            </label>
            <label className="field-label">TONE <span className="field-hint">Separate from stretch</span>
              <select value={data.settings.tone} onChange={(event) => actions.updateSettings({ tone: event.target.value })}>
                {tones.map((tone) => <option key={tone.id} value={tone.id}>{tone.label}</option>)}
              </select>
            </label>
            <label className="field-label">LINK TO A GOAL <span className="field-hint">Optional</span>
              <select name="goalId" defaultValue="">
                <option value="">No goal for this session</option>
                {data.goals.filter((goal) => goal.status === "active").map((goal) => <option key={goal.id} value={goal.id}>{goal.title}</option>)}
              </select>
            </label>
          </div>

          <section className="session-step affirmation-step">
            <div className="step-heading"><span className="step-number">01</span><div><div className="eyebrow">A THOUGHT TO BEGIN WITH</div><p>{toneOpeners[data.settings.tone] ?? toneOpeners.gentle}</p></div></div>
            <textarea aria-label="Edit your affirmation" className="affirmation-editor" value={affirmationText} maxLength={240} onChange={(event) => actions.updateAffirmation(affirmationKey, event.target.value)} />
            <div className="affirmation-meta"><span>{levels.find((level) => level.id === affirmation.level)?.description} Edit it or choose another; you don’t have to force belief.</span><Link to="/library">Browse affirmations <ArrowRight size={13} /></Link></div>
          </section>

          <label className="field-label reflection-field">A QUESTION TO SIT WITH
            <span className="prompt-text">{theme.prompt}</span>
            <textarea value={reflection} maxLength={1200} onChange={(event) => setReflection(event.target.value)} placeholder="Write a line, a few words, or leave this blank…" rows={3} />
          </label>

          <section className="session-step action-step">
            <div className="step-heading"><span className="step-number">02</span><div><div className="eyebrow">ONE SMALL ACTION</div><p>Reflection can lead to action. You can skip this part.</p></div></div>
            <label className="action-toggle"><input type="checkbox" checked={includeAction} onChange={(event) => setIncludeAction(event.target.checked)} /> Include a next step</label>
            {includeAction && <textarea aria-label="Edit your suggested action" value={actionText ?? theme.action} onChange={(event) => setActionText(event.target.value)} rows={2} />}
          </section>

          <fieldset className="mood-field">
            <legend>OPTIONAL CHECK-IN <span>You can save without a mood.</span></legend>
            <div className="mood-options">
              {moods.map((option) => <button key={option} type="button" className={`mood-option ${mood === option ? "selected" : ""}`} onClick={() => setMood(mood === option ? "" : option)} aria-pressed={mood === option}>{option}</button>)}
              {mood && <button type="button" className="mood-skip" onClick={() => setMood("")}>Skip</button>}
            </div>
          </fieldset>

          <div className="session-submit">
            <button type="submit" className="button button-dark">Save this reflection <ArrowRight size={16} /></button>
            <span>Saved privately in this browser.</span>
          </div>
          {saved && <div className="success-message" role="status">Saved. Your action can be marked complete later in <Link to="/evidence">Evidence</Link>.</div>}
        </form>

        <aside className="session-aside">
          <div className="panel aside-panel">
            <div className="eyebrow">KEEP IT HUMAN</div>
            <h2>Progress isn’t a perfect streak.</h2>
            <p>Come back when you can. A missed day doesn’t erase what you’ve learned or the effort you’ve made.</p>
            <div className="aside-divider" />
            <strong>Evidence to notice</strong>
            <p>{theme.evidence}</p>
          </div>
          {theme.note && <div className="health-note"><strong>A gentle note</strong><p>{theme.note}</p></div>}
          <div className="privacy-card"><ShieldCheck size={17} /><div><strong>Your reflections stay here.</strong><p>No account or cloud sync. You can export or clear this browser’s data in Settings.</p><Link to="/settings">Privacy & data settings <ArrowRight size={13} /></Link></div></div>
        </aside>
      </section>
    </>
  );
}
