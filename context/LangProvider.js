"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "@/lib/i18n";

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState("en");

  // On first load: use saved choice, else the browser language, else English
  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem("gap-lang");
    } catch {}
    const guess = (navigator.language || "en").slice(0, 2);
    const next = translations[saved] ? saved : translations[guess] ? guess : "en";
    setLangState(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem("gap-lang", l);
    } catch {}
  };

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);