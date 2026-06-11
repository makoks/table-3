export type ProjectStatus = "Concept" | "Pipeline" | "Inception" | "Implementation" | "Closing";

export type DocumentStatus = "Extracted" | "Stored" | "Review needed" | "AI pending";

export interface ProjectDocument {
  id: string;
  type: string;
  name: string;
  uploadedAt: string;
  status: DocumentStatus;
  summary: string;
  storagePath?: string;
  projectFolder?: string;
}

export interface ReportRequirement {
  id: string;
  type: string;
  dueDate: string;
  status: "Upcoming" | "Due soon" | "Submitted" | "Overdue";
  templateId: string;
}

export interface ProjectRisk {
  label: string;
  rating: "Low" | "Medium" | "High";
  mitigation: string;
}

export interface Project {
  id: string;
  code: string;
  title: string;
  concept: string;
  sector: string;
  manager: string;
  managerSource: "Demo placeholder" | "Document";
  donorFit: string;
  funder: string;
  status: ProjectStatus;
  countries: string[];
  durationMonths: number;
  startDate: string;
  endDate: string;
  budget: number;
  currency: "USD";
  beneficiaries: string;
  proposalStatus: string;
  objective: string;
  components: string[];
  risks: ProjectRisk[];
  sourceDocument: string;
  documents: ProjectDocument[];
  reports: ReportRequirement[];
}

export interface ReportingTemplate {
  id: string;
  name: string;
  cadence: string;
  purpose: string;
  sections: string[];
  metadataFields: string[];
  sourceDocument: string;
}

export interface UploadedDocument {
  id: string;
  projectId: string;
  type: string;
  name: string;
  uploadedAt: string;
  status: DocumentStatus;
  summary: string;
  storagePath?: string;
  projectFolder?: string;
}

export type IntakeMode = "update" | "new";

export type IntakeStatus =
  | "Waiting for upload"
  | "Saving file"
  | "File uploaded"
  | "Extracting"
  | "Validating"
  | "Retrying"
  | "Updated"
  | "Rejected";

export interface IntakeJob {
  id: string;
  mode: IntakeMode;
  projectId?: string;
  projectTitle: string;
  fileName: string;
  documentType: string;
  status: IntakeStatus;
  retryCount: number;
  maxRetries: number;
  missingFields: string[];
  summary?: string;
  log: string[];
  projectFolder?: string;
  storagePath?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FinalReportDraft {
  projectId: string;
  content: string;
  prompt: string;
  version: number;
  generatedAt: string;
  updatedAt: string;
  sourceDocumentCount: number;
}
