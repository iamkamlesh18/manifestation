import { useState } from "react";
import { Download, ShieldCheck, Trash2 } from "lucide-react";
import { PageHeading } from "../components/Layout.jsx";
import { useAppData } from "../context/AppData.jsx";

export default function SettingsPage() {
  const { data, actions } = useAppData();
  const [cleared, setCleared] = useState(false);

  function clearData() {
    if (!window.confirm("Delete all goals, sessions, reflections, favorites, and saved preferences from this browser? This cannot be undone.")) return;
    actions.clearSavedData();
    setCleared(true);
  }

  return (
    <>
      <PageHeading eyebrow="YOUR SETTINGS" title={<>Your space,<br /><em>your choices.</em></>} subtitle="This app has no account or cloud sync. Manage what stays in this browser and what you take with you." action={<span className="heading-stamp"><ShieldCheck size={16} /> LOCAL-FIRST</span>} />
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
            <span className="field-hint">Saved with new targets. Changing it does not convert existing amounts.</span>
          </label>
          <label className="field-label">REMINDER PREFERENCE
            <span className="settings-toggle-row"><span>{data.settings.reminders ? "Preference saved: reminders on" : "Preference saved: reminders off"}</span><input type="checkbox" checked={data.settings.reminders} onChange={(event) => actions.updateSettings({ reminders: event.target.checked })} /></span>
            <span className="field-hint">This preference is saved locally. The app does not send notifications.</span>
          </label>
        </section>

        <section className="panel settings-panel privacy-settings">
          <div className="eyebrow">PRIVACY & DATA</div><h2>Your reflections are personal.</h2>
          <div className="privacy-explainer"><ShieldCheck size={20} /><p>Goals, session notes, mood check-ins, and preferences are stored in this browser’s local storage. They are not sent to an account or cloud service.</p></div>
          <p className="privacy-caveat">This browser storage is not encrypted. Anyone with access to this browser profile or device may be able to view it. Use Export to keep a backup, or clear your data when you’re done.</p>
          <div className="settings-actions">
            <button type="button" className="button button-dark" onClick={actions.exportData}><Download size={15} /> Export my data</button>
            <button type="button" className="button button-outline" onClick={clearData}><Trash2 size={15} /> Delete local data</button>
          </div>
          {cleared && <p className="success-message" role="status">Saved data cleared from this browser.</p>}
        </section>
      </div>
      <p className="settings-version">Manifest is a reflection and action tool, not a promise of results or a replacement for professional support.</p>
    </>
  );
}
