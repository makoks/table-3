import "./styles.css";
import { projects as seedProjects, reportingTemplates } from "./data";
import type { Project, ProjectStatus, UploadedDocument } from "./types";

type FilterState = {
  query: string;
  status: "All" | ProjectStatus;
  country: string;
  sector: string;
};

const projectStorageKey = "adpc-project-dashboard.projects";
const uploadStorageKey = "adpc-project-dashboard.uploads";
const driveFolder = {
  name: "ADPC project Google Drive folder",
  url: "https://drive.google.com/drive/folders/1SON8vZH1eXrZfjWRpsPp-LgmpyubyOM-"
};

const statuses: ProjectStatus[] = ["Concept", "Pipeline", "Inception", "Implementation", "Closing"];

let projects: Project[] = loadProjects();
let uploads: UploadedDocument[] = loadUploads();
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
    const savedIds = new Set(savedProjects.map((project) => project.id));
    const newSeedProjects = seedProjects.filter((project) => !savedIds.has(project.id));
    return [...savedProjects, ...newSeedProjects];
  } catch {
    return seedProjects;
  }
}

function loadUploads() {
  const saved = localStorage.getItem(uploadStorageKey);
  if (!saved) return [];

  try {
    return JSON.parse(saved) as UploadedDocument[];
  } catch {
    return [];
  }
}

function persistProjects() {
  localStorage.setItem(projectStorageKey, JSON.stringify(projects));
}

function persistUploads() {
  localStorage.setItem(uploadStorageKey, JSON.stringify(uploads));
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
        <a class="secondary-button button-link" href="${driveFolder.url}" target="_blank" rel="noreferrer">Open Drive folder</a>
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

  return `
    <section class="detail-section drive-source-panel">
      <div>
        <span class="doc-status">Linked source</span>
        <h3>${escapeHtml(driveFolder.name)}</h3>
        <p>Use this shared Drive folder as the external document repository for project files until Google Drive sync is connected.</p>
      </div>
      <a class="primary-button button-link" href="${driveFolder.url}" target="_blank" rel="noreferrer">Open folder</a>
    </section>

    <section class="detail-section">
      <form class="upload-zone" data-form="upload-doc">
        <input id="doc-upload" name="document" type="file" />
        <label for="doc-upload">
          <strong>Upload project document</strong>
          <span>Grant agreement, report, reporting template, amendment, or budget file</span>
        </label>
        <select name="type" aria-label="Document type">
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
        <span class="${localUploads.length ? "active" : ""}">AI extraction pending</span>
        <span>Review changes</span>
        <span>Approve update</span>
      </div>
      <p>OpenAI API key can be connected here later; uploaded files are only tracked locally in this prototype.</p>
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
  const project = selectedProject();

  if (!project || !file || !file.name) return;

  uploads = [
    {
      id: `upload-${Date.now()}`,
      projectId: project.id,
      type: String(formData.get("type") ?? "Project document"),
      name: file.name,
      uploadedAt: new Date().toISOString().slice(0, 10),
      status: "AI pending",
      summary: "Stored locally for the prototype. Extraction can be enabled after an OpenAI API key is configured."
    },
    ...uploads
  ];
  persistUploads();
  activeTab = "documents";
  render();
}

function resetData() {
  localStorage.removeItem(projectStorageKey);
  localStorage.removeItem(uploadStorageKey);
  projects = seedProjects;
  uploads = [];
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

function openAddProjectModal() {
  const modalRoot = document.querySelector<HTMLDivElement>("#modal-root");
  if (!modalRoot) return;

  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="add-project-title">
        <div class="modal-header">
          <h2 id="add-project-title">Add project</h2>
          <button class="icon-button" data-action="close-modal" type="button" aria-label="Close">x</button>
        </div>
        <form class="modal-form" data-form="add-project">
          <label>
            <span>Title</span>
            <input name="title" required />
          </label>
          <label>
            <span>Concept</span>
            <textarea name="concept" rows="3" required></textarea>
          </label>
          <div class="form-grid">
            <label>
              <span>Project manager</span>
              <input name="manager" required />
            </label>
            <label>
              <span>Funder</span>
              <input name="funder" required />
            </label>
            <label>
              <span>Budget</span>
              <input name="budget" type="number" min="0" step="1000" required />
            </label>
            <label>
              <span>Duration months</span>
              <input name="duration" type="number" min="1" value="36" required />
            </label>
            <label>
              <span>Start date</span>
              <input name="startDate" type="date" value="2026-07-01" required />
            </label>
            <label>
              <span>Status</span>
              <select name="status">
                ${statuses.map((status) => `<option>${status}</option>`).join("")}
              </select>
            </label>
          </div>
          <label>
            <span>Countries</span>
            <input name="countries" placeholder="Thailand, Viet Nam" required />
          </label>
          <label>
            <span>Sector</span>
            <input name="sector" placeholder="Preparedness" required />
          </label>
          <button class="primary-button" type="submit">Create project</button>
        </form>
      </section>
    </div>
  `;

  modalRoot.querySelectorAll<HTMLElement>("[data-action='close-modal']").forEach((element) => {
    element.addEventListener("click", (event) => {
      if (event.target === element) {
        closeModal();
      }
    });
  });

  modalRoot.querySelector<HTMLFormElement>("[data-form='add-project']")?.addEventListener("submit", addProject);
}

function closeModal() {
  const modalRoot = document.querySelector<HTMLDivElement>("#modal-root");
  if (modalRoot) {
    modalRoot.innerHTML = "";
  }
}

function addProject(event: SubmitEvent) {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const formData = new FormData(form);
  const durationMonths = Number(formData.get("duration") ?? 36);
  const startDate = String(formData.get("startDate") ?? "2026-07-01");
  const endDate = addMonths(startDate, durationMonths);
  const id = slugify(String(formData.get("title") ?? `project-${Date.now()}`));

  const project: Project = {
    id,
    code: `ADPC-P${String(projects.length + 1).padStart(3, "0")}`,
    title: String(formData.get("title") ?? "Untitled project"),
    concept: String(formData.get("concept") ?? ""),
    sector: String(formData.get("sector") ?? "Unassigned"),
    manager: String(formData.get("manager") ?? "Unassigned"),
    managerSource: "Demo placeholder",
    donorFit: String(formData.get("funder") ?? "To be confirmed"),
    funder: String(formData.get("funder") ?? "To be confirmed"),
    status: String(formData.get("status") ?? "Concept") as ProjectStatus,
    countries: String(formData.get("countries") ?? "")
      .split(",")
      .map((country) => country.trim())
      .filter(Boolean),
    durationMonths,
    startDate,
    endDate,
    budget: Number(formData.get("budget") ?? 0),
    currency: "USD",
    beneficiaries: "To be confirmed",
    proposalStatus: "Manually added prototype record",
    objective: "Objective to be completed from the grant agreement or proposal.",
    components: ["Grant agreement review", "Implementation planning", "Reporting schedule setup"],
    risks: [
      {
        label: "Missing verified source document",
        rating: "Medium",
        mitigation: "Upload grant agreement and approve extracted project fields."
      }
    ],
    sourceDocument: "Manual entry",
    documents: [],
    reports: standardReportsForNewProject(id)
  };

  projects = [project, ...projects];
  selectedProjectId = project.id;
  activeTab = "overview";
  persistProjects();
  closeModal();
  render();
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
