"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import DayPicker from "@/components/DayPicker";
import Ticket from "@/components/Ticket";
import Pricing from "@/components/Pricing";
import AlertSignup from "@/components/AlertSignup";
import { useLang } from "@/context/LangProvider";
import { usePicks } from "@/hooks/usePicks";

export default function Home() {
  const { t } = useLang();
  const { days, picks, ready } = usePicks();
  const [tier, setTier] = useState("free");
  const [dayIndex, setDayIndex] = useState(4); // today is the last day
  const [previewVip, setPreviewVip] = useState(false);

  const locked = tier === "vip" && !previewVip;

  return (
    <div className="wrap">
      <Header />

      <div className="hero">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1>
          {t("heroLine1")}
          <br />
          <em>{t("heroLine2")}</em>
        </h1>
        <p>{t("heroSub")}</p>
        <div className="btns">
          <a className="btn primary" href="#pricing">
            {t("ctaVip")}
          </a>
          <a className="btn ghost" href="#tickets">
            {t("ctaTips")}
          </a>
        </div>
      </div>

      <section id="tickets" style={{ marginTop: 24 }}>
        <div className="controls">
          <div className="seg" role="group" aria-label="Ticket type">
            <button aria-pressed={tier === "free"} onClick={() => setTier("free")}>
              {t("free")}
            </button>
            <button aria-pressed={tier === "vip"} onClick={() => setTier("vip")}>
              {t("vip")}
            </button>
          </div>
          <label className="check">
            <input
              type="checkbox"
              checked={previewVip}
              onChange={(e) => setPreviewVip(e.target.checked)}
            />
            <span>{t("previewVip")}</span>
          </label>
        </div>

        {ready && (
          <>
            <DayPicker days={days} active={dayIndex} onChange={setDayIndex} />
            <Ticket date={days[dayIndex]} tier={tier} picks={picks} locked={locked} />
            <p className="sample">{t("sample")}</p>
          </>
        )}
      </section>

      <Pricing />
      <AlertSignup />

      <footer>
        <span>© Guru Analysis Pro 2026</span>
        <Link href="/admin">Admin</Link>
        <a href="https://t.me/Guruanalysispro" target="_blank" rel="noopener noreferrer">
          t.me/Guruanalysispro
        </a>
      </footer>
    </div>
  );
}