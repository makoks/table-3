from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parent
UPDATE_DIR = ROOT / "update-project-files"
NEW_DIR = ROOT / "add-project-files"


update_projects = [
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery Q1 Assessment Update",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Mueda, Nangade, and Memba Districts, Cabo Delgado Province, Mozambique",
        "budget": 1250000,
        "duration": 12,
        "phase": "Quarter 1, January-March",
        "summary": "Startup and assessment activities confirmed major service gaps after cyclone damage and displacement. Technical teams assessed 22 water points and tested water quality at 37 locations.",
        "findings": [
            "63% of assessed water points were non-functional.",
            "Average water collection time was 94 minutes per household.",
            "37% of surveyed households reported at least one waterborne illness case in the preceding month.",
        ],
        "actions": [
            "Established Community Water Committees in 18 locations.",
            "Logged and resolved 31 beneficiary feedback cases.",
            "Expanded assessment scope to include displaced households near school compounds.",
        ],
        "risk": "Procurement of India Mark II pumps was delayed by customs processing in Nacala Port.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery February Water Quality Update",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Nangade and Mueda Districts, Cabo Delgado Province, Mozambique",
        "budget": 1250000,
        "duration": 12,
        "phase": "February field and engineering update",
        "summary": "Flooding increased vehicle maintenance costs and water quality testing detected elevated E. coli levels at nineteen sampling points.",
        "findings": [
            "Engineers identified severe corrosion in pump assemblies at seven sites.",
            "Repeated flooding increased vehicle maintenance costs by approximately 18%.",
            "Temporary chlorination supplies were prioritized for high-risk communities.",
        ],
        "actions": [
            "Prioritize rehabilitation sites serving more than 2,000 people.",
            "Increase community messaging on household water treatment.",
            "Explore local procurement to reduce dependence on imported pump components.",
        ],
        "risk": "Flooding and pump corrosion could slow rehabilitation unless spare parts are pre-positioned.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery Baseline and Procurement Update",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Mueda, Nangade, and Memba Districts, Cabo Delgado Province, Mozambique",
        "budget": 1250000,
        "duration": 12,
        "phase": "March baseline close and procurement decision",
        "summary": "Baseline analysis confirmed substantial service gaps across all three districts, and the Steering Group approved contractor mobilization plans.",
        "findings": [
            "MEL findings confirmed widespread functionality and water quality gaps.",
            "Procurement delays remained the primary implementation risk.",
            "Contractor mobilization was approved for priority sites.",
        ],
        "actions": [
            "Authorize advance procurement of spare parts.",
            "Track contractor readiness weekly through the project steering group.",
            "Use baseline results to confirm priority rehabilitation sites.",
        ],
        "risk": "Customs and supply-chain delays could affect Quarter 2 implementation pace.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery Q2 Rehabilitation Update",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Cabo Delgado Province, Mozambique",
        "budget": 1250000,
        "duration": 12,
        "phase": "Quarter 2, April-June",
        "summary": "Full implementation began. Teams repaired eight boreholes, restored two gravity-fed systems, rehabilitated eleven kilometers of pipeline, and refurbished nine storage tanks.",
        "findings": [
            "Direct beneficiaries reached: 47,050.",
            "13,420 households received water treatment supplies.",
            "18,700 participants attended hygiene sessions.",
        ],
        "actions": [
            "Continue rehabilitation works in priority communities.",
            "Use monitoring surveys to compare collection time reductions.",
            "Document community participation in maintenance planning.",
        ],
        "risk": "Fuel prices rose by 18%, increasing transport and field-operation costs.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery Community Prioritization Update",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Mueda and Nangade Districts, Cabo Delgado Province, Mozambique",
        "budget": 1250000,
        "duration": 12,
        "phase": "April community consultation update",
        "summary": "Community representatives from two non-target villages challenged site prioritization decisions, requiring additional consultation and communication.",
        "findings": [
            "Selection criteria needed clearer public communication.",
            "Non-target villages requested explanation of technical scoring decisions.",
            "Contingency funding was requested to offset transportation cost increases.",
        ],
        "actions": [
            "Hold additional consultation meetings.",
            "Explain population density, functionality status, and contamination criteria.",
            "Publish rehabilitation schedules through community notice boards.",
        ],
        "risk": "Community tensions over site selection could affect trust if communication is delayed.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery ECHO Monitoring Visit Update",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Nambungale, Miteda, and Nchinga Communities, Mozambique",
        "budget": 1250000,
        "duration": 12,
        "phase": "Donor monitoring visit, 17 June",
        "summary": "ECHO representatives joined a field visit and expressed satisfaction with rehabilitation quality while noting long-term spare-parts concerns.",
        "findings": [
            "Beneficiaries reported reduced water collection time and more reliable services.",
            "Women participated strongly in Water Committees.",
            "The complaint management system was considered effective.",
        ],
        "actions": [
            "Strengthen documentation of maintenance plans.",
            "Expand refresher training for local mechanics.",
            "Map local vendors and establish a district-level maintenance support network.",
        ],
        "risk": "Long-term spare-parts availability remains a sustainability risk.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery Risk Register Update",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Cabo Delgado Province, Mozambique",
        "budget": 1250000,
        "duration": 12,
        "phase": "Risk register refresh",
        "summary": "The project risk register continued to track access disruption, pump component shortages, community tensions, and government capacity constraints after closure.",
        "findings": [
            "Early onset rainy season risk remained high.",
            "Pump component shortages remained medium risk.",
            "Government capacity constraints after project closure remained high risk.",
        ],
        "actions": [
            "Pre-position materials and increase local warehousing.",
            "Use secondary suppliers in Pemba and Nampula.",
            "Continue technical mentoring and sustainability planning.",
        ],
        "risk": "Rainy-season access constraints could disrupt implementation and monitoring.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery Feedback and Accountability Update",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Mueda, Nangade, and Memba Districts, Cabo Delgado Province, Mozambique",
        "budget": 1250000,
        "duration": 12,
        "phase": "Beneficiary feedback log review",
        "summary": "Feedback cases highlighted requests for additional standpipes, inclusion in hygiene promotion, improved communication on schedules, and water taste after chlorination.",
        "findings": [
            "Case 014 requested additional standpipes due to long queues.",
            "Case 021 reported exclusion of one neighborhood from hygiene promotion.",
            "Case 047 raised concern about water taste after chlorination.",
        ],
        "actions": [
            "Modify design where technical assessments confirm queue pressure.",
            "Conduct follow-up hygiene sessions in missed neighborhoods.",
            "Use weekly notice boards to communicate rehabilitation schedules.",
        ],
        "risk": "Unaddressed feedback could reduce community trust and service uptake.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery Midterm Evaluation Update Missing Budget",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Northern Mozambique",
        "budget": None,
        "duration": 12,
        "phase": "Midterm evaluation summary",
        "summary": "The independent evaluation found the project highly relevant and effective. Rehabilitated systems reached a 95% functionality rate during spot checks and beneficiary satisfaction reached 89%.",
        "findings": [
            "Community engagement and accountability mechanisms were strong.",
            "Infrastructure quality was assessed positively.",
            "Annual beneficiary targets were projected to be exceeded by Quarter 4.",
        ],
        "actions": [
            "Strengthen long-term maintenance financing.",
            "Improve spare-parts supply chains.",
            "Increase involvement of district technicians.",
        ],
        "risk": "Maintenance financing remains unresolved in this extracted update.",
    },
    {
        "code": "ADPC-P011",
        "title": "Clean Water for Recovery Lessons Learned Update Missing Duration",
        "sector": "WASH",
        "donor": "ECHO",
        "location": "Cabo Delgado Province, Mozambique",
        "budget": 1250000,
        "duration": None,
        "phase": "Lessons learned workshop",
        "summary": "Participants found that early community structures accelerated implementation, local procurement reduced delivery times, transparent communication reduced targeting tensions, and sustainability planning should begin at startup.",
        "findings": [
            "Early community structures accelerated field implementation.",
            "Local procurement reduced delivery time but required additional quality assurance.",
            "Transparent communication reduced tensions around beneficiary targeting.",
        ],
        "actions": [
            "Integrate maintenance financing mechanisms from inception.",
            "Begin sustainability planning during startup rather than closeout.",
            "Carry lessons into future WASH interventions.",
        ],
        "risk": "Duration is intentionally omitted for retry and rejection demonstration.",
    },
]

