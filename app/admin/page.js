"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { useLang } from "@/context/LangProvider";
import { usePicks } from "@/hooks/usePicks";

// TODO: protect this page with login (admin only) in the next step
export default function Admin() {
  const { t } = useLang();
  const { addPick } = usePicks();
  const [form, setForm] = useState({ league: "", match: "", sel: "", odds: "", tier: "free" });
  const [msg, setMsg] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    addPick(form.tier, {
      league: form.league.trim(),
      match: form.match.trim(),
      sel: form.sel.trim(),
      odds: Number(form.odds),
    });
    setForm({ league: "", match: "", sel: "", odds: "", tier: form.tier });
    setMsg(t("posted"));
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div className="wrap">
      <Header />
      <section style={{ marginTop: 24 }}>
        <div className="card">
          <h2>{t("adminTitle")}</h2>
          <p className="hint">{t("adminSub")}</p>
          <form className="row" onSubmit={submit}>
            <input className="field" required placeholder={t("leaguePh")} value={form.league} onChange={set("league")} />
            <input className="field" required placeholder={t("matchPh")} value={form.match} onChange={set("match")} />
            <input className="field" required placeholder={t("selectionPh")} value={form.sel} onChange={set("sel")} />
            <input className="field" required type="number" step="0.01" min="1.01" placeholder={t("ratePh")} value={form.odds} onChange={set("odds")} />
            <select className="field" value={form.tier} onChange={set("tier")}>
              <option value="free">{t("free")}</option>
              <option value="vip">{t("vip")}</option>
            </select>
            <button className="btn primary" type="submit">
              {t("post")}
            </button>
          </form>
          {msg && <p className="hint" role="status">{msg}</p>}
        </div>
        <p className="sample">
          <Link href="/">← {t("back")}</Link>
        </p>
      </section>
    </div>
  );
}