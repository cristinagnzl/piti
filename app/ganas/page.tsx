"use client";

import { Sheet, btnDark, h1Sheet, useClose } from "@/components/Sheet";
import { useStore } from "@/lib/store";

export default function Ganas() {
  const st = useStore();
  const close = useClose();
  const all = [...st.cravings.map((c) => ({ ts: c.ts, t: c.trigger })), ...st.slips.map((s) => ({ ts: s.ts, t: s.trigger }))];
  const byT = new Map<string, number>();
  for (const x of all) byT.set(x.t || "Sin apuntar", (byT.get(x.t || "Sin apuntar") || 0) + 1);
  const trig = [...byT.entries()].sort((a, b) => b[1] - a[1]);
  const hours = Array.from({ length: 24 }, () => 0);
  for (const x of all) hours[new Date(x.ts).getHours()]++;
  const maxH = Math.max(1, ...hours);
  const maxT = Math.max(1, ...trig.map((x) => x[1]));
  const ok = st.cravings.filter((c) => c.outcome === "superada").length;
  return (
    <Sheet label="De qué están hechas tus ganas" footer={<button type="button" onClick={close} style={btnDark}>Listo</button>}>
      <p className="eyebrow">{ok} superadas · {st.slips.length} deslices</p>
      <h1 style={{ ...h1Sheet, margin: "6px 0 16px" }}>De qué están hechas tus <span className="hl">ganas</span></h1>
      {all.length === 0 ? (
        <p style={{ fontSize: 15, color: "var(--ink-body)" }}>Cuando apuntes ganas o deslices, aquí verás a qué horas y con qué llegan.</p>
      ) : (
        <>
          <p className="eyebrow">A qué hora</p>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 90, marginTop: 10 }} aria-hidden="true">
            {hours.map((n, h) => (
              <span key={h} style={{ flex: 1, height: n ? `${(n / maxH) * 100}%` : 2, borderRadius: 3, background: n ? "var(--olive)" : "var(--line-strong)" }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: "var(--mono)", fontSize: 9, color: "var(--ink-body)" }}>
            <span>0</span><span>6 H</span><span>12 H</span><span>18 H</span><span>24</span>
          </div>
          <p className="eyebrow" style={{ marginTop: 20 }}>Con qué llegan</p>
          <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
            {trig.map(([t, n]) => (
              <div key={t}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700 }}><span>{t}</span><span>{n}</span></div>
                <span style={{ display: "block", marginTop: 4, height: 8, borderRadius: 4, background: "var(--paper-2)", overflow: "hidden" }}>
                  <span style={{ display: "block", width: `${(n / maxT) * 100}%`, height: "100%", background: "var(--olive)" }} />
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </Sheet>
  );
}
