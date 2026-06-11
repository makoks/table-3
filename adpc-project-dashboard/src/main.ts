import "./styles.css";
import { projects as seedProjects, reportingTemplates } from "./data";
import type {
  FinalReportDraft,
  IntakeJob,
  IntakeMode,
  IntakeStatus,
  Project,
  ProjectStatus,
  UploadedDocument
} from "./types";

type FilterState = {
  query: string;
  status: "All" | ProjectStatus;
  country: string;
  sector: string;
};

type UploadIntakeOptions = {
  documentType?: string;
  projectTitle?: string;
};

type LocalFileSaveResponse = {
  status: "stored";
  projectFolder: string;
  savedFileName: string;
  storagePath: string;
  bytes: number;
};

type FinalReportResponse = {
  content: string;
  generatedAt?: string;
  model?: string;
};

const projectStorageKey = "adpc-project-dashboard.projects";
const uploadStorageKey = "adpc-project-dashboard.uploads";
const intakeStorageKey = "adpc-project-dashboard.intake-jobs";
const finalReportStorageKey = "adpc-project-dashboard.final-reports";

const statuses: ProjectStatus[] = ["Concept", "Pipeline", "Inception", "Implementation", "Closing"];
const intakeStatuses: IntakeStatus[] = [
  "Waiting for upload",
  "Saving file",
  "File uploaded",
  "Extracting",
  "Validating",
  "Retrying",
  "Updated",
  "Rejected"
];
const requiredExtractionFields = ["Title", "Sector", "Donor", "Location", "Budget", "Duration", "Goal or objective"];

let projects: Project[] = loadProjects();
let uploads: UploadedDocument[] = loadUploads();
let intakeJobs: IntakeJob[] = loadIntakeJobs();
let finalReports: FinalReportDraft[] = loadFinalReports();
let selectedProjectId = projects[0]?.id ?? "";
let activeTab: "overview" | "documents" | "reporting" | "history" = "overview";
let filters: FilterState = {
  query: "",
  status: "All",
  country: "All countries",
  sector: "All sectors"
};

const appRoot = document.querySelector<HTMLDivElement>("#app");

if (!appRoot) {
  throw new Error("Missing #app root element");
}

const app = appRoot;

function loadProjects() {
  const saved = localStorage.getItem(projectStorageKey);
  if (!saved) return seedProjects;

  try {
    const savedProjects = JSON.parse(saved) as Project[];
    const migratedProjects = savedProjects.map(normalizeProjectCopy);
    if (JSON.stringify(savedProjects) !== JSON.stringify(migratedProjects)) {
      localStorage.setItem(projectStorageKey, JSON.stringify(migratedProjects));
    }
    const savedIds = new Set(migratedProjects.map((project) => project.id));
    const newSeedProjects = seedProjects.filter((project) => !savedIds.has(project.id));
    return [...migratedProjects, ...newSeedProjects];
  } catch {
    return seedProjects;
  }
}

function normalizeProjectCopy(project: Project): Project {
  return {
    ...project,
    concept: normalizeUploadCopy(project.concept),
    donorFit: normalizeUploadCopy(project.donorFit),
    funder: normalizeUploadCopy(project.funder),
    sourceDocument: normalizeUploadCopy(project.sourceDocument),
    documents: project.documents.map((document) => ({
      ...document,
      summary: normalizeUploadCopy(document.summary)
    }))
  };
}

function loadUploads() {
  const saved = localStorage.getItem(uploadStorageKey);
  if (!saved) return [];

  try {
    const savedUploads = JSON.parse(saved) as UploadedDocument[];
    const migratedUploads = savedUploads.map((upload) => ({
      ...upload,
      summary: normalizeUploadCopy(upload.summary)
    }));
    if (JSON.stringify(savedUploads) !== JSON.stringify(migratedUploads)) {
      localStorage.setItem(uploadStorageKey, JSON.stringify(migratedUploads));
    }
    return migratedUploads;
  } catch {
    return [];
  }
}

function loadIntakeJobs() {
  const saved = localStorage.getItem(intakeStorageKey);
  if (!saved) return [];

  try {
    const savedJobs = JSON.parse(saved) as Array<IntakeJob & { status?: string }>;
    const migratedJobs = savedJobs.map(normalizeIntakeJob);
    if (JSON.stringify(savedJobs) !== JSON.stringify(migratedJobs)) {
      localStorage.setItem(intakeStorageKey, JSON.stringify(migratedJobs));
    }
    return migratedJobs;
  } catch {
    return [];
  }
}

function loadFinalReports() {
  const saved = localStorage.getItem(finalReportStorageKey);
  if (!saved) return [];

  try {
    return JSON.parse(saved) as FinalReportDraft[];
  } catch {
    return [];
  }
}

function normalizeUploadCopy(value: string) {
  return value
    .replace(/Google Drive/g, "direct upload")
    .replace(/Drive proposal/g, "uploaded proposal")
    .replace(/source folder/g, "upload form")
    .replace(/Proposal file detected in Drive/g, "Proposal file uploaded to dashboard");
}

function normalizeIntakeStatus(status: string | undefined): IntakeStatus {
  if (status === "Watching Drive") return "Waiting for upload";
  if (status === "File detected") return "File uploaded";
  if (status === "Ready for review") return "Updated";
  if (intakeStatuses.includes(status as IntakeStatus)) return status as IntakeStatus;
  return "Waiting for upload";
}

function normalizeIntakeJob(job: IntakeJob & { status?: string }): IntakeJob {
  return {
    ...job,
    documentType: job.documentType ?? (job.mode === "new" ? "Project proposal" : "Project proposal update"),
    status: normalizeIntakeStatus(job.status),
    summary: job.summary ?? summaryFromFileName(job.fileName, job.documentType ?? "Project document", job.mode),
    log: (job.log ?? []).map(normalizeUploadCopy)
  };
}

function persistProjects() {
  localStorage.setItem(projectStorageKey, JSON.stringify(projects));
}

function persistUploads() {
  localStorage.setItem(uploadStorageKey, JSON.stringify(uploads));
}

function persistIntakeJobs() {
  localStorage.setItem(intakeStorageKey, JSON.stringify(intakeJobs));
}

