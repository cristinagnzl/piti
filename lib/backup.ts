import { State, getState, replaceState, defaultState } from "./store";

export async function exportData() {
  const data = JSON.stringify({ app: "piti", exportedAt: new Date().toISOString(), state: getState() }, null, 2);
  const d = new Date();
  const name = `piti-copia-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}.json`;
  const file = new File([data], name, { type: "application/json" });
  const nav = navigator as Navigator & { canShare?: (d: unknown) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "Copia de Piti" });
      return "ok";
    } catch (e) {
      if ((e as Error).name === "AbortError") return "cancel";
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return "ok";
}

export async function importData(file: File) {
  const text = await file.text();
  const json = JSON.parse(text);
  const st = (json.state || json) as State;
  if (!st || typeof st !== "object" || !st.settings) throw new Error("No parece una copia de Piti.");
  const base = defaultState();
  replaceState({
    ...base,
    ...st,
    settings: { ...base.settings, ...st.settings, avisos: { ...base.settings.avisos, ...(st.settings.avisos || {}) } },
  });
}
