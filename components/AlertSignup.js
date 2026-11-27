"use client";

import { useState } from "react";
import { useLang } from "@/context/LangProvider";

export default function AlertSignup() {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  // Saving the email to the database comes in a later step
  const submit = (e) => {
    e.preventDefault();
    setDone(true);
    setEmail("");
  };

  return (
    <section id="alerts">
      <div className="card">
        <h2>{t("alertsTitle")}</h2>
        <p className="hint">{done ? t("alertsDone") : t("alertsSub")}</p>
        <form className="row" onSubmit={submit}>
          <input
            className="field"
            type="email"
            required
            autoComplete="email"
            placeholder={t("emailPh")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn primary" type="submit">
            {t("alertsBtn")}
          </button>
        </form>
      </div>
    </section>
  );
}