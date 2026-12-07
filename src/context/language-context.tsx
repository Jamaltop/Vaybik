"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS } from "@/config/translations";
import type { Locale } from "@/types/vaybik";

const STORAGE_KEY = "vaybik_locale";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (typeof TRANSLATIONS)[Locale];
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "ru",
  setLocale: () => {},
  t: TRANSLATIONS.ru,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ru");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "ru" || saved === "en" || saved === "az") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage read failure
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write failure
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
