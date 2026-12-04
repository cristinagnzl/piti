"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Waves } from "@/components/Waves";
import { setState, uid, useStore } from "@/lib/store";
import { cravingStats, nextRisk } from "@/lib/calc";
import { btnDark, btnGhost } from "@/components/Sheet";

const TOTAL = 180;

/** Intensidad del ansia (0-1) a lo largo de los 3 minutos. */
function curve(p: number) {
  const peak = 0.22;
  if (p <= peak) return 0.35 + 0.65 * Math.sin((p / peak) * (Math.PI / 2));
  const d = (p - peak) / (1 - peak);
  return Math.max(0.04, Math.exp(-3.2 * d) * (1 - 0.15 * d));
}

function phase(p: number) {
  if (p < 0.16) return { tag: "SUBE", title: "Está subiendo. Es normal.", text: "Fíjate dónde lo sientes: pecho, manos, boca. Solo fíjate." };
  if (p < 0.34) return { tag: "PICO", title: "Esto es el pico.", text: "No hace falta hacer nada con las ganas. Respira y míralas." };
  if (p < 0.85) return { tag: "BAJA", title: "Ya está bajando.", text: "Cada respiración la hace un poco más pequeña." };
  return { tag: "PASA", title: "Casi ha pasado.", text: "Aguanta un poco más. Lo estás haciendo." };
}

