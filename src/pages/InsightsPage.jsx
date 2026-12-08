import { useMemo } from "react";
import { ArrowDownRight, ChartNoAxesCombined, CircleHelp } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { EmptyState } from "./GoalsPage.jsx";

function localDayKey(date) {
  const localDate = new Date(date);
  localDate.setHours(0, 0, 0, 0);
  return localDate.getTime();
}

export default function InsightsPage() {
  const { data } = useAppData();
  const activity = useMemo(() => {
    const days = [];
    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - offset);
      date.setHours(0, 0, 0, 0);
      const entries = data.sessions.filter((session) => localDayKey(session.createdAt) === date.getTime());
      days.push({
        day: new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date),
        reflections: entries.length,
        actions: entries.filter((session) => session.actionCompleted).length,
      });
    }
    return days;
  }, [data.sessions]);

  const moodCount = data.sessions.filter((session) => session.mood).length;
  const attempts = data.sessions.filter((session) => session.selectedAction).length;
  const completed = data.sessions.filter((session) => session.actionCompleted).length;

  return (
    <>
      <PageHeading eyebrow="INSIGHTS, WITHOUT JUDGMENT" title={<>Notice your<br /><em>own patterns.</em></>} subtitle="These summaries use only sessions saved in this browser. There is no score to reach and no mood trend you need to improve." action={<span className="heading-stamp"><ChartNoAxesCombined size={16} /> YOUR DATA ONLY</span>} />
      {data.sessions.length === 0 ? (
        <EmptyState title="Nothing to measure yet." copy="Save a reflection when you’re ready. Your insights will be based on your own activity, not example data." />
      ) : (
        <>
          <section className="metrics-grid insight-metrics">
            <InsightMetric label="Reflections saved" value={data.sessions.length} />
            <InsightMetric label="Visualizations saved" value={data.sessions.filter((session) => session.visualization || session.feltQuality).length} />
            <InsightMetric label="Gratitude notes" value={data.sessions.filter((session) => session.gratitude).length} />
            <InsightMetric label="Actions marked tried" value={`${completed} / ${attempts}`} />
            <InsightMetric label="Optional mood check-ins" value={moodCount} />
          </section>
          <section className="panel insight-chart">
            <div className="panel-heading"><div><div className="eyebrow">LAST SEVEN DAYS</div><h2>Sessions you chose to save</h2></div><span className="chart-legend"><span><i className="legend-dot legend-dark" />Saved sessions</span></span></div>
            <div className="chart-wrap" role="img" aria-label="Chart of saved reflection sessions by day for the last seven days.">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activity} margin={{ top: 10, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#e9ede8" strokeDasharray="3 5" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#87918b", fontSize: 11 }} dy={10} />
                  <Tooltip contentStyle={{ border: "1px solid #e6e9e3", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="reflections" name="Saved sessions" stroke="#1d624f" strokeWidth={2.5} fill="#d9ee79" fillOpacity={0.28} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </>
      )}
      <div className="insight-disclaimer"><CircleHelp size={17} /><p><strong>Mood is information, not a goal.</strong> Check-ins are optional. A different mood is not a failure, and you never need to feel better to use this space.</p></div>
      {data.sessions.length > 0 && <p className="insight-footnote"><ArrowDownRight size={14} /> Action counts reflect only the actions you marked as tried.</p>}
    </>
  );
}

function InsightMetric({ label, value }) {
  return <article className="metric-card insight-metric"><div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className="metric-bottom"><span>From your saved sessions</span></div></article>;
}
