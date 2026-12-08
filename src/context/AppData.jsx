import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { emptyAppData } from "../data/content.js";

const STORAGE_KEY = "manifest-grounded-data-v1";
const AppDataContext = createContext(null);

function readSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { data: emptyAppData, error: "" };
    const parsed = JSON.parse(saved);
    return {
      data: {
        ...emptyAppData,
        ...parsed,
        settings: { ...emptyAppData.settings, ...parsed.settings },
        goals: Array.isArray(parsed.goals) ? parsed.goals : [],
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        hiddenAffirmations: Array.isArray(parsed.hiddenAffirmations) ? parsed.hiddenAffirmations : [],
        customAffirmations: parsed.customAffirmations && typeof parsed.customAffirmations === "object" ? parsed.customAffirmations : {},
      },
      error: "",
    };
  } catch (error) {
    console.error("Could not read locally saved Manifest data.", error);
    return { data: emptyAppData, error: "Saved browser data needs attention. Manifest started with an empty space; review your browser storage before continuing." };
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
      setStorageError("Your browser storage needs attention before changes can be saved. Export a backup of anything you want to keep.");
    }
  }, [data]);

  const actions = useMemo(() => ({
    addGoal(goal) {
      setData((current) => ({ ...current, goals: [{ ...goal, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: "active" }, ...current.goals] }));
    },
    updateGoal(id, updates) {
      setData((current) => ({ ...current, goals: current.goals.map((goal) => goal.id === id ? { ...goal, ...updates } : goal) }));
    },
    removeGoal(id) {
      setData((current) => ({ ...current, goals: current.goals.filter((goal) => goal.id !== id) }));
    },
    addSession(session) {
      setData((current) => ({ ...current, sessions: [{ ...session, id: crypto.randomUUID(), createdAt: new Date().toISOString(), actionCompleted: false, evidence: "" }, ...current.sessions] }));
    },
    updateSession(id, updates) {
      setData((current) => ({ ...current, sessions: current.sessions.map((session) => session.id === id ? { ...session, ...updates } : session) }));
    },
    toggleFavorite(id) {
      setData((current) => ({
        ...current,
        favorites: current.favorites.includes(id) ? current.favorites.filter((favorite) => favorite !== id) : [...current.favorites, id],
      }));
    },
    toggleHidden(id) {
      setData((current) => ({
        ...current,
        hiddenAffirmations: current.hiddenAffirmations.includes(id)
          ? current.hiddenAffirmations.filter((item) => item !== id)
          : [...current.hiddenAffirmations, id],
      }));
    },
    updateAffirmation(id, text) {
      setData((current) => ({ ...current, customAffirmations: { ...current.customAffirmations, [id]: text } }));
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
