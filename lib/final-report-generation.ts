export type FinalReportProject = {
  code?: string;
  title: string;
  sector?: string;
  donor?: string;
  countries?: string[];
  budget?: number;
  durationMonths?: number;
  beneficiaries?: string;
  objective?: string;
  components?: string[];
  risks?: Array<
    | string
    | {
        label: string;
        rating?: string;
        mitigation?: string;
      }
  >;
};

export type FinalReportDocument = {
  name: string;
  type: string;
  uploadedAt: string;
  summary: string;
  storagePath?: string;
};

export type FinalReportRequest = {
  project: FinalReportProject;
  documents: FinalReportDocument[];
  instruction?: string;
  previousReport?: string;
};

export function buildFinalReportPrompt(request: FinalReportRequest) {
  const documentList = request.documents.length
    ? request.documents
        .map(
          (document, index) =>
            `${index + 1}. ${document.type} (${document.uploadedAt}) - ${document.name}\nSummary: ${document.summary}\nSaved path: ${document.storagePath ?? "not available"}`
        )
        .join("\n\n")
    : "No uploaded source documents are available. Use only the project profile.";

  const risks = request.project.risks?.length
    ? request.project.risks.map((risk) => `- ${formatRisk(risk)}`).join("\n")
    : "- No risks recorded.";

  return `You are drafting a donor-ready final project report from uploaded proposal and update documents.

Write a concise, professional final report in Markdown.
Use only the project profile and uploaded document summaries provided below.
Do not invent exact numbers unless they appear in the source summaries or project profile.
When evidence is incomplete, say what should be verified.

Required sections:
1. Executive Summary
2. Project Profile
3. Implementation Progress
4. Results and Evidence From Uploaded Documents
5. Challenges, Risks, and Mitigation
6. Financial and Compliance Notes
7. Lessons Learned
8. Final Actions Before Submission

Project profile:
${JSON.stringify(request.project, null, 2)}

Uploaded source documents:
${documentList}

Risk register:
${risks}

Previous draft, if any:
${request.previousReport ?? "None"}

User instruction for this generation:
${request.instruction?.trim() || "No extra instruction. Create the best final report draft."}`;
}

export function buildLocalDemoFinalReport(request: FinalReportRequest) {
  const project = request.project;
  const docs = request.documents;
  const latestDocs = docs.slice(-7);
  const documentBullets = latestDocs.length
    ? latestDocs.map((document) => `- **${document.type}** (${document.uploadedAt}): ${document.summary}`).join("\n")
    : "- No uploaded updates yet. This draft is based on the project profile only.";
  const risks = project.risks?.length
    ? project.risks.map((risk) => `- ${formatRisk(risk)}`).join("\n")
    : "- No project risks recorded.";
  const instructionNote = request.instruction?.trim()
    ? `\n\n## User Revision Note\nThis draft was regenerated with the instruction: ${request.instruction.trim()}`
    : "";

  return `# Final Report: ${project.title}

## Executive Summary
${project.title} is a ${project.sector ?? "project"} initiative supported by ${project.donor ?? "the donor"}. It covers ${(project.countries ?? []).join(", ") || "the target geography"} and uses ${docs.length} uploaded source document${docs.length === 1 ? "" : "s"} in this draft.

## Project Profile
- Budget: ${project.budget ? `USD ${project.budget.toLocaleString("en-US")}` : "To be verified"}
- Duration: ${project.durationMonths ? `${project.durationMonths} months` : "To be verified"}
- Beneficiaries: ${project.beneficiaries ?? "To be verified"}
- Objective: ${project.objective ?? "To be verified"}

## Implementation Progress
The uploaded files show a progression from proposal setup through implementation updates, reporting, midterm review, and closeout evidence. The final report should be checked against original source files before donor submission.

## Results and Evidence From Uploaded Documents
${documentBullets}

## Challenges, Risks, and Mitigation
${risks}

## Financial and Compliance Notes
Financial closure should be validated against uploaded financial reports, saved source files, and donor reporting requirements before submission.

## Lessons Learned
- Maintain project folders with every proposal, update, and closure document.
- Use each upload summary to keep the final report traceable to source evidence.
- Verify all budget, duration, beneficiary, and result numbers before sending to the donor.

## Final Actions Before Submission
- Review the draft for donor tone and required format.
- Confirm all source documents are saved in the dedicated local project folder.
- Attach final narrative and financial evidence where required.${instructionNote}`;
}

function formatRisk(risk: NonNullable<FinalReportProject["risks"]>[number]) {
  if (typeof risk === "string") {
    return risk;
  }

  const rating = risk.rating ? ` (${risk.rating})` : "";
  const mitigation = risk.mitigation ? `: ${risk.mitigation}` : "";
  return `**${risk.label}**${rating}${mitigation}`;
}
