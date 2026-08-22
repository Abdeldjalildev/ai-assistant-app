import { useState, useEffect } from "react";
import { SettingsContext } from "./SettingsContext.js";

const DEFAULT_SETTINGS = {
  darkMode: false,
  language: "en",
  apiKey: "",
  voice: true,
  user: null, // { name: string, email: string } | null
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const raw = localStorage.getItem("settings");
      if (raw) {
        const parsed = JSON.parse(raw);
        // Legacy migration: user used to be a string
        if (typeof parsed.user === "string") {
          parsed.user = { name: parsed.user, email: "" };
        }
        return { ...DEFAULT_SETTINGS, ...parsed };
      }
    } catch (err) {
      console.error("[SettingsProvider] Corrupted settings:", err);
      localStorage.removeItem("settings");
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [settings.darkMode]);

  useEffect(() => {
    document.documentElement.dir = settings.language === "ar" ? "rtl" : "ltr";
  }, [settings.language]);

  // NEW: Sync lang attribute for screen readers, fonts, and TTS voice selection
  useEffect(() => {
    document.documentElement.lang = settings.language;
  }, [settings.language]);

  const updateSettings = (partial) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  const login = (userData) => updateSettings({ user: userData });
  const logout = () => updateSettings({ user: null });

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, login, logout }}>
      {children}
    </SettingsContext.Provider>
  );
}