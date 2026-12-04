"use client";

import { useStore } from "@/lib/store";
import { nextRisk, riskHours } from "@/lib/calc";

/** Línea del día: el cielo de 0 a 24 h con colinas en las horas de riesgo. */
export function DayLine({ now, height = 28 }: { now: number; height?: number }) {
  const st = useStore();
  const risks = riskHours(st);
  const W = 320;
  const H = height;
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 3) {
    const min = (x / W) * 1440;
    let y = 0;
    for (const r of risks) {
      for (const shift of [-1440, 0, 1440]) {
        const d = (min - (r.min + shift)) / 55;
        y += r.weight * Math.exp(-d * d);
      }
    }
    pts.push(`L${x} ${(H - Math.min(1, y) * H * 0.55).toFixed(1)}`);
  }
  const path = `M0 ${H}${pts.join("")}L${W} ${H}Z`;
  const d = new Date(now);
  const nowPct = ((d.getHours() * 60 + d.getMinutes()) / 1440) * 100;
  const nr = nextRisk(st, now);
  const riskPct = nr ? (nr.min / 1440) * 100 : null;

  return (
    <div
      style={{
        position: "relative",
        height: H,
        borderRadius: 9,
        background: "linear-gradient(90deg, #1f3a4a 0%, #5f8aa3 16%, #e6d2b3 30%, #c6c8ab 40%, #a9ac7f 54%, #8f9357 68%, #7a7f3a 80%, #5f8aa3 90%, #1f3a4a 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(29,26,23,0.08)",
      }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 9 }}>
        <path d={path} fill="rgba(29,26,23,0.38)" />
      </svg>
      <span aria-hidden="true" style={{ position: "absolute", top: H / 2 - 4.5, left: `${nowPct}%`, width: 9, height: 9, marginLeft: -4.5, borderRadius: "50%", background: "#ffffff", boxShadow: "0 0 8px rgba(255,255,255,0.9)" }} />
      {riskPct !== null && (
        <span aria-hidden="true" style={{ position: "absolute", top: -5, left: `${riskPct}%`, width: 40, height: H + 10, marginLeft: -20, borderRadius: 11, border: "2.5px solid #1d1a17", background: "rgba(255,255,255,0.18)" }}>
          <span style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 2.5, marginLeft: -1.25, background: "#1d1a17", borderRadius: 2 }} />
        </span>
      )}
    </div>
  );
}
