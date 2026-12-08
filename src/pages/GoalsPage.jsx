import { useState } from "react";
import { ArrowRight, Check, Circle, Plus, Trash2 } from "lucide-react";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { themes } from "../data/content.js";

const blankGoal = { title: "", reason: "", nextStep: "", targetDate: "", targetAmount: "", theme: "confidence" };

export default function GoalsPage() {
  const { data, actions } = useAppData();
  const [goal, setGoal] = useState(blankGoal);

  function submitGoal(event) {
    event.preventDefault();
    if (!goal.title.trim()) return;
    actions.addGoal({ ...goal, title: goal.title.trim(), reason: goal.reason.trim(), nextStep: goal.nextStep.trim(), currency: data.settings.currency });
    setGoal(blankGoal);
  }

  const activeGoals = data.goals.filter((item) => item.status === "active");
  const completedGoals = data.goals.filter((item) => item.status !== "active");

  return (
    <>
      <PageHeading eyebrow="GOAL HUB" title={<>Give your vision<br /><em>a first step.</em></>} subtitle="Connect a meaningful goal with its reason, a practical next move, and a timing that feels right." action={<span className="heading-stamp"><Circle size={15} /> YOUR PACE</span>} />
      <section className="goal-layout">
        <form className="panel data-form" onSubmit={submitGoal}>
          <div className="eyebrow">CREATE A GOAL</div><h2>What matters to you?</h2>
          <label className="field-label">GOAL
            <input maxLength={120} required value={goal.title} onChange={(event) => setGoal({ ...goal, title: event.target.value })} placeholder="What would you like to work toward?" />
          </label>
          <label className="field-label">WHY DOES THIS MATTER? <span className="field-hint">Optional</span>
            <textarea maxLength={500} value={goal.reason} onChange={(event) => setGoal({ ...goal, reason: event.target.value })} placeholder="A reason can help you reconnect with this later…" rows={3} />
          </label>
          <label className="field-label">ONE POSSIBLE NEXT STEP <span className="field-hint">Optional</span>
            <input maxLength={160} value={goal.nextStep} onChange={(event) => setGoal({ ...goal, nextStep: event.target.value })} placeholder="Something small and within reach" />
          </label>
          <div className="form-grid">
            <label className="field-label">THEME
              <select value={goal.theme} onChange={(event) => setGoal({ ...goal, theme: event.target.value })}>{themes.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select>
            </label>
            <label className="field-label">TARGET DATE <span className="field-hint">Optional</span>
              <input type="date" value={goal.targetDate} onChange={(event) => setGoal({ ...goal, targetDate: event.target.value })} />
            </label>
          </div>
          {goal.theme === "money" && <label className="field-label">OPTIONAL MONEY TARGET <span className="field-hint">Saved in {data.settings.currency}</span>
            <input type="number" min="0" step="any" inputMode="decimal" value={goal.targetAmount} onChange={(event) => setGoal({ ...goal, targetAmount: event.target.value })} placeholder="Add an amount only if useful" />
          </label>}
          <button className="button button-dark" type="submit"><Plus size={16} /> Save goal</button>
        </form>

        <section className="goal-list">
          <div className="section-title-row"><div><div className="eyebrow">YOUR GOALS</div><h2>In progress <span className="inline-count">{activeGoals.length}</span></h2></div></div>
          {activeGoals.length === 0 && <EmptyState title="Create a goal that feels meaningful." copy="Begin with one intention, or let a daily reflection guide your next step." />}
          {activeGoals.map((item) => <GoalCard key={item.id} goal={item} currency={data.settings.currency} onComplete={() => actions.updateGoal(item.id, { status: "complete" })} onDelete={() => actions.removeGoal(item.id)} />)}
          {completedGoals.length > 0 && <div className="completed-goals"><div className="eyebrow">COMPLETED</div>{completedGoals.map((item) => <GoalCard key={item.id} goal={item} currency={data.settings.currency} onComplete={() => actions.updateGoal(item.id, { status: "active" })} onDelete={() => actions.removeGoal(item.id)} completed />)}</div>}
        </section>
      </section>
    </>
  );
}

function GoalCard({ goal, currency, onComplete, onDelete, completed = false }) {
  return (
    <article className={`goal-card ${completed ? "goal-completed" : ""}`}>
      <div className="goal-card-top"><span className="intention-category">{themes.find((theme) => theme.id === goal.theme)?.label ?? "GOAL"}</span><button className="icon-button delete-button" type="button" aria-label={`Delete ${goal.title}`} onClick={onDelete}><Trash2 size={15} /></button></div>
      <h3>{goal.title}</h3>
      {goal.reason && <p className="goal-reason">{goal.reason}</p>}
      {goal.nextStep && <div className="goal-next-step"><ArrowRight size={14} /><span>{goal.nextStep}</span></div>}
      {goal.targetAmount && <div className="goal-date">OPTIONAL TARGET · {new Intl.NumberFormat((goal.currency ?? currency) === "INR" ? "en-IN" : "en-US", { style: "currency", currency: goal.currency ?? currency, maximumFractionDigits: 2 }).format(Number(goal.targetAmount))}</div>}
      {goal.targetDate && <div className="goal-date">TARGET · {new Date(`${goal.targetDate}T00:00:00`).toLocaleDateString()}</div>}
      <button className="goal-status-button" type="button" onClick={onComplete}>{completed ? <><Circle size={15} /> Return to active</> : <><Check size={15} /> Mark goal complete</>}</button>
    </article>
  );
}

export function EmptyState({ title, copy }) {
  return <div className="empty-state"><div className="empty-orbit" /><h3>{title}</h3><p>{copy}</p></div>;
}
