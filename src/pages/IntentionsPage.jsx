import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { initialIntentions } from "../data/intentions.js";
import { IntentionRow, PageHeading } from "../components/Layout.jsx";

export default function IntentionsPage() {
  const [intentions, setIntentions] = useState(initialIntentions);
  const [draft, setDraft] = useState("");

  function addIntention(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    setIntentions((items) => [...items, { title: draft.trim(), category: "NEW INTENTION", progress: 0, color: "green" }]);
    setDraft("");
  }

  return (
    <>
      <PageHeading eyebrow="WHAT YOU’RE CALLING IN" title={<>A life that feels<br /><em>like yours.</em></>} subtitle="The things you’re growing toward don’t need to be rushed." action={<span className="heading-stamp"><Sparkles size={16} /> YOUR INTENTIONS</span>} />
      <section className="intentions-page-list">
        <div className="section-title-row"><div><div className="eyebrow">YOUR NORTH STARS</div><h2>Keep them close.</h2></div><span className="list-count">0{intentions.length} ACTIVE</span></div>
        {intentions.map((item, index) => <IntentionRow key={`${item.title}-${index}`} {...item} index={index + 1} />)}
        <form className="add-inline-form" onSubmit={addIntention}>
          <span aria-hidden="true">＋</span>
          <input aria-label="New intention" maxLength={100} placeholder="Add a new intention…" value={draft} onChange={(event) => setDraft(event.target.value)} />
          <button type="submit" disabled={!draft.trim()}>Add intention <ArrowRight size={15} /></button>
        </form>
      </section>
      <aside className="intentions-quote"><span>“</span><p>Small steps, taken with care,<br />can change the shape of a life.</p><small>A THOUGHT TO CARRY</small></aside>
    </>
  );
}
