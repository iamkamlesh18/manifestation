import { ArrowRight, AudioLines, Moon, Sun, Wind } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";

const rituals = [
  { title: "Morning intention", time: "2 MIN", icon: Sun, description: "Name what matters and choose one small action for the day.", duration: 2 },
  { title: "Midday reset", time: "5 MIN", icon: Wind, description: "Pause, notice what is asking for your attention, and begin again.", duration: 5 },
  { title: "Evening evidence", time: "10 MIN", icon: Moon, description: "Reflect on what you tried, what you learned, and what can wait.", duration: 10 },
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
      <PageHeading eyebrow="RITUAL BUILDER" title={<>Small practices,<br /><em>your way.</em></>} subtitle="Choose a starting point, set the length, and adapt it to the day you actually have." action={<span className="heading-stamp"><AudioLines size={16} /> 2 · 5 · 10 MIN</span>} />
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
