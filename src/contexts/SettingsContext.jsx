import { createContext, useContext, useState, useEffect } from "react";

/**
 * @typedef {Object} Settings
 * @property {boolean} darkMode
 * @property {string} language   // 2-letter code: "en" | "ar" | "fr"
 * @property {string} apiKey
 * @property {boolean} voice
 */

const DEFAULT_SETTINGS = {
  darkMode: false,
  language: "en",
  apiKey: "",
  voice: true,
};

const SettingsContext = createContext(null);

/**
 * Provides global application settings backed by localStorage.
 * All descendants re-render immediately when settings change.
 */
export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  // Hydrate from localStorage once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("settings");
      if (raw) {
        const parsed = JSON.parse(raw);
        setSettings((prev) => ({ ...prev, ...parsed }));
      }
    } catch (err) {
      console.error("[SettingsProvider] Failed to hydrate settings:", err);
      localStorage.removeItem("settings");
    }
  }, []);

  // Persist to localStorage on every change.
  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  // Apply dark mode without clobbering other body classes.
  useEffect(() => {
    document.body.classList.toggle("dark", settings.darkMode);
  }, [settings.darkMode]);

  /**
   * Merges partial updates into the current settings object.
   * @param {Partial<Settings>} partial
   */
  const updateSettings = (partial) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

/**
 * Hook for consuming global settings.
 * @returns {{ settings: Settings, updateSettings: (partial: Partial<Settings>) => void }}
 */
export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be called within a <SettingsProvider>");
  }
  return ctx;
}