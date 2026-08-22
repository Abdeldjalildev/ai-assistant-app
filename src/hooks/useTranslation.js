import { useCallback } from "react";
import { useSettings } from "./useSettings";
import { translations, defaultLocale } from "../constants/translations";

export const useTranslation = () => {
  const { settings, updateSettings } = useSettings();
  const locale = settings?.language || defaultLocale;

  const setLocale = useCallback((newLocale) => {
    updateSettings({ language: newLocale });
  }, [updateSettings]);

  const t = useCallback(
    (key, vars = {}) => {
      const keys = key.split(".");
      let value = translations[locale];
      for (const k of keys) {
        value = value?.[k];
        if (value === undefined) break;
      }

      if (value === undefined) {
        let fallback = translations[defaultLocale];
        for (const k of keys) {
          fallback = fallback?.[k];
          if (fallback === undefined) break;
        }
        value = fallback ?? key;
      }

      if (typeof value === "string") {
        return value.replace(/\{(\w+)\}/g, (_, varName) =>
          vars[varName] !== undefined ? String(vars[varName]) : `{${varName}}`
        );
      }

      return value ?? key;
    },
    [locale]
  );

  return { locale, setLocale, t };
};