function persistFinalReports() {
  localStorage.setItem(finalReportStorageKey, JSON.stringify(finalReports));
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function formatCompact(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00`));
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}

function unique(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function byBudgetDesc(a: Project, b: Project) {
  return b.budget - a.budget;
}

function getCountries() {
  return unique(projects.flatMap((project) => project.countries));
}

function getSectors() {
  return unique(projects.map((project) => project.sector));
}

function getFilteredProjects() {
  const query = filters.query.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesQuery =
      !query ||
      [
        project.code,
        project.title,
        project.manager,
        project.funder,
        project.sector,
        project.countries.join(" ")
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    const matchesStatus = filters.status === "All" || project.status === filters.status;
    const matchesCountry = filters.country === "All countries" || project.countries.includes(filters.country);
    const matchesSector = filters.sector === "All sectors" || project.sector === filters.sector;
    return matchesQuery && matchesStatus && matchesCountry && matchesSector;
  });
}

function selectedProject() {
  return projects.find((project) => project.id === selectedProjectId) ?? projects[0];
}

function projectUploads(projectId: string) {
  return uploads.filter((upload) => upload.projectId === projectId);
}

function countryCounts() {
  const counts = new Map<string, number>();
  projects.forEach((project) => {
    project.countries.forEach((country) => {
      counts.set(country, (counts.get(country) ?? 0) + 1);
    });
  });
  return [...counts.entries()]
    .map(([country, count]) => ({ country, count }))
    .sort((a, b) => b.count - a.count || a.country.localeCompare(b.country));
}

function sectorBudgets() {
  const totals = new Map<string, number>();
  projects.forEach((project) => {
    totals.set(project.sector, (totals.get(project.sector) ?? 0) + project.budget);
  });
  return [...totals.entries()]
    .map(([sector, budget]) => ({ sector, budget }))
    .sort((a, b) => b.budget - a.budget);
}

function statusCounts() {
  return statuses.map((status) => ({
    status,
    count: projects.filter((project) => project.status === status).length
  }));
}

function dueSoonReports() {
  return projects.flatMap((project) =>
    project.reports
      .filter((report) => report.status === "Due soon" || report.status === "Overdue")
      .map((report) => ({ project, report }))
  );
}

function render() {
  const filteredProjects = getFilteredProjects();
  if (!filteredProjects.some((project) => project.id === selectedProjectId) && filteredProjects[0]) {
    selectedProjectId = filteredProjects[0].id;
  }

  const project = selectedProject();
  const totalBudget = sum(projects.map((item) => item.budget));
  const countries = getCountries();
  const uploadedCount = uploads.length + projects.reduce((count, item) => count + item.documents.length, 0);

  app.innerHTML = `
    <header class="app-header">
      <div>
        <p class="eyebrow">ADPC portfolio workspace</p>
        <h1>Project grant dashboard</h1>
      </div>
      <div class="header-actions">
        <button class="secondary-button" data-action="open-update-upload" type="button">Upload update</button>
        <button class="secondary-button" data-action="reset-data" type="button">Reset demo data</button>
        <button class="primary-button" data-action="open-add-project" type="button">Add project</button>
      </div>
    </header>

    <main class="workspace">
      <section class="summary-grid" aria-label="Portfolio summary">
        ${renderMetric("Portfolio budget", formatCurrency(totalBudget), "Across seeded proposal concepts")}
        ${renderMetric("Projects", `${projects.length}`, `${projects.filter((item) => item.status !== "Closing").length} active or pipeline`)}
        ${renderMetric("Countries", `${countries.length}`, "Including regional Asia-Pacific coverage")}
        ${renderMetric("Documents", `${uploadedCount}`, `${reportingTemplates.length} reporting templates mapped`)}
      </section>

      <section class="dashboard-layout">
        <div class="left-rail">
          ${renderFilters()}
          ${renderProjectTable(filteredProjects)}
        </div>

        <div class="insight-stack">
          ${renderStatusStrip()}
          ${renderAutomationPanel()}
          ${renderDataDependencyPanel()}
          ${renderBudgetChart()}
          ${renderCountryCoverage()}
          ${renderReportingTemplates()}
        </div>

        ${project ? renderProjectDetail(project) : renderEmptyDetail()}
      </section>
    </main>
  `;

  bindEvents();
}

function renderMetric(label: string, value: string, detail: string) {
  return `
    <article class="metric">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${detail}</small>
    </article>
  `;
}

function renderFilters() {
  return `
    <section class="panel filter-panel" aria-label="Project filters">
      <div class="search-row">
        <label for="project-search">Search</label>
        <input id="project-search" value="${escapeHtml(filters.query)}" data-filter="query" type="search" placeholder="Project, country, funder" />
      </div>
      <div class="filter-grid">
        <label>
          <span>Status</span>
          <select data-filter="status">
            <option ${filters.status === "All" ? "selected" : ""}>All</option>
            ${statuses.map((status) => `<option ${filters.status === status ? "selected" : ""}>${status}</option>`).join("")}
          </select>
        </label>
        <label>
          <span>Country</span>
          <select data-filter="country">
            <option ${filters.country === "All countries" ? "selected" : ""}>All countries</option>
            ${getCountries().map((country) => `<option ${filters.country === country ? "selected" : ""}>${country}</option>`).join("")}
          </select>
        </label>
        <label>
          <span>Sector</span>
          <select data-filter="sector">
            <option ${filters.sector === "All sectors" ? "selected" : ""}>All sectors</option>
            ${getSectors().map((sector) => `<option ${filters.sector === sector ? "selected" : ""}>${sector}</option>`).join("")}
          </select>
        </label>
      </div>
    </section>
  `;
}

function renderProjectTable(filteredProjects: Project[]) {
  return `
    <section class="panel project-table-panel">
      <div class="panel-heading">
        <div>
          <h2>Projects</h2>
          <p>${filteredProjects.length} shown from ${projects.length}</p>
        </div>
      </div>
      <div class="project-list" role="list">
        ${filteredProjects
          .sort(byBudgetDesc)
          .map(
            (project) => `
              <button class="project-row ${project.id === selectedProjectId ? "is-selected" : ""}" data-select-project="${project.id}" type="button" role="listitem">
                <span class="project-code">${project.code}</span>
                <span class="project-title">${escapeHtml(project.title)}</span>
                <span class="project-meta">${escapeHtml(project.countries.join(", "))}</span>
                <span class="row-footer">
                  <span class="status-pill status-${project.status.toLowerCase()}">${project.status}</span>
                  <strong>${formatCurrency(project.budget)}</strong>
                </span>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderStatusStrip() {
  const counts = statusCounts();
  const max = Math.max(...counts.map((item) => item.count), 1);

  return `
    <section class="panel">
      <div class="panel-heading">
        <div>
          <h2>Pipeline stage</h2>
          <p>Concepts from the donor proposal pack</p>
        </div>
      </div>
      <div class="stage-strip">
        ${counts
          .map(
            (item) => `
              <div class="stage-item">
                <div class="stage-bar" style="--height: ${Math.max(18, (item.count / max) * 100)}%"></div>
                <strong>${item.count}</strong>
                <span>${item.status}</span>
              </div>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderAutomationPanel() {
  const pendingUploads = uploads.filter((upload) => upload.status === "AI pending").length;
  const activeJobs = intakeJobs.filter((job) => job.status !== "Updated" && job.status !== "Rejected");
  const latestJobs = intakeJobs.slice(0, 3);

  return `
    <section class="panel automation-panel">
      <div class="panel-heading">
        <div>
          <h2>Document intake</h2>
          <p>Direct upload to extraction pipeline</p>
        </div>
        <span class="doc-status">${activeJobs.length || pendingUploads ? `${activeJobs.length + pendingUploads} pending` : "Ready"}</span>
      </div>
      <div class="automation-flow">
        <article>
          <strong>Save file</strong>
          <span>Dedicated project folder</span>
        </article>
        <article>
          <strong>OpenAI extract</strong>
          <span>Retry up to 2 times</span>
        </article>
        <article>
          <strong>Update summary</strong>
          <span>Brief result shown</span>
        </article>
      </div>
      <dl class="automation-stats">
        <div>
          <dt>Input method</dt>
          <dd>Direct upload</dd>
        </div>
        <div>
          <dt>Backend contract</dt>
          <dd>Prepared</dd>
        </div>
        <div>
          <dt>File storage</dt>
          <dd>Project folders</dd>
        </div>
      </dl>
      ${
        latestJobs.length
          ? `
            <div class="intake-list">
              ${latestJobs.map(renderIntakeJob).join("")}
            </div>
          `
          : ""
      }
    </section>
  `;
}

function renderDataDependencyPanel() {
  return `
    <section class="panel dependency-panel">
      <div class="panel-heading">
        <div>
          <h2>Dashboard data depends on</h2>
          <p>What each visible number and chart uses</p>
        </div>
      </div>
      <div class="dependency-list">
        <article>
          <strong>Seed proposal records</strong>
          <span>Initial projects, budgets, countries, sectors, risks, and reports come from the demo proposal data.</span>
        </article>
        <article>
          <strong>Uploaded DOCX/PDF files</strong>
          <span>New uploads are saved into dedicated local project folders and become document-register entries.</span>
        </article>
        <article>
          <strong>OpenAI extraction result</strong>
          <span>Accepted extractions update project fields after required data passes validation.</span>
        </article>
        <article>
          <strong>Manual edits</strong>
          <span>Manager, budget, and status edits override the local dashboard record.</span>
        </article>
        <article>
          <strong>Browser local storage</strong>
          <span>This prototype saves dashboard state locally while uploaded files are written to the project-file folder.</span>
        </article>
      </div>
    </section>
  `;
}

function renderIntakeJob(job: IntakeJob) {
  const currentStep = intakeStatuses.indexOf(job.status);
  const progress = Math.max(10, ((currentStep + 1) / intakeStatuses.length) * 100);

  return `
    <article class="intake-job intake-${job.status.toLowerCase().replace(/\s+/g, "-")}">
      <div class="intake-job-header">
        <div>
          <span>${job.mode === "update" ? "Project update" : "New project"}</span>
          <strong>${escapeHtml(job.projectTitle)}</strong>
        </div>
        <span class="doc-status">${job.status}</span>
      </div>
      <div class="progress-track" aria-label="Intake progress">
        <i style="width: ${progress}%"></i>
      </div>
      <div class="intake-meta">
        <span>${escapeHtml(job.fileName)}</span>
        <span>Retry ${job.retryCount}/${job.maxRetries}</span>
      </div>
      ${
        job.storagePath
          ? `<p class="storage-path">Saved: ${escapeHtml(job.storagePath)}</p>`
          : job.projectFolder
            ? `<p class="storage-path">Folder: ${escapeHtml(job.projectFolder)}</p>`
            : ""
      }
      ${
        job.summary
          ? `<p class="upload-summary">${escapeHtml(job.summary)}</p>`
          : ""
      }
      ${
        job.missingFields.length
          ? `<div class="missing-fields">${job.missingFields.map((field) => `<span>${escapeHtml(field)}</span>`).join("")}</div>`
          : ""
      }
      <ol class="intake-log">
        ${job.log.slice(-4).map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}
      </ol>
    </article>
  `;
}

function renderBudgetChart() {
  const data = sectorBudgets();
  const maxBudget = Math.max(...data.map((item) => item.budget), 1);

  return `
    <section class="panel">
      <div class="panel-heading">
        <div>
          <h2>Budget by sector</h2>
          <p>${formatCurrency(sum(data.map((item) => item.budget)))} total indicative value</p>
        </div>
      </div>
      <div class="bar-list">
        ${data
          .slice(0, 7)
          .map(
            (item) => `
              <div class="bar-row">
                <div class="bar-label">
                  <span>${escapeHtml(item.sector)}</span>
                  <strong>${formatCompact(item.budget)}</strong>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width: ${(item.budget / maxBudget) * 100}%"></div></div>
              </div>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderCountryCoverage() {
  const data = countryCounts();
  const maxCount = Math.max(...data.map((item) => item.count), 1);

  return `
    <section class="panel">
      <div class="panel-heading">
        <div>
          <h2>Geographic coverage</h2>
          <p>Project count by country or regional focus</p>
        </div>
      </div>
      <div class="country-grid">
        ${data
          .map(
            (item) => `
              <button class="country-chip" data-country-filter="${escapeHtml(item.country)}" type="button">
                <span>${escapeHtml(item.country)}</span>
                <strong>${item.count}</strong>
                <i style="width: ${(item.count / maxCount) * 100}%"></i>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderReportingTemplates() {
  return `
    <section class="panel">
      <div class="panel-heading">
        <div>
          <h2>Reporting templates</h2>
          <p>Extracted from the template pack</p>
        </div>
      </div>
      <div class="template-list">
        ${reportingTemplates
          .slice(0, 5)
          .map(
            (template) => `
              <article class="template-row">
                <span>${template.cadence}</span>
                <strong>${escapeHtml(template.name)}</strong>
                <small>${template.sections.length} sections</small>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderProjectDetail(project: Project) {
  return `
    <aside class="detail-panel">
      <section class="detail-header">
        <div>
          <span class="project-code">${project.code}</span>
          <h2>${escapeHtml(project.title)}</h2>
        </div>
        <span class="status-pill status-${project.status.toLowerCase()}">${project.status}</span>
      </section>

      <div class="detail-tabs" role="tablist" aria-label="Project detail tabs">
        ${(["overview", "documents", "reporting", "history"] as const)
          .map(
            (tab) => `
              <button class="${activeTab === tab ? "active" : ""}" data-tab="${tab}" type="button">${tab[0].toUpperCase()}${tab.slice(1)}</button>
            `
          )
          .join("")}
      </div>

      <div class="detail-body">
        ${activeTab === "overview" ? renderOverview(project) : ""}
        ${activeTab === "documents" ? renderDocuments(project) : ""}
        ${activeTab === "reporting" ? renderReporting(project) : ""}
        ${activeTab === "history" ? renderHistory(project) : ""}
      </div>
    </aside>
  `;
}

function renderOverview(project: Project) {
  return `
    <section class="detail-section">
      <p class="concept">${escapeHtml(project.concept)}</p>
      <dl class="fact-grid">
        ${renderFact("Manager", `${project.manager} <small>${project.managerSource}</small>`)}
        ${renderFact("Budget", formatCurrency(project.budget))}
        ${renderFact("Duration", `${project.durationMonths} months`)}
        ${renderFact("Timeline", `${formatDate(project.startDate)} - ${formatDate(project.endDate)}`)}
        ${renderFact("Funder", project.funder)}
        ${renderFact("Countries", project.countries.join(", "))}
      </dl>
    </section>

    <section class="detail-section">
      <div class="section-heading">
        <h3>Update project</h3>
        <button class="secondary-button compact" data-action="quick-status" type="button">Advance status</button>
      </div>
      <form class="edit-form" data-form="update-project">
        <label>
          <span>Project manager</span>
          <input name="manager" value="${escapeAttribute(project.manager)}" />
        </label>
        <label>
          <span>Budget</span>
          <input name="budget" type="number" min="0" step="1000" value="${project.budget}" />
        </label>
        <label>
          <span>Status</span>
          <select name="status">
            ${statuses.map((status) => `<option ${project.status === status ? "selected" : ""}>${status}</option>`).join("")}
          </select>
        </label>
        <button class="primary-button" type="submit">Save update</button>
      </form>
    </section>

    <section class="detail-section">
      <h3>Objective</h3>
      <p>${escapeHtml(project.objective)}</p>
    </section>

    <section class="detail-section">
      <h3>Components</h3>
      <ul class="clean-list">
        ${project.components.map((component) => `<li>${escapeHtml(component)}</li>`).join("")}
      </ul>
    </section>

    <section class="detail-section">
      <h3>Risks</h3>
      <div class="risk-list">
        ${project.risks
          .map(
            (risk) => `
              <article class="risk-row">
                <strong>${escapeHtml(risk.label)}</strong>
                <span class="risk-rating">${risk.rating}</span>
                <p>${escapeHtml(risk.mitigation)}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderDocuments(project: Project) {
  const localUploads = projectUploads(project.id);
  const documents = [...project.documents, ...localUploads];
  const finalReport = finalReports.find((report) => report.projectId === project.id);

  return `
    <section class="detail-section final-report-panel">
      <div>
        <span class="doc-status">OpenAI report</span>
        <h3>Generate final report</h3>
        <p>Create a final report draft from this project's proposal and uploaded update files. You can regenerate, add instructions, or manually edit the result.</p>
        <small>${documents.length} source document${documents.length === 1 ? "" : "s"} available${finalReport ? ` · Draft v${finalReport.version} saved ${formatDate(finalReport.updatedAt.slice(0, 10))}` : ""}</small>
      </div>
      <button class="primary-button" data-action="open-final-report" data-project-id="${escapeAttribute(project.id)}" type="button">
        ${finalReport ? "Open final report" : "Generate final report"}
      </button>
    </section>

    <section class="detail-section upload-source-panel">
      <div>
        <span class="doc-status">Direct upload</span>
        <h3>Upload proposal update</h3>
        <p>Upload a DOCX or PDF for this project. The file is saved into this project's local folder while the intake queue tracks extraction, validation, retry, and review state.</p>
      </div>
      <button class="primary-button" data-action="open-update-upload" type="button">Upload update</button>
    </section>

    <section class="detail-section">
      <form class="upload-zone" data-form="upload-doc">
        <input id="doc-upload" name="document" type="file" accept=".doc,.docx,.pdf,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
        <label for="doc-upload">
          <strong>Upload project document</strong>
          <span>DOCX/PDF proposal, grant agreement, report, amendment, or budget file</span>
        </label>
        <select name="type" aria-label="Document type">
          <option>Project proposal update</option>
          <option>Grant agreement</option>
          <option>Reporting template</option>
          <option>Narrative report</option>
          <option>Financial report</option>
          <option>Budget</option>
          <option>Amendment</option>
        </select>
        <button class="primary-button" type="submit">Add document</button>
      </form>
    </section>

    <section class="detail-section">
      <h3>Document register</h3>
      <div class="document-list">
        ${documents
          .map(
            (document) => `
              <article class="document-row">
                <div>
                  <strong>${escapeHtml(document.name)}</strong>
                  <span>${escapeHtml(document.type)} · ${formatDate(document.uploadedAt)}</span>
                </div>
                <span class="doc-status">${document.status}</span>
                <p>${escapeHtml(document.summary)}</p>
                ${
                  document.storagePath
                    ? `<small class="storage-path">Saved: ${escapeHtml(document.storagePath)}</small>`
                    : ""
                }
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="detail-section extraction-panel">
      <h3>Extraction queue</h3>
      <div class="extraction-steps">
        <span class="done">File stored</span>
        <span class="${localUploads.length ? "done" : ""}">AI extraction complete</span>
        <span class="${localUploads.length ? "active" : ""}">Brief summary shown</span>
      </div>
      <p>Uploads are stored in <strong>storage/project-files</strong> by project folder, then sent through the extraction and validation flow.</p>
    </section>
  `;
}

function renderReporting(project: Project) {
  return `
    <section class="detail-section">
      <h3>Reporting schedule</h3>
      <div class="report-list">
        ${project.reports
          .map((report) => {
            const template = reportingTemplates.find((item) => item.id === report.templateId);
            return `
              <article class="report-row">
                <div>
                  <strong>${escapeHtml(report.type)}</strong>
                  <span>${template ? `${template.sections.length} sections · ${template.metadataFields.length} metadata fields` : "No template mapped"}</span>
                </div>
                <time>${formatDate(report.dueDate)}</time>
                <span class="status-pill mini">${report.status}</span>
              </article>
            `;
          })
          .join("")}
      </div>
    </section>

    <section class="detail-section">
      <h3>Due soon across portfolio</h3>
      <div class="report-list">
        ${dueSoonReports()
          .slice(0, 5)
          .map(
            ({ project, report }) => `
              <article class="report-row">
                <div>
                  <strong>${escapeHtml(project.code)} · ${escapeHtml(report.type)}</strong>
                  <span>${escapeHtml(project.title)}</span>
                </div>
                <time>${formatDate(report.dueDate)}</time>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderHistory(project: Project) {
  return `
    <section class="detail-section">
      <h3>Source trace</h3>
      <div class="history-list">
        <article>
          <strong>Project concept seeded</strong>
          <span>${project.sourceDocument}</span>
          <p>Title, geographic focus, duration, budget, donor fit, beneficiary statement, components, and risks were transcribed from the proposal concept pack.</p>
        </article>
        <article>
          <strong>Reporting templates mapped</strong>
          <span>${reportingTemplates[0].sourceDocument}</span>
          <p>Monthly, quarterly, narrative, emergency, WASH, consortium, final closeout, and portfolio dashboard templates were indexed for project reporting schedules.</p>
        </article>
        <article>
          <strong>Manual fields</strong>
          <span>Local prototype</span>
          <p>Project manager names and staged start dates are demo placeholders until grant agreements or ADPC records provide verified values.</p>
        </article>
      </div>
    </section>
  `;
}

function renderFact(label: string, value: string) {
  return `
    <div>
      <dt>${label}</dt>
      <dd>${value}</dd>
    </div>
  `;
}

function renderEmptyDetail() {
  return `
    <aside class="detail-panel empty-detail">
      <h2>No project selected</h2>
      <p>Adjust filters or add a project.</p>
    </aside>
  `;
}

function bindEvents() {
  document.querySelectorAll<HTMLElement>("[data-select-project]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedProjectId = button.dataset.selectProject ?? selectedProjectId;
      activeTab = "overview";
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      activeTab = button.dataset.tab as typeof activeTab;
      render();
    });
  });

  document.querySelector<HTMLInputElement>("[data-filter='query']")?.addEventListener("input", (event) => {
    filters.query = (event.currentTarget as HTMLInputElement).value;
    render();
  });

  document.querySelectorAll<HTMLSelectElement>("[data-filter]").forEach((select) => {
    select.addEventListener("change", () => {
      const key = select.dataset.filter as keyof FilterState;
      filters = {
        ...filters,
        [key]: select.value
      };
      render();
    });
  });

  document.querySelectorAll<HTMLButtonElement>("[data-country-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      filters.country = button.dataset.countryFilter ?? "All countries";
      render();
    });
  });

  document.querySelector<HTMLButtonElement>("[data-action='open-add-project']")?.addEventListener("click", openAddProjectModal);
  document.querySelectorAll<HTMLButtonElement>("[data-action='open-update-upload']").forEach((button) => {
    button.addEventListener("click", openUpdateUploadModal);
  });
  document.querySelectorAll<HTMLButtonElement>("[data-action='open-final-report']").forEach((button) => {
    button.addEventListener("click", () => openFinalReportModal(button.dataset.projectId));
  });
  document.querySelector<HTMLButtonElement>("[data-action='reset-data']")?.addEventListener("click", resetData);
  document.querySelector<HTMLButtonElement>("[data-action='quick-status']")?.addEventListener("click", advanceStatus);
  document.querySelector<HTMLFormElement>("[data-form='update-project']")?.addEventListener("submit", updateProject);
  document.querySelector<HTMLFormElement>("[data-form='upload-doc']")?.addEventListener("submit", addDocumentUpload);
}

function updateProject(event: SubmitEvent) {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const formData = new FormData(form);
  const project = selectedProject();
  if (!project) return;

  projects = projects.map((item) =>
    item.id === project.id
      ? {
          ...item,
          manager: String(formData.get("manager") ?? item.manager),
          managerSource: "Demo placeholder",
          budget: Number(formData.get("budget") ?? item.budget),
          status: String(formData.get("status") ?? item.status) as ProjectStatus
        }
      : item
  );
  persistProjects();
  render();
}

function advanceStatus() {
  const project = selectedProject();
  if (!project) return;

  const nextStatus = statuses[Math.min(statuses.indexOf(project.status) + 1, statuses.length - 1)];
  projects = projects.map((item) => (item.id === project.id ? { ...item, status: nextStatus } : item));
  persistProjects();
  render();
}

function addDocumentUpload(event: SubmitEvent) {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const formData = new FormData(form);
  const file = formData.get("document") as File | null;

  if (!file || !file.name) return;

  activeTab = "documents";
  startUploadIntake("update", file, /missing|incomplete/i.test(file.name), {
    documentType: String(formData.get("type") ?? "Project document")
  });
  render();
}

function resetData() {
  localStorage.removeItem(projectStorageKey);
  localStorage.removeItem(uploadStorageKey);
  localStorage.removeItem(intakeStorageKey);
  localStorage.removeItem(finalReportStorageKey);
  projects = seedProjects;
  uploads = [];
  intakeJobs = [];
  finalReports = [];
  selectedProjectId = projects[0]?.id ?? "";
  activeTab = "overview";
  filters = {
    query: "",
    status: "All",
    country: "All countries",
    sector: "All sectors"
  };
  render();
}

function openUpdateUploadModal() {
  const modalRoot = document.querySelector<HTMLDivElement>("#modal-root");
  const project = selectedProject();
  if (!modalRoot || !project) return;

  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="update-project-title">
        <div class="modal-header">
          <h2 id="update-project-title">Upload project update</h2>
          <button class="icon-button" data-action="close-modal" type="button" aria-label="Close">x</button>
        </div>
        <form class="modal-form" data-form="update-project-intake">
          <section class="upload-intake-card">
            <span class="doc-status">Selected project</span>
            <h3>${escapeHtml(project.code)} · ${escapeHtml(project.title)}</h3>
            <p>Upload a DOCX or PDF proposal update. The dashboard will show save, extraction, validation, retries, and a brief update summary when processing finishes.</p>
          </section>
          <input id="update-project-file" name="document" type="file" accept=".doc,.docx,.pdf,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required />
          <label class="file-picker-card" for="update-project-file">
            <strong>Choose update file</strong>
            <span>Use any update demo file, or a file with "missing" in the name to show rejection.</span>
          </label>
          <label>
            <span>Demo validation result</span>
            <select name="quality">
              <option value="auto">Auto from file name</option>
              <option value="complete">Complete proposal</option>
              <option value="missing">Missing required fields</option>
            </select>
          </label>
          <button class="primary-button" type="submit">Upload and update</button>
        </form>
      </section>
    </div>
  `;

  bindModalCloseHandlers(modalRoot);
  modalRoot.querySelector<HTMLFormElement>("[data-form='update-project-intake']")?.addEventListener("submit", startUpdateProjectIntake);
}

function openAddProjectModal() {
  const modalRoot = document.querySelector<HTMLDivElement>("#modal-root");
  if (!modalRoot) return;

  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="add-project-title">
        <div class="modal-header">
          <h2 id="add-project-title">Add project from upload</h2>
          <button class="icon-button" data-action="close-modal" type="button" aria-label="Close">x</button>
        </div>
        <form class="modal-form" data-form="add-project-intake">
          <section class="upload-intake-card">
            <span class="doc-status">New project intake</span>
            <h3>Upload new proposal</h3>
            <p>Choose a DOCX or PDF. The system extracts data, validates required fields, retries twice if needed, then adds the project and shows a brief summary.</p>
          </section>
          <input id="new-project-file" name="document" type="file" accept=".doc,.docx,.pdf,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" required />
          <label class="file-picker-card" for="new-project-file">
            <strong>Choose new proposal file</strong>
            <span>Use any add-project demo file, or a file with "missing" in the name to show rejection.</span>
          </label>
          <label>
            <span>Project title override</span>
            <input name="projectTitle" placeholder="Auto from file name" />
          </label>
          <label>
            <span>Demo validation result</span>
            <select name="quality">
              <option value="auto">Auto from file name</option>
              <option value="complete">Complete proposal</option>
              <option value="missing">Missing required fields</option>
            </select>
          </label>
          <button class="primary-button" type="submit">Upload and add project</button>
        </form>
      </section>
    </div>
  `;

  bindModalCloseHandlers(modalRoot);
  modalRoot.querySelector<HTMLFormElement>("[data-form='add-project-intake']")?.addEventListener("submit", startNewProjectIntake);
}

function openFinalReportModal(projectId = selectedProject()?.id) {
  const project = projects.find((item) => item.id === projectId) ?? selectedProject();
  if (!project) return;
  const existingReport = finalReports.find((report) => report.projectId === project.id);

  renderFinalReportModal(project, existingReport);
  if (!existingReport) {
    generateFinalReport(project.id);
  }
}

function renderFinalReportModal(project: Project, draft?: FinalReportDraft, isGenerating = false, errorMessage = "") {
  const modalRoot = document.querySelector<HTMLDivElement>("#modal-root");
  if (!modalRoot) return;

  const sourceDocuments = projectDocumentsForReport(project);
  const content = draft?.content ?? "";
  const prompt = draft?.prompt ?? "";

  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal final-report-modal" role="dialog" aria-modal="true" aria-labelledby="final-report-title">
        <div class="modal-header">
          <div>
            <h2 id="final-report-title">Final report draft</h2>
            <p>${escapeHtml(project.code)} · ${escapeHtml(project.title)}</p>
          </div>
          <button class="icon-button" data-action="close-modal" type="button" aria-label="Close">x</button>
        </div>
        <div class="final-report-toolbar">
          <span class="doc-status">${isGenerating ? "Generating" : draft ? `Draft v${draft.version}` : "No draft yet"}</span>
          <span>${sourceDocuments.length} source document${sourceDocuments.length === 1 ? "" : "s"}</span>
        </div>
        ${
          errorMessage
            ? `<p class="modal-error">${escapeHtml(errorMessage)}</p>`
            : ""
        }
        <label class="prompt-box">
          <span>Instruction for regeneration</span>
          <textarea name="finalReportPrompt" placeholder="Example: make it shorter, add lessons learned, focus on donor results">${escapeHtml(prompt)}</textarea>
        </label>
        <label class="report-editor">
          <span>Generated final report</span>
          <textarea name="finalReportContent" ${isGenerating ? "disabled" : ""}>${escapeHtml(
            isGenerating ? "Generating final report from uploaded project documents..." : content
          )}</textarea>
        </label>
        <div class="modal-actions">
          <button class="secondary-button" data-action="regenerate-final-report" data-project-id="${escapeAttribute(project.id)}" type="button" ${isGenerating ? "disabled" : ""}>Regenerate</button>
          <button class="secondary-button" data-action="revise-final-report" data-project-id="${escapeAttribute(project.id)}" type="button" ${isGenerating ? "disabled" : ""}>Apply prompt</button>
          <button class="primary-button" data-action="save-final-report-edit" data-project-id="${escapeAttribute(project.id)}" type="button" ${isGenerating ? "disabled" : ""}>Save manual edit</button>
        </div>
      </section>
    </div>
  `;

  bindModalCloseHandlers(modalRoot);
  modalRoot.querySelector<HTMLButtonElement>("[data-action='regenerate-final-report']")?.addEventListener("click", () => {
    generateFinalReport(project.id, { regenerate: true });
  });
  modalRoot.querySelector<HTMLButtonElement>("[data-action='revise-final-report']")?.addEventListener("click", () => {
    const instruction = modalRoot.querySelector<HTMLTextAreaElement>("[name='finalReportPrompt']")?.value ?? "";
    generateFinalReport(project.id, { instruction, regenerate: true });
  });
  modalRoot.querySelector<HTMLButtonElement>("[data-action='save-final-report-edit']")?.addEventListener("click", () => {
    const editedContent = modalRoot.querySelector<HTMLTextAreaElement>("[name='finalReportContent']")?.value ?? "";
    const instruction = modalRoot.querySelector<HTMLTextAreaElement>("[name='finalReportPrompt']")?.value ?? "";
    saveFinalReportDraft(project.id, editedContent, instruction, true);
    renderFinalReportModal(project, finalReports.find((report) => report.projectId === project.id));
  });
}

function bindModalCloseHandlers(modalRoot: HTMLDivElement) {
  modalRoot.querySelectorAll<HTMLElement>("[data-action='close-modal']").forEach((element) => {
    element.addEventListener("click", (event) => {
      if (event.target === element) {
        closeModal();
      }
    });
  });
}

function closeModal() {
  const modalRoot = document.querySelector<HTMLDivElement>("#modal-root");
  if (modalRoot) {
    modalRoot.innerHTML = "";
  }
}

function startUpdateProjectIntake(event: SubmitEvent) {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const formData = new FormData(form);
  const file = formData.get("document") as File | null;
  if (!file || !file.name) return;
  const forceMissing = shouldForceMissing(file.name, String(formData.get("quality") ?? "auto"));

  closeModal();
  startUploadIntake("update", file, forceMissing, { documentType: "Project proposal update" });
}

function startNewProjectIntake(event: SubmitEvent) {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const formData = new FormData(form);
  const file = formData.get("document") as File | null;
  if (!file || !file.name) return;
  const projectTitle =
    String(formData.get("projectTitle") ?? "").trim() || titleFromFileName(file.name);
  const forceMissing = shouldForceMissing(file.name, String(formData.get("quality") ?? "auto"));

  closeModal();
  startUploadIntake("new", file, forceMissing, {
    documentType: "Project proposal",
    projectTitle
  });
}

function startUploadIntake(mode: IntakeMode, file: File, forceMissing = false, options: UploadIntakeOptions = {}) {
  const project = selectedProject();
  const now = new Date().toISOString();
  const targetTitle = mode === "update" && project ? project.title : options.projectTitle ?? titleFromFileName(file.name);
  const targetProjectId = mode === "update" ? project?.id : slugify(targetTitle);

  const job: IntakeJob = {
    id: `intake-${Date.now()}`,
    mode,
    projectId: targetProjectId,
    projectTitle: targetTitle,
    fileName: file.name,
    documentType: options.documentType ?? "Project document",
    status: "Waiting for upload",
    retryCount: 0,
    maxRetries: 2,
    missingFields: [],
    log: [
      mode === "update" && project ? `Upload started for ${project.code}` : "New project upload started",
      "Received DOCX/PDF proposal file"
    ],
    createdAt: now,
    updatedAt: now
  };

  intakeJobs = [job, ...intakeJobs];
  persistIntakeJobs();
  render();
  saveUploadedFileForIntake(job.id, file, options.documentType ?? "Project document", forceMissing);
}

async function saveUploadedFileForIntake(jobId: string, file: File, documentType: string, forceMissing: boolean) {
  const job = intakeJobs.find((item) => item.id === jobId);
  const project = job?.mode === "update" ? projects.find((item) => item.id === job.projectId) : undefined;
  if (!job) return;

  updateIntakeJob(jobId, {
    status: "Saving file",
    logEntry: "Saving uploaded file into the project folder"
  });

  try {
    const savedFile = await saveProjectFile(file, {
      documentType,
      mode: job.mode,
      projectId: job.projectId,
      projectCode: project?.code,
      projectTitle: job.projectTitle
    });

    updateIntakeJob(jobId, {
      status: "File uploaded",
      projectFolder: savedFile.projectFolder,
      storagePath: savedFile.storagePath,
      logEntry: `Saved to ${savedFile.storagePath}`
    });

    window.setTimeout(() => {
      runExtractionAttempt(jobId, forceMissing);
    }, 500);
  } catch (error) {
    updateIntakeJob(jobId, {
      status: "Rejected",
      logEntry: `Local file save failed: ${error instanceof Error ? error.message : "Unknown error"}`
    });
  }
}

async function saveProjectFile(
  file: File,
  metadata: {
    documentType: string;
    mode: IntakeMode;
    projectId?: string;
    projectCode?: string;
    projectTitle: string;
  }
) {
  const fileBase64 = await readFileAsBase64(file);
  const response = await fetch("/api/local-project-files", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      ...metadata,
      fileName: file.name,
      mimeType: file.type || "application/octet-stream",
      fileBase64
    })
  });

  let body: LocalFileSaveResponse | { error?: string };
  try {
    body = (await response.json()) as LocalFileSaveResponse | { error?: string };
  } catch {
    body = { error: "Local storage API did not return JSON." };
  }

  if (!response.ok) {
    throw new Error("error" in body && body.error ? body.error : "Unable to save uploaded file.");
  }

  return body as LocalFileSaveResponse;
}

function readFileAsBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      const result = String(reader.result ?? "");
      resolve(result.includes(",") ? result.split(",").pop() ?? "" : result);
    });
    reader.addEventListener("error", () => reject(reader.error ?? new Error("Unable to read selected file.")));
    reader.readAsDataURL(file);
  });
}

async function generateFinalReport(
  projectId: string,
  options: { instruction?: string; regenerate?: boolean } = {}
) {
  const project = projects.find((item) => item.id === projectId);
  if (!project) return;
  const previousDraft = finalReports.find((report) => report.projectId === projectId);
  const instruction = options.instruction?.trim() ?? "";

  renderFinalReportModal(project, previousDraft, true);

  try {
    const sourceDocuments = projectDocumentsForReport(project);
    const response = await fetch("/api/final-reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        project: projectReportPayload(project),
        documents: sourceDocuments,
        instruction,
        previousReport: options.regenerate ? previousDraft?.content : undefined
      })
    });

    let body: FinalReportResponse | { error?: string };
    try {
      body = (await response.json()) as FinalReportResponse | { error?: string };
    } catch {
      body = { error: "Final report API did not return JSON." };
    }

    if (!response.ok || !("content" in body)) {
      throw new Error("error" in body && body.error ? body.error : "Unable to generate final report.");
    }

    const draft = saveFinalReportDraft(projectId, body.content, instruction);
    renderFinalReportModal(project, draft);
  } catch (error) {
    const fallback = saveFinalReportDraft(
      projectId,
      buildFallbackFinalReport(project, instruction),
      instruction
    );
    renderFinalReportModal(
      project,
      fallback,
      false,
      `Using local demo draft because OpenAI generation was unavailable: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

function saveFinalReportDraft(projectId: string, content: string, prompt: string, manualEdit = false) {
  const existing = finalReports.find((report) => report.projectId === projectId);
  const now = new Date().toISOString();
  const project = projects.find((item) => item.id === projectId);
  const draft: FinalReportDraft = {
    projectId,
    content,
    prompt,
    version: manualEdit ? existing?.version ?? 1 : (existing?.version ?? 0) + 1,
    generatedAt: manualEdit ? existing?.generatedAt ?? now : now,
    updatedAt: now,
    sourceDocumentCount: project ? projectDocumentsForReport(project).length : 0
  };

  finalReports = [draft, ...finalReports.filter((report) => report.projectId !== projectId)];
  persistFinalReports();
  render();
  return draft;
}

function projectDocumentsForReport(project: Project) {
  return [...project.documents, ...projectUploads(project.id)].map((document) => ({
    name: document.name,
    type: document.type,
    uploadedAt: document.uploadedAt,
    summary: document.summary,
    storagePath: document.storagePath
  }));
}

function projectReportPayload(project: Project) {
  return {
    code: project.code,
    title: project.title,
    sector: project.sector,
    donor: project.funder,
    countries: project.countries,
    budget: project.budget,
    durationMonths: project.durationMonths,
    beneficiaries: project.beneficiaries,
    objective: project.objective,
    components: project.components,
    risks: project.risks
  };
}

function buildFallbackFinalReport(project: Project, instruction = "") {
  const documents = projectDocumentsForReport(project);
  const latestDocuments = documents.slice(-6);
  const documentBullets = latestDocuments.length
    ? latestDocuments.map((document) => `- ${document.type}: ${document.summary}`).join("\n")
    : "- No uploaded updates yet. Draft is based on the project profile only.";
  const riskBullets = project.risks.map((risk) => `- ${risk.label}: ${risk.mitigation}`).join("\n");
  const instructionNote = instruction ? `\n\nRevision instruction applied: ${instruction}` : "";

  return `# Final Report: ${project.title}

## Executive Summary
${project.title} is a ${project.sector} project supported by ${project.funder}. The project covers ${project.countries.join(", ")} with an indicative budget of ${formatCurrency(project.budget)} over ${project.durationMonths} months.

## Objective
${project.objective}

## Evidence From Uploaded Documents
${documentBullets}

## Results and Implementation Progress
The uploaded project files indicate progress across proposal setup, implementation updates, reporting, risk management, and closeout documentation. The dashboard source set currently includes ${documents.length} document${documents.length === 1 ? "" : "s"}.

## Risks and Mitigation
${riskBullets || "- No project risks recorded."}

## Recommended Final Actions
- Confirm donor reporting requirements against the uploaded final narrative and financial files.
- Check that all source documents are saved in the project folder.
- Review financial closure evidence before final submission.${instructionNote}`;
}

function runExtractionAttempt(jobId: string, forceMissing: boolean) {
  window.setTimeout(() => {
    updateIntakeJob(jobId, {
      status: "Extracting",
      logEntry: "OpenAI extraction started"
    });
  }, 400);

  window.setTimeout(() => {
    updateIntakeJob(jobId, {
      status: "Validating",
      logEntry: `Checking required fields: ${requiredExtractionFields.join(", ")}`
    });
  }, 1200);

  window.setTimeout(() => {
    const job = intakeJobs.find((item) => item.id === jobId);
    if (!job) return;

    const missingFields = forceMissing ? ["Budget", "Duration", "Goal or objective"] : [];

    if (missingFields.length && job.retryCount < job.maxRetries) {
      updateIntakeJob(jobId, {
        status: "Retrying",
        retryCount: job.retryCount + 1,
        missingFields,
        logEntry: `Missing ${missingFields.join(", ")}. Retrying extraction`
      });
      window.setTimeout(() => runExtractionAttempt(jobId, forceMissing), 900);
      return;
    }

    if (missingFields.length) {
      updateIntakeJob(jobId, {
        status: "Rejected",
        missingFields,
        logEntry: "Rejected after 2 failed retries"
      });
      return;
    }

    const summary = summaryFromFileName(job.fileName, job.documentType, job.mode);
    applySuccessfulIntake({ ...job, summary });
    updateIntakeJob(jobId, {
      status: "Updated",
      missingFields: [],
      summary,
      logEntry: "Processing complete. Brief summary added"
    });
  }, 2200);
}

function updateIntakeJob(
  jobId: string,
  update: {
    status?: IntakeStatus;
    retryCount?: number;
    missingFields?: string[];
    logEntry?: string;
    projectFolder?: string;
    storagePath?: string;
    summary?: string;
  }
) {
  const now = new Date().toISOString();
  intakeJobs = intakeJobs.map((job) =>
    job.id === jobId
      ? {
          ...job,
          status: update.status ?? job.status,
          retryCount: update.retryCount ?? job.retryCount,
          missingFields: update.missingFields ?? job.missingFields,
          projectFolder: update.projectFolder ?? job.projectFolder,
          storagePath: update.storagePath ?? job.storagePath,
          summary: update.summary ?? job.summary,
          log: update.logEntry ? [...job.log, update.logEntry] : job.log,
          updatedAt: now
        }
      : job
  );
  persistIntakeJobs();
  render();
}

function applySuccessfulIntake(job: IntakeJob) {
  if (job.mode === "update" && job.projectId) {
    uploads = [
      {
        id: `upload-${job.id}`,
        projectId: job.projectId,
        type: job.documentType,
        name: job.fileName,
        uploadedAt: new Date().toISOString().slice(0, 10),
        status: "Extracted",
        summary: job.summary ?? summaryFromFileName(job.fileName, job.documentType, job.mode),
        storagePath: job.storagePath,
        projectFolder: job.projectFolder
      },
      ...uploads.filter((upload) => upload.id !== `upload-${job.id}`)
    ];
    selectedProjectId = job.projectId;
    activeTab = "documents";
    persistUploads();
    return;
  }

  const durationMonths = 12;
  const startDate = new Date().toISOString().slice(0, 10);
  const id = job.projectId ?? slugify(job.projectTitle);
  const project: Project = {
    id,
    code: `ADPC-P${String(projects.length + 1).padStart(3, "0")}`,
    title: job.projectTitle,
    concept: "Extracted from an uploaded proposal and added to the dashboard.",
    sector: "Extracted proposal",
    manager: "Unassigned",
    managerSource: "Document",
    donorFit: "Extracted from proposal",
    funder: "Extracted donor",
    status: "Pipeline",
    countries: ["Extracted location"],
    durationMonths,
    startDate,
    endDate: addMonths(startDate, durationMonths),
    budget: 1000000,
    currency: "USD",
    beneficiaries: "Extracted from proposal",
    proposalStatus: "OpenAI extracted record pending review",
    objective: "Extracted objective pending review.",
    components: ["Extracted activities", "Validation review", "Dashboard approval"],
    risks: [
      {
        label: "Review extracted fields",
        rating: "Medium",
        mitigation: "Confirm required proposal fields before submission."
      }
    ],
    sourceDocument: job.storagePath ?? job.fileName,
    documents: [
      {
        id: `${id}-proposal-doc`,
        type: "Project proposal",
        name: job.fileName,
        uploadedAt: new Date().toISOString().slice(0, 10),
        status: "Extracted",
        summary: job.summary ?? summaryFromFileName(job.fileName, job.documentType, job.mode),
        storagePath: job.storagePath,
        projectFolder: job.projectFolder
      }
    ],
    reports: standardReportsForNewProject(id)
  };

  projects = [project, ...projects];
  selectedProjectId = project.id;
  activeTab = "overview";
  persistProjects();
}

function standardReportsForNewProject(projectId: string) {
  return [
    {
      id: `${projectId}-monthly-1`,
      type: "Monthly Situation Report",
      dueDate: "2026-08-31",
      status: "Upcoming" as const,
      templateId: "tpl-monthly-sitrep"
    },
    {
      id: `${projectId}-quarterly-1`,
      type: "Quarterly Donor Progress Report",
      dueDate: "2026-09-30",
      status: "Upcoming" as const,
      templateId: "tpl-quarterly-progress"
    }
  ];
}

function addMonths(dateString: string, months: number) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setMonth(date.getMonth() + months);
  date.setDate(date.getDate() - 1);
  return date.toISOString().slice(0, 10);
}

function slugify(value: string) {
  const base = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${base || "project"}-${Date.now().toString(36)}`;
}

function titleFromFileName(fileName: string) {
  const cleanName = fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/^\d+\s+/, "")
    .replace(/^project\s+proposal\s+/i, "")
    .replace(/^(add|new)\s+project\s+/i, "")
    .replace(/^proposal\s+/i, "")
    .replace(/\s+/g, " ")
    .trim();

  return cleanName
    ? cleanName.replace(/\b\w/g, (character) => character.toUpperCase())
    : "New project proposal";
}

function summaryFromFileName(fileName: string, documentType: string, mode: IntakeMode) {
  const title = titleFromFileName(fileName)
    .replace(/^Project Proposal\s+/i, "")
    .replace(/\bDocx\b/i, "")
    .trim();
  const lowerName = fileName.toLowerCase();
  const stage =
    lowerName.includes("inception")
      ? "inception/startup"
      : lowerName.includes("implementation")
        ? "implementation"
        : lowerName.includes("quarter")
          ? "quarterly progress"
          : lowerName.includes("midterm")
            ? "midterm review"
            : lowerName.includes("closeout")
              ? "final narrative closeout"
              : lowerName.includes("financial")
                ? "financial closure"
                : "project update";

  if (mode === "new") {
    return `New project proposal processed from ${fileName}. Required fields were complete and the dashboard project record was created.`;
  }

  return `${documentType} processed as a ${stage} document: ${title}. The file was saved and the project document register was updated.`;
}

function shouldForceMissing(fileName: string, quality: string) {
  if (quality === "missing") return true;
  if (quality === "complete") return false;
  return /missing|incomplete/i.test(fileName);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return entities[character];
  });
}

function escapeAttribute(value: string) {
  return escapeHtml(value);
}

render();
