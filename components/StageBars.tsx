"use client";

export function StageBars({ fills }: { fills: number[] }) {
  return (
    <div style={{ display: "flex", gap: 3, marginTop: 10 }} aria-hidden="true">
      {fills.map((f, i) => {
        const cur = f > 0 && f < 1;
        const hatch = cur ? Math.min(1 - f, 0.28) : f === 0 && (i === 0 || fills[i - 1] === 1) ? 0.04 : 0;
        return (
          <span key={i} style={{ position: "relative", flex: 1, height: 16, borderRadius: i === 0 ? "9px 4px 4px 9px" : i === 3 ? "4px 9px 9px 4px" : 4, background: "var(--paper-2)", overflow: "hidden" }}>
            <span style={{ position: "absolute", inset: "0 auto 0 0", width: `${f * 100}%`, background: "var(--olive)" }} />
            <span style={{ position: "absolute", top: 0, bottom: 0, left: `${f * 100}%`, width: `${hatch * 100}%`, background: "repeating-linear-gradient(-45deg, rgba(122,127,58,0.6) 0 1.5px, transparent 1.5px 5px)" }} />
          </span>
        );
      })}
    </div>
  );
}

