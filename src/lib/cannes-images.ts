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

/** Inspiration pictures that have no Lookbook row. */
export const INSPIRATION_EXTRA: Array<{ title: string; images: CannesImage[] }> = [
  {
    title: "Booth",
    images: [{ src: "/cannes/booth-inspiration.webp", caption: "Booth inspiration" }],
  },
  {
    title: "Tradeshow Catering",
    images: [{ src: "/cannes/booth-catering.webp", caption: "Tradeshow catering" }],
  },
];

// Headshots from Four Seasons' ILTM Cannes precon deck, matched to Team rows by name.
const TEAM_PHOTOS = new Set([
  "adrian-messerli",
  "amalia-spinelli-timana",
  "andrew-galloro",
  "anne-claire-le-cam",
  "anne-mansfield",
  "audrey-bozzi",
  "brittany-zapp",
  "carolyn-mar",
  "cathy-favaloro",
  "cia-jacobs",
  "debbie-duval",
  "fiona-williams",
  "genevieve-materne",
  "jasmine-lee",
  "joerg-zimmermann",
  "johanna-nelson",
  "kelly-sporle",
  "mahmoud-salah",
  "marc-speichert",
  "meryem-marbouhy",
  "nathalie-lazukina",
  "patrick-gauthier",
  "rainer-stampfer",
  "ricky-grunden",
  "sanny-kwok",
  "sarah-tuite",
]);

export function teamPhoto(name: string): string | null {
  const slug = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/^-|-$/g, "");
  return TEAM_PHOTOS.has(slug) ? `/cannes/team/${slug}.webp` : null;
}
