"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function useClose(fallback = "/") {
  const router = useRouter();
  return () => {
    if (window.history.length > 1) router.back();
    else router.replace(fallback);
  };
}

/** Hoja que sube desde abajo sobre el cielo oscurecido. */
export function Sheet({ label, children, footer }: { label: string; children: React.ReactNode; footer?: React.ReactNode }) {
  const close = useClose();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <div className="sky" style={{ minHeight: "100dvh" }}>
      <div aria-hidden="true" onClick={close} style={{ position: "fixed", inset: 0, background: "rgba(29,26,23,0.42)" }} />
      <section
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="sheet-in"
        style={{
          position: "relative",
          maxWidth: 480,
          margin: "0 auto",
          marginTop: "calc(env(safe-area-inset-top) + 12px)",
          minHeight: "calc(100dvh - env(safe-area-inset-top) - 12px)",
          background: "var(--paper)",
          borderRadius: "30px 30px 0 0",
          padding: "10px 20px 0",
          boxShadow: "0 -18px 40px -24px rgba(29,26,23,0.5)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span aria-hidden="true" style={{ display: "block", width: 38, height: 5, borderRadius: 3, background: "var(--line-strong)", margin: "0 auto 14px" }} />
        <div style={{ flex: 1 }}>{children}</div>
        {footer && (
          <div style={{ position: "sticky", bottom: 0, display: "grid", gap: 8, padding: "16px 0 calc(env(safe-area-inset-bottom) + 18px)", background: "linear-gradient(180deg, transparent, var(--paper) 30%)" }}>
            {footer}
          </div>
        )}
        {!footer && <div style={{ height: "calc(env(safe-area-inset-bottom) + 24px)" }} />}
      </section>
    </div>
  );
}

export const btnDark: React.CSSProperties = {
  height: 54,
  width: "100%",
  border: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 999,
  background: "#1d1a17",
  color: "#f5f5f0",
  fontSize: 17,
  fontWeight: 800,
  letterSpacing: "-0.015em",
  textDecoration: "none",
  boxShadow: "0 12px 24px -14px rgba(29,26,23,0.8)",
  cursor: "pointer",
};

export const btnOlive: React.CSSProperties = { ...btnDark, background: "#636631", color: "#ffffff", boxShadow: "0 12px 24px -14px rgba(58,61,20,0.8)" };

export const btnGhost: React.CSSProperties = {
  height: 44,
  width: "100%",
  border: 0,
  background: "transparent",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 14,
  fontWeight: 600,
  color: "var(--ink-body)",
  textDecoration: "none",
  cursor: "pointer",
};

export const btnSoft: React.CSSProperties = { ...btnGhost, height: 48, borderRadius: 999, background: "var(--paper-2)", color: "var(--ink)", fontSize: 15, fontWeight: 700 };

export const rowLine: React.CSSProperties = { borderTop: "1px solid var(--line)" };

export const h1Sheet: React.CSSProperties = { margin: 0, fontSize: 30, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.02 };
