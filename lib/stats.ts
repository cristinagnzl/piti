import { DAY, State, Sub, dayKey, startOfDay } from "./store";
import { isQuitting, startOf } from "./calc";

/** Días (desde el inicio) en que hubo algún desliz de ese tipo. */
function slipDays(st: State, kind: Sub) {
  const set = new Set<string>();
  for (const s of st.slips) if (s.kind === kind) set.add(dayKey(s.ts));
  return set;
}

export function streaks(st: State, kind: Sub, now = Date.now()) {
  if (!isQuitting(st.settings, kind)) return { current: 0, longest: 0, clean: 0, weeks: [] as number[] };
  const start = startOfDay(startOf(st.settings, kind));
  const today = startOfDay(now);
  const bad = slipDays(st, kind);
  let current = 0, longest = 0, run = 0, clean = 0;
  const days: boolean[] = [];
  for (let t = start; t < today; t += DAY) {
    const ok = !bad.has(dayKey(t));
    days.push(ok);
    if (ok) { run++; clean++; longest = Math.max(longest, run); } else run = 0;
  }
  // Hoy cuenta si no ha habido desliz.
  if (!bad.has(dayKey(today))) { run++; clean++; longest = Math.max(longest, run); days.push(true); } else { run = 0; days.push(false); }
  current = run;
  // Últimas N semanas: días sin fumar por semana.
  const weeks = (n: number) => {
    const out: number[] = [];
    for (let w = n - 1; w >= 0; w--) {
      let c = 0;
      for (let d = 0; d < 7; d++) {
        const t = today - (w * 7 + d) * DAY;
        if (t >= start && t <= today && !bad.has(dayKey(t))) c++;
      }
      out.push(c);
    }
    return out;
  };
  return { current, longest, clean, weeks: weeks(12), weeksFn: weeks };
}

export function activeDays(st: State) {
  const set = new Set<string>();
  const add = (ts: number) => set.add(dayKey(ts));
  st.slips.forEach((x) => add(x.ts));
  st.cravings.forEach((x) => add(x.ts));
  Object.values(st.compromisos).forEach(add);
  Object.keys(st.cierres).forEach((k) => set.add(k));
  Object.entries(st.sintomas).forEach(([k, v]) => v.length && set.add(k));
  Object.keys(st.ejerciciosHechos).forEach((k) => set.add(k.split(":")[0]));
  return set;
}

export function constancy(st: State, now = Date.now()) {
  const act = activeDays(st);
  const first = Math.min(st.settings.startPorros, st.settings.startTabaco);
  const span = Math.max(1, Math.min(30, Math.floor((startOfDay(now) - startOfDay(first)) / DAY) + 1));
  let c = 0;
  for (let i = 0; i < span; i++) if (act.has(dayKey(now - i * DAY))) c++;
  const registros = st.slips.length + st.cravings.length + Object.keys(st.compromisos).length + Object.keys(st.cierres).length;
  return {
    rate: Math.round((c / span) * 100),
    registros,
    superadas: st.cravings.filter((x) => x.outcome === "superada").length,
    repasados: Object.keys(st.cierres).length,
  };
}

/** Puntuación del hábito (0-100): racha, constancia y ganas superadas. */
export function habitScore(st: State, kind: Sub, now = Date.now()) {
  const s = streaks(st, kind, now);
  const c = constancy(st, now);
  const streakPart = Math.min(50, (s.current / 90) * 50);
  const cleanPart = Math.min(20, (s.clean / 180) * 20);
  const constPart = (c.rate / 100) * 20;
  const cravPart = Math.min(10, c.superadas * 0.5);
  const score = Math.round(streakPart + cleanPart + constPart + cravPart);
  const parts = { streakPart, cleanPart, constPart, cravPart };
  const label = score < 15 ? "El principio" : score < 40 ? "Echando raíces" : score < 70 ? "Creciendo" : "Firme";
  return { score, label, parts };
}
