import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { emptyAppData } from "../data/content.js";
import { intentions } from "../data/journey.js";

const STORAGE_KEY = "manifest-journey-data-v2";
const AppDataContext = createContext(null);

function readSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem("manifest-grounded-data-v1");
    if (!saved) return { data: emptyAppData, error: "" };
    const parsed = JSON.parse(saved);
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...emptyAppData,
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      }));
    }
    return {
      data: {
        ...emptyAppData,
        ...parsed,
        settings: { ...emptyAppData.settings, ...parsed.settings },
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        activeJourney: parsed.activeJourney && typeof parsed.activeJourney === "object" ? parsed.activeJourney : null,
      },
      error: "",
    };
  } catch (error) {
    console.error("Could not read locally saved Manifest data.", error);
    return { data: emptyAppData, error: "Saved browser data needs attention. Manifest opened a fresh space; review your browser storage before continuing." };
  }
}

export function AppDataProvider({ children }) {
  const [initialData] = useState(readSavedData);
  const [data, setData] = useState(initialData.data);
  const [storageError, setStorageError] = useState("");
  const [loadError, setLoadError] = useState(initialData.error);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStorageError("");
    } catch (error) {
      console.error("Could not save Manifest data in this browser.", error);
      setStorageError("Your browser storage needs attention before changes can be saved. Export a backup of important entries.");
    }
  }, [data]);

  const actions = useMemo(() => ({
    beginJourney({ intentionId, soundscape }) {
      setData((current) => ({
        ...current,
        settings: { ...current.settings, theme: intentionId, soundscape },
        activeJourney: {
          intentionId,
          soundscape,
          intentionStatement: "",
          affirmations: {},
          reflection: "",
          visualization: "",
          feltQuality: "",
          gratitude: "",
          forgiveness: "",
          selectedAction: "",
          mood: "",
          evidence: "",
          step: 0,
          startedAt: new Date().toISOString(),
        },
      }));
    },
    updateJourney(updates) {
      setData((current) => current.activeJourney
        ? { ...current, activeJourney: { ...current.activeJourney, ...updates } }
        : current);
    },
    finishJourney(practice = {}) {
      setData((current) => {
        if (!current.activeJourney) return current;
        const draft = { ...current.activeJourney, ...practice };
        const intentionId = draft.intentionId;
        return {
          ...current,
          sessions: [{
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            theme: intentionId,
            themeLabel: intentions.find((item) => item.id === intentionId)?.label ?? intentionId,
            affirmation: Object.values(draft.affirmations ?? {}).join("\n"),
            affirmations: draft.affirmations ?? {},
            intentionStatement: draft.intentionStatement,
            reflection: draft.reflection,
            visualization: draft.visualization,
            feltQuality: draft.feltQuality,
            gratitude: draft.gratitude,
            forgiveness: draft.forgiveness,
            selectedAction: draft.selectedAction || null,
            mood: draft.mood || null,
            evidence: draft.evidence || "",
            duration: current.settings.duration,
            actionCompleted: Boolean(draft.actionCompleted),
          }, ...current.sessions],
          activeJourney: null,
        };
      });
    },
    updateSession(id, updates) {
      setData((current) => ({ ...current, sessions: current.sessions.map((session) => session.id === id ? { ...session, ...updates } : session) }));
    },
    updateSettings(updates) {
      setData((current) => ({ ...current, settings: { ...current.settings, ...updates } }));
    },
    clearSavedData() {
      setData(emptyAppData);
    },
    dismissStorageError() {
      setLoadError("");
      setStorageError("");
    },
    exportData() {
      const file = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = `manifest-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 0);
    },
  }), [data]);

  const value = useMemo(() => ({ data, actions, storageError: storageError || loadError }), [data, actions, loadError, storageError]);
  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) throw new Error("useAppData must be used within AppDataProvider.");
  return context;
}
