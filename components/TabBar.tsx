"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TabHistorial, TabHome, TabPlan, TabProgreso } from "./Icons";

const TABS = [
  { href: "/", label: "Inicio", Icon: TabHome },
  { href: "/plan/", label: "Plan", Icon: TabPlan },
  { href: "/progreso/", label: "Progreso", Icon: TabProgreso },
  { href: "/historial/", label: "Historial", Icon: TabHistorial },
];

export function TabBar() {
  const path = usePathname();
  return (
    <nav
      aria-label="Secciones"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 20,
        display: "flex",
        justifyContent: "space-around",
        padding: "10px 8px calc(env(safe-area-inset-bottom) + 8px)",
        background: "var(--tabbar)",
        WebkitBackdropFilter: "blur(14px)",
        backdropFilter: "blur(14px)",
        boxShadow: "0 -1px 0 var(--line)",
      }}
    >
      {TABS.map(({ href, label, Icon }) => {
        const active = href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, ""));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              minWidth: 64,
              minHeight: 44,
              paddingTop: 2,
              textDecoration: "none",
              color: active ? "var(--ink)" : "var(--ink-muted)",
              fontSize: 11.5,
              fontWeight: active ? 800 : 600,
            }}
          >
            <Icon filled={active} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
