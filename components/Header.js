"use client";

import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  return (
    <header className="top">
      <div className="brand">
        <span className="logo">GAP</span>
        <span>Guru Analysis Pro</span>
      </div>
      <LanguageSwitcher />
    </header>
  );
}