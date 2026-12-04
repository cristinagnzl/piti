"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Monton } from "@/components/Monton";
import { AnsiaWave } from "@/components/AnsiaWave";
import { setState } from "@/lib/store";

const mono = { fontFamily: "var(--mono)" } as const;

const PAGES = [
  { t: "Cada uno que no fumas", hl: "cae aquí", d: "Tu montón crece con cada porro y cada liado que no fumas. Con 20 porros haces una cajetilla; con 30 liados, una bolsa." },
  { t: "Si llega un ansia,", hl: "mantén pulsado", d: "Respiramos juntos tres minutos. La ola sube, llega arriba y baja." },
  { t: "Si fumas,", hl: "apúntalo", d: "No se rompe nada. Lo apuntas, ves qué lo provocó y sigues con tu plan." },
  { t: "Mira cómo", hl: "te recuperas", d: "En Progreso ves tu cuerpo y tu mente mejorar día a día, con fuentes." },
];

function Illus({ p }: { p: number }) {
  const card: React.CSSProperties = { background: "var(--paper)", borderRadius: 28, boxShadow: "var(--shadow-card)", padding: 16, color: "var(--ink)" };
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
  const pg = PAGES[p];
  return (
    <div className="sky" style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: 480, width: "100%", margin: "0 auto", padding: "calc(env(safe-area-inset-top) + 10px) 20px 0", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
        <span style={{ ...mono, fontSize: 11, letterSpacing: "0.1em" }}>CÓMO FUNCIONA</span>
        <button type="button" onClick={done} style={{ height: 44, border: 0, background: "none", fontSize: 16, fontWeight: 700, color: "var(--ink)", cursor: "pointer" }}>Saltar</button>
      </div>
      <main style={{ flex: 1, position: "relative", maxWidth: 480, width: "100%", margin: "0 auto", padding: "18px 20px 0" }}>
        <p style={{ ...mono, margin: 0, fontSize: 11, letterSpacing: "0.1em", color: "var(--ink-body)" }} aria-live="polite">{p + 1} de 4</p>
        <h1 style={{ margin: "8px 0 0", fontSize: 40, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.04 }}>
          {pg.t} <span className="hl">{pg.hl}</span>
        </h1>
        <p style={{ margin: "12px 0 22px", fontSize: 16, fontWeight: 500, lineHeight: 1.4, color: "var(--ink-body)" }}>{pg.d}</p>
        <Illus p={p} />
      </main>
      <div style={{ position: "relative", maxWidth: 480, width: "100%", margin: "0 auto", padding: "16px 20px calc(env(safe-area-inset-bottom) + 20px)" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 16 }} aria-label={`Página ${p + 1} de 4`}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ height: 8, borderRadius: 4, width: i === p ? 24 : 8, background: i === p ? "var(--ink)" : "var(--line-strong)", transition: "width .3s var(--spring)" }} />
          ))}
        </div>
        <button type="button" onClick={p < 3 ? () => setP(p + 1) : done} style={{ width: "100%", height: 56, border: 0, borderRadius: 999, background: "#1d1a17", color: "#f5f5f0", fontSize: 17, fontWeight: 800, cursor: "pointer", boxShadow: "0 12px 24px -14px rgba(29,26,23,0.8)" }}>
          {p < 3 ? "Siguiente" : "Ir a Inicio"}
        </button>
      </div>
    </div>
  );
}
