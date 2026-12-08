import { useState } from "react";
import { Download, ShieldCheck, Trash2 } from "lucide-react";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";

export default function SettingsPage() {
  const { data, actions } = useAppData();
  const [cleared, setCleared] = useState(false);

  function clearData() {
    if (!window.confirm("Permanently remove all goals, sessions, reflections, favorites, and saved preferences from this browser?")) return;
    actions.clearSavedData();
    setCleared(true);
  }

  return (
    <>
      <PageHeading eyebrow="YOUR SETTINGS" title={<>Your space,<br /><em>your choices.</em></>} subtitle="Your practice lives in this browser. Manage your saved reflections and take a backup whenever you like." action={<span className="heading-stamp"><ShieldCheck size={16} /> LOCAL-FIRST</span>} />
      <div className="settings-layout">
        <section className="panel settings-panel">
          <div className="eyebrow">PRACTICE PREFERENCES</div><h2>Set a comfortable default.</h2>
          <label className="field-label">PREFERRED SESSION LENGTH
            <select value={data.settings.duration} onChange={(event) => actions.updateSettings({ duration: Number(event.target.value) })}>
              <option value="2">2 minutes</option><option value="5">5 minutes</option><option value="10">10 minutes</option>
            </select>
          </label>
          <label className="field-label">CURRENCY FOR NEW MONEY GOALS
            <select value={data.settings.currency} onChange={(event) => actions.updateSettings({ currency: event.target.value })}>
              <option value="INR">INR — Indian rupee</option><option value="USD">USD — US dollar</option><option value="EUR">EUR — euro</option><option value="GBP">GBP — British pound</option>
            </select>
            <span className="field-hint">Saved with new targets. Existing amounts keep their original currency.</span>
          </label>
          <label className="field-label">REMINDER PREFERENCE
            <span className="settings-toggle-row"><span>Reminders: {data.settings.reminders ? "On" : "Paused"}</span><input type="checkbox" checked={data.settings.reminders} onChange={(event) => actions.updateSettings({ reminders: event.target.checked })} /></span>
            <span className="field-hint">Your reminder preference is saved locally.</span>
          </label>
        </section>

        <section className="panel settings-panel privacy-settings">
          <div className="eyebrow">PRIVACY & DATA</div><h2>Your reflections are personal.</h2>
          <div className="privacy-explainer"><ShieldCheck size={20} /><p>Goals, session notes, mood check-ins, and preferences live in this browser’s local storage on your device.</p></div>
          <p className="privacy-caveat">Anyone using this browser profile or device can view locally stored entries. Export a backup or clear your saved data whenever you choose.</p>
          <div className="settings-actions">
            <button type="button" className="button button-dark" onClick={actions.exportData}><Download size={15} /> Export my data</button>
            <button type="button" className="button button-outline" onClick={clearData}><Trash2 size={15} /> Delete local data</button>
          </div>
          {cleared && <p className="success-message" role="status">Saved data cleared from this browser.</p>}
        </section>
      </div>
      <p className="settings-version">Manifest pairs reflection with practical choices. Outcomes also involve circumstances, timing, and other people.</p>
    </>
  );
}
