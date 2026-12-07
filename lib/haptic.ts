"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Vibración corta. En Android usa navigator.vibrate. Safari en iPhone no lo
 * tiene: desde iOS 18 un interruptor nativo (<input switch>) da un toque
 * háptico al cambiar, así que pulsamos uno oculto. En iOS más antiguos no vibra.
 */
let label: HTMLLabelElement | null = null;
export function haptic(ms = 30) {
  if (typeof window === "undefined") return;
  try {
    if (typeof navigator.vibrate === "function" && navigator.vibrate(ms)) return;
  } catch {}
  try {
    if (!label) {
      label = document.createElement("label");
      label.setAttribute("aria-hidden", "true");
      label.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.setAttribute("switch", "");
      input.tabIndex = -1;
      label.appendChild(input);
      document.body.appendChild(label);
    }
    label.click();
  } catch {}
}

/**
 * Mantener pulsado que funciona en iPhone: bloquea la lupa, la selección y el
 * menú de iOS, y no se cancela si el dedo se mueve un poco.
 */
export function useHold(ms: number, onDone: () => void, disabled = false, tapToo = false) {
  const [holding, setHolding] = useState(false);
  const timer = useRef<number | null>(null);
  const ref = useRef<HTMLButtonElement>(null);
  const done = useRef(onDone);
  done.current = onDone;

  const cancel = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setHolding(false);
  };
  const start = () => {
    if (disabled || timer.current) return;
    haptic(10);
    setHolding(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setHolding(false);
      haptic(40);
      done.current();
    }, ms);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // touchstart no pasivo: así iOS no arranca su gesto de pulsación larga.
    const ts = (e: TouchEvent) => {
      e.preventDefault();
      start();
    };
    const te = (e: TouchEvent) => {
      e.preventDefault();
      const pending = !!timer.current;
      cancel();
      if (pending && tapToo && e.type === "touchend") done.current();
    };
    el.addEventListener("touchstart", ts, { passive: false });
    el.addEventListener("touchend", te, { passive: false });
    el.addEventListener("touchcancel", te);
    return () => {
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchend", te);
      el.removeEventListener("touchcancel", te);
    };
  });

  const props = {
    ref,
    onMouseDown: start,
    onMouseUp: () => {
      const pending = !!timer.current;
      cancel();
      if (pending && tapToo) done.current();
    },
    onMouseLeave: cancel,
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        cancel();
        done.current();
      }
    },
    style: { WebkitUserSelect: "none", userSelect: "none", WebkitTouchCallout: "none", touchAction: "none" } as React.CSSProperties,
  };
  return { holding, props };
}
