"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { TabBar } from "@/components/TabBar";
import { Monton } from "@/components/Monton";
import { useNow } from "@/components/Theme";
import { Box, Check, Chevron, Fingerprint, Sliders } from "@/components/Icons";
import { AnsiaWave } from "@/components/AnsiaWave";
import { DayLine } from "@/components/DayLine";
import { setState, useStore, dayKey, Sub } from "@/lib/store";
import { useHold } from "@/lib/haptic";
import {
  preLimit,
  riskHours,
  AREAS,
  areaPct,
  bodyPct,
  cravingStats,
  dayNumber,
  eur,
  fmtDate,
  fmtDayShort,
  fmtIn,
  inDays,
  isQuitting,
  loose,
  milestoneState,
  MILESTONES,
  nextRisk,
  notSmoked,
  packSize,
  perDay,
  plural,
  saved,
  savedPerDay,
  savedTotal,
  todayMeter,
  unitPrice,
} from "@/lib/calc";
import { EXERCISE_PHOTO, todayExercise } from "@/lib/plan";
import { compromisoText } from "@/lib/texts";

const mono = { fontFamily: "var(--mono)" } as const;
const chipGlass = {
  background: "var(--chip)",
  boxShadow: "0 1px 0 var(--chip-edge) inset",
} as const;

