import { useCallback } from "react";
import { create } from "zustand";
import { defaultLocale, locales, messages, type Locale, type MessageKey } from "./messages";

interface I18nState {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

const STORAGE_KEY = "eco.locale";

/** Resolve browser/system language preferences against the locales Vitalis supports. */
export function resolveBrowserLocale(
  preferredLanguages: readonly string[] = [],
  fallbackLanguage?: string,
): Locale {
  for (const candidate of [...preferredLanguages, fallbackLanguage ?? ""]) {
    const language = candidate.trim().replace(/_/g, "-").split("-")[0]?.toLowerCase();
    if (language && (locales as readonly string[]).includes(language)) {
      return language as Locale;
    }
  }
  return defaultLocale;
}

function readStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored && (locales as readonly string[]).includes(stored) ? (stored as Locale) : null;
  } catch {
    // Storage can be unavailable in restricted/private browsing contexts.
    return null;
  }
}

export const useI18nStore = create<I18nState>((set) => ({
  locale: defaultLocale,
  setLocale: (locale) => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, locale);
      } catch {
        // Keep the preference active for this session even if persistence is blocked.
      }
    }
    if (typeof document !== "undefined") document.documentElement.lang = locale;
    set({ locale });
  },
}));

/** French is the starting language; only an explicit choice by the person overrides it. */
export function initI18n() {
  if (typeof window === "undefined") return;
  const locale = readStoredLocale() ?? defaultLocale;
  document.documentElement.lang = locale;
  useI18nStore.setState({ locale });
}

export function useI18n() {
  const { locale, setLocale } = useI18nStore();
  const t = useCallback(
    (key: MessageKey): string => messages[locale][key] ?? messages[defaultLocale][key] ?? key,
    [locale],
  );
  return { locale, setLocale, t };
}
