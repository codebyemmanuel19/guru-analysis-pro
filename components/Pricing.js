"use client";

import { useState } from "react";
import { useLang } from "@/context/LangProvider";

// Placeholder prices in USD. Change these to your real prices.
const PLANS = [
  { id: "daily", price: 2, per: "perDay", features: ["f24", "fAll"] },
  { id: "weekly", price: 7, per: "perWeek", features: ["f7", "fAll", "fAlert"], popular: true },
  { id: "monthly", price: 18, per: "perMonth", features: ["f30", "fAll", "fAlert"] },
];

export default function Pricing() {
  const { t } = useLang();
  const [msg, setMsg] = useState("");

  // Flutterwave checkout is added in a later step
  const pay = (plan) => {
    setMsg(`${t("pay")} ${t(plan.id)}`);
    setTimeout(() => setMsg(""), 3500);
  };

  return (
    <section id="pricing">
      <div className="sec-head">
        <span className="eyebrow">VIP</span>
        <h2>{t("pricing")}</h2>
        <p>{t("pricingSub")}</p>
      </div>

      <div className="plans">
        {PLANS.map((plan) => (
          <div key={plan.id} className={`plan ${plan.popular ? "pop" : ""}`}>
            {plan.popular && <span className="tag">{t("popular")}</span>}
            <h3>{t(plan.id)}</h3>
            <div className="price">
              ${plan.price} <small>{t(plan.per)}</small>
            </div>
            <ul>
              {plan.features.map((f) => (
                <li key={f}>{t(f)}</li>
              ))}
            </ul>
            <button className={`btn ${plan.popular ? "primary" : "ghost"}`} onClick={() => pay(plan)}>
              {t("get")}
            </button>
          </div>
        ))}
      </div>

      {msg && (
        <div id="toast" role="status">
          {msg}
        </div>
      )}
    </section>
  );
}