export default function Inicio() {
  const st = useStore();
  const now = useNow(30000);
  const s = st.settings;
  const sub: Sub = isQuitting(s, st.sub) ? st.sub : s.quitPorros ? "porro" : "tabaco";
  const both = s.quitPorros && s.quitTabaco;
  const day = dayNumber(st, sub, now);
  const total = savedTotal(st, now);

  return (
    <div className="sky">
      <main className="page">
        <header style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          <div style={{ minWidth: 0 }}>
            <h1 style={{ margin: 0, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}>Hoy</h1>
            <p style={{ margin: "6px 0 0", fontSize: 13, fontWeight: 500, color: "var(--ink-body)", whiteSpace: "nowrap" }}>
              {fmtDayShort(now)} · {day > 0 ? `Día ${day} sin ${sub === "porro" ? "porros" : "tabaco"}` : `Lo dejas en ${1 - day} ${1 - day === 1 ? "día" : "días"}`}
            </p>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <Link
              href="/dinero/"
              style={{ ...chipGlass, ...mono, height: 36, display: "inline-flex", alignItems: "center", padding: "0 14px", borderRadius: 999, fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", textDecoration: "none", color: "var(--ink)" }}
            >
              {eur(total)} ahorrados
            </Link>
            <Link
              href="/ajustes/"
              aria-label="Ajustes"
              style={{ ...chipGlass, width: 44, height: 44, borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--ink)" }}
            >
              <Sliders />
            </Link>
          </div>
        </header>

        <div style={{ marginTop: 16 }}>
          {both && <Selector sub={sub} now={now} />}
          {day > 0 ? <Counter sub={sub} now={now} /> : <PreCounter sub={sub} now={now} />}
        </div>

        <AnsiaCard />
        <TuDiaLinea now={now} />
        <EjercicioHoy now={now} />
        <TuDia now={now} />
        <TuCuerpo now={now} />
        <TuLinea now={now} />

        <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
          <Link href="/dinero/" className="card press" style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p className="eyebrow">Dinero en el bolsillo</p>
              <Chevron />
            </div>
            <span style={{ display: "block", marginTop: 8, fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>{eur(total)}</span>
            <span style={{ display: "flex", alignItems: "flex-end", gap: 6, marginTop: 10 }}>
              <img src="/fotos/hucha.webp" alt="Hucha" style={{ width: 52, height: "auto" }} />
              <img src="/fotos/monedas.webp" alt="" style={{ width: 40, height: "auto" }} />
            </span>
            <p style={{ margin: "10px 0 0", fontSize: 13, color: "var(--ink-body)" }}>{eur(savedPerDay(st))} al día</p>
          </Link>
          <CostariaHoy sub={sub} />
        </div>

        <Link href="/motivos/" className="card press" style={{ marginTop: 16, padding: "16px 18px" }}>
          <p className="eyebrow">Tus motivos</p>
          <p style={{ margin: "8px 0 0", fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.3 }}>
            {motivoFrase(s.motivos)}
          </p>
          <p style={{ margin: "10px 0 0", fontSize: 14, fontWeight: 700, color: "var(--olive-text)" }}>
            Ver {s.motivos.length === 1 ? "el que elegiste" : `los ${s.motivos.length} que elegiste`}
          </p>
        </Link>
      </main>
      <TabBar />
    </div>
  );
}

function motivoFrase(m: string[]) {
  const has = (x: string) => m.includes(x);
  if (has("Dormir mejor") && has("Cabeza clara")) return "Dormirte sin porro y despertar con la cabeza clara.";
  if (has("Dormir mejor")) return "Dormirte sin porro y descansar de verdad.";
  if (has("Cabeza clara")) return "Despertar con la cabeza clara.";
  if (m[0]) return `${m[0]}.`;
  return "Elige tus motivos para tenerlos a mano.";
}

/* ---------- Selector Tabaco / Porros ---------- */

function Selector({ sub, now }: { sub: Sub; now: number }) {
  const st = useStore();
  const btn = (k: Sub, label: string) => {
    const on = sub === k;
    return (
      <button
        type="button"
        role="tab"
        aria-selected={on}
        onClick={() => setState({ sub: k })}
        style={{
          height: 36,
          minWidth: 112,
          padding: "0 16px",
          border: 0,
          borderRadius: 999,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: "-0.01em",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          background: on ? "var(--paper)" : "transparent",
          color: on ? "var(--ink)" : "var(--ink-body)",
          boxShadow: on ? "0 1px 0 rgba(255,255,255,0.75) inset, 0 4px 10px -6px rgba(29,26,23,0.5)" : "none",
          transition: "background .25s",
        }}
      >
        {label}{" "}
        <span style={{ ...mono, fontSize: 11, fontWeight: 500, color: "var(--ink-body)" }}>{notSmoked(st, k, now)}</span>
      </button>
    );
  };
  return (
    <div
      role="tablist"
      aria-label="Qué ver"
      style={{ display: "inline-flex", gap: 2, padding: 3, borderRadius: 999, background: "rgba(29,26,23,0.1)", boxShadow: "inset 0 1px 2px rgba(29,26,23,0.12)" }}
    >
      {btn("tabaco", "Tabaco")}
      {btn("porro", "Porros")}
    </div>
  );
}

/* ---------- Contador y montón ---------- */

function Counter({ sub, now }: { sub: Sub; now: number }) {
  const st = useStore();
  const n = notSmoked(st, sub, now);
  const free = loose(st, sub, now);
  const size = packSize(sub);
  const packs = Math.floor(st.empaquetados[sub] / size);
  const meter = todayMeter(st, sub, now);
  const goal = st.settings.meta;
  const goalPct = Math.min(1, savedTotal(st, now) / Math.max(1, goal.importe));
  const isP = sub === "porro";
  const librillos = Math.floor(n / Math.max(1, st.settings.papelUnidades));
  const rate = perDay(st.settings, "tabaco");
  const nextBagDays = rate > 0 ? Math.ceil((size - (free % size)) / rate) : 0;

  const empaquetar = () => {
    if (free < size) return;
    const add = Math.floor(free / size) * size;
    setState((x) => ({ empaquetados: { ...x.empaquetados, [sub]: x.empaquetados[sub] + add } }));
  };

  // Tabaco: cada 30 sueltos se hace una bolsa sola.
  const shownLoose = isP ? free : free % size;
  const bags = isP ? packs : packs + Math.floor(free / size);

  return (
    <>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12, margin: "16px 0 14px" }}>
        <span style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.055em", lineHeight: 0.86, fontVariantNumeric: "tabular-nums" }}>{n}</span>
        <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.1, paddingBottom: 4, maxWidth: "9.5em" }}>
          {isP ? plural(n, "porro que no fumaste", "porros que no fumaste") : plural(n, "liado que no fumaste", "liados que no fumaste")}
        </span>
      </div>
      <div
        style={{
          borderRadius: 28,
          overflow: "hidden",
          background: "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0.26))",
          boxShadow: "0 1px 0 rgba(255,255,255,0.9) inset, 0 0 0 1px rgba(255,255,255,0.65) inset, 0 18px 36px -24px rgba(29,26,23,0.32)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "12px 12px 0" }}>
          {isP ? (
            <button
              type="button"
              className="press"
              onClick={empaquetar}
              disabled={free < size}
              aria-label={free < size ? `Empaquetar: faltan ${size - free}` : "Empaquetar"}
              style={{ height: 36, padding: "0 14px", border: 0, borderRadius: 999, background: "#1d1a17", color: "#f5f5f0", fontSize: 14, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 7, boxShadow: "0 6px 14px -8px rgba(29,26,23,0.6)", cursor: "pointer", opacity: free < size ? 0.45 : 1 }}
            >
              <Box />
              Empaquetar
            </button>
          ) : (
            <span style={{ height: 32, display: "inline-flex", alignItems: "center", padding: "0 12px", borderRadius: 999, background: "rgba(255,255,255,0.6)", boxShadow: "inset 0 0 0 1px rgba(29,26,23,0.18)", fontSize: 13, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", color: "#1d1a17" }}>
              Una bolsa cada {size}
            </span>
          )}
          <span style={{ ...mono, fontSize: 10.5, fontWeight: 500, letterSpacing: isP ? "0.06em" : "0.02em", textTransform: "uppercase", whiteSpace: "nowrap", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>
            {isP
              ? `${free} sueltos · ${librillos} ${plural(librillos, "librillo", "librillos")}`
              : `${shownLoose} sueltos · siguiente −${nextBagDays} d`}
          </span>
        </div>
        {!isP && (
          <p style={{ margin: "22px 24px -60px", position: "relative", textAlign: "center", fontSize: 16, fontWeight: 500, lineHeight: 1.3, letterSpacing: "-0.01em", zIndex: 1 }}>
            Cada liado que no fumas cae aquí. <strong style={{ fontWeight: 800 }}>{size} hacen una bolsa.</strong>
          </p>
        )}
        {isP && free === 0 && n === 0 && (
          <p style={{ margin: "22px 24px -60px", position: "relative", textAlign: "center", fontSize: 16, fontWeight: 500, lineHeight: 1.3, letterSpacing: "-0.01em", zIndex: 1 }}>
            Cada porro que no fumas cae aquí. <strong style={{ fontWeight: 800 }}>{size} hacen una cajetilla.</strong>
          </p>
        )}
        <div style={{ position: "relative" }}>
          <Monton kind={sub} count={shownLoose} />
          {isP
            ? Array.from({ length: Math.min(bags, 6) }).map((_, i) => (
                <img
                  key={i}
                  src="/fotos/cajetilla.webp"
                  alt={i === 0 ? `${bags} ${plural(bags, "cajetilla empaquetada", "cajetillas empaquetadas")}` : ""}
                  style={{ position: "absolute", right: 12 + i * 40, bottom: 10 - (i % 2) * 4, width: 54, transform: `rotate(${i % 2 ? -5 : 6}deg)`, filter: "drop-shadow(0 8px 10px rgba(29,26,23,0.35))" }}
                />
              ))
            : (
              <>
                {Array.from({ length: Math.min(bags, 5) }).map((_, i) => (
                  <img
                    key={i}
                    src="/fotos/bolsa.webp"
                    alt={i === 0 ? `${bags} ${plural(bags, "bolsa", "bolsas")} de tabaco` : ""}
                    style={{ position: "absolute", right: 14 + i * 34, bottom: 10, width: 46, transform: `rotate(${i % 2 ? -4 : 5}deg)`, filter: "drop-shadow(0 8px 10px rgba(29,26,23,0.35))" }}
                  />
                ))}
                {bags > 0 && (
                  <img src="/fotos/librillo.webp" alt="Librillo" style={{ position: "absolute", right: 58 + (Math.min(bags, 5) - 1) * 34, bottom: 6, width: 62, transform: "rotate(-4deg)", filter: "drop-shadow(0 8px 10px rgba(29,26,23,0.3))" }} />
                )}
              </>
            )}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 4px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ ...mono, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase" }}>Hoy</span>
          <span style={{ display: "flex", gap: 1.5 }} aria-hidden="true">
            {Array.from({ length: Math.max(meter.goal, 1) }).slice(0, 12).map((_, i) => (
              <span
                key={i}
                style={{ width: 5, height: 13, borderRadius: 2, background: i < meter.done ? "var(--ink)" : "transparent", boxShadow: i < meter.done ? "none" : "inset 0 0 0 1px var(--line-strong)" }}
              />
            ))}
          </span>
          <span style={{ ...mono, fontSize: 12, fontWeight: 500 }}>
            {meter.done} de {meter.goal === 1 ? "tu" : "tus"} {meter.goal}
          </span>
        </div>
        <Link href="/dinero/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", minHeight: 32 }} aria-label={`Meta: ${goal.nombre}, ${Math.round(goalPct * 100)} %`}>
          <span style={{ ...mono, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase" }}>{goal.corto}</span>
          <span style={{ display: "flex", gap: 3 }} aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => {
              const on = goalPct >= (i + 1) / 5 || (i === 0 && goalPct > 0);
              return (
                <span key={i} style={{ width: 13, height: 9, borderRadius: 2, background: on ? "var(--ink)" : "transparent", boxShadow: on ? "none" : "inset 0 0 0 1.2px var(--ink)" }} />
              );
            })}
          </span>
        </Link>
      </div>
    </>
  );
}

/* ---------- Antes de dejarlo ---------- */

function PreCounter({ sub, now }: { sub: Sub; now: number }) {
  const st = useStore();
  const key = dayKey(now);
  const { limit, daysLeft } = preLimit(st, sub, now);
  const today = st.antes[key]?.[sub] ?? 0;
  const isP = sub === "porro";
  const over = today > limit;
  const left = Math.max(0, limit - today);
  const add = (d: number) =>
    setState((x) => {
      const cur = x.antes[key] ?? { porro: 0, tabaco: 0 };
      return { antes: { ...x.antes, [key]: { ...cur, [sub]: Math.max(0, cur[sub] + d) } } };
    });
  const nombre = isP ? "porros" : "liados";
  const round: React.CSSProperties = { width: 48, height: 48, border: 0, borderRadius: "50%", fontSize: 24, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" };

  return (
    <>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12, margin: "16px 0 14px" }}>
        <span style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.055em", lineHeight: 0.86, fontVariantNumeric: "tabular-nums" }}>{daysLeft}</span>
        <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.1, paddingBottom: 4, maxWidth: "10em" }}>
          {daysLeft === 1 ? "día" : "días"} para dejar los {isP ? "porros" : "liados"}
        </span>
      </div>
      <section
        aria-label={`Hoy llevas ${today} de ${limit} ${nombre}`}
        style={{
          borderRadius: 28,
          padding: "16px 16px 14px",
          background: "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0.26))",
          boxShadow: "0 1px 0 rgba(255,255,255,0.9) inset, 0 0 0 1px rgba(255,255,255,0.65) inset, 0 18px 36px -24px rgba(29,26,23,0.32)",
        }}
      >
        <p className="eyebrow">Hoy, como mucho {limit}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 10 }}>
          <button type="button" aria-label={`Quitar uno`} onClick={() => add(-1)} disabled={today === 0} style={{ ...round, background: "var(--paper)", color: "var(--ink)", opacity: today === 0 ? 0.4 : 1 }}>−</button>
          <span style={{ display: "inline-flex", alignItems: "baseline", gap: 6 }} aria-live="polite">
            <span style={{ fontSize: 56, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, fontVariantNumeric: "tabular-nums", color: over ? "var(--terra-text)" : "var(--ink)" }}>{today}</span>
            <span style={{ fontSize: 16, fontWeight: 700 }}>de {limit}</span>
          </span>
          <button type="button" aria-label={`Apuntar uno`} onClick={() => add(1)} className="press" style={{ ...round, background: "#1d1a17", color: "#f5f5f0" }}>+</button>
        </div>
        <div style={{ display: "flex", gap: 3, marginTop: 14 }} aria-hidden="true">
          {Array.from({ length: Math.max(limit, today) }).slice(0, 20).map((_, i) => (
            <span key={i} style={{ flex: 1, height: 10, borderRadius: 3, background: i < today ? (i >= limit ? "var(--terra)" : "var(--ink)") : "transparent", boxShadow: i < today ? "none" : "inset 0 0 0 1.2px var(--line-strong)" }} />
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>
          {over
            ? `Te has pasado ${today - limit}. No pasa nada: mañana el límite vuelve a bajar.`
            : today === 0
              ? `Pulsa + cada vez que fumes. El límite baja un poco cada día hasta que lo dejes.`
              : left === 0
                ? "Has llegado a tu límite de hoy. Si te apetece otro, prueba a aguantar el ansia."
                : `Te ${left === 1 ? "queda" : "quedan"} ${left} para hoy.`}
        </p>
      </section>
    </>
  );
}

/* ---------- Ansia ---------- */

function AnsiaCard() {
  const st = useStore();
  const router = useRouter();
  const { total, ok, last } = cravingStats(st);
  const hold = useHold(350, () => router.push("/ansia/"), false, true);
  return (
    <section aria-label="Si te apetece fumar" className="card" style={{ marginTop: 20, borderRadius: 28, padding: "16px 16px 12px" }}>
      <p className="eyebrow">El ansia pasa en 3-5 minutos</p>
      <h2 style={{ margin: "6px 0 4px", fontSize: 25, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.05 }}>¿Te apetece uno ahora mismo?</h2>
      <p style={{ margin: "0 0 12px", fontSize: 14, color: "var(--ink-body)" }}>Mantén pulsado en cualquier parte. Lo aguantamos juntos.</p>
      <button
        type="button"
        aria-label="Mantén pulsado para aguantar el ansia"
        {...hold.props}
        className="press"
        style={{ ...hold.props.style, transform: hold.holding ? "scale(0.97)" : undefined, position: "relative", display: "block", width: "100%", height: 74, border: 0, borderRadius: 16, background: "var(--paper-2)", overflow: "hidden", boxShadow: "inset 0 0 0 1px rgba(29,26,23,0.12)", cursor: "pointer", padding: 0 }}
      >
        <AnsiaWave />
        <span aria-hidden="true" style={{ position: "absolute", left: 22, bottom: 15, width: 13, height: 13, borderRadius: "50%", background: "var(--olive-deep)" }}>
          <span className="ring" style={{ position: "absolute", inset: -9, borderRadius: "50%", border: "1.5px solid rgba(122,127,58,0.5)" }} />
          <span className="ring ring2" style={{ position: "absolute", inset: -9, borderRadius: "50%", border: "1.5px solid rgba(122,127,58,0.5)" }} />
        </span>
        <span style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center", fontSize: 15, fontWeight: 700, letterSpacing: "-0.01em", color: "var(--ink)" }}>Mantén pulsado</span>
      </button>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginTop: 12, minHeight: 18 }}>
        {total > 0 ? (
          <>
            <span style={{ ...mono, fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              {ok}/{total} <span style={{ color: "var(--ink-body)" }}>superadas</span>
            </span>
            <span aria-hidden="true" style={{ display: "flex", gap: 2 }}>
              {last.map((c) => (
                <span
                  key={c.id}
                  style={
                    c.outcome === "superada"
                      ? { width: 4.5, height: 4.5, borderRadius: 1.4, background: "var(--ink)" }
                      : { width: 4.5, height: 4.5, borderRadius: "50%", boxShadow: "inset 0 0 0 1px var(--line-strong)" }
                  }
                />
              ))}
            </span>
          </>
        ) : (
          <span style={{ ...mono, fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-body)" }}>
            Aún no has apuntado ninguna
          </span>
        )}
      </div>
    </section>
  );
}

/* ---------- Línea del día ---------- */

function TuDiaLinea({ now }: { now: number }) {
  const st = useStore();
  const r = nextRisk(st, now);
  const risks = riskHours(st);
  const hhmm = (m: number) => `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")}`;
  return (
    <section aria-label="Tus horas de riesgo hoy" style={{ marginTop: 24, display: "grid", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8 }}>
        <div style={{ minWidth: 0 }}>
          <p className="eyebrow">Tus horas de riesgo hoy</p>
          <p style={{ margin: "4px 0 0", fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.25 }}>
            {r ? `La próxima: ${r.label.toLowerCase()}, ${fmtIn(r.inMin)}` : "Aún no hay horas de riesgo"}
          </p>
        </div>
        <Link href="/plan/" style={{ ...mono, flex: "none", height: 26, display: "inline-flex", alignItems: "center", padding: "0 11px", borderRadius: 999, boxShadow: "inset 0 0 0 1.5px var(--ink)", fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textDecoration: "none" }}>
          PLAN
        </Link>
      </div>
      <DayLine now={now} />
      <div style={{ ...mono, display: "flex", justifyContent: "space-between", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-body)" }}>
        <span>0 h</span>
        <span>6 h</span>
        <span>12 h</span>
        <span>18 h</span>
        <span>24 h</span>
      </div>
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.4, color: "var(--ink-body)" }}>
        El punto blanco es ahora. Las montañas son las horas en que más te apetece; el recuadro, la próxima.
      </p>
      {risks.length > 0 && (
        <div className="hscroll" style={{ display: "flex", gap: 6, overflowX: "auto", margin: "0 -16px", padding: "2px 16px" }}>
          {risks.map((x) => {
            const on = r && x.min === r.min;
            return (
              <span key={x.min} style={{ flex: "none", height: 30, display: "inline-flex", alignItems: "center", gap: 6, padding: "0 12px", borderRadius: 999, fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", background: on ? "#1d1a17" : "var(--chip)", color: on ? "#f5f5f0" : "var(--ink)", boxShadow: on ? "none" : "inset 0 0 0 1px var(--chip-edge)" }}>
                <span style={{ ...mono, fontSize: 11, fontWeight: 500 }}>{hhmm(x.min)}</span>
                {x.label}
              </span>
            );
          })}
        </div>
      )}
    </section>
  );
}

/* ---------- Ejercicio de hoy ---------- */

function EjercicioHoy({ now }: { now: number }) {
  const st = useStore();
  const ex = todayExercise(st.settings.startPorros, now);
  const done = !!st.ejerciciosHechos[`${dayKey(now)}:${ex.id}`];
  return (
    <Link
      href={`/plan/ejercicio/${ex.id}/`}
      aria-label={`Ejercicio de hoy, 5 minutos: ${ex.title}`}
      className="card press"
      style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 14, minHeight: 76, padding: "14px 16px", borderRadius: 22 }}
    >
      <img src={EXERCISE_PHOTO[ex.group]} alt="" style={{ flex: "none", width: 64, height: "auto", margin: "-6px -4px -6px -6px" }} />
      <span style={{ flex: 1, minWidth: 0 }}>
        <span className="eyebrow" style={{ display: "block", fontSize: 10.5 }}>
          Ejercicio de hoy · 5 min{done ? " · hecho" : ""}
        </span>
        <span style={{ display: "block", marginTop: 3, fontSize: 18, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15 }}>{ex.title}</span>
      </span>
      <Chevron />
    </Link>
  );
}

/* ---------- Compromiso, cerrar el día, síntomas ---------- */

const SINTOMAS = ["Insomnio", "Sueños intensos", "Irritabilidad", "Ansiedad", "Poco apetito", "Inquietud", "Tos"];

function TuDia({ now }: { now: number }) {
  const st = useStore();
  const key = dayKey(now);
  const fixed = !!st.compromisos[key];
  const closed = !!st.cierres[key];
  const today = st.sintomas[key] || [];
  const days = dayNumber(st, "porro", now);
  const { holding, props: holdProps } = useHold(900, () => setState((x) => ({ compromisos: { ...x.compromisos, [key]: Date.now() } })), fixed);
  const toggle = (x: string) => {
    const has = today.includes(x);
    setState((s) => ({ sintomas: { ...s.sintomas, [key]: has ? today.filter((y) => y !== x) : [...today, x] } }));
  };

  return (
    <section aria-label="Tu día" className="card" style={{ marginTop: 20, padding: "6px 18px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0 14px", borderBottom: "1px solid var(--line)" }}>
        <Link href="/compromiso/" style={{ flex: 1, textDecoration: "none" }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--olive-text)" }}>Tu compromiso</h2>
          <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>{compromisoText(days)}</p>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--ink-muted)" }}>{fixed ? "Fijado para hoy" : "Mantén pulsado para fijar el hoy"}</p>
        </Link>
        <button
          type="button"
          aria-label={fixed ? "Compromiso de hoy fijado" : "Mantén pulsado para fijar tu compromiso de hoy"}
          {...holdProps}
          style={{
            ...holdProps.style,
            flex: "none",
            width: 56,
            height: 56,
            border: 0,
            borderRadius: "50%",
            background: fixed ? "var(--olive)" : "var(--olive-soft)",
            color: "#f5f5f0",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transform: holding ? "scale(1.12)" : "scale(1)",
            transition: holding ? "transform .9s ease-out" : "transform .35s var(--spring)",
            boxShadow: holding ? "0 0 0 6px rgba(122,127,58,0.25)" : "none",
          }}
        >
          {fixed ? <Check size={24} /> : <Fingerprint />}
        </button>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "1px solid var(--line)" }}>
        <Link href="/cerrar/" style={{ flex: 1, textDecoration: "none" }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em" }}>Cerrar el día</h2>
          <p style={{ margin: "6px 0 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>
            {closed ? "Día cerrado. Mañana más." : "Repasa cómo fue y guarda lo que tu cuerpo ya ha curado."}
          </p>
        </Link>
        <Link
          href="/cerrar/"
          aria-label="Cerrar el día"
          style={{ flex: "none", width: 56, height: 56, borderRadius: "50%", background: closed ? "var(--olive-soft)" : "var(--paper)", boxShadow: "inset 0 0 0 1.5px rgba(29,26,23,0.25), 0 6px 14px -8px rgba(29,26,23,0.4)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
        >
          <img src="/fotos/luna.webp" alt="" style={{ width: 44, height: 44 }} />
        </Link>
      </div>
      <p style={{ margin: "14px 0 10px", fontSize: 14, fontWeight: 600 }}>¿Tu cuerpo notó algo de esto hoy?</p>
      <div className="hscroll" style={{ display: "flex", gap: 8, overflowX: "auto", margin: "0 -18px", padding: "0 18px 2px" }}>
        {SINTOMAS.map((x) => {
          const on = today.includes(x);
          return (
            <button
              key={x}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(x)}
              style={{ flex: "none", height: 40, padding: "0 16px", borderRadius: 999, border: 0, background: on ? "#1d1a17" : "var(--paper)", boxShadow: on ? "none" : "inset 0 0 0 1.5px var(--line-strong)", fontSize: 14, fontWeight: 700, color: on ? "#f5f5f0" : "var(--ink)", cursor: "pointer" }}
            >
              {x}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Cuerpo ---------- */

function TuCuerpo({ now }: { now: number }) {
  const st = useStore();
  const pick = ["sueno", "memoria", "pulmones", "piel"];
  const short: Record<string, string> = { sueno: "Sueño", memoria: "Cabeza", pulmones: "Pulmones", piel: "Piel" };
  const rows = pick.map((id) => {
    const a = AREAS.find((x) => x.id === id)!;
    return { id, name: short[id], pct: areaPct(st, a, now) };
  });
  const top = [...rows].sort((a, b) => b.pct - a.pct)[0];
  return (
    <Link href="/progreso/" className="card press" style={{ marginTop: 16, padding: "16px 18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p className="eyebrow">Tu cuerpo</p>
        <Chevron />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "128px minmax(0, 1fr)", gap: 16, marginTop: 10, alignItems: "start" }}>
        <div>
          <span style={{ display: "block", fontSize: 52, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
            {bodyPct(st, now)}
            <span style={{ fontSize: 30 }}>%</span>
          </span>
          <span style={{ display: "block", marginTop: 8, fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.2 }}>recuperación del cuerpo hasta ahora</span>
        </div>
        <div style={{ display: "grid", gap: 12, paddingTop: 4 }}>
          {rows.map((r) => (
            <div key={r.id} style={{ display: "grid", gap: 5 }}>
              <div style={{ ...mono, display: "flex", justifyContent: "space-between", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                <span>{r.name}</span>
                <span>{r.pct} %</span>
              </div>
              <span style={{ display: "block", height: 8, borderRadius: 4, background: "var(--paper-2)", overflow: "hidden" }}>
                <span style={{ display: "block", height: "100%", width: `${r.pct}%`, background: "repeating-linear-gradient(-45deg, rgba(122,127,58,0.75) 0 1.5px, transparent 1.5px 4.5px)" }} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <p style={{ margin: "14px 0 0", paddingTop: 12, borderTop: "1px solid var(--line)", fontSize: 14, color: "var(--ink-body)" }}>
        {top.pct > 0 ? `Tu ${top.name.toLowerCase()} está al ${top.pct} % y subiendo.` : "Tu cuerpo empieza a recuperarse desde el primer día."}
      </p>
    </Link>
  );
}

/* ---------- Línea de recuperación (resumen) ---------- */

const LINE_MARKS = [
  { label: "1D", d: 1 },
  { label: "3D", d: 3 },
  { label: "7D", d: 7 },
  { label: "14D", d: 14 },
  { label: "30D", d: 30 },
  { label: "90D", d: 90 },
];

function TuLinea({ now }: { now: number }) {
  const st = useStore();
  const m = milestoneState(st, now);
  const days = m.t / 86400000;
  // Posición en la línea: tramos iguales entre marcas.
  let pos = 0;
  for (let i = 0; i < LINE_MARKS.length; i++) {
    const prev = i === 0 ? 0 : LINE_MARKS[i - 1].d;
    const cur = LINE_MARKS[i].d;
    if (days >= cur) pos = (i + 1) / (LINE_MARKS.length - 1) - 1 / (LINE_MARKS.length - 1);
    else {
      pos = Math.max(0, (i - 1 + (days - prev) / (cur - prev)) / (LINE_MARKS.length - 1));
      break;
    }
    if (i === LINE_MARKS.length - 1) pos = 1;
  }
  const next = m.next;
  const nextBadge = next ? next.short.replace(" SEM", "S").replace(" MESES", "M").replace(" AÑO", "A").replace(" H", "H").replace(" MIN", "MIN") : "";
  const nextIdx = LINE_MARKS.findIndex((x) => x.d > days);
  return (
    <Link href="/linea/" className="card press" style={{ marginTop: 16, padding: "16px 18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p className="eyebrow">Tu línea de recuperación</p>
        <Chevron />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginTop: 10 }}>
        <div>
          <p style={{ ...mono, margin: 0, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-body)" }}>{next ? "Próximo hito" : "Todos los hitos"}</p>
          <h2 style={{ margin: "4px 0 2px", fontSize: 20, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 }}>{next ? next.title : "Un año sin fumar"}</h2>
          <p style={{ margin: 0, fontSize: 13, color: "var(--ink-body)" }}>
            {m.nextAt ? `${inDays(m.nextAt, now)} · ${fmtDate(m.nextAt)}` : "Los has superado todos."}
          </p>
        </div>
        {next && (
          <span style={{ ...mono, flex: "none", height: 26, display: "inline-flex", alignItems: "center", padding: "0 10px", borderRadius: 999, background: "#1d1a17", color: "#f5f5f0", fontSize: 11, fontWeight: 500 }}>
            {nextBadge}
          </span>
        )}
      </div>
      <div style={{ position: "relative", margin: "24px 4px 0", height: 12 }}>
        <span style={{ position: "absolute", left: 6, right: 6, top: 5, height: 2, background: "repeating-linear-gradient(90deg, rgba(29,26,23,0.35) 0 3px, transparent 3px 6px)" }} />
        <span style={{ position: "absolute", left: 6, width: `calc(${pos * 100}% - ${pos * 12}px)`, top: 4, height: 4, borderRadius: 2, background: "var(--olive)" }} />
        <span style={{ ...mono, position: "absolute", left: `calc(${pos * 100}% + ${6 - pos * 12}px)`, top: -22, transform: "translateX(-50%)", height: 18, padding: "0 7px", display: "inline-flex", alignItems: "center", borderRadius: 999, background: "#1d1a17", color: "#f5f5f0", fontSize: 9 }}>AHORA</span>
        <span style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "space-between" }}>
          {LINE_MARKS.map((mk, i) => {
            const done = days >= mk.d;
            const isNext = i === nextIdx;
            return (
              <span
                key={mk.label}
                style={
                  done
                    ? { width: 12, height: 12, borderRadius: "50%", background: "var(--ink)" }
                    : isNext
                      ? { width: 12, height: 12, borderRadius: "50%", background: "var(--paper)", border: "3px solid var(--olive-deep)", boxShadow: "0 0 0 4px rgba(122,127,58,0.25)" }
                      : { width: 12, height: 12, borderRadius: "50%", background: "var(--paper)", border: "1.5px solid var(--line-strong)" }
                }
              />
            );
          })}
        </span>
      </div>
      <div style={{ ...mono, display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 10, letterSpacing: "0.06em", color: "var(--ink-body)" }}>
        {LINE_MARKS.map((mk) => (
          <span key={mk.label}>{mk.label}</span>
        ))}
      </div>
    </Link>
  );
}

/* ---------- Lo que costaría hoy ---------- */

function CostariaHoy({ sub }: { sub: Sub }) {
  const st = useStore();
  const s = st.settings;
  const nP = s.quitPorros ? Math.round(perDay(s, "porro")) : 0;
  const nT = s.quitTabaco ? Math.round(perDay(s, "tabaco")) : 0;
  const cost = nP * unitPrice(s, "porro") + (s.quitTabaco ? perDay(s, "tabaco") * unitPrice(s, "tabaco") : 0);
  const showP = sub === "porro" ? nP : 0;
  const n = sub === "porro" ? nP : nT;
  const img = sub === "porro" ? "/fotos/porro.webp" : "/fotos/piti.webp";
  return (
    <Link href="/si-fumas/" className="card press" style={{ padding: "14px 16px" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <p className="eyebrow">Lo que costaría hoy</p>
        <Chevron />
      </div>
      <span style={{ display: "block", marginTop: 8, fontSize: 34, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>{eur(cost)}</span>
      <span role="img" aria-label={`${n} ${sub === "porro" ? "porros" : "liados"}`} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 8px", marginTop: 12, width: "100%" }}>
        {Array.from({ length: Math.min(Math.max(n, 1), 8) }).map((_, i) => (
          <img key={i} src={img} alt="" style={{ width: "100%", height: "auto", transform: `rotate(${[-4, 3, -2, 5, -3, 2, -5, 4][i]}deg)` }} />
        ))}
      </span>
      <p style={{ margin: "10px 0 0", fontSize: 13, lineHeight: 1.3, color: "var(--ink-body)" }}>
        {sub === "porro"
          ? `${showP} ${plural(showP, "porro", "porros")} · ${showP} ${plural(showP, "cigarrillo", "cigarrillos")} de nicotina`
          : `${nT} ${plural(nT, "liado", "liados")} de media al día`}
      </p>
    </Link>
  );
}

