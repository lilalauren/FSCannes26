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

// Briefing rows by Topic: the booth pictures sit under "Tradeshow".
const BRIEFING_IMAGES: Array<[string, CannesImage[]]> = [
  [
    "tradeshow",
    [
      { src: "/cannes/booth-location.webp", caption: "Booth location, Palais, level 2" },
      { src: "/cannes/booth-floor.webp", caption: "Booth floor plan" },
      { src: "/cannes/booth-layout.webp", caption: "Booth layout" },
    ],
  ],
];

export function briefingImages(topic: string): CannesImage[] {
  const key = norm(topic);
  return BRIEFING_IMAGES.find(([k]) => k === key)?.[1] ?? [];
}

/** The Inspiration tab: every picture from the decks, in sections. */
export const INSPIRATION: Array<{ title: string; images: CannesImage[] }> = [
  {
    title: "A Legacy of Light",
    images: [{ src: "/cannes/legacy-of-light.webp", caption: "A Legacy of Light" }],
  },
  {
    title: "Booth",
    images: [{ src: "/cannes/booth-inspiration.webp", caption: "Booth inspiration" }],
  },
  {
    title: "Tradeshow Catering",
    images: [{ src: "/cannes/booth-catering.webp", caption: "Tradeshow catering" }],
  },
  {
    title: "Vega La Plage",
    images: [{ src: "/cannes/vega-la-plage-board.webp", caption: "Vega La Plage" }],
  },
];
