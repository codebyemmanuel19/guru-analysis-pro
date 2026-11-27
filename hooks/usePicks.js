"use client";

import { useCallback, useEffect, useState } from "react";
import { buildSample, dayKey, lastDays } from "@/lib/picks";

const STORAGE_KEY = "gap-picks";

// For now picks live in the browser. Later this hook reads from Supabase instead.
export function usePicks() {
  const [days, setDays] = useState([]);
  const [picks, setPicks] = useState({});

  useEffect(() => {
    const d = lastDays(5);
    setDays(d);
    let stored = null;
    try {
      stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {}
    setPicks(stored || buildSample(d));
  }, []);

  const addPick = useCallback((tier, pick) => {
    const key = dayKey(new Date());
    setPicks((prev) => {
      const day = prev[key] || { free: [], vip: [] };
      const next = {
        ...prev,
        [key]: { ...day, [tier]: [...day[tier], { ...pick, res: "pending" }] },
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  return { days, picks, addPick, ready: days.length > 0 };
}