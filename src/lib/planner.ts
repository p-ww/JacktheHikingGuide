export type OutingStyle = "easy" | "foothill" | "ridge";
export type Pace = "relaxed" | "steady" | "brisk";

export const STYLES: Record<OutingStyle, { name: string; hours: string; terrain: string; bring: string[] }> = {
  easy: { name: "Easy scenic walk", hours: "about 1.5–2 hours", terrain: "gentle, mostly level paths with valley views", bring: ["Water", "Sun hat", "Comfortable shoes"] },
  foothill: { name: "Foothill hike", hours: "about 2.5–3.5 hours", terrain: "rolling piñon-juniper hills with some steady climbs", bring: ["2 liters of water", "Snack", "Sturdy shoes", "Light layer"] },
  ridge: { name: "Ridge-view outing", hours: "about 4–5 hours", terrain: "sustained climbing to open ridgelines, rocky footing in places", bring: ["3 liters of water", "Lunch", "Hiking boots", "Wind layer", "Sun protection"] },
};

export const PACES: Record<Pace, string> = {
  relaxed: "Relaxed — plenty of stops for views, photos and conversation",
  steady: "Steady — a comfortable, conversational rhythm",
  brisk: "Brisk — keep moving, with short breaks at viewpoints",
};

export function buildOutline(style: OutingStyle, pace: Pace, date?: string): string {
  const s = STYLES[style];
  const when = date ? `Preferred date: ${date} (not confirmed)` : "Preferred date: flexible";
  return [
    `Hike outline — ${s.name} (example style)`,
    when,
    `Pace: ${PACES[pace]}`,
    `Typical length: ${s.hours}`,
    `Terrain: ${s.terrain}`,
    `What to bring: ${s.bring.join(", ")}`,
    "Route: Jack will choose an actual route once he confirms access and conditions.",
    "This is a concept preview outline — nothing has been booked or sent.",
  ].join("\n");
}
