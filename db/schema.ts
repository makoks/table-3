import { index, integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const sourceDocuments = sqliteTable(
  "source_documents",
  {
    id: text("id").primaryKey(),
    fileName: text("file_name").notNull(),
    savedFileName: text("saved_file_name"),
    mimeType: text("mime_type").notNull(),
    documentType: text("document_type").notNull(),
    projectFolder: text("project_folder"),
    storagePath: text("storage_path"),
    sizeBytes: integer("size_bytes"),
    extractionStatus: text("extraction_status").notNull().default("pending"),
    uploadedAt: text("uploaded_at").notNull(),
    extractedAt: text("extracted_at"),
    errorMessage: text("error_message"),
  },
  (table) => [
    index("source_documents_extraction_status_idx").on(table.extractionStatus),
  ]
);

export const projects = sqliteTable(
  "projects",
  {
    id: text("id").primaryKey(),
    sourceDocumentId: text("source_document_id")
      .notNull()
      .references(() => sourceDocuments.id),
    sourceProposalNumber: integer("source_proposal_number"),
    code: text("code"),
    title: text("title").notNull(),
    conceptSummary: text("concept_summary"),
    executiveSummary: text("executive_summary"),
    backgroundContext: text("background_context"),
    sector: text("sector"),
    donor: text("donor"),
    donorFit: text("donor_fit"),
    locationText: text("location_text"),
    durationMonths: integer("duration_months"),
    budgetTotal: real("budget_total"),
    currency: text("currency").notNull().default("USD"),
    beneficiariesText: text("beneficiaries_text"),
    goal: text("goal"),
    melSummary: text("mel_summary"),
    sustainabilityExitStrategy: text("sustainability_exit_strategy"),
    mapAnnexText: text("map_annex_text"),
    proposalStatus: text("proposal_status"),
    dashboardStatus: text("dashboard_status").notNull().default("Pipeline"),
    manager: text("manager"),
    reviewedAt: text("reviewed_at"),
    createdAt: text("created_at").notNull(),
    updatedAt: text("updated_at").notNull(),
  },
  (table) => [
    index("projects_source_document_id_idx").on(table.sourceDocumentId),
    index("projects_sector_idx").on(table.sector),
    index("projects_dashboard_status_idx").on(table.dashboardStatus),
  ]
);

export const projectLocations = sqliteTable(
  "project_locations",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    locationName: text("location_name").notNull(),
    locationType: text("location_type").notNull().default("country"),
  },
  (table) => [index("project_locations_project_id_idx").on(table.projectId)]
);

export const projectObjectives = sqliteTable(
  "project_objectives",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    objectiveNumber: integer("objective_number").notNull(),
    objectiveText: text("objective_text").notNull(),
  },
  (table) => [index("project_objectives_project_id_idx").on(table.projectId)]
);

export const projectActivities = sqliteTable(
  "project_activities",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    activityType: text("activity_type").notNull(),
    sequence: integer("sequence").notNull(),
    activityText: text("activity_text").notNull(),
  },
  (table) => [index("project_activities_project_id_idx").on(table.projectId)]
);

export const projectResults = sqliteTable(
  "project_results",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    level: text("level").notNull(),
    expectedResult: text("expected_result").notNull(),
    indicatorTarget: text("indicator_target"),
  },
  (table) => [index("project_results_project_id_idx").on(table.projectId)]
);

export const projectWorkplanItems = sqliteTable(
  "project_workplan_items",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    phase: text("phase").notNull(),
    timing: text("timing"),
    keyDeliverables: text("key_deliverables"),
  },
  (table) => [index("project_workplan_items_project_id_idx").on(table.projectId)]
);

export const projectBudgetItems = sqliteTable(
  "project_budget_items",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    budgetLine: text("budget_line").notNull(),
    amount: real("amount"),
    percentage: real("percentage"),
    currency: text("currency").notNull().default("USD"),
    notes: text("notes"),
  },
  (table) => [index("project_budget_items_project_id_idx").on(table.projectId)]
);

export const projectRisks = sqliteTable(
  "project_risks",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    riskLabel: text("risk_label").notNull(),
    rating: text("rating"),
    mitigation: text("mitigation"),
  },
  (table) => [index("project_risks_project_id_idx").on(table.projectId)]
);

export const projectDeliverables = sqliteTable(
  "project_deliverables",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => projects.id),
    deliverableName: text("deliverable_name").notNull(),
    cadence: text("cadence"),
    dueDate: text("due_date"),
    status: text("status").notNull().default("Upcoming"),
  },
  (table) => [index("project_deliverables_project_id_idx").on(table.projectId)]
);

export const extractionRuns = sqliteTable(
  "extraction_runs",
  {
    id: text("id").primaryKey(),
    sourceDocumentId: text("source_document_id")
      .notNull()
      .references(() => sourceDocuments.id),
    provider: text("provider").notNull().default("openai"),
    model: text("model").notNull(),
    status: text("status").notNull().default("pending"),
    validationStatus: text("validation_status").notNull().default("pending"),
    retryCount: integer("retry_count").notNull().default(0),
    maxRetries: integer("max_retries").notNull().default(2),
    missingFieldsJson: text("missing_fields_json"),
    rawOutputJson: text("raw_output_json"),
    errorMessage: text("error_message"),
    startedAt: text("started_at").notNull(),
    completedAt: text("completed_at"),
  },
  (table) => [
    index("extraction_runs_source_document_id_idx").on(table.sourceDocumentId),
    index("extraction_runs_status_idx").on(table.status),
  ]
);
