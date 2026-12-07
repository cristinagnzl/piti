import { DAY, State, Sub, Settings, startOfDay, dayKey } from "./store";

const MIN = 60000;
const HOUR = 3600000;

export function perDay(s: Settings, kind: Sub) {
  if (kind === "porro") {
    const fuera = Math.min(7, s.diasFueraSemana);
    return (s.porrosCasa * (7 - fuera) + s.porrosFuera * fuera) / 7;
  }
  return (s.liadosPorSalida * s.salidasSemana) / 7;
}

export function unitPrice(s: Settings, kind: Sub) {
  if (kind === "porro") {
    return (
      s.hashGramosPorro * (s.hashPrecio100g / 100) +
      s.cajetillaPrecio / 20 +
      s.papelPrecio / Math.max(1, s.papelUnidades)
    );
  }
  return s.bolsaPrecio / Math.max(1, s.bolsaLiados);
}

export function startOf(s: Settings, kind: Sub) {
  return kind === "porro" ? s.startPorros : s.startTabaco;
}

export function isQuitting(s: Settings, kind: Sub) {
  return kind === "porro" ? s.quitPorros : s.quitTabaco;
}

export function slipsOf(st: State, kind: Sub, from = 0, to = Infinity) {
  return st.slips
    .filter((x) => x.kind === kind && x.ts >= from && x.ts < to)
    .reduce((a, x) => a + x.qty, 0);
}

export function elapsed(st: State, kind: Sub, now = Date.now()) {
  return Math.max(0, now - startOf(st.settings, kind));
}

export function dayNumber(st: State, kind: Sub, now = Date.now()) {
  const start = startOfDay(startOf(st.settings, kind));
  return Math.floor((startOfDay(now) - start) / DAY) + 1;
}

/** Unidades que no fumaste desde que empezaste (descontando deslices). */
export function notSmoked(st: State, kind: Sub, now = Date.now()) {
  if (!isQuitting(st.settings, kind)) return 0;
  const exp = (elapsed(st, kind, now) / DAY) * perDay(st.settings, kind);
  return Math.max(0, Math.floor(exp - slipsOf(st, kind, startOf(st.settings, kind))));
}

export function saved(st: State, kind: Sub, now = Date.now()) {
  return notSmoked(st, kind, now) * unitPrice(st.settings, kind);
}

export function savedTotal(st: State, now = Date.now()) {
  return saved(st, "porro", now) + saved(st, "tabaco", now);
}

export function savedPerDay(st: State) {
  const s = st.settings;
  let t = 0;
  if (s.quitPorros) t += perDay(s, "porro") * unitPrice(s, "porro");
  if (s.quitTabaco) t += perDay(s, "tabaco") * unitPrice(s, "tabaco");
  return t;
}

