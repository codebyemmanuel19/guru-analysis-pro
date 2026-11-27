"use client";

import { useLang } from "@/context/LangProvider";
import { languageNames } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  return (
    <select
      className="lang"
      aria-label="Language"
      value={lang}
      onChange={(e) => setLang(e.target.value)}
    >
      {Object.entries(languageNames).map(([code, name]) => (
        <option key={code} value={code}>
          {name}
        </option>
      ))}
    </select>
  );
}