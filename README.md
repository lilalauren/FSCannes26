# ILTM Cannes 2026 - LILApp

Crew app for LILA PHOTO at Four Seasons ILTM Cannes, Cannes, France (November 30 – December 3, 2026).
Built from the Barron's Women LILApp (lilalauren/lilapp-barronswomen26), which was built from the
Four Seasons Venice LILApp. Read-only: Airtable is the single source of truth.

## Data

Airtable base **LILApp_FS_ILTM_Cannes_2026** (`appyEu3H7bW4v4t3L`). Tables shown in the app:
Schedule (sorted by "Sort"), Team, Briefing (sorted by "Sort"), Lookbook (sorted by "Sort").

Lookbook pictures live in `public/cannes/` and are matched to Lookbook rows by Event name
(`src/lib/cannes-images.ts`).

Times follow Lauren's ILTM notes (the source of truth). All times show in Cannes time (CET).

## Environment (Netlify)

| Variable           | Value                                                    |
| ------------------ | -------------------------------------------------------- |
| `AIRTABLE_TOKEN`   | The existing "LILApp" Airtable token (data.records:read) |
| `AIRTABLE_BASE_ID` | Optional; defaults to `appyEu3H7bW4v4t3L`                |

Add the new base to the "LILApp" token's access list first. The token is read on the server only;
it never reaches phones and is never in the code.

## Develop

```bash
bun install
bun run dev
bun run test
bun run build
```
