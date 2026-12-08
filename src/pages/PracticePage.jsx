import { ArrowLeft, ArrowRight, Eye, Heart, Sparkles } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAppData } from "../context/AppData.jsx";
import { calmAffirmations, hoOponoponoPhrases, intentions, intentionAffirmations, spiritualAffirmations } from "../data/journey.js";

const practiceSteps = [
  { title: "Peace & presence", eyebrow: "01 · SETTLE INTO CALM", type: "affirmation", lines: calmAffirmations, intro: "Let the first words bring you gently into this moment." },
  { title: "Divine identity", eyebrow: "02 · CONNECT WITH YOUR SPIRIT", type: "affirmation", lines: spiritualAffirmations, intro: "Welcome the spiritual words that carry meaning for you." },
  { title: "Your chosen intention", eyebrow: "03 · SPEAK WHAT YOU’RE CALLING IN", type: "affirmation", intro: "Choose an affirmation that speaks to what matters to you." },
  { title: "See it. Feel it.", eyebrow: "04 · VISUALIZE YOUR MOMENT", type: "visualization" },
  { title: "Give thanks", eyebrow: "05 · WELCOME GRATITUDE", type: "gratitude" },
  { title: "Four phrases of love", eyebrow: "06 · HOʻOPONOPONO REFLECTION", type: "forgiveness" },
];

