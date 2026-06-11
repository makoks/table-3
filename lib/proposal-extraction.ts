export const proposalExtractionPrompt = `
Extract project proposal data from the attached DOCX or PDF.

Return only fields supported by the schema. Preserve source wording where useful.
Use null when a field is missing. Do not invent managers, statuses, start dates, or reporting templates.
For ADPC-style concept packs, capture concept, donor fit, results framework, workplan, budget lines, risks, and sustainability.
For humanitarian proposal portfolios, capture location, sector, donor, executive summary, background, goal/objectives, activities, beneficiaries, MEL, deliverables, map annex, and budget percentages.
`;

export const proposalExtractionTextFormat = {
  type: "json_schema",
  name: "proposal_extraction",
  strict: true,
  schema: {
    type: "object",
    additionalProperties: false,
    properties: {
      source_proposal_number: { type: ["number", "null"] },
      title: { type: "string" },
      document_type: {
        type: "string",
        enum: ["adpc_concept_pack", "humanitarian_portfolio", "single_project_proposal", "unknown"],
      },
      concept_summary: { type: ["string", "null"] },
      executive_summary: { type: ["string", "null"] },
      background_context: { type: ["string", "null"] },
      sector: { type: ["string", "null"] },
      donor: { type: ["string", "null"] },
      donor_fit: { type: ["string", "null"] },
      location_text: { type: ["string", "null"] },
      duration_months: { type: ["number", "null"] },
      budget_total: { type: ["number", "null"] },
      currency: { type: "string" },
      beneficiaries_text: { type: ["string", "null"] },
      goal: { type: ["string", "null"] },
      mel_summary: { type: ["string", "null"] },
      sustainability_exit_strategy: { type: ["string", "null"] },
      map_annex_text: { type: ["string", "null"] },
      proposal_status: { type: ["string", "null"] },
      locations: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            location_name: { type: "string" },
            location_type: { type: "string" },
          },
          required: ["location_name", "location_type"],
        },
      },
      objectives: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            objective_number: { type: "number" },
            objective_text: { type: "string" },
          },
          required: ["objective_number", "objective_text"],
        },
      },
      activities: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            activity_type: { type: "string" },
            sequence: { type: "number" },
            activity_text: { type: "string" },
          },
          required: ["activity_type", "sequence", "activity_text"],
        },
      },
      results: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            level: { type: "string" },
            expected_result: { type: "string" },
            indicator_target: { type: ["string", "null"] },
          },
          required: ["level", "expected_result", "indicator_target"],
        },
      },
      workplan_items: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            phase: { type: "string" },
            timing: { type: ["string", "null"] },
            key_deliverables: { type: ["string", "null"] },
          },
          required: ["phase", "timing", "key_deliverables"],
        },
      },
      budget_items: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            budget_line: { type: "string" },
            amount: { type: ["number", "null"] },
            percentage: { type: ["number", "null"] },
            notes: { type: ["string", "null"] },
          },
          required: ["budget_line", "amount", "percentage", "notes"],
        },
      },
      risks: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            risk_label: { type: "string" },
            rating: { type: ["string", "null"] },
            mitigation: { type: ["string", "null"] },
          },
          required: ["risk_label", "rating", "mitigation"],
        },
      },
      deliverables: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            deliverable_name: { type: "string" },
            cadence: { type: ["string", "null"] },
          },
          required: ["deliverable_name", "cadence"],
        },
      },
      extraction_notes: { type: "array", items: { type: "string" } },
    },
    required: [
      "source_proposal_number",
      "title",
      "document_type",
      "concept_summary",
      "executive_summary",
      "background_context",
      "sector",
      "donor",
      "donor_fit",
      "location_text",
      "duration_months",
      "budget_total",
      "currency",
      "beneficiaries_text",
      "goal",
      "mel_summary",
      "sustainability_exit_strategy",
      "map_annex_text",
      "proposal_status",
      "locations",
      "objectives",
      "activities",
      "results",
      "workplan_items",
      "budget_items",
      "risks",
      "deliverables",
      "extraction_notes",
    ],
  },
} as const;

type OutputContent = {
  type?: string;
  text?: string;
};

type OutputItem = {
  content?: OutputContent[];
};

type OpenAIResponseBody = {
  id?: string;
  output_text?: string;
  output?: OutputItem[];
  error?: {
    message?: string;
  };
};

export type ProposalExtraction = {
  title?: string | null;
  sector?: string | null;
  donor?: string | null;
  donor_fit?: string | null;
  location_text?: string | null;
  duration_months?: number | null;
  budget_total?: number | null;
  goal?: string | null;
  objectives?: unknown[];
  activities?: unknown[];
  locations?: unknown[];
};

export function getOpenAIOutputText(responseBody: OpenAIResponseBody) {
  if (typeof responseBody.output_text === "string") {
    return responseBody.output_text;
  }

  for (const item of responseBody.output ?? []) {
    for (const content of item.content ?? []) {
      if (content.type === "output_text" && typeof content.text === "string") {
        return content.text;
      }
    }
  }

  return "";
}

export function validateRequiredProposalFields(extraction: ProposalExtraction) {
  const missingFields: string[] = [];

  if (!hasText(extraction.title)) missingFields.push("Title");
  if (!hasText(extraction.sector)) missingFields.push("Sector");
  if (!hasText(extraction.donor) && !hasText(extraction.donor_fit)) missingFields.push("Donor");
  if (!hasText(extraction.location_text) && !hasItems(extraction.locations)) missingFields.push("Location");
  if (!hasNumber(extraction.duration_months)) missingFields.push("Duration");
  if (!hasNumber(extraction.budget_total)) missingFields.push("Budget");
  if (!hasText(extraction.goal) && !hasItems(extraction.objectives)) missingFields.push("Goal or objective");
  if (!hasItems(extraction.activities)) missingFields.push("Activities");

  return missingFields;
}

function hasText(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

function hasNumber(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function hasItems(value: unknown) {
  return Array.isArray(value) && value.length > 0;
}
