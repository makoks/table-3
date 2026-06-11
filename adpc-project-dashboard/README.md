# ADPC Project Dashboard

Prototype dashboard for managing ADPC-style grant projects from proposal and reporting documents.

## What is included

- Portfolio dashboard seeded from `adpc_demo_ten_donor_project_proposals.docx.pdf`
- Reporting template index seeded from `Humanitarian_Donor_Reporting_Templates.docx.pdf`
- Project search and filters by status, country, and sector
- Project detail tabs for overview, documents, reporting schedule, and source history
- Manual project add/update flow stored in browser local storage
- Local document upload register with an AI extraction placeholder

Project manager names and staged start dates are demo placeholders. Proposal titles, countries, durations, budgets, donor fit, beneficiary notes, objectives, components, and risks are based on the provided demo PDFs.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`.

## Build

```bash
npm run build
```

## Next architecture step

The current prototype uses local storage so it can run without a database or API key. The next version should add:

- PostgreSQL or SQLite via Prisma/Drizzle
- Auth and user roles
- Server-side file storage
- OpenAI-powered document extraction with a human review/approval screen
- Audit log for manual and document-based project updates
