export const pad = (n) => String(n).padStart(2, "0");

export const dayKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Last n days, oldest first, today last
export function lastDays(n = 5) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return d;
  });
}

export function combinedOdds(list) {
  if (!list.length) return null;
  return list.reduce((acc, p) => acc * Number(p.odds), 1);
}

// Sample data so the layout is not empty. Replace with real data later.
const SAMPLE = [
  { league: "Premier League", match: "Arsenal vs Brighton", sel: "Over 1.5", odds: 1.32 },
  { league: "La Liga", match: "Sevilla vs Getafe", sel: "Under 3.5", odds: 1.35 },
  { league: "Serie A", match: "Roma vs Torino", sel: "Home or Draw", odds: 1.28 },
  { league: "Bundesliga", match: "Leipzig vs Mainz", sel: "Over 2.5", odds: 1.52 },
];

export function buildSample(days) {
  const out = {};
  days.forEach((d, i) => {
    const past = i < days.length - 1;
    out[dayKey(d)] = {
      free: SAMPLE.slice(0, 2).map((p, j) => ({
        ...p,
        res: past ? ((i + j) % 4 === 3 ? "lost" : "won") : "pending",
      })),
      vip: SAMPLE.slice(1).map((p, j) => ({
        ...p,
        res: past ? ((i + j) % 5 === 4 ? "lost" : "won") : "pending",
      })),
    };
  });
  return out;
}