const chip: React.CSSProperties = { height: 40, display: "inline-flex", alignItems: "center", padding: "0 12px", borderRadius: 999, background: "rgba(255,255,255,0.62)", boxShadow: "0 1px 0 rgba(255,255,255,0.75) inset", fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em", textDecoration: "none", color: "#1d1a17", whiteSpace: "nowrap" };

export default function Ansia() {
  const st = useStore();
  const router = useRouter();
  const [t, setT] = useState(0);
  const [holding, setHolding] = useState(false);
  const startRef = useRef(Date.now());
  const done = t >= TOTAL;

  useEffect(() => {
    const id = setInterval(() => setT(Math.min(TOTAL, (Date.now() - startRef.current) / 1000)), 250);
    return () => clearInterval(id);
  }, []);

  const p = t / TOTAL;
  const left = Math.max(0, Math.ceil(TOTAL - t));
  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, "0");
  const ph = phase(p);
  const breathIn = Math.floor(t / 4) % 2 === 0;
  const count = 4 - (Math.floor(t) % 4);
  const r = nextRisk(st);
  const { ok, total } = cravingStats(st);

  const finish = (outcome: "superada" | "fumada") => {
    setState((x) => ({ cravings: [...x.cravings, { id: uid(), ts: Date.now(), kind: x.sub, outcome }] }));
    if (outcome === "superada") router.replace("/");
    else router.replace("/si-fumas/");
  };

  // Curva
  const W = 320, B = 104, TOP = 13;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 64; i++) {
    const q = i / 64;
    pts.push([q * W, B - curve(q) * (B - TOP)]);
  }
  const path = "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
  const cut = Math.round(p * 64);
  const past = pts.slice(0, cut + 1);
  const future = pts.slice(cut);
  const area = (a: [number, number][]) => (a.length > 1 ? `M${a[0][0]} ${B}L` + a.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + `L${a[a.length - 1][0]} ${B}Z` : "");
  const cx = p * W;
  const cy = B - curve(p) * (B - TOP);

  return (
    <div
      style={{ minHeight: "100dvh", background: "linear-gradient(180deg, #8f9357 0%, #c8caae 42%, var(--paper) 42%)", color: "var(--ink)" }}
      onPointerDown={() => setHolding(true)}
      onPointerUp={() => setHolding(false)}
      onPointerCancel={() => setHolding(false)}
    >
      <main style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ padding: "calc(env(safe-area-inset-top) + 18px) 18px 0", color: "#1d1a17" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <Link href="/" replace aria-label="Salir" style={{ minWidth: 0, fontSize: 15, fontWeight: 700, letterSpacing: "-0.015em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", textDecoration: "none", minHeight: 44, display: "block", lineHeight: "44px" }}>
              Aguantando un ansia
            </Link>
            <div style={{ display: "flex", gap: 6, flex: "none" }}>
              <Link href="/ayuda/" style={chip}>Más ayuda</Link>
              <Link href="/si-fumas/" style={chip}>He fumado</Link>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginTop: 16 }}>
            <span role="timer" aria-label={`Quedan ${mm} minutos y ${left % 60} segundos`} style={{ fontSize: 96, fontWeight: 800, letterSpacing: "-0.055em", lineHeight: 0.85, fontVariantNumeric: "tabular-nums" }}>
              {mm}:{ss}
            </span>
            <span style={{ fontFamily: "var(--mono)", fontSize: 13, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", paddingBottom: 8 }}>{done ? "Hecho" : "Quedan"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
            <span style={{ fontFamily: "var(--mono)", height: 26, display: "inline-flex", alignItems: "center", padding: "0 11px", borderRadius: 999, background: "#1d1a17", color: "#f5f5f0", fontSize: 11, fontWeight: 500, letterSpacing: "0.08em" }}>{done ? "PASÓ" : ph.tag}</span>
            <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.025em" }}>{done ? "Ha pasado." : ph.title}</span>
          </div>
          <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.4, maxWidth: "21em" }}>
            {done ? "Lo has aguantado. Así se entrena." : ph.text}
            {!done && r && p < 0.16 ? ` ${r.label} es tu hora más difícil.` : ""}
          </p>
        </div>
        <div style={{ marginTop: 10 }}>
          <Waves level={done ? 0.05 : curve(p)} />
        </div>
        <div style={{ position: "relative", background: "var(--paper)", padding: "0 18px calc(env(safe-area-inset-bottom) + 32px)" }}>
          {!done ? (
            <div style={{ position: "relative", paddingTop: 18, minHeight: 150 }}>
              <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: -40, width: 240, height: 240, marginLeft: -120, borderRadius: "50%", background: "radial-gradient(circle, rgba(122,127,58,0.34) 0%, rgba(122,127,58,0.12) 40%, transparent 70%)", transform: `scale(${breathIn ? 1.15 : 0.8})`, opacity: holding ? 1 : 0.8, transition: "transform 4s ease-in-out, opacity .4s" }} />
              <h2 aria-live="polite" style={{ position: "relative", margin: 0, fontSize: 58, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.95 }}>{breathIn ? "Inspira" : "Suelta"}</h2>
              <p style={{ position: "relative", margin: "8px 0 0", fontFamily: "var(--mono)", fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-body)" }}>
                {breathIn ? "Por la nariz" : "Por la boca"} · {count}
              </p>
            </div>
          ) : (
            <div style={{ paddingTop: 18, display: "grid", gap: 8 }}>
              <h2 style={{ margin: "0 0 8px", fontSize: 40, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}>
                ¿Cómo <span className="hl">fue</span>?
              </h2>
              <button type="button" onClick={() => finish("superada")} style={btnDark}>La he superado</button>
              <button type="button" onClick={() => finish("fumada")} style={btnGhost}>He fumado</button>
            </div>
          )}
          <div style={{ marginTop: 8 }}>
            <svg style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }} viewBox="0 0 320 138" role="img" aria-label="Curva del ansia: sube, llega al pico y pasa">
              <defs>
                <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="1.2" height="6" fill="rgba(29,26,23,0.5)" />
                </pattern>
                <linearGradient id="past" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7a7f3a" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#7a7f3a" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <path d={area(past)} fill="url(#past)" />
              <path d={area(future)} fill="url(#hatch)" opacity="0.6" />
              <path d={path} fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
              <path d={`M0 ${B}H320`} stroke="var(--ink)" strokeWidth="1.5" />
              <path d={`M${cx} ${cy - 12}V${B}`} stroke="var(--ink)" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="6" fill="var(--ink)" stroke="var(--paper)" strokeWidth="2.5" />
              {[["SUBE", 20], ["PICO", 70], ["PASA", 262]].map(([l, x]) => (
                <text key={l} fontFamily="DM Mono, monospace" fontSize="9" letterSpacing="0.7" fill="var(--ink-body)" x={x} y="134" textAnchor="middle">{l}</text>
              ))}
            </svg>
          </div>
          <p style={{ margin: "18px 0 0", fontSize: 17, fontWeight: 700, letterSpacing: "-0.015em", lineHeight: 1.3 }}>
            Un ansia así suele pasar en 3–5 minutos.{total > 0 ? ` Has superado ${ok} de ${total}.` : ""}
          </p>
          <p style={{ margin: "10px 0 0", fontSize: 14, color: "var(--ink-body)" }}>Mantén el pulgar. Soltar también está bien: el ansia pasa igual.</p>
          <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 20, background: "var(--paper-2)" }}>
            <img src="/fotos/vaso.webp" alt="Vaso de agua" style={{ flex: "none", width: 34, height: "auto" }} />
            <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600, lineHeight: 1.35 }}>Después, un vaso de agua fría a sorbos. Ocupa la boca y las manos.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
