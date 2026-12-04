"use client";

import { useEffect, useState } from "react";

/** Los datos viven en el móvil: no pintamos nada hasta leerlos. */
export function Mounted({ children }: { children: React.ReactNode }) {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(true), []);
  return ok ? <>{children}</> : <div className="sky" />;
}
