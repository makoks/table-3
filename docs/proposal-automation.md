# Proposal Automation

This project should keep the browser dashboard simple and move document automation to the server.

## Flow

1. A user uploads a DOCX or PDF proposal directly in the dashboard.
2. The browser sends the file to `POST /api/local-project-files`.
3. The server writes the original file to `storage/project-files/<project-folder>/`.
4. The browser or server sends the same file payload to `POST /api/proposal-extractions`.
5. The server records the saved file in `source_documents`.
6. OpenAI returns strict JSON matching `lib/proposal-extraction.ts`.
7. The server validates required fields: title, sector, donor, location, duration, budget, goal/objective, and activities.
8. If validation fails, the server retries extraction up to 2 times.
9. If required fields are still missing after 2 retries, the intake is rejected and the missing fields are shown.
10. If validation passes, the server stores extracted fields in `projects` and child tables.
11. The intake shows `Updated` with a brief document summary; there is no separate review queue in the simple demo flow.
12. The dashboard reads the database and refreshes project, budget, country, document, risk, and deliverable views.
13. A user can open a project's `Documents` tab and generate a final report draft from the proposal and uploaded update files.

## Secrets

Do not place API keys in frontend code, local storage, or committed files.

Required server environment variables:

```bash
OPENAI_API_KEY=replace-with-a-new-secret-key
OPENAI_MODEL=gpt-5.2
```

The API key that was pasted in chat should be revoked and replaced before this app is run against real documents.

## Current Backend Contract

Local file-save endpoint:

```http
POST /api/local-project-files
Content-Type: application/json
```

```json
{
  "mode": "update",
  "projectId": "clean-water-recovery",
  "projectCode": "ADPC-P011",
  "projectTitle": "Clean Water for Recovery",
  "documentType": "Project proposal update",
  "fileName": "proposal-update.docx",
  "mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "fileBase64": "..."
}
```

Extraction endpoint:

```http
POST /api/proposal-extractions
Content-Type: application/json
```

```json
{
  "fileName": "proposal.docx",
  "mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "fileBase64": "...",
}
```

The next implementation step is to save accepted extraction rows into the Drizzle tables and refresh the dashboard from the database instead of browser local storage.

Final report endpoint:

```http
POST /api/final-reports
Content-Type: application/json
```

```json
{
  "project": {
    "title": "Clean Water for Recovery",
    "sector": "WASH",
    "donor": "ECHO",
    "countries": ["Mozambique"],
    "budget": 1200000,
    "durationMonths": 12,
    "objective": "Restore safe water access after flooding.",
    "risks": ["Procurement delays"]
  },
  "documents": [
    {
      "name": "proposal.docx",
      "type": "Project proposal",
      "uploadedAt": "2026-06-11",
      "summary": "Proposal established scope, target communities, budget, and activities."
    }
  ],
  "instruction": "Make the report shorter for management review."
}
```

The dashboard shows the generated final report in a modal. Users can regenerate it, add a follow-up prompt, or edit the text manually before saving the draft locally.

Extraction responses include:

- `status: "accepted"` when required fields are complete.
- `status: "rejected"` when required fields are still missing after 2 retries.
- `missingFields` so the dashboard can show exactly what failed.
- `attempts` and `retryCount` so users can see progress.

## Data Model

The database schema lives in `db/schema.ts` and is centered on:

- `source_documents`
- `projects`
- `project_locations`
- `project_objectives`
- `project_activities`
- `project_results`
- `project_workplan_items`
- `project_budget_items`
- `project_risks`
- `project_deliverables`
- `extraction_runs`
