import { useContext } from "react";
import { SettingsContext } from "../contexts/SettingsContext.js";

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings must be called within a <SettingsProvider>");
  }
  return ctx;
}