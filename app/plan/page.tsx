"use client";

import Link from "next/link";
import { TabBar } from "@/components/TabBar";
import { Steps } from "@/components/Inner";
import { useNow } from "@/components/Theme";
import { useStore } from "@/lib/store";
import { EXERCISE_PHOTO, GROUPS, WEEKS, currentWeek, exercisesOf, todayExercise } from "@/lib/plan";

const btn: React.CSSProperties = { height: 52, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999, background: "#1d1a17", color: "#f5f5f0", fontSize: 17, fontWeight: 800, letterSpacing: "-0.015em", textDecoration: "none", boxShadow: "0 12px 24px -14px rgba(29,26,23,0.8)" };

function Headline({ title, hl, size = 40 }: { title: string; hl: string; size?: number }) {
  const i = title.lastIndexOf(hl);
  return (
    <h2 style={{ margin: "6px 0 0", fontSize: size, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}>
      {i < 0 ? title : (<>{title.slice(0, i)}<span className="hl">{hl}</span>{title.slice(i + hl.length)}</>)}
    </h2>
  );
}

export default function Plan() {
  const st = useStore();
  const now = useNow();
  const w = currentWeek(st.settings.startPorros, now);
  const week = WEEKS[w - 1];
  const ex = todayExercise(st.settings.startPorros, now);
  return (
    <div className="sky">
      <main className="page">
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ margin: 0, fontSize: 34, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1 }}>Plan</h1>
          <span style={{ height: 28, display: "inline-flex", alignItems: "center", padding: "0 12px", borderRadius: 999, background: "var(--chip)", fontFamily: "var(--mono)", fontSize: 11, fontWeight: 500 }}>SEMANA {w} DE 6</span>
        </header>
        <p style={{ margin: "18px 0 0", fontFamily: "var(--mono)", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>Tu método · primero los porros</p>
        <Headline title={week.title} hl={week.hl} />
        <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.4, maxWidth: "22em" }}>{week.intro}</p>
        <div style={{ display: "flex", gap: 4, marginTop: 16 }} aria-label={`Semana ${w} de 6`}>
          {WEEKS.map((x) => (
            <span key={x.n} style={x.n < w ? { flex: 1, height: 10, borderRadius: 5, background: "var(--ink)" } : x.n === w ? { flex: 1, height: 10, borderRadius: 5, background: "repeating-linear-gradient(-45deg, var(--ink) 0 1.5px, transparent 1.5px 5px)", boxShadow: "inset 0 0 0 1.5px var(--ink)" } : { flex: 1, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.55)" }} />
          ))}
        </div>

        <section aria-label="Lo de hoy" className="card" style={{ marginTop: 22, padding: "16px 18px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p className="eyebrow">Hoy · 5 min</p>
            <span style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em", color: "var(--ink-body)" }}>{ex.method.toUpperCase()}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <h2 style={{ flex: 1, margin: "6px 0", fontSize: 24, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.08 }}>{ex.title}</h2>
            <img src={EXERCISE_PHOTO[ex.group]} alt="" style={{ flex: "none", width: 96, height: "auto" }} />
          </div>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>{ex.why}</p>
          <Steps steps={ex.steps} />
          <Link href={`/plan/ejercicio/${ex.id}/`} style={btn}>Empezar</Link>
        </section>

        <section aria-label="Semana a semana" className="card" style={{ marginTop: 16, padding: "16px 18px 6px" }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>Semana a semana</p>
          {WEEKS.map((x) => (
            <Link key={x.n} href={`/plan/semana/${x.n}/`} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderTop: "1px solid var(--line)", textDecoration: "none", color: x.n <= w ? "var(--ink)" : "var(--ink-body)" }}>
              <span style={{ flex: "none", width: 40, fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.06em" }}>SEM {x.n}</span>
              <span style={{ flex: 1 }}>
                <span style={{ display: "block", fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em" }}>{x.title}</span>
                <span style={{ display: "block", marginTop: 2, fontSize: 13, color: "var(--ink-body)" }}>{x.sub}</span>
              </span>
              {x.n < w ? (
                <span style={{ width: 26, height: 26, borderRadius: "50%", background: "#1d1a17", color: "#f5f5f0", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>✓</span>
              ) : x.n === w ? (
                <span style={{ height: 24, padding: "0 9px", borderRadius: 999, background: "#636631", color: "#ffffff", display: "inline-flex", alignItems: "center", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em" }}>AHORA</span>
              ) : (
                <svg width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
              )}
            </Link>
          ))}
        </section>

        <section aria-label="Ejercicios" className="card" style={{ marginTop: 16, padding: "16px 18px 18px" }}>
          <p className="eyebrow">Ejercicios</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, marginTop: 12 }}>
            {GROUPS.map((g) => {
              const list = exercisesOf(g.id);
              const methods = Array.from(new Set(list.map((e) => e.method)));
              return (
                <Link key={g.id} href={`/plan/grupo/${g.id}/`} className="press" style={{ display: "block", padding: 14, borderRadius: 18, background: "var(--paper-2)", textDecoration: "none", color: "var(--ink)" }}>
                  <span style={{ display: "block", fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{g.title}</span>
                  <span style={{ display: "block", marginTop: 6, fontSize: 13, color: "var(--ink-body)" }}>{g.sub}</span>
                  <span style={{ display: "block", marginTop: 10, fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em", color: "var(--olive-text)" }}>
                    {list.length} EJERCICIOS{methods.length === 1 ? ` · ${methods[0].toUpperCase()}` : ""}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <Link href="/motivos/" className="card press" style={{ marginTop: 16, padding: "16px 18px 18px" }}>
          <p className="eyebrow">Tus motivos</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
            {st.settings.motivos.map((m) => (
              <span key={m} style={{ height: 34, display: "inline-flex", alignItems: "center", padding: "0 14px", borderRadius: 999, background: "var(--olive-soft)", color: "var(--olive-text)", fontSize: 13.5, fontWeight: 700 }}>{m}</span>
            ))}
          </div>
        </Link>
      </main>
      <TabBar />
    </div>
  );
}
