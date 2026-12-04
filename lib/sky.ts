export type SkyId = "dawn" | "morning" | "noon" | "afternoon" | "sunset" | "dusk" | "night";

export const SKIES: Record<SkyId, { top: string; mid: string; low: string; name: string }> = {
  dawn: { top: "#e6d2b3", mid: "#f1ebdf", low: "#f5f1e8", name: "Madrugada" },
  morning: { top: "#c6c8ab", mid: "#e3e4d6", low: "#eeefe6", name: "Mañana" },
  noon: { top: "#a9ac7f", mid: "#d5d6c3", low: "#e3e4d6", name: "Mediodía" },
  afternoon: { top: "#8f9357", mid: "#c8caae", low: "#dcddcc", name: "Tarde" },
  sunset: { top: "#7a7f3a", mid: "#bdbf9f", low: "#d6d7c4", name: "Atardecer" },
  dusk: { top: "#5f8aa3", mid: "#c3d3da", low: "#dde6ea", name: "Anochecer" },
  night: { top: "#1f3a4a", mid: "#22343c", low: "#22343c", name: "Noche" },
};

export function skyFor(date = new Date()): SkyId {
  const h = date.getHours();
  if (h >= 5 && h < 8) return "dawn";
  if (h >= 8 && h < 12) return "morning";
  if (h >= 12 && h < 16) return "noon";
  if (h >= 16 && h < 19) return "afternoon";
  if (h >= 19 && h < 21) return "sunset";
  if (h >= 21 && h < 23) return "dusk";
  return "night";
}
