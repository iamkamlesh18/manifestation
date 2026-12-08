import { useMemo, useState } from "react";
import { ArrowRight, Check, Clock3, Eye, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppData } from "../context/AppData.jsx";
import { levels, themes, tones } from "../data/content.js";
import { Metric, PageHeading } from "../components/Layout.jsx";

const moods = ["Tender", "Reflective", "Steady", "Bright"];
const visualizationStages = [
  "Picture one meaningful moment that reflects your intention.",
  "Notice the details: colors, sounds, people, and the pace of the scene.",
  "Welcome a felt quality—ease, courage, warmth, or focus.",
];
const toneOpeners = {
  calm: "Take a gentle breath and explore this thought:",
  gentle: "Take what fits and leave the rest:",
  encouraging: "You can begin from where you are:",
  direct: "Keep it simple. Consider this:",
};

export default function Dashboard() {
  const { data, actions } = useAppData();
  const [mood, setMood] = useState("");
  const [reflection, setReflection] = useState("");
  const [visualization, setVisualization] = useState("");
  const [feltQuality, setFeltQuality] = useState("");
  const [gratitude, setGratitude] = useState("");
  const [visualizationStage, setVisualizationStage] = useState(0);
  const [visualizationComplete, setVisualizationComplete] = useState(false);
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
      visualization: visualization.trim(),
      feltQuality: feltQuality.trim(),
      visualizationGuided: visualizationComplete,
      gratitude: gratitude.trim(),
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
    setVisualization("");
    setFeltQuality("");
    setGratitude("");
    setVisualizationStage(0);
    setVisualizationComplete(false);
  }

  return (
    <>
      <PageHeading
        eyebrow={new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase()}
        title={<>Start where<br /><em>you are.</em></>}
        subtitle="Begin with a thought that feels true, picture what matters, and choose a next step that fits your day."
        action={<span className="heading-stamp"><ShieldCheck size={16} /> PRIVATE BY DEFAULT</span>}
      />

      <section className="metrics-grid" aria-label="Your activity, from saved sessions">
        <Metric icon={Clock3} label="Reflections saved" value={data.sessions.length} note="Only on this device" trend={`${recentSessions} this week`} accent="lime" />
        <Metric icon={Check} label="Actions followed through" value={completedActions} note="Each effort adds evidence" trend="Your own rhythm" accent="green" />
        <Metric icon={ArrowRight} label="Goals in progress" value={activeGoals} note="Your pace, your way" trend="Flexible timing" accent="coral" />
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
                <option value="">Choose a goal (optional)</option>
                {data.goals.filter((goal) => goal.status === "active").map((goal) => <option key={goal.id} value={goal.id}>{goal.title}</option>)}
              </select>
            </label>
          </div>

          <div className="intention-flow" aria-label="Session flow: words, thoughts, visualization, gratitude, aligned action">
            <span className="flow-active">WORDS</span><i>→</i><span>THOUGHTS</span><i>→</i><span>VISUALIZE</span><i>→</i><span>GRATITUDE</span><i>→</i><span>ACTION</span>
          </div>

          <section className="session-step affirmation-step">
            <div className="step-heading"><span className="step-number">01</span><div><div className="eyebrow">WORDS · CHOOSE A THOUGHT</div><p>{toneOpeners[data.settings.tone] ?? toneOpeners.gentle}</p></div></div>
            <textarea aria-label="Edit your affirmation" className="affirmation-editor" value={affirmationText} maxLength={240} onChange={(event) => actions.updateAffirmation(affirmationKey, event.target.value)} />
            <div className="affirmation-meta"><span>{levels.find((level) => level.id === affirmation.level)?.description} Let the words feel like yours.</span><Link to="/library">Browse affirmations <ArrowRight size={13} /></Link></div>
          </section>

          <section className="session-step reflection-step">
            <div className="step-heading"><span className="step-number">02</span><div><div className="eyebrow">THOUGHTS · A QUESTION TO SIT WITH</div><p>{theme.prompt}</p></div></div>
            <textarea aria-label="Your reflection" className="reflection-input" value={reflection} maxLength={1200} onChange={(event) => setReflection(event.target.value)} placeholder="Write a line, a few words, or leave this blank…" rows={3} />
          </section>

          <section className="visualization-step" aria-labelledby="visualization-heading">
            <div className="visualization-art" role="img" aria-label="A softly glowing horizon, symbolizing a moment you are imagining">
              <div className="visualization-halo halo-outer" /><div className="visualization-halo halo-inner" /><div className="visualization-sun" />
              <Sparkles className="visualization-star visual-star-a" size={16} /><Sparkles className="visualization-star visual-star-b" size={12} />
              <span className="visualization-art-caption">PAUSE · BREATHE · IMAGINE</span>
            </div>
            <div className="visualization-content">
              <div className="step-heading"><span className="step-number">03</span><div><div className="eyebrow" id="visualization-heading">VISUALIZE · PRACTICE THE FEELING</div><p>{theme.visualization}</p></div></div>
              <div className="guided-visualization">
                <div className="guided-step-count">0{visualizationStage + 1} <span>/ 03</span></div>
                <p aria-live="polite">{visualizationComplete ? "Carry this feeling into your gratitude and the next step you choose." : visualizationStages[visualizationStage]}</p>
                <button className="text-button" type="button" onClick={() => {
                  if (visualizationComplete) {
                    setVisualizationStage(0);
                    setVisualizationComplete(false);
                  } else if (visualizationStage === visualizationStages.length - 1) setVisualizationComplete(true);
                  else setVisualizationStage((stage) => stage + 1);
                }}>
                  {visualizationComplete ? "Start visualization again" : visualizationStage === visualizationStages.length - 1 ? "Finish this visualization" : "Continue visualization"}
                  <ArrowRight size={14} />
                </button>
              </div>
              <label className="field-label">PICTURE A MOMENT
                <textarea value={visualization} maxLength={800} onChange={(event) => setVisualization(event.target.value)} placeholder="What do you see, hear, and notice in this moment?" rows={2} />
              </label>
              <label className="field-label">WHAT QUALITY OR FREQUENCY DO YOU WANT TO CULTIVATE?
                <input value={feltQuality} maxLength={120} onChange={(event) => setFeltQuality(event.target.value)} placeholder="For example: ease, courage, warmth, focus…" />
              </label>
              <p className="visualization-note"><Eye size={14} /> Let “frequency” name the feeling and attention you are practicing. Your imagination can guide attention and intentional choices; outcomes also depend on circumstances, timing, and other people.</p>
            </div>
          </section>

          <section className="session-step gratitude-step">
            <div className="step-heading"><span className="step-number">04</span><div><div className="eyebrow">GRATITUDE · CONNECT WITH WHAT SUPPORTS YOU</div><p>{theme.gratitude}</p></div></div>
            <p className="gratitude-intro">Notice your place in the wider world around you: the people, resources, opportunities, and moments that support you.</p>
            <textarea aria-label="What you appreciate" className="gratitude-input" value={gratitude} maxLength={800} onChange={(event) => setGratitude(event.target.value)} placeholder="A person, a resource, an opportunity, or something small…" rows={2} />
          </section>

          <section className="session-step action-step">
            <div className="step-heading"><span className="step-number">05</span><div><div className="eyebrow">ALIGNED ACTION · CHOOSE WHAT FEELS POSSIBLE</div><p>After your reflection, visualization, and gratitude, notice one practical step that fits your intention.</p></div></div>
            <label className="action-toggle"><input type="checkbox" checked={includeAction} onChange={(event) => setIncludeAction(event.target.checked)} /> Include a next step</label>
            {includeAction && <textarea aria-label="Edit your suggested action" value={actionText ?? theme.action} onChange={(event) => setActionText(event.target.value)} rows={2} />}
          </section>

          <fieldset className="mood-field">
            <legend>MOOD CHECK-IN <span>Optional; your session is complete either way.</span></legend>
            <div className="mood-options">
              {moods.map((option) => <button key={option} type="button" className={`mood-option ${mood === option ? "selected" : ""}`} onClick={() => setMood(mood === option ? "" : option)} aria-pressed={mood === option}>{option}</button>)}
              {mood && <button type="button" className="mood-skip" onClick={() => setMood("")}>Clear selection</button>}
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
            <h2>Every return adds to your practice.</h2>
            <p>Each effort carries something forward. Let your rhythm grow at a pace that fits your life.</p>
            <div className="aside-divider" />
            <strong>Evidence to notice</strong>
            <p>{theme.evidence}</p>
          </div>
          {theme.note && <div className="health-note"><strong>A gentle note</strong><p>{theme.note}</p></div>}
          <div className="privacy-card"><ShieldCheck size={17} /><div><strong>Your reflections stay here.</strong><p>Your practice lives in this browser. Export or clear your saved data in Settings.</p><Link to="/settings">Privacy & data settings <ArrowRight size={13} /></Link></div></div>
        </aside>
      </section>
    </>
  );
}
