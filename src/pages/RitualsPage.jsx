import { ArrowRight, AudioLines, Moon, Sun, Wind } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";

const rituals = [
  { title: "Morning words & vision", time: "2 MIN", icon: Sun, description: "Choose an affirmation, picture the feeling you want to practice, and meet the day.", duration: 2 },
  { title: "Midday alignment", time: "5 MIN", icon: Wind, description: "Pause, reconnect with your intention, and imagine one step that fits.", duration: 5 },
  { title: "Evening gratitude", time: "10 MIN", icon: Moon, description: "Appreciate what supported you and notice an action or lesson from today.", duration: 10 },
];

export default function RitualsPage() {
  const { actions } = useAppData();
  const navigate = useNavigate();

  function begin(duration) {
    actions.updateSettings({ duration });
    navigate("/");
  }

  return (
    <>
      <PageHeading eyebrow="RITUAL BUILDER" title={<>Words, vision,<br /><em>gratitude, action.</em></>} subtitle="Let your affirmation shape a thought. Picture the feeling, appreciate what supports you, then choose a step that feels aligned." action={<span className="heading-stamp"><AudioLines size={16} /> 2 · 5 · 10 MIN</span>} />
      <section className="ritual-grid ritual-page-grid">
        {rituals.map(({ title, time, icon: Icon, description, duration }) => (
          <article className="ritual-card" key={title}>
            <div className="ritual-top"><span>{time}</span><Icon size={20} /></div>
            <h3>{title}</h3><p>{description}</p>
            <button type="button" className="text-button" onClick={() => begin(duration)}>Start this ritual <ArrowRight size={15} /></button>
          </article>
        ))}
      </section>
      <div className="ritual-reassurance"><strong>Missed a day?</strong> There is nothing to catch up on. Start again whenever you want.</div>
    </>
  );
}
