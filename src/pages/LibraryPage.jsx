import { useMemo, useState } from "react";
import { ArrowRight, Eye, EyeOff, Heart, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";
import { levels, themes, tones } from "../data/content.js";

export default function LibraryPage() {
  const { data, actions } = useAppData();
  const [themeFilter, setThemeFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [toneFilter, setToneFilter] = useState("all");
  const [showHidden, setShowHidden] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const navigate = useNavigate();

  const affirmations = useMemo(() => themes.flatMap((theme) => theme.affirmations.map((affirmation) => ({
    ...affirmation,
    themeId: theme.id,
    themeLabel: theme.label,
    key: `${theme.id}:${affirmation.level}`,
    text: data.customAffirmations[`${theme.id}:${affirmation.level}`] ?? affirmation.text,
  }))).filter((item) => {
    const hidden = data.hiddenAffirmations.includes(item.key);
    return (showHidden || !hidden)
      && (themeFilter === "all" || item.themeId === themeFilter)
      && (levelFilter === "all" || item.level === levelFilter)
      && (toneFilter === "all" || item.tone === toneFilter)
      && (!favoritesOnly || data.favorites.includes(item.key));
  }), [data.customAffirmations, data.favorites, data.hiddenAffirmations, favoritesOnly, levelFilter, showHidden, themeFilter, toneFilter]);

  function useAffirmation(item) {
    actions.updateSettings({ theme: item.themeId, level: item.level, tone: item.tone });
    navigate("/");
  }

  return (
    <>
      <PageHeading eyebrow="AFFIRMATION LIBRARY" title={<>Find words that<br /><em>feel possible.</em></>} subtitle="Try on a thought. Keep what fits, edit it in your own voice, and choose a stretch that feels right for today." action={<span className="heading-stamp"><Sparkles size={16} /> GROUNDED & OPEN</span>} />
      <section className="library-controls" aria-label="Filter affirmations">
        <label className="field-label">THEME<select value={themeFilter} onChange={(event) => setThemeFilter(event.target.value)}><option value="all">All themes</option>{themes.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <label className="field-label">STRETCH LEVEL<select value={levelFilter} onChange={(event) => setLevelFilter(event.target.value)}><option value="all">All levels</option>{levels.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <label className="field-label">TONE<select value={toneFilter} onChange={(event) => setToneFilter(event.target.value)}><option value="all">All tones</option>{tones.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <button className={`text-button favorite-filter ${favoritesOnly ? "filter-active" : ""}`} type="button" aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly((value) => !value)}><Heart size={15} fill={favoritesOnly ? "currentColor" : "none"} />Favorites</button>
        <button className="text-button hidden-toggle" type="button" onClick={() => setShowHidden((value) => !value)}>{showHidden ? <EyeOff size={15} /> : <Eye size={15} />}{showHidden ? "Hide hidden" : "Show hidden"}</button>
      </section>
      <div className="library-grid">
        {affirmations.map((item) => {
          const isHidden = data.hiddenAffirmations.includes(item.key);
          const isFavorite = data.favorites.includes(item.key);
          return (
            <article key={item.key} className={`affirmation-card ${isHidden ? "is-hidden" : ""}`}>
              <div className="affirmation-card-meta"><span>{item.themeLabel}</span><span>{item.level} · {item.tone}</span></div>
              <p>“{item.text}”</p>
              <div className="affirmation-card-actions">
                <button className="button button-dark" type="button" onClick={() => useAffirmation(item)}>Use today <ArrowRight size={14} /></button>
                <button className={`icon-button favorite-button ${isFavorite ? "is-favorite" : ""}`} type="button" aria-label={isFavorite ? "Remove favorite" : "Favorite affirmation"} aria-pressed={isFavorite} onClick={() => actions.toggleFavorite(item.key)}><Heart size={17} fill={isFavorite ? "currentColor" : "none"} /></button>
                <button className="icon-button" type="button" aria-label={isHidden ? "Unhide affirmation" : "Hide affirmation"} onClick={() => actions.toggleHidden(item.key)}>{isHidden ? <Eye size={17} /> : <EyeOff size={17} />}</button>
              </div>
            </article>
          );
        })}
      </div>
      {affirmations.length === 0 && <p className="empty-inline">Your filters are ready for a new combination. Adjust a choice to explore more affirmations.</p>}
      <p className="library-edit-note">You can edit an affirmation in your <Link to="/">Today session</Link>. Stretch level and tone are separate choices.</p>
    </>
  );
}
