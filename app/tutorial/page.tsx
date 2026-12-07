"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Monton } from "@/components/Monton";
import { AnsiaWave } from "@/components/AnsiaWave";
import { DAY, setState, startOfDay, useStore } from "@/lib/store";
import { preLimit } from "@/lib/calc";
import { WEEKS } from "@/lib/plan";

const mono = { fontFamily: "var(--mono)" } as const;

const DOW = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MON = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const fd = (t: number) => `${DOW[new Date(t).getDay()]} ${new Date(t).getDate()} de ${MON[new Date(t).getMonth()]}`;
const fs = (t: number) => `${new Date(t).getDate()} ${MON[new Date(t).getMonth()].slice(0, 3)}`;

type Pg = { t: string; hl: string; d: string; illus: React.ReactNode; tag: string };

const card: React.CSSProperties = { background: "var(--paper)", borderRadius: 28, boxShadow: "var(--shadow-card)", padding: 16, color: "var(--ink)" };
const rowS: React.CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, padding: "10px 0" };

function usePlanPages(): Pg[] {
  const st = useStore();
  const s = st.settings;
  const both = s.quitPorros && s.quitTabaco;
  const kind = s.quitPorros ? "porro" : "tabaco";
  const D = startOfDay(kind === "porro" ? s.startPorros : s.startTabaco);
  const today = startOfDay();
  const { from, to } = preLimit(st, kind);
  const nombre = kind === "porro" ? "porros" : "liados";
  const out: Pg[] = [];

  if (D > today) {
    const begin = startOfDay(s.planInicio ?? D - 7 * DAY);
    const days = Math.max(1, Math.round((D - begin) / DAY));
    const bars = Array.from({ length: Math.min(days, 14) }, (_, i) => {
      const t = begin + i * DAY;
      return { t, v: preLimit(st, kind, t + 3600000).limit };
    });
    out.push({
      tag: "Tu plan · hasta que lo dejas",
      t: `Hasta el ${fd(D)},`,
      hl: "bajas poco a poco",
      d: `Empiezas en ${from} ${nombre} al día y llegas a ${to}. En Inicio te digo tu límite de cada día. Apunta cada uno que fumes.`,
      illus: (
        <div style={card}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 96 }} aria-hidden="true">
            {bars.map((b) => (
              <span key={b.t} style={{ flex: 1, height: `${(b.v / from) * 100}%`, borderRadius: 4, background: b.t === today ? "var(--ink)" : "var(--olive-soft)" }} />
            ))}
            <span style={{ flex: 1, height: 4, borderRadius: 2, background: "var(--olive)" }} />
          </div>
          <div style={{ ...mono, display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            <span>{from} al día</span>
            <span>{fs(D)} · 0</span>
          </div>
        </div>
      ),
    });
  }

  out.push({
    tag: "Tu plan · 6 semanas",
    t: D > today ? `Desde el ${fd(D)},` : "Desde hoy,",
    hl: kind === "porro" ? "cero porros" : "cero liados",
    d: "Cada semana trabajamos un momento difícil, con ejercicios cortos para cada día. Los ves en la pestaña Plan.",
    illus: (
      <div style={{ ...card, padding: "6px 16px" }}>
        {WEEKS.map((w, i) => (
          <div key={w.n} style={{ ...rowS, borderTop: i ? "1px solid var(--line)" : "none" }}>
            <span style={{ ...mono, flex: "none", width: 104, whiteSpace: "nowrap", fontSize: 11, letterSpacing: "0.06em", color: "var(--olive-text)" }}>SEM {w.n} · {fs(D + i * 7 * DAY)}</span>
            <span style={{ flex: 1, fontSize: 15, fontWeight: 700 }}>{w.title}</span>
          </div>
        ))}
      </div>
    ),
  });

  if (both) {
    const T = startOfDay(s.startTabaco);
    out.push({
      tag: "Tu plan · el tabaco",
      t: "El tabaco de liar,",
      hl: "después",
      d: `Primero dejas los porros, que es donde está casi toda tu nicotina. El ${fd(T)}, en la semana 5, dejas también los liados de cuando sales.`,
      illus: (
        <div style={{ ...card, padding: "6px 16px" }}>
          {[
            ["Porros", `desde el ${fs(D)}`],
            ["Tabaco de liar", `desde el ${fs(T)}`],
          ].map(([a, b], i) => (
            <div key={a} style={{ ...rowS, padding: "14px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
              <span style={{ fontSize: 16, fontWeight: 700 }}>{a}</span>
              <span style={{ fontSize: 16, fontWeight: 800 }}>{b}</span>
            </div>
          ))}
        </div>
      ),
    });
  }
  return out;
}

const PAGES = [
  { t: "Cada uno que no fumas", hl: "cae aquí", d: "Tu montón crece con cada porro y cada liado que no fumas. Con 20 porros haces una cajetilla; con 30 liados, una bolsa." },
  { t: "Si llega un ansia,", hl: "mantén pulsado", d: "Respiramos juntos tres minutos. La ola sube, llega arriba y baja." },
  { t: "Si fumas,", hl: "apúntalo", d: "No se rompe nada. Lo apuntas, ves qué lo provocó y sigues con tu plan." },
  { t: "Mira cómo", hl: "te recuperas", d: "En Progreso ves tu cuerpo y tu mente mejorar día a día, con fuentes." },
];

function Illus({ p }: { p: number }) {
  if (p === 0) return <div style={{ ...card, padding: "16px 0 0", overflow: "hidden" }}><Monton kind="porro" count={45} /></div>;
  if (p === 1)
    return (
      <div style={card}>
        <p style={{ ...mono, margin: "0 0 10px", fontSize: 11, letterSpacing: "0.1em", color: "var(--olive-text)" }}>3:00 · EL ANSIA PASA</p>
        <div style={{ position: "relative", height: 74, borderRadius: 16, overflow: "hidden", background: "var(--paper-2)" }}>
          <AnsiaWave />
          <span style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center", fontSize: 15, fontWeight: 700 }}>Mantén pulsado</span>
        </div>
      </div>
    );
  if (p === 2)
    return (
      <div style={card}>
        <p style={{ ...mono, margin: 0, fontSize: 11, letterSpacing: "0.1em", color: "var(--olive-text)" }}>APUNTAR UN DESLIZ</p>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          {["Con el café", "Estrés"].map((x, i) => (
            <span key={x} style={{ height: 40, padding: "0 16px", borderRadius: 999, display: "inline-flex", alignItems: "center", fontSize: 14, fontWeight: 700, background: i ? "var(--paper)" : "#1d1a17", color: i ? "var(--ink)" : "#f5f5f0", boxShadow: i ? "inset 0 0 0 1.5px var(--line-strong)" : "none" }}>{x}</span>
          ))}
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 14, color: "var(--ink-body)" }}>Sin juicios. Solo el registro.</p>
      </div>
    );
  return (
    <div style={card}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <span style={{ fontSize: 56, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.9 }}>26<span style={{ fontSize: 30 }}>%</span></span>
        <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2, paddingBottom: 4 }}>recuperación de tu cuerpo y tu mente</span>
      </div>
      <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
        {[["Sueño", 35], ["Cabeza", 30], ["Piel", 22], ["Pulmones", 18]].map(([l, v]) => (
          <div key={l as string}>
            <div style={{ ...mono, display: "flex", justifyContent: "space-between", fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase" }}><span>{l}</span><span>{v} %</span></div>
            <span style={{ display: "block", marginTop: 4, height: 8, borderRadius: 4, background: "var(--paper-2)", overflow: "hidden" }}>
              <span style={{ display: "block", height: "100%", width: `${v}%`, background: "repeating-linear-gradient(-45deg, rgba(122,127,58,0.75) 0 1.5px, transparent 1.5px 4.5px)" }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Tutorial() {
  const [p, setP] = useState(0);
  const router = useRouter();
  const done = () => {
    setState({ tutorialVisto: true });
    router.replace("/");
  };
  const all: Pg[] = [...usePlanPages(), ...PAGES.map((x, i) => ({ ...x, tag: "Cómo funciona", illus: <Illus p={i} /> }))];
  const N = all.length;
  const pg = all[Math.min(p, N - 1)];
  return (
    <div className="sky" style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: 480, width: "100%", margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 10px) 20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
        <span style={{ ...mono, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>{pg.tag}</span>
        <button type="button" onClick={done} style={{ height: 44, border: 0, background: "none", fontSize: 16, fontWeight: 700, color: "var(--ink)", cursor: "pointer" }}>Saltar</button>
      </div>
      <main style={{ flex: 1, position: "relative", maxWidth: 480, width: "100%", margin: "0 auto", padding: "18px 20px 0" }}>
        <p style={{ ...mono, margin: 0, fontSize: 11, letterSpacing: "0.1em", color: "var(--ink-body)" }} aria-live="polite">{p + 1} de {N}</p>
        <h1 style={{ margin: "8px 0 0", fontSize: 40, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.04 }}>
          {pg.t} <span className="hl">{pg.hl}</span>
        </h1>
        <p style={{ margin: "12px 0 22px", fontSize: 16, fontWeight: 500, lineHeight: 1.4, color: "var(--ink-body)" }}>{pg.d}</p>
        {pg.illus}
      </main>
      <div style={{ position: "relative", maxWidth: 480, width: "100%", margin: "0 auto", padding: "16px 20px calc(env(safe-area-inset-bottom) + 20px)" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 16 }} aria-label={`Página ${p + 1} de ${N}`}>
          {Array.from({ length: N }, (_, i) => i).map((i) => (
            <span key={i} style={{ height: 8, borderRadius: 4, width: i === p ? 24 : 8, background: i === p ? "var(--ink)" : "var(--line-strong)", transition: "width .3s var(--spring)" }} />
          ))}
        </div>
        <button type="button" onClick={p < N - 1 ? () => setP(p + 1) : done} style={{ width: "100%", height: 56, border: 0, borderRadius: 999, background: "#1d1a17", color: "#f5f5f0", fontSize: 17, fontWeight: 800, cursor: "pointer", boxShadow: "0 12px 24px -14px rgba(29,26,23,0.8)" }}>
          {p < N - 1 ? "Siguiente" : "Ir a Inicio"}
        </button>
      </div>
    </div>
  );
}
