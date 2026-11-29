import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Block, Field, ImageStrip } from "@/components/lilapp/ui";
import type { LookbookRow } from "@/lib/airtable.server";
import { INSPIRATION_EXTRA, lookbookImages } from "@/lib/cannes-images";
import { tripQueryOptions } from "@/lib/trip";

export const Route = createFileRoute("/inspiration")({
  head: () => ({ meta: [{ title: "Inspiration — ILTM Cannes 2026 - LILApp" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(tripQueryOptions),
  component: InspirationPage,
});

/** Pictures from Four Seasons' decks, with the Lookbook notes (Theme, Palette, What to Wear) beside them. */
function InspirationPage() {
  const { data } = useSuspenseQuery(tripQueryOptions);
  return (
    <div className="divide-y divide-border">
      {data.lookbook.map((l) => (
        <Look key={l.id} look={l} />
      ))}
      {INSPIRATION_EXTRA.map((s) => (
        <section key={s.title} className="py-4">
          <h2 className="ui-label mb-2 text-left font-bold text-foreground">{s.title}</h2>
          <ImageStrip images={s.images} />
        </section>
      ))}
    </div>
  );
}

function Look({ look: l }: { look: LookbookRow }) {
  return (
    <section className="space-y-3 py-4 first:pt-1">
      <div>
        <h2 className="ui-label text-left font-bold text-foreground">{l.event}</h2>
        <Field label="Day" value={l.day} strong />
      </div>
      <ImageStrip images={lookbookImages(l.event)} />
      {l.theme ? <p className="ui-body text-foreground/85">{l.theme}</p> : null}
      <Block label="Palette" text={l.palette} />
      <Block label="What to Wear" text={l.whatToWear} />
    </section>
  );
}