function minutesOf(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** Fracción del día despierta que ya ha pasado (de despertar a 16 h después). */
export function wakeFraction(s: Settings, now = Date.now()) {
  const d = new Date(now);
  const mins = d.getHours() * 60 + d.getMinutes();
  const wake = minutesOf(s.despertar);
  const f = (mins - wake) / (16 * 60);
  return Math.max(0, Math.min(1, f));
}

export function todayMeter(st: State, kind: Sub, now = Date.now()) {
  const goal = Math.max(1, Math.round(perDay(st.settings, kind)));
  if (!isQuitting(st.settings, kind)) return { done: 0, goal };
  const expected = perDay(st.settings, kind) * wakeFraction(st.settings, now);
  const slips = slipsOf(st, kind, startOfDay(now));
  return { done: Math.max(0, Math.min(goal, Math.floor(expected) - slips)), goal };
}

export function packSize(kind: Sub) {
  return kind === "porro" ? 20 : 30;
}

export function loose(st: State, kind: Sub, now = Date.now()) {
  return Math.max(0, notSmoked(st, kind, now) - st.empaquetados[kind]);
}

export function hashLeft(st: State) {
  const s = st.settings;
  return Math.max(0, s.hashRestante - slipsOf(st, "porro", s.startPorros) * s.hashGramosPorro);
}

export function cravingStats(st: State) {
  const total = st.cravings.length;
  const ok = st.cravings.filter((c) => c.outcome === "superada").length;
  return { total, ok, last: st.cravings.slice(-14) };
}

/* ---------- Horas de riesgo ---------- */

export type Risk = { min: number; label: string; weight: number };

const TRIGGER_TIMES: Record<string, (s: Settings) => { min: number; label: string } | null> = {
  "Café": (s) => ({ min: minutesOf(s.despertar) + 30, label: "El café" }),
  "Después de comer": () => ({ min: 14 * 60 + 45, label: "Después de comer" }),
  "Noche": () => ({ min: 22 * 60 + 30, label: "La noche" }),
  "Salir": () => ({ min: 21 * 60 + 30, label: "Al salir" }),
  "Trabajar": () => ({ min: 11 * 60, label: "Trabajando" }),
  "Aburrimiento": () => ({ min: 18 * 60, label: "La tarde" }),
};

export function riskHours(st: State): Risk[] {
  const s = st.settings;
  const out: Risk[] = [];
  for (const t of s.detonantes) {
    const f = TRIGGER_TIMES[t];
    const r = f?.(s);
    if (r) out.push({ ...r, weight: t === "Café" ? 1 : 0.75 });
  }
  // Aprende de los deslices y ansias: cada hora con 2 o más se vuelve de riesgo.
  const byHour = new Map<number, number>();
  for (const x of [...st.slips, ...st.cravings]) {
    const h = new Date(x.ts).getHours();
    byHour.set(h, (byHour.get(h) || 0) + 1);
  }
  for (const [h, n] of byHour) {
    if (n < 2) continue;
    const min = h * 60 + 15;
    const near = out.find((r) => Math.abs(r.min - min) < 60);
    if (near) near.weight = Math.min(1.3, near.weight + 0.1 * n);
    else out.push({ min, label: `Las ${h} h`, weight: Math.min(1, 0.4 + 0.1 * n) });
  }
  return out.sort((a, b) => a.min - b.min);
}

export function nextRisk(st: State, now = Date.now()) {
  const d = new Date(now);
  const mins = d.getHours() * 60 + d.getMinutes();
  const risks = riskHours(st);
  if (!risks.length) return null;
  const next = risks.find((r) => r.min > mins - 20) || risks[0];
  let diff = next.min - mins;
  if (diff < -20) diff += 24 * 60;
  return { ...next, inMin: diff };
}

export function fmtIn(min: number) {
  if (min <= 0) return "ahora";
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!h) return `en ${m} min`;
  if (!m) return `en ${h} h`;
  return `en ${h} h ${m} min`;
}

/* ---------- Recuperación ---------- */

export type Area = {
  id: string;
  name: string;
  group: "cuerpo" | "mente";
  tau: number; // días
  kind: Sub | "ambos";
};

export const AREAS: Area[] = [
  { id: "pulmones", name: "Pulmones", group: "cuerpo", tau: 60, kind: "ambos" },
  { id: "corazon", name: "Corazón", group: "cuerpo", tau: 120, kind: "ambos" },
  { id: "circulacion", name: "Circulación", group: "cuerpo", tau: 40, kind: "ambos" },
  { id: "piel", name: "Piel", group: "cuerpo", tau: 48, kind: "ambos" },
  { id: "encias", name: "Encías", group: "cuerpo", tau: 70, kind: "ambos" },
  { id: "sueno", name: "Sueño", group: "mente", tau: 28, kind: "porro" },
  { id: "memoria", name: "Memoria y concentración", group: "mente", tau: 34, kind: "porro" },
  { id: "animo", name: "Ánimo y ansiedad", group: "mente", tau: 30, kind: "ambos" },
  { id: "motivacion", name: "Motivación", group: "mente", tau: 40, kind: "porro" },
  { id: "receptores", name: "Receptores del cerebro", group: "mente", tau: 14, kind: "porro" },
];

export function recoveryStart(st: State) {
  const s = st.settings;
  const xs: number[] = [];
  if (s.quitPorros) xs.push(s.startPorros);
  if (s.quitTabaco) xs.push(s.startTabaco);
  return xs.length ? Math.min(...xs) : Date.now();
}

/** Días limpios, contando el último desliz como reinicio suave (pierde la mitad). */
export function effectiveDays(st: State, kind: Sub | "ambos", now = Date.now()) {
  const s = st.settings;
  const kinds: Sub[] = kind === "ambos" ? (["porro", "tabaco"] as Sub[]).filter((k) => isQuitting(s, k)) : [kind];
  if (!kinds.length || (kind !== "ambos" && !isQuitting(s, kind))) return 0;
  let best = Infinity;
  for (const k of kinds) {
    const start = startOf(s, k);
    let d = Math.max(0, (now - start) / DAY);
    const lastSlip = st.slips.filter((x) => x.kind === k && x.ts >= start).pop();
    if (lastSlip) {
      const since = (now - lastSlip.ts) / DAY;
      d = Math.max(since, d / 2);
    }
    best = Math.min(best, d);
  }
  return best === Infinity ? 0 : best;
}

