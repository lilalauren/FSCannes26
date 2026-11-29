// Pictures from Four Seasons' ILTM Cannes decks, matched to Lookbook rows by Event name.
// Files live in public/cannes/.

export type CannesImage = { src: string; caption: string };

const LOOKBOOK_IMAGES: Array<[string, CannesImage[]]> = [
  ["a legacy of light", [{ src: "/cannes/legacy-of-light.webp", caption: "A Legacy of Light" }]],
  ["vega la plage", [{ src: "/cannes/vega-la-plage-board.webp", caption: "Vega La Plage" }]],
  ["culinary journey", [{ src: "/cannes/culinary-journey.webp", caption: "Culinary Journey" }]],
];

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

export function lookbookImages(event: string): CannesImage[] {
  const key = norm(event);
  return LOOKBOOK_IMAGES.find(([k]) => k === key)?.[1] ?? [];
}