export default function PracticePage() {
  const { data, actions } = useAppData();
  const navigate = useNavigate();
  const draft = data.activeJourney;

  if (!draft) return <Navigate to="/" replace />;

  const step = practiceSteps[draft.step] ?? practiceSteps[0];
  const intention = intentions.find((item) => item.id === draft.intentionId) ?? intentions[0];
  const lines = step.type === "affirmation"
    ? step.lines ?? intentionAffirmations[draft.intentionId] ?? intentionAffirmations.peace
    : [];
  const chosenAffirmation = draft.affirmations?.[draft.step] ?? lines[0] ?? "";

  function chooseAffirmation(text) {
    if (!text) return;
    actions.updateJourney({
      affirmations: { ...draft.affirmations, [draft.step]: text },
    });
  }

  function moveStep(direction) {
    if (step.type === "affirmation" && !draft.affirmations?.[draft.step]) {
      actions.updateJourney({ affirmations: { ...draft.affirmations, [draft.step]: lines[0] } });
    }
    const nextStep = draft.step + direction;
    if (nextStep < 0) {
      navigate("/");
      return;
    }
    if (nextStep >= practiceSteps.length) {
      navigate("/alignment");
      return;
    }
    actions.updateJourney({ step: nextStep });
  }

  return (
    <>
      <header className="practice-page-heading">
        <div className="eyebrow">YOUR THREE-PAGE JOURNEY · 02</div>
        <h1>Affirm what matters.<br /><em>Feel it in your body.</em></h1>
        <p>{intention.note} Move through each reflection at your own pace.</p>
      </header>

      <div className="practice-progress" aria-label={`Practice step ${draft.step + 1} of ${practiceSteps.length}`}>
        {practiceSteps.map((item, index) => (
          <button key={item.eyebrow} type="button" className={`practice-progress-step ${index === draft.step ? "active" : ""} ${index < draft.step ? "complete" : ""}`} onClick={() => actions.updateJourney({ step: index })} aria-current={index === draft.step ? "step" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span><span className="practice-progress-label">{item.title}</span>
          </button>
        ))}
      </div>

      <section className={`practice-stage stage-${step.type}`}>
        <div className="practice-stage-top">
          <div className="eyebrow">{step.eyebrow}</div>
          <span className="stage-count">{String(draft.step + 1).padStart(2, "0")} <i>/ 06</i></span>
        </div>
        <h2>{step.title}</h2>
        {step.intro && <p className="practice-stage-intro">{step.intro}</p>}

        {step.type === "affirmation" && (
          <div className="affirmation-choice-list">
            {lines.map((line) => (
              <button key={line} type="button" className={`affirmation-choice-line ${chosenAffirmation === line ? "selected" : ""}`} onClick={() => chooseAffirmation(line)} aria-pressed={chosenAffirmation === line}>
                <Sparkles size={16} /><span>{line}</span><span className="affirmation-choice-mark">{chosenAffirmation === line ? "CHOSEN" : "CHOOSE"}</span>
              </button>
            ))}
            <label className="field-label custom-affirmation">YOUR OWN WORDING
              <textarea value={chosenAffirmation && !lines.includes(chosenAffirmation) ? chosenAffirmation : ""} onChange={(event) => chooseAffirmation(event.target.value)} placeholder="Write words that feel true in your own voice…" rows={2} maxLength={240} />
            </label>
          </div>
        )}

        {step.type === "visualization" && (
          <div className="visualization-stage-content">
            <div className="visualization-stage-art" role="img" aria-label="Warm light at a peaceful horizon">
              <div className="stage-orbit orbit-large" /><div className="stage-orbit orbit-small" /><div className="stage-sun" />
              <span className="stage-art-caption">BREATHE · SEE · FEEL</span>
            </div>
            <div className="visualization-prompts">
              <p>Picture one meaningful moment connected to <strong>{intention.label.toLowerCase()}</strong>.</p>
              <p>Welcome details: the light, the place, the people, and the rhythm of the scene.</p>
              <p>Let ease, courage, warmth, or another quality find a place in your body.</p>
              <label className="field-label">WHAT DO YOU SEE, HEAR, AND FEEL?
                <textarea value={draft.visualization} onChange={(event) => actions.updateJourney({ visualization: event.target.value })} placeholder="Describe the moment as if you are there…" rows={3} maxLength={1000} />
              </label>
              <label className="field-label">THE FEELING OR FREQUENCY I’M CULTIVATING
                <input value={draft.feltQuality} onChange={(event) => actions.updateJourney({ feltQuality: event.target.value })} placeholder="Ease, trust, courage, abundance, vitality…" maxLength={120} />
              </label>
              <p className="frequency-note"><Eye size={15} /> Let frequency describe the inner state you are practicing: a felt sense carried into the way you meet the world.</p>
            </div>
          </div>
        )}

        {step.type === "gratitude" && (
          <div className="gratitude-stage-content">
            <div className="gratitude-emblem"><Heart size={28} /></div>
            <p className="gratitude-quote">“I am grateful for the care and support present in my life today.”</p>
            <p className="gratitude-context">Offer thanks to the universe, your own practice, or the people and living world that support you. Gratitude honors what matters as you move toward what you welcome.</p>
            <label className="field-label">WHAT ARE YOU THANKFUL FOR IN THIS MOMENT?
              <textarea value={draft.gratitude} onChange={(event) => actions.updateJourney({ gratitude: event.target.value })} placeholder="Name something you appreciate and let the feeling settle…" rows={3} maxLength={1000} />
            </label>
          </div>
        )}

        {step.type === "forgiveness" && (
          <div className="forgiveness-stage-content">
            <p className="forgiveness-intro">A personal reflection with the four phrases you shared. Read them slowly, and let each phrase meet a person, a memory, or yourself with care.</p>
            <div className="forgiveness-phrases">
              {hoOponoponoPhrases.map((phrase, index) => <p key={phrase}><span>0{index + 1}</span>{phrase}</p>)}
            </div>
            <label className="field-label">WHAT WOULD YOU LIKE TO HOLD WITH KINDNESS?
              <textarea value={draft.forgiveness} onChange={(event) => actions.updateJourney({ forgiveness: event.target.value })} placeholder="Write a name, a feeling, or a few words of care…" rows={2} maxLength={700} />
            </label>
            <p className="hooponopono-note">A personal reflection inspired by the four English phrases supplied for this practice.</p>
          </div>
        )}
      </section>

      <div className="practice-stage-actions">
        <button type="button" className="button button-outline" onClick={() => moveStep(-1)}><ArrowLeft size={15} /> Previous reflection</button>
        <button type="button" className="button button-dark" onClick={() => moveStep(1)}>{draft.step === practiceSteps.length - 1 ? "Choose an aligned action" : "Continue this practice"} <ArrowRight size={15} /></button>
      </div>
    </>
  );
}
