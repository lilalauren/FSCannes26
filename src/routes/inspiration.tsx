import { createFileRoute } from "@tanstack/react-router";

import { ImageStrip } from "@/components/lilapp/ui";
import { INSPIRATION } from "@/lib/cannes-images";

export const Route = createFileRoute("/inspiration")({
  head: () => ({ meta: [{ title: "Inspiration — ILTM Cannes 2026 - LILApp" }] }),
  component: InspirationPage,
});

/** Pictures from Four Seasons' decks. Tap one to zoom. */
function InspirationPage() {
  return (
    <div className="divide-y divide-border">
      {INSPIRATION.map((s) => (
        <section key={s.title} className="py-4 first:pt-1">
          <h2 className="ui-label mb-2 text-left font-bold text-foreground">{s.title}</h2>
          <ImageStrip images={s.images} />
        </section>
      ))}
    </div>
  );
}