new_projects = [
    ("Coastal Shelter Readiness Program", "Shelter", "IFRC Emergency Appeal", "Madagascar", 950000, 12),
    ("Mobile Health Access Corridors", "Health", "USAID/BHA", "South Sudan", 2800000, 12),
    ("Cash Dignity Recovery Window", "Cash Assistance", "FCDO", "Somalia", 4200000, 12),
    ("Cholera Response and WASH Restoration", "Health and WASH", "UNICEF", "DRC", 1800000, 12),
    ("Learning Continuity in Crisis Districts", "Education", "Education Cannot Wait", "Syria", 3100000, 12),
    ("Nutrition Stabilization Outreach", "Nutrition", "WFP", "Ethiopia", 2450000, 12),
    ("Protection First Community Hubs", "Protection", "UNHCR", "Uganda", 1650000, 12),
    ("Rapid Response Logistics Hub", "Logistics", "CERF", "Bangladesh", 5600000, 12),
    ("Resilient Communities Proposal Missing Budget", "DRR", "Green Climate Fund", "Nepal", None, 12),
    ("Water Recovery Proposal Missing Goal", "WASH", "ECHO", "Northern Mozambique", 1250000, 12),
]


def set_cell_text(cell, label, value):
    cell.text = ""
    paragraph = cell.paragraphs[0]
    label_run = paragraph.add_run(f"{label}: ")
    label_run.bold = True
    paragraph.add_run(value if value else "MISSING")


