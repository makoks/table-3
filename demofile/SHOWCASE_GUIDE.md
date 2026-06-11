# Manager Demo Guide

## Demo Goal

Show that the dashboard can support two proposal-document workflows:

1. Update an existing project from an uploaded DOCX/PDF proposal.
2. Add a new project from an uploaded DOCX/PDF proposal.

The current dashboard is a prototype. The upload and OpenAI extraction flow is represented by the intake progress UI, while the backend contract is prepared for real OpenAI extraction and validation.
Uploaded files are also written to `storage/project-files/<project-folder>/` during the local demo.

## Files

- `update-project-files/`: 10 Clean Water for Recovery update files based on `Proposal1_Realistic_Project_Archive.pdf`.
- `add-project-files/`: 10 files for new-project intake demos.

Use files with `missing` in the file name to demonstrate retry and rejection.

## Script

1. Open the dashboard at `http://127.0.0.1:5173/`.
2. Point out portfolio metrics: budget, project count, countries, and documents.
3. Select an existing project in the left project list.
4. Click `Upload update`.
5. Explain that this is the update path: a user uploads a project proposal update directly into the dashboard.
6. Point out that the file is saved into a dedicated local project folder while extraction runs.
7. Watch the `Document intake` panel show progress.
8. For rejection, upload or simulate a file with `missing` in the name.
9. Show the system retrying extraction twice, then rejecting with missing fields.
10. Click `Add project`.
11. Show the new-project intake modal and choose a DOCX demo file.
12. Click `Upload and add project`.
13. Watch processing finish and the intake show `Updated` with a brief summary.
14. Show the new project appearing in the dashboard list.
15. Show the `Dashboard data depends on` panel.
16. Close by explaining the production path: direct upload stores the file, OpenAI extracts structured data, validation checks required fields, and the database updates the dashboard.
