"use client";

import { useEffect, useState } from "react";

function wave(t: number, amp: number, base: number, k: number, ph: number, H: number) {
  const pts: string[] = [];
  for (let x = 0; x <= 360; x += 8) {
    const y = base + amp * (Math.sin(x / (40 * k) + t * 0.6 + ph) * 0.6 + Math.sin(x / (23 * k) - t * 0.4 + ph * 2) * 0.4);
    pts.push(`${x} ${y.toFixed(1)}`);
  }
  return { line: "M" + pts.join("L"), fill: "M" + pts.join("L") + `L360 ${H}L0 ${H}Z` };
}

/** Olas en capas que se mueven despacio; el nivel sube con la intensidad del ansia. */
export function Waves({ level = 0.5, height = 90, bottom = "var(--paper)" }: { level?: number; height?: number; bottom?: string }) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setT((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const H = height;
  const top = H * (0.75 - level * 0.5);
  const a = wave(t, 8, top, 1.3, 0, H);
  const b = wave(t * 1.2, 9, top + 14, 1, 1.7, H);
  const c = wave(t * 0.9, 10, top + 28, 0.8, 3.1, H);
  const l = wave(t * 1.1, 6, top + 22, 1.1, 2.2, H);
  return (
    <svg viewBox={`0 0 360 ${H}`} preserveAspectRatio="none" aria-hidden="true" style={{ display: "block", width: "100%", height: H }}>
      <path d={a.fill} fill="#bdbf97" />
      <path d={b.fill} fill="#e1e2d2" />
      <path d={c.fill} fill={bottom} />
      <path d={l.line} fill="none" stroke="#636631" strokeWidth="2" strokeLinecap="round" />
      {[0, 61, 122, 183, 244, 305].map((x, i) => (
        <circle key={x} cx={(x + t * 12) % 360} cy={top + 10 + ((i * 13) % 30) - Math.sin(t + i) * 4} r={[1.5, 2.5, 3.5][i % 3]} fill="#ffffff" opacity="0.8" />
      ))}
    </svg>
  );
}
