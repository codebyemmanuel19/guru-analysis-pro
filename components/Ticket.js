"use client";

import { useLang } from "@/context/LangProvider";
import { locales } from "@/lib/i18n";
import { combinedOdds, dayKey, pad } from "@/lib/picks";

const RESULT = {
  won: { cls: "res-won", icon: "✔", key: "won" },
  lost: { cls: "res-lost", icon: "✖", key: "lost" },
  pending: { cls: "res-pend", icon: "–", key: "pend" },
};

export default function Ticket({ date, tier, picks, locked }) {
  const { t, lang } = useLang();
  const list = (picks[dayKey(date)] || {})[tier] || [];
  const combo = combinedOdds(list);
  const weekday = date.toLocaleDateString(locales[lang], { weekday: "long" });
  const dateText = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;

  return (
    <article className={`ticket ${locked ? "locked" : ""}`}>
      <div className="t-head">
        <div className="t-brand">
          <span className="logo logo-lg">GAP</span>
          <div className="t-name">
            Guru
            <br />
            Analysis Pro
          </div>
        </div>
        <div className="t-join">
          <span>{t("join")}</span>
          <br />
          <a href="https://t.me/Guruanalysispro" target="_blank" rel="noopener noreferrer">
            t.me/Guruanalysispro
          </a>
        </div>
      </div>

      <div className="t-body">
        <div className="t-bar">
          <div>{weekday}</div>
          <div>{dateText}</div>
          <div>@Guruanalysispro</div>
        </div>

        <div className="t-cols">
          <span>{t("league")}</span>
          <span>{t("match")}</span>
          <span>{t("selection")}</span>
          <span>{t("rate")}</span>
          <span>{t("result")}</span>
        </div>

        <div className="t-rows">
          {list.length === 0 && <div className="empty">{t("noPicks")}</div>}
          {list.map((p, i) => {
            const r = RESULT[p.res] || RESULT.pending;
            return (
              <div className="t-row" key={i}>
                <span className="lg">{p.league}</span>
                <span className="m">{p.match}</span>
                <span className="sel">{p.sel}</span>
                <span className="rt">{Number(p.odds).toFixed(2)}</span>
                <span className={`rs ${r.cls}`}>
                  {r.icon} {t(r.key)}
                </span>
              </div>
            );
          })}
        </div>

        {locked && (
          <div className="lock">
            <div>
              <strong>{t("unlock")}</strong>
              <p>{t("unlockSub")}</p>
              <a className="btn primary" href="#pricing">
                {t("ctaVip")}
              </a>
            </div>
          </div>
        )}

        <div className="t-foot">
          <div className="combined">
            <span>{t("combined")}</span>
            <b>{combo ? combo.toFixed(2) : "–"}</b>
          </div>
        </div>
      </div>
    </article>
  );
}