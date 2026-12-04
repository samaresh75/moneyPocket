import { format, parseISO, isToday, isYesterday } from "date-fns";
import { CURRENCY } from "../theme";

export const EMPTY = [];

export const money = (n) => {
  const v = Number(n) || 0;
  const s = Math.abs(v).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  return `${v < 0 ? "-" : ""}${CURRENCY}${s}`;
};

const trim = (x) => x.toFixed(1).replace(/\.0$/, "");

export const compact = (n) => {
  const v = Math.abs(Number(n) || 0);
  if (v >= 10000000) return trim(v / 10000000) + "Cr";
  if (v >= 100000) return trim(v / 100000) + "L";
  if (v >= 1000) return trim(v / 1000) + "k";
  return String(Math.round(v));
};

export const moneyShort = (n) => `${CURRENCY}${compact(n)}`;

export const dayKey = (iso) => format(new Date(iso), "yyyy-MM-dd");

export function dayLabel(key) {
  const d = parseISO(key);
  if (isToday(d)) return "Today";
  if (isYesterday(d)) return "Yesterday";
  return format(d, "EEE, d MMM yyyy");
}

export function totals(list) {
  let income = 0;
  let expense = 0;
  for (const t of list) {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, balance: income - expense };
}

export function expensesByCategory(list) {
  const map = {};
  for (const t of list) {
    if (t.type !== "expense") continue;
    map[t.category] = (map[t.category] || 0) + t.amount;
  }
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

// Groups a list (already sorted newest first) into SectionList sections by day.
export function groupByDay(list) {
  const map = new Map();
  for (const t of list) {
    const key = dayKey(t.date);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(t);
  }
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([key, data]) => ({
      key,
      title: dayLabel(key),
      total: data.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0),
      data,
    }));
}
