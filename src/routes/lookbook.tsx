import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Block, Field, ImageStrip, Quiet } from "@/components/lilapp/ui";
import type { LookbookRow } from "@/lib/airtable.server";
import { lookbookImages } from "@/lib/cannes-images";
import { tripQueryOptions } from "@/lib/trip";

export const Route = createFileRoute("/lookbook")({
  head: () => ({ meta: [{ title: "Lookbook — ILTM Cannes 2026 - LILApp" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(tripQueryOptions),
  component: LookbookPage,
});

/** Lookbook rows in "Sort" order, each with its pictures. */
function LookbookPage() {
  const { data } = useSuspenseQuery(tripQueryOptions);
  if (data.lookbook.length === 0) {
    return <Quiet>{data.loaded.LOOKBOOK ? "No looks yet." : "Lookbook not loaded yet."}</Quiet>;
  }
  return (
    <ul className="space-y-3">
      {data.lookbook.map((l) => (
        <li key={l.id}>
          <Look look={l} />
        </li>
      ))}
    </ul>
  );
}

function Look({ look: l }: { look: LookbookRow }) {
  return (
    <article className="card space-y-3 p-4">
      <div>
        <h3 className="font-serif text-xl leading-snug text-foreground">{l.event}</h3>
        <Field label="Day" value={l.day} strong />
      </div>
      <ImageStrip images={lookbookImages(l.event)} />
      {l.theme ? <p className="ui-body text-foreground/85">{l.theme}</p> : null}
      <Block label="Palette" text={l.palette} />
      <Block label="What to Wear" text={l.whatToWear} />
    </article>
  );
}
