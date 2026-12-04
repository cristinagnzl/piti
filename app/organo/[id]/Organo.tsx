"use client";

import { Inner } from "@/components/Inner";
import { useNow } from "@/components/Theme";
import { setState, useStore } from "@/lib/store";
import { AREAS, areaPct } from "@/lib/calc";
import { AREA_INFO, stageOf } from "@/lib/areas";

export default function Organo({ id }: { id: string }) {
  const st = useStore();
  const now = useNow();
  const a = AREAS.find((x) => x.id === id)!;
  const info = AREA_INFO[id];
  const p = areaPct(st, a, now);
  const { stage, fills } = stageOf(p);
  const noted = st.notado?.[id] || [];
  const toggle = (n: string) => {
    const has = noted.includes(n);
    setState((x) => ({ notado: { ...(x.notado || {}), [id]: has ? noted.filter((y) => y !== n) : [...noted, n] } }));
  };
  return (
    <Inner eyebrow={a.group === "cuerpo" ? "Tu cuerpo" : "Tu mente"} title={a.name} back="/progreso/">
      <div style={{ margin: "14px 4px 0", display: "flex", alignItems: "flex-end", gap: 12 }}>
        <span style={{ fontSize: 88, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 0.82 }}>
          {p}
          <span style={{ fontSize: 40 }}>%</span>
        </span>
        <span style={{ paddingBottom: 4, fontSize: 15, fontWeight: 600, lineHeight: 1.3, color: "var(--ink-body)" }}>
          Etapa {stage} de 4
          <br />
          {info.stages[stage - 1].name}
        </span>
      </div>
      <div style={{ margin: "16px 4px 0", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 4 }} aria-hidden="true">
        {fills.map((f, i) => (
          <span key={i} style={{ height: 10, borderRadius: 5, background: `linear-gradient(90deg, var(--olive) ${f * 100}%, rgba(255,255,255,0.7) ${f * 100}%)` }} />
        ))}
      </div>
      <p style={{ margin: "16px 4px 0", fontSize: 16, fontWeight: 500, lineHeight: 1.45, color: "var(--ink-body)" }}>{info.intro}</p>
      <section className="card" style={{ marginTop: 20, padding: "6px 18px" }}>
        {info.stages.map((s, i) => {
          const on = i + 1 <= stage;
          const cur = i + 1 === stage;
          return (
            <div key={s.name} style={{ display: "flex", gap: 12, padding: "14px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
              <span style={{ flex: "none", width: 30, height: 30, borderRadius: "50%", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, background: on ? "#636631" : "var(--ground)", color: on ? "#ffffff" : "var(--ink-muted)" }}>{i + 1}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "baseline" }}>
                  <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em", color: on ? "var(--ink)" : "var(--ink-muted)" }}>{s.name}</span>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.06em", color: on ? "var(--olive-text)" : "var(--ink-muted)", whiteSpace: "nowrap", textTransform: "uppercase" }}>{cur ? "Ahora" : s.when}</span>
                </div>
                <p style={{ margin: "4px 0 0", fontSize: 14, lineHeight: 1.4, color: "var(--ink-body)" }}>{s.text}</p>
              </div>
            </div>
          );
        })}
      </section>
      <p style={{ margin: "22px 4px 10px", fontFamily: "var(--mono)", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink)" }}>Lo que has notado</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 4px" }}>
        {info.notes.map((n) => {
          const on = noted.includes(n);
          return (
            <button key={n} type="button" aria-pressed={on} onClick={() => toggle(n)} style={{ height: 40, padding: "0 14px", border: 0, borderRadius: 999, background: on ? "#1d1a17" : "rgba(255,255,255,0.78)", color: on ? "#f5f5f0" : "#1d1a17", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{n}</button>
          );
        })}
      </div>
      <div className="card" style={{ marginTop: 20, padding: "16px 18px" }}>
        <p className="eyebrow">Esta semana</p>
        <p style={{ margin: "6px 0 0", fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.25 }}>{info.week}</p>
      </div>
      <p style={{ margin: "14px 8px 0", fontSize: 12.5, lineHeight: 1.45, color: "var(--ink-muted)" }}>Fuentes: {info.sources}</p>
    </Inner>
  );
}
