import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { ImageStrip, Lines, Quiet } from "@/components/lilapp/ui";
import { briefingImages } from "@/lib/cannes-images";
import { tripQueryOptions } from "@/lib/trip";

export const Route = createFileRoute("/briefing")({
  head: () => ({ meta: [{ title: "Briefing — ILTM Cannes 2026 - LILApp" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(tripQueryOptions),
  component: BriefingPage,
});

/** Briefing rows in "Sort" order: the Topic as a heading, Details exactly as typed. */
function BriefingPage() {
  const { data } = useSuspenseQuery(tripQueryOptions);
  if (data.briefing.length === 0) {
    return <Quiet>{data.loaded.BRIEFING ? "Nothing here yet." : "Briefing not loaded yet."}</Quiet>;
  }
  return (
    <div className="divide-y divide-border">
      {data.briefing.map((b) => (
        <section key={b.id} className="py-4 first:pt-1">
          <h2 className="ui-label mb-1.5 text-left font-bold text-foreground">{b.topic}</h2>
          <Lines text={b.details} />
          <div className="mt-3">
            <ImageStrip images={briefingImages(b.topic)} />
          </div>
        </section>
      ))}
    </div>
  );
}