def money(value):
    if value is None:
        return ""
    return f"USD {value:,.0f}"


def slug(value):
    return value.lower().replace("&", "and").replace("/", "-").replace(" ", "_").replace(",", "").replace("__", "_")


def add_title(doc, title, subtitle):
    title_para = doc.add_paragraph()
    title_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_run = title_para.add_run(title)
    title_run.bold = True
    title_run.font.size = Pt(20)
    title_run.font.color.rgb = RGBColor(31, 68, 59)

    subtitle_para = doc.add_paragraph()
    subtitle_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle_run = subtitle_para.add_run(subtitle)
    subtitle_run.font.size = Pt(10)
    subtitle_run.font.color.rgb = RGBColor(93, 105, 100)


def build_doc(
    path,
    *,
    mode,
    code=None,
    title,
    sector,
    donor,
    location,
    budget,
    duration,
    missing_goal=False,
    phase=None,
    summary=None,
    findings=None,
    actions=None,
    risk=None,
):
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Inches(0.55)
    section.bottom_margin = Inches(0.55)
    section.left_margin = Inches(0.65)
    section.right_margin = Inches(0.65)
    doc.styles["Normal"].font.size = Pt(8.5)

    add_title(doc, title, "Demo project update document for dashboard extraction" if mode == "update" else "Demo project proposal document for dashboard extraction")

    doc.add_heading("Extraction Summary", level=1)
    table = doc.add_table(rows=5, cols=2)
    table.style = "Table Grid"
    rows = table.rows
    set_cell_text(rows[0].cells[0], "Action", "Update existing project" if mode == "update" else "Add new project")
    set_cell_text(rows[0].cells[1], "Project code", code or "New project")
    set_cell_text(rows[1].cells[0], "Title", title)
    set_cell_text(rows[1].cells[1], "Sector", sector)
    set_cell_text(rows[2].cells[0], "Donor", donor)
    set_cell_text(rows[2].cells[1], "Location", location)
    set_cell_text(rows[3].cells[0], "Budget", money(budget))
    set_cell_text(rows[3].cells[1], "Duration", f"{duration} months" if duration else "")
    set_cell_text(rows[4].cells[0], "Phase", phase or "Proposal intake")
    set_cell_text(rows[4].cells[1], "Source", "Proposal1_Realistic_Project_Archive.pdf" if mode == "update" else "Demo proposal portfolio")

    doc.add_heading("Update Narrative", level=1)
    doc.add_paragraph(
        summary
        or "This document provides a concise proposal record for dashboard extraction, validation, and intake workflow testing."
    )

    doc.add_heading("Goal and Objectives", level=1)
    if missing_goal:
        doc.add_paragraph("Goal: MISSING")
    else:
        goal = (
            "Goal: Restore access to safe water for conflict-affected and host communities through water infrastructure rehabilitation, hygiene promotion, and community management systems."
            if mode == "update"
            else "Goal: Reduce humanitarian and disaster risk impacts by strengthening preparedness, service continuity, local capacity, and evidence-based planning."
        )
        doc.add_paragraph(goal)
    for index, objective in enumerate(
        [
            "Deliver priority assistance and technical support to high-risk communities.",
            "Strengthen local systems, coordination, and inclusive planning capacity.",
            "Improve monitoring, accountability, and donor reporting readiness.",
        ],
        start=1,
    ):
        doc.add_paragraph(f"Objective {index}: {objective}")

    doc.add_heading("Key Findings", level=1)
    for finding in findings or [
        "Implementation evidence is available for extraction.",
        "Required fields are present unless this file is intentionally marked missing.",
        "The update can be linked to project records, document registers, and reporting schedules.",
    ]:
        doc.add_paragraph(finding, style="List Bullet")

    doc.add_heading("Actions", level=1)
    for activity in actions or [
        "Conduct rapid assessment, stakeholder mapping, and document review.",
        "Implement field activities with government, community, and partner teams.",
        "Track indicators, risks, budget burn rate, and beneficiary feedback monthly.",
    ]:
        doc.add_paragraph(activity, style="List Bullet")

    doc.add_heading("Beneficiaries and Deliverables", level=1)
    if mode == "update":
        doc.add_paragraph(
            "Project target: approximately 87,000 direct beneficiaries. Quarter 2 reach reported 47,050 direct beneficiaries, 13,420 households receiving water treatment supplies, and 18,700 hygiene-session participants."
        )
    else:
        doc.add_paragraph(
            "Direct beneficiaries: 25,000 to 150,000 people. Deliverables: inception report, monthly situation reports, quarterly progress report, final narrative report, and final financial report."
        )

    doc.add_heading("Risks and Mitigation", level=1)
    risk_table = doc.add_table(rows=2, cols=3)
    risk_table.style = "Table Grid"
    headers = ["Risk", "Rating", "Mitigation"]
    for idx, header in enumerate(headers):
        run = risk_table.rows[0].cells[idx].paragraphs[0].add_run(header)
        run.bold = True
    risk_table.rows[1].cells[0].text = risk or "Delayed implementation start"
    risk_table.rows[1].cells[1].text = "Medium"
    risk_table.rows[1].cells[2].text = (
        "Use the mitigation actions captured in the update and track the item through monthly review."
        if risk
        else "Confirm partner roles during inception and track blockers weekly."
    )

    doc.save(path)


def main():
    UPDATE_DIR.mkdir(parents=True, exist_ok=True)
    NEW_DIR.mkdir(parents=True, exist_ok=True)

    for old_update_file in UPDATE_DIR.glob("*.docx"):
        old_update_file.unlink()

    for index, project in enumerate(update_projects, start=1):
        path = UPDATE_DIR / f"update_{index:02d}_{project['code']}_{slug(project['title'])}.docx"
        build_doc(path, mode="update", **project)

    for index, (title, sector, donor, location, budget, duration) in enumerate(new_projects, start=1):
        missing_goal = "Missing Goal" in title
        path = NEW_DIR / f"new_{index:02d}_{title.lower().replace(' ', '_')}.docx"
        build_doc(path, mode="new", title=title, sector=sector, donor=donor, location=location, budget=budget, duration=duration, missing_goal=missing_goal)


if __name__ == "__main__":
    main()
