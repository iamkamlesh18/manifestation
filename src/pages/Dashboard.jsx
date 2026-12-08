import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Heart, Plus, Sparkles, Sprout, Target, X } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { initialIntentions, weeklyData } from "../data/intentions.js";
import { IntentionRow, Metric } from "../components/Layout.jsx";

export default function Dashboard() {
  const [checked, setChecked] = useState(false);
  const [intentions, setIntentions] = useState(initialIntentions);
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const today = new Date();
  const todayLabel = today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).toUpperCase();
  const practiceDate = `${String(today.getMonth() + 1).padStart(2, "0")}/${String(today.getDate()).padStart(2, "0")}`;

  function addIntention(event) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setIntentions((current) => [...current, { title, category: "NEW INTENTION", progress: 0, color: "green" }]);
    setDraft("");
    setModalOpen(false);
  }

  return (
    <>
      <section className="welcome-row">
        <div>
          <div className="eyebrow welcome-eyebrow"><span className="status-dot" />{todayLabel}</div>
          <h1 className="welcome-title">Good morning,<br /><span>Alex.</span></h1>
          <p className="welcome-copy">You’re becoming someone you’re proud of. <span>Keep going.</span></p>
        </div>
        <div className="moon-art" role="img" aria-label="Crescent moon beneath the stars">
          <div className="moon-inner" /><span className="moon-star star-one">✳</span><span className="moon-star star-two">✦</span><span className="moon-star star-three">·</span><span className="moon-caption">A new week<br />to begin again</span>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Your weekly highlights">
        <Metric icon={Target} label="Intentions in motion" value={intentions.length} note="One step at a time" trend="+1 this month" accent="lime" />
        <Metric icon={Sprout} label="Days showing up" value="12" note="Your longest streak yet" trend="↑ 3 days" accent="green" />
        <Metric icon={Heart} label="Time for yourself" value="3.5h" note="A little goes a long way" trend="+24% this week" accent="coral" />
      </section>

      <section className="dashboard-grid">
        <div className="panel progress-panel">
          <div className="panel-heading">
            <div><div className="eyebrow">THE BIG PICTURE</div><h2>Your alignment, over time</h2></div>
            <button className="select-button">This week <ChevronDown size={14} /></button>
          </div>
          <div className="chart-legend"><span><i className="legend-dot legend-dark" />Aligned actions</span><span><i className="legend-dot legend-light" />Mindful moments</span></div>
          <div className="chart-wrap" role="img" aria-label="Area chart showing aligned actions rising overall from Monday through Sunday, with mindful moments following the same trend.">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData} margin={{ top: 8, right: 4, left: -26, bottom: 0 }}>
                <defs>
                  <linearGradient id="alignFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1d624f" stopOpacity={0.17} /><stop offset="100%" stopColor="#1d624f" stopOpacity={0} /></linearGradient>
                  <linearGradient id="mindFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d9ee79" stopOpacity={0.34} /><stop offset="100%" stopColor="#d9ee79" stopOpacity={0.02} /></linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e9ede8" strokeDasharray="3 5" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#87918b", fontSize: 11 }} dy={10} />
                <Tooltip contentStyle={{ border: "1px solid #e6e9e3", borderRadius: 8, fontSize: 12, boxShadow: "0 8px 24px #17252212" }} />
                <Area type="monotone" dataKey="mindful" name="Mindful moments" stroke="#bfd654" strokeWidth={2} fill="url(#mindFill)" />
                <Area type="monotone" dataKey="aligned" name="Aligned actions" stroke="#1d624f" strokeWidth={2.5} fill="url(#alignFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-footnote"><span><span className="footnote-arrow">↗</span> You’re showing up <strong>more consistently</strong> this week.</span><span>YOUR WEEK, AT A GLANCE</span></div>
        </div>

        <div className="panel practice-panel">
          <div className="panel-heading"><div><div className="eyebrow">A MOMENT FOR YOU</div><h2>Today’s practice</h2></div><span className="practice-day">{practiceDate.split("/")[0]}<span>/</span>{practiceDate.split("/")[1]}</span></div>
          <div className="practice-illustration"><div className="practice-orbit orbit-a" /><div className="practice-orbit orbit-b" /><div className="practice-sun" /><span className="practice-spark spark-a">✳</span><span className="practice-spark spark-b">✦</span><span className="practice-spark spark-c">·</span></div>
          <div className="practice-kicker">5 MIN · MORNING RESET</div>
          <h3>Picture how it feels<br />when it all works out.</h3>
          <p>Take a breath. Meet the version of you who already made it.</p>
          <button className={`button button-dark practice-button ${checked ? "practice-done" : ""}`} onClick={() => setChecked((value) => !value)}>
            {checked ? <><Check size={16} /> Practice complete</> : <>Begin your practice <ArrowRight size={16} /></>}
          </button>
          <div className="practice-completion">{checked ? "Beautiful. You made space for yourself." : "A small promise to yourself, kept."}</div>
        </div>
      </section>

      <section className="intentions-section">
        <div className="section-title-row">
          <div><div className="eyebrow">WHAT YOU’RE CALLING IN</div><h2>Your intentions</h2></div>
          <button className="text-button" onClick={() => setModalOpen(true)}>Add intention <Plus size={16} /></button>
        </div>
        <div className="intentions-list">
          {intentions.map((item, index) => <IntentionRow key={`${item.title}-${index}`} {...item} index={index + 1} />)}
        </div>
      </section>
      {modalOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}>
          <form className="intention-modal" onSubmit={addIntention}>
            <button className="modal-close icon-button" type="button" aria-label="Close" onClick={() => setModalOpen(false)}><X size={19} /></button>
            <div className="eyebrow">MAKE SPACE FOR IT</div><h2>What are you calling in?</h2>
            <p>Give your intention a few words. You can shape the details as you go.</p>
            <label htmlFor="intention-input">MY INTENTION</label>
            <input id="intention-input" autoFocus maxLength={100} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="I want to make more room for…" />
            <button className="button button-dark" type="submit" disabled={!draft.trim()}>Plant this intention <ArrowRight size={16} /></button>
          </form>
        </div>
      )}
    </>
  );
}
