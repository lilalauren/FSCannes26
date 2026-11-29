import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Lines, Quiet } from "@/components/lilapp/ui";
import type { TeamRow } from "@/lib/airtable.server";
import { teamPhoto } from "@/lib/cannes-images";
import { tripQueryOptions } from "@/lib/trip";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [{ title: "Team — ILTM Cannes 2026 - LILApp" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(tripQueryOptions),
  component: TeamPage,
});

// Lauren's Company choices, in her order.
const COMPANIES = ["LILA PHOTO", "Corporate Team", "Worldwide Sales Team"];

// Not shown on the Team page. The rows stay in Airtable: the name picker reads them.
const HIDDEN_COMPANIES = ["LILA PHOTO"];

// Listed first within their own section, in this order; everyone else follows in Airtable order.
const LEADS = [
  // Corporate Team
  "Rainer Stampfer",
  "Marc Speichert",
  "Adrian Messerli",
  "Anne Mansfield",
  // Worldwide Sales Team
  "Joerg Zimmermann",
  "Jasmine Lee",
];
const leadRank = (name: string) => {
  const i = LEADS.indexOf(name);
  return i === -1 ? LEADS.length : i;
};

function TeamPage() {
  const { data } = useSuspenseQuery(tripQueryOptions);
  const team = data.team
    .filter((t) => !HIDDEN_COMPANIES.includes(t.company))
    .sort((a, b) => leadRank(a.name) - leadRank(b.name));
  if (team.length === 0) {
    return <Quiet>{data.loaded.TEAM ? "No team yet." : "Team not loaded yet."}</Quiet>;
  }
  const companies = [
    ...COMPANIES.filter((c) => team.some((t) => t.company === c)),
    ...Array.from(new Set(team.map((t) => t.company))).filter((c) => !COMPANIES.includes(c)),
  ];
  return (
    <>
      {companies.map((c) => (
        <section key={c || "other"} className="mb-6">
          <h2 className="ui-label mb-1 text-left">{c || "Team"}</h2>
          <ul className="divide-y divide-border">
            {team
              .filter((t) => t.company === c)
              .map((t) => (
                <Person key={t.id} person={t} />
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}

/** Plain rows, no boxes: name, role, then tap-to-call and tap-to-email. */
function Person({ person: t }: { person: TeamRow }) {
  const photo = teamPhoto(t.name);
  return (
    <li className="flex items-start gap-3 py-3">
      {photo ? (
        <img
          src={photo}
          alt={t.name}
          loading="lazy"
          className="size-16 shrink-0 rounded-full bg-muted object-cover"
        />
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="text-[16px] font-semibold text-foreground">{t.name}</p>
        {t.role ? <p className="ui-body text-muted-foreground">{t.role}</p> : null}
        <div className="flex flex-wrap gap-x-4">
          {t.phone ? (
            <a
              href={`tel:${t.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex min-h-10 items-center text-sm font-semibold text-primary"
            >
              {t.phone}
            </a>
          ) : null}
          {t.email ? (
            <a
              href={`mailto:${t.email}`}
              className="inline-flex min-h-10 items-center text-sm font-semibold break-all text-primary"
            >
              {t.email}
            </a>
          ) : null}
        </div>
        <Lines text={t.notes} className="text-muted-foreground" />
      </div>
    </li>
  );
}
