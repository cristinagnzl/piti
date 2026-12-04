"use client";

import Link from "next/link";

const chev = (
  <svg width="8" height="13" viewBox="0 0 9 15" fill="none" stroke="var(--ink-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1.5 1.5 7.5 7.5 1.5 13.5" />
  </svg>
);

export function Group({ title, children, foot }: { title: string; children: React.ReactNode; foot?: React.ReactNode }) {
  return (
    <section style={{ marginTop: 22 }}>
      <p style={{ margin: "0 0 8px 16px", fontFamily: "var(--mono)", fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}>{title}</p>
      <div className="list" style={{ background: "var(--paper)", borderRadius: 18, overflow: "hidden", boxShadow: "0 1px 0 rgba(255,255,255,0.75) inset, 0 12px 28px -22px rgba(29,26,23,0.3)" }}>{children}</div>
      {foot && <p style={{ margin: "8px 16px 0", fontSize: 12.5, lineHeight: 1.4, color: "var(--ink-body)" }}>{foot}</p>}
    </section>
  );
}

const rowStyle: React.CSSProperties = { display: "flex", alignItems: "center", gap: 10, minHeight: 48, padding: "0 16px", textDecoration: "none", color: "var(--ink)", width: "100%", border: 0, background: "transparent", textAlign: "left", cursor: "pointer" };

export function Row({ label, value, href, onClick, accent, danger, img, noChev }: { label: string; value?: React.ReactNode; href?: string; onClick?: () => void; accent?: boolean; danger?: boolean; img?: string; noChev?: boolean }) {
  const inner = (
    <>
      {img && <img src={img} alt="" style={{ flex: "none", width: 40, height: "auto" }} />}
      <span style={{ flex: 1, fontSize: 15.5, fontWeight: 600, color: danger ? "var(--terra-text)" : undefined }}>{label}</span>
      {value !== undefined && <span style={{ fontSize: 14.5, fontWeight: 700, color: accent ? "var(--olive-text)" : "var(--ink)" }}>{value}</span>}
      {!danger && !noChev && chev}
    </>
  );
  if (href) return <Link href={href} className="row" style={rowStyle}>{inner}</Link>;
  if (onClick) return <button type="button" className="row" onClick={onClick} style={rowStyle}>{inner}</button>;
  return <div className="row" style={rowStyle}>{inner}</div>;
}

export function Switch({ label, sub, on, onChange }: { label: string; sub?: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="row" style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 52, padding: "8px 16px" }}>
      <span style={{ flex: 1 }}>
        <span style={{ display: "block", fontSize: 15.5, fontWeight: 600 }}>{label}</span>
        {sub && <span style={{ display: "block", marginTop: 2, fontSize: 12.5, color: "var(--olive-text)" }}>{sub}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        style={{ position: "relative", width: 51, height: 31, border: 0, borderRadius: 999, background: on ? "#636631" : "var(--line-strong)", flex: "none", cursor: "pointer", transition: "background .2s" }}
      >
        <span style={{ position: "absolute", top: 2, left: on ? 22 : 2, width: 27, height: 27, borderRadius: "50%", background: "#ffffff", boxShadow: "0 2px 4px rgba(29,26,23,0.25)", transition: "left .25s var(--spring)" }} />
      </button>
    </div>
  );
}