export function areaPct(st: State, a: Area, now = Date.now()) {
  const d = effectiveDays(st, a.kind, now);
  return Math.round(100 * (1 - Math.exp(-d / a.tau)));
}

export function bodyPct(st: State, now = Date.now()) {
  const xs = AREAS.map((a) => areaPct(st, a, now));
  return Math.round(xs.reduce((a, b) => a + b, 0) / xs.length);
}

export type Milestone = { key: string; at: number; title: string; text: string; short: string };

export const MILESTONES: Milestone[] = [
  { key: "20min", at: 20 * MIN, short: "20 MIN", title: "Pulso y tensión", text: "Vuelven a su ritmo tras el último cigarrillo." },
  { key: "24h", at: 24 * HOUR, short: "24 H", title: "Sin monóxido", text: "El monóxido de carbono sale de la sangre. Llega más oxígeno." },
  { key: "72h", at: 72 * HOUR, short: "72 H", title: "Sin nicotina", text: "La nicotina sale del cuerpo. Las ganas tocan techo y empiezan a bajar." },
  { key: "1s", at: 7 * DAY, short: "1 SEM", title: "Olfato y sabor", text: "La comida sabe más. Notas olores que habías perdido." },
  { key: "2s", at: 14 * DAY, short: "2 SEM", title: "El sueño se asienta", text: "Menos sueños vívidos y despertares. Duermes más profundo." },
  { key: "4s", at: 28 * DAY, short: "4 SEM", title: "Receptores del cerebro", text: "Los receptores CB1 vuelven a su nivel. Menos irritabilidad." },
  { key: "3m", at: 91 * DAY, short: "3 MESES", title: "Pulmones y circulación", text: "Menos tos y flemas. Subir cuestas cuesta menos." },
  { key: "1a", at: 365 * DAY, short: "1 AÑO", title: "Corazón", text: "El riesgo de infarto por fumar baja a la mitad." },
];

export function milestoneState(st: State, now = Date.now()) {
  const start = recoveryStart(st);
  const t = now - start;
  const doneCount = MILESTONES.filter((m) => m.at <= t).length;
  const next = MILESTONES[doneCount] || null;
  return { start, t, doneCount, next, nextAt: next ? start + next.at : null };
}

/* ---------- Formato ---------- */

export function eur(n: number, dec = 2) {
  return (
    n.toLocaleString("es-ES", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: true }) + " €"
  );
}

export function eurShort(n: number) {
  return Math.round(n).toLocaleString("es-ES") + " €";
}

const DOW = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const MON = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

export function fmtDayShort(t: number) {
  const d = new Date(t);
  return `${DOW[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]}`;
}

export function fmtDate(t: number, withYear = false) {
  const d = new Date(t);
  const base = `${d.getDate()} ${MON[d.getMonth()]}`;
  return withYear || d.getFullYear() !== new Date().getFullYear() ? `${base} ${d.getFullYear()}` : base;
}

export function inDays(t: number, now = Date.now()) {
  const n = Math.round((startOfDay(t) - startOfDay(now)) / DAY);
  if (n <= 0) return "Hoy";
  if (n === 1) return "Mañana";
  return `En ${n} días`;
}

export function plural(n: number, one: string, many: string) {
  return n === 1 ? one : many;
}

export { dayKey, MIN, HOUR };

/** Antes de dejarlo: límite de hoy, que baja cada día desde lo que fumabas hasta el objetivo. */
export function preLimit(st: State, kind: Sub, now = Date.now()) {
  const s = st.settings;
  const d = startOfDay(startOf(s, kind));
  const from = Math.max(1, Math.round(perDay(s, kind)));
  const to = Math.max(1, Math.round(from / 2.3));
  const begin = startOfDay(s.planInicio ?? d - 7 * DAY);
  const total = Math.max(1, Math.round((d - begin) / DAY));
  const done = Math.min(total, Math.max(0, Math.round((startOfDay(now) - begin) / DAY)));
  const limit = Math.round(from - (from - to) * (done / Math.max(1, total - 1)));
  return { limit: Math.max(to, Math.min(from, limit)), from, to, daysLeft: Math.round((d - startOfDay(now)) / DAY) };
}
