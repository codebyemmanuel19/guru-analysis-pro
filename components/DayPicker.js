"use client";

import { useLang } from "@/context/LangProvider";
import { locales } from "@/lib/i18n";

export default function DayPicker({ days, active, onChange }) {
  const { lang } = useLang();
  return (
    <div className="days">
      {days.map((d, i) => (
        <button key={i} aria-pressed={i === active} onClick={() => onChange(i)}>
          <small>{d.toLocaleDateString(locales[lang], { weekday: "short" })}</small>
          <b>{d.getDate()}</b>
        </button>
      ))}
    </div>
  );
}