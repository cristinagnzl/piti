"use client";

import { useEffect, useRef } from "react";

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 100000) / 100000;
  };
}

const cache = new Map<string, Promise<HTMLImageElement>>();
function loadImg(src: string) {
  if (!cache.has(src)) {
    cache.set(
      src,
      new Promise((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = src;
      })
    );
  }
  return cache.get(src)!;
}

type Placed = { x: number; y: number; a: number; s: number };

function layout(n: number, W: number, H: number, len: number, thick: number, seed: number) {
  let scale = 1;
  for (let tries = 0; tries < 16; tries++) {
    const r = rng(seed);
    const L = len * scale;
    const T = thick * scale;
    const step = L * 0.42; // separación entre centros de una misma fila
    const rowH = T * 0.95;
    const base = Math.min(W - L * 0.1, L + step * Math.max(1, Math.sqrt(n) * 1.05));
    const out: Placed[] = [];
    let k = 0;
    let placed = 0;
    let topY = 0;
    while (placed < n && k < 400) {
      // Montaña: cada fila un poco más estrecha que la de abajo.
      const span = Math.max(L * 0.55, base - k * step * 0.28);
      const cap = Math.max(1, Math.floor((span - L * 0.5) / step) + 1);
      const take = Math.min(cap, n - placed);
      const x0 = W / 2 - ((take - 1) * step) / 2;
      // Margen para que el giro (±16°), el temblor y la sombra no se corten abajo.
      const pad = L * 0.14 + T * 0.5 + rowH * 0.3 + 6;
      const y = H - pad - k * rowH;
      for (let i = 0; i < take; i++) {
        const jx = (r() - 0.5) * step * 0.7;
        const jy = (r() - 0.5) * rowH * 0.6;
        const a = ((r() * 2 - 1) * 16 * Math.PI) / 180;
        const half = L * 0.48 + 4;
        const x = Math.max(half, Math.min(W - half, x0 + i * step + jx));
        out.push({ x, y: y + jy, a: r() < 0.5 ? a : a + Math.PI, s: scale });
      }
      placed += take;
      topY = H - y + T + L * 0.14;
      k++;
    }
    if (topY <= H * 0.9 || tries === 15) {
      // Pinta en orden aleatorio por fila para que se crucen.
      return { out, scale };
    }
    scale *= 0.9;
  }
  return { out: [], scale };
}

export function Monton({
  kind,
  count,
  height = 210,
  seed = 7,
}: {
  kind: "porro" | "tabaco";
  count: number;
  height?: number;
  seed?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let alive = true;
    const draw = async () => {
      const img = await loadImg(kind === "porro" ? "/fotos/porro.webp" : "/fotos/piti.webp");
      if (!alive) return;
      const W = cv.clientWidth || 358;
      const H = height;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const n = Math.min(count, 320);
      const len = kind === "porro" ? W * 0.4 : W * 0.32;
      const thick = len * (img.height / img.width);
      const { out } = layout(n, W, H, len, thick, seed);
      for (const p of out) {
        const L = len * p.s;
        const T = thick * p.s;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.shadowColor = "rgba(29,26,23,0.28)";
        ctx.shadowBlur = 5 * p.s;
        ctx.shadowOffsetY = 3 * p.s;
        ctx.drawImage(img, -L / 2, -T / 2, L, T);
        ctx.restore();
      }
    };
    draw();
    const ro = new ResizeObserver(() => draw());
    ro.observe(cv);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [kind, count, height, seed]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`Montón de ${count} ${kind === "porro" ? "porros" : "liados"} que no fumaste`}
      style={{ display: "block", width: "100%", height }}
    />
  );
}
