from pathlib import Path
import shutil

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parent
OUT_DIR = ROOT / "manager-test-cases"


PROJECTS = [
    {
        "folder": "test_case_01_shelter_madagascar",
        "title": "Coastal Shelter Readiness Program",
        "sector": "Shelter",
        "donor": "IFRC Emergency Appeal",
        "location": "Atsimo-Andrefana and Vatovavy Regions, Madagascar",
        "budget": 950000,
        "duration": 12,
        "beneficiaries": "18,500 people across 3,700 cyclone-affected households",
        "goal": "Restore safe transitional shelter and community preparedness capacity before the next rainy season.",
        "proposal": "The proposal focuses on emergency shelter kits, safer-roof guidance, commune-level preparedness, and post-distribution monitoring for coastal households exposed to recurrent cyclone damage.",
        "updates": [
            ("Inception and Targeting Update", "Inception", "Household verification, supplier checks, and commune coordination began in the first month.", ["3,700 households listed for verification", "9 commune coordination meetings completed", "2 supplier framework agreements drafted"], ["Finalize beneficiary validation", "Prepare shelter toolkits", "Schedule commune orientation sessions"], "Timber price volatility may affect kit quantities without early purchase orders."),
            ("Implementation Distribution Update", "Implementation", "The first shelter kit distribution wave reached priority coastal communes and triggered rapid post-distribution monitoring.", ["1,200 shelter kits dispatched", "48 shelter focal points trained", "82% of target households verified"], ["Complete second distribution wave", "Track installation support requests", "Coordinate last-mile transport"], "Road access may slow delivery to two coastal communes."),
            ("Quarterly Donor Progress Update", "Quarter 1", "The donor update shows steady output delivery, strong local participation, and early risk mitigation on supply costs.", ["64% of planned kits distributed", "91% of sampled recipients found kits useful", "14 complaints closed within seven days"], ["Submit Q1 donor report", "Update procurement forecast", "Add pictorial roof tie-down cards"], "Improper installation could reduce cyclone resistance if guidance is not simplified."),
            ("Midterm Adaptation Update", "Midterm", "Midterm review led to a modest design change: more illustrated installation support and stronger field coaching.", ["2,450 households reached", "74% of users installed kits within two weeks", "6 installation demo sessions completed"], ["Expand field coaching", "Refresh complaint desk scripts", "Reconfirm remaining household list"], "Some households need extra fixing material due to damaged roof frames."),
            ("Final Narrative Closeout", "Closeout", "The final narrative documents delivery completion, community training, complaint resolution, and preparedness gains before seasonal rains.", ["3,690 households reached", "52 local focal points trained", "97% complaint closure rate"], ["Archive beneficiary lists", "Share commune preparedness checklist", "Prepare lessons learned note"], "Future shelter work should lock supplier agreements earlier."),
            ("Final Financial Closure", "Financial closure", "Final financial closure confirms budget utilization, procurement records, and remaining variance explanation.", ["Budget confirmed at USD 950,000", "Final burn rate: 98%", "Variance: savings from local transport pooling"], ["Close procurement files", "Submit final financial report", "Confirm asset handover records"], "Late invoices could delay donor closure if not filed with proof of delivery."),
        ],
    },
    {
        "folder": "test_case_02_mobile_health_south_sudan",
        "title": "Mobile Health Access Corridors",
        "sector": "Health",
        "donor": "USAID/BHA",
        "location": "Unity and Jonglei States, South Sudan",
        "budget": 2800000,
        "duration": 12,
        "beneficiaries": "126,000 people targeted through mobile consultations, referrals, and health promotion",
        "goal": "Expand mobile primary health care access for conflict-affected communities along hard-to-reach river and road corridors.",
        "proposal": "The proposal establishes mobile clinic teams, referral pathways, medicine stock buffers, and county-level coordination for rotating outreach sites.",
        "updates": [
            ("Inception Route Mapping Update", "Inception", "County health authorities validated outreach corridors and referral focal points for the first clinic rotations.", ["3 mobile teams activated", "6 outreach sites mapped", "4 referral focal points appointed"], ["Confirm weekly rotation calendars", "Stock first-line medicines", "Align referral tracking with county health offices"], "Seasonal river levels may disrupt two planned outreach routes."),
            ("First Service Delivery Update", "Implementation", "Mobile teams began service delivery and identified higher-than-forecast respiratory infection and malaria caseloads.", ["11,420 consultations delivered", "312 referrals completed", "Malaria test stock at 23 days remaining"], ["Revise stock buffer levels", "Add referral transport tracking", "Request revised consumption forecast"], "Stockout risk is medium unless replenishment is advanced by three weeks."),
            ("Quarterly Health Outcomes Update", "Quarter 1", "Quarterly monitoring shows strong consultation uptake and improved referral completion, with transport costs above plan.", ["28,900 consultations delivered", "76% referral completion", "Transport costs 12% above plan"], ["Update transport forecast", "Review referral delays", "Prepare donor variance note"], "Fuel availability could affect outreach frequency in remote sites."),
            ("Midterm Corrective Action Update", "Midterm", "The midterm review shifted clinic rotations toward sites with lower health-facility access and updated medicine planning.", ["61,000 people reached", "8 outreach sites active", "Stockout days reduced to zero"], ["Approve revised route matrix", "Rebalance medicine kits", "Train two additional referral assistants"], "Security alerts could temporarily suspend two corridors."),
            ("Final Narrative Closeout", "Closeout", "The final report documents service delivery, referral completion, health promotion, and county handover actions.", ["124,600 consultations delivered", "1,880 referrals completed", "92% client satisfaction"], ["Transfer referral tracker templates", "Archive clinical stock reports", "Hold county closeout meetings"], "Follow-on support is needed for continued referral transport."),
            ("Final Financial Closure", "Financial closure", "Final financial closure confirms medicine, staffing, transport, and partner-support expenditures.", ["Budget confirmed at USD 2,800,000", "Final burn rate: 99%", "Transport variance absorbed through approved realignment"], ["Submit final financial report", "Close medicine procurement files", "Document approved realignment"], "Final audit should pay attention to transport vouchers and medicine stock cards."),
        ],
    },
    {
        "folder": "test_case_03_cash_somalia",
        "title": "Cash Dignity Recovery Window",
        "sector": "Cash Assistance",
        "donor": "FCDO",
        "location": "Baidoa, Burhakaba, and Hudur Districts, Somalia",
        "budget": 4200000,
        "duration": 12,
        "beneficiaries": "52,000 people receiving multipurpose cash assistance and referral support",
        "goal": "Provide rapid, accountable multipurpose cash assistance while strengthening market and protection monitoring.",
        "proposal": "The proposal covers community-based targeting, payment-provider controls, market monitoring, protection referrals, and complaints handling for drought-affected households.",
        "updates": [
            ("Inception Targeting Update", "Inception", "Community targeting committees were oriented and initial household registration began with protection safeguards.", ["8,420 households registered", "3.2% duplicate records removed", "22 helpdesk staff trained"], ["Finalize payment list", "Publish complaints channels", "Confirm payment-provider readiness"], "Identity document gaps may delay enrollment for female-headed households."),
            ("First Transfer Update", "Implementation", "The first transfer cycle showed strong payment redemption and stable staple-food market availability.", ["96% payment redemption", "88% recipients reported respectful treatment", "7 markets monitored weekly"], ["Continue price monitoring", "Resolve SIM replacement cases", "Track protection referrals"], "Localized market price spikes may reduce transfer purchasing power."),
            ("Quarterly Accountability Update", "Quarter 1", "Quarterly accountability review confirmed complaint resolution performance and identified attempted list manipulation.", ["117 complaints received", "104 complaints closed", "1 list-manipulation attempt blocked"], ["Strengthen verifier rotation", "Repeat community messaging", "Document the blocked case for audit trail"], "Local pressure on targeting committees remains medium."),
            ("Midterm Transfer Value Review", "Midterm", "The midterm review recommended maintaining transfer value while expanding market monitoring in two districts.", ["27,800 people reached", "Cash-out fee complaints reduced by 42%", "9 markets monitored weekly"], ["Maintain transfer value", "Add two market monitors", "Review price basket monthly"], "Food-price volatility may require donor discussion if prices rise further."),
            ("Final Narrative Closeout", "Closeout", "The final narrative documents completed transfer cycles, complaint resolution, market monitoring, and protection referrals.", ["51,600 people reached", "98% final redemption", "95% complaints closed"], ["Archive payment lists", "Share market-monitoring dataset", "Complete protection referral handover"], "Data protection closure must confirm secure file retention."),
            ("Final Financial Closure", "Financial closure", "Final financial report confirms cash transfer value, payment-provider fees, monitoring costs, and audit trail completeness.", ["Budget confirmed at USD 4,200,000", "Final burn rate: 97%", "Payment-provider fees within approved ceiling"], ["Submit final financial report", "Reconcile payment-provider invoice", "Archive audit trail"], "Payment reconciliation must match final beneficiary list exactly."),
        ],
    },
    {
        "folder": "test_case_04_cholera_drc",
        "title": "Cholera Response and WASH Restoration",
        "sector": "Health and WASH",
        "donor": "UNICEF",
        "location": "North Kivu and South Kivu Provinces, Democratic Republic of the Congo",
        "budget": 1800000,
        "duration": 12,
        "beneficiaries": "95,000 people in high-risk health zones and displacement sites",
        "goal": "Reduce cholera transmission through rapid case-area response, WASH restoration, hygiene promotion, and surveillance support.",
        "proposal": "The proposal combines rapid WASH teams, water-point chlorination, surveillance coordination, hygiene promotion, and maintenance handover.",
        "updates": [
            ("Inception Rapid Activation Update", "Inception", "The response activated mobile WASH teams, confirmed health-zone coordination, and prioritized case areas.", ["12 case-area response teams activated", "18 water points chlorinated", "44 hygiene promoters deployed"], ["Maintain daily case mapping", "Pre-position chlorine stocks", "Coordinate referral messaging with health zones"], "Insecurity may constrain response access to two health areas."),
            ("Laboratory Surveillance Update", "Implementation", "Surveillance data showed case clustering around unprotected water sources and delayed household treatment practices.", ["61 water samples tested", "19 samples above risk threshold", "7 health zones reporting daily"], ["Expand water quality monitoring", "Target hygiene promotion near contaminated sources", "Update case-area trigger thresholds"], "Delayed sample transport could slow confirmation in remote zones."),
            ("Quarterly UNICEF Field Visit Update", "Quarter 1", "The donor field visit confirmed rapid mobilization and requested stronger documentation of maintenance responsibilities.", ["5 sites visited", "3 corrective actions agreed", "2 local mechanics assigned"], ["Update maintenance responsibility matrix", "Add photos to site files", "Review corrective actions in two weeks"], "Maintenance ownership gaps could reduce durability of restored water points."),
            ("Midterm Budget Realignment Update", "Midterm", "The project requested minor realignment from training savings to chlorine transport and water-quality supplies.", ["Budget confirmed at USD 1,800,000", "Realignment request: 6% of total budget", "No change to project duration"], ["Submit budget realignment note", "Track transport cost variance", "Confirm donor no-objection"], "Transport costs may continue rising if access routes deteriorate."),
            ("Final Narrative Closeout", "Closeout", "The final narrative records case-area response coverage, water quality improvements, hygiene promotion, and maintenance handover.", ["92,400 people reached", "73 water points treated or rehabilitated", "11 health zones supported"], ["Archive water-quality records", "Complete local mechanic handover", "Submit final narrative report"], "Surveillance capacity should remain supported after project closure."),
            ("Final Financial Closure", "Financial closure", "Final financial closure explains chlorine, transport, water-point repair, and hygiene-promotion spending.", ["Budget confirmed at USD 1,800,000", "Final burn rate: 98%", "Realignment approved and documented"], ["Submit final financial report", "Close transport vouchers", "Archive procurement files"], "Transport receipts require careful audit packaging."),
        ],
    },
    {
        "folder": "test_case_05_education_syria",
        "title": "Learning Continuity in Crisis Districts",
        "sector": "Education",
        "donor": "Education Cannot Wait",
        "location": "Aleppo and Idlib Governorates, Syria",
        "budget": 3100000,
        "duration": 12,
        "beneficiaries": "42,000 children and 1,200 teachers supported through learning continuity activities",
        "goal": "Restore safe learning access, remedial education, and psychosocial support for crisis-affected children and teachers.",
        "proposal": "The proposal covers rehabilitation of damaged learning spaces, teacher training, attendance monitoring, psychosocial support, and safeguarding referral pathways.",
        "updates": [
            ("Inception Learning Space Assessment", "Inception", "Initial rehabilitation planning began in damaged learning spaces with protection checks and school committee oversight.", ["38 learning spaces assessed", "14 rehabilitation work orders issued", "280 teachers mapped"], ["Prioritize winterization repairs", "Confirm safe access routes", "Coordinate school-level protection referrals"], "Winter conditions could delay rehabilitation in remote sites."),
            ("Teacher Training Update", "Implementation", "Teacher training began with remedial learning methods, classroom safety, and psychosocial support modules.", ["312 teachers trained", "68% female teacher participation", "18,400 learners reached by attendance tracking"], ["Add coaching visits", "Monitor attendance gaps by gender", "Integrate feedback from school committees"], "Teacher turnover may reduce training retention."),
            ("Quarterly Attendance and Safeguarding Update", "Quarter 1", "Quarterly monitoring identified attendance gains and confirmed safeguarding referral maps for priority districts.", ["24,700 learners recorded in attendance tracking", "46 safeguarding focal points oriented", "16 school committees active"], ["Review gender attendance gaps", "Update referral map", "Plan remedial learning assessment"], "Referral service availability varies across districts."),
            ("Midterm Remedial Learning Review", "Midterm", "Midterm review adjusted remedial learning groups and added coaching support for teachers with large mixed-level classes.", ["31,200 learners reached", "540 teachers trained or coached", "72% attendance consistency in sampled sites"], ["Revise remedial group placement", "Schedule coaching visits", "Update winterization plan"], "Large class sizes may reduce quality without coaching support."),
            ("Final Narrative Closeout", "Closeout", "The final narrative documents rehabilitated learning spaces, teacher training, learner reach, safeguarding referrals, and lessons learned.", ["41,800 learners reached", "1,170 teachers supported", "36 learning spaces rehabilitated"], ["Submit final narrative report", "Transfer referral map to school committees", "Archive attendance records"], "Future programming should plan teacher retention support earlier."),
            ("Final Financial Closure", "Financial closure", "Final financial closure confirms rehabilitation, teacher training, learning material, and partner-support costs.", ["Budget confirmed at USD 3,100,000", "Final burn rate: 96%", "Training savings reallocated to learning materials"], ["Submit final financial report", "Close rehabilitation invoices", "Archive partner liquidation files"], "Rehabilitation invoices need complete before-after photo documentation."),
        ],
    },
]


def money(value):
    if value is None:
        return ""
    return f"USD {value:,.0f}"


def slug(value):
    return (
        value.lower()
        .replace("&", "and")
        .replace("/", "-")
        .replace(",", "")
        .replace(":", "")
        .replace("(", "")
        .replace(")", "")
        .replace("'", "")
        .replace(" ", "_")
        .replace("__", "_")
    )


def set_cell(cell, label, value):
    cell.text = ""
    paragraph = cell.paragraphs[0]
    label_run = paragraph.add_run(f"{label}: ")
    label_run.bold = True
    paragraph.add_run(value if value else "MISSING")


def add_title(doc, title, subtitle):
    title_para = doc.add_paragraph()
    title_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title_run = title_para.add_run(title)
    title_run.bold = True
    title_run.font.size = Pt(17)
    title_run.font.color.rgb = RGBColor(31, 68, 59)

    subtitle_para = doc.add_paragraph()
    subtitle_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle_run = subtitle_para.add_run(subtitle)
    subtitle_run.font.size = Pt(9)
    subtitle_run.font.color.rgb = RGBColor(93, 105, 100)


def add_bullets(doc, items):
    for item in items:
        doc.add_paragraph(item, style="List Bullet")


def configure_doc(doc):
    section = doc.sections[0]
    section.top_margin = Inches(0.52)
    section.bottom_margin = Inches(0.52)
    section.left_margin = Inches(0.62)
    section.right_margin = Inches(0.62)
    doc.styles["Normal"].font.name = "Arial"
    doc.styles["Normal"].font.size = Pt(8.3)


def build_document(path, case, upload_step, update=None):
    doc = Document()
    configure_doc(doc)

    is_proposal = update is None
    stage = "Proposal" if is_proposal else update[1]
    update_title = case["title"] if is_proposal else f"{case['title']} - {update[0]}"
    subtitle = "01 project proposal - add new project" if is_proposal else f"{upload_step:02d} project update - {stage}"
    add_title(doc, update_title, subtitle)

    summary = case["proposal"] if is_proposal else update[2]
    metrics = [
        f"Budget: {money(case['budget'])}",
        f"Duration: {case['duration']} months",
        f"Beneficiaries: {case['beneficiaries']}",
    ] if is_proposal else update[3]
    actions = [
        "Approve project setup in the dashboard.",
        "Create the dedicated project folder for source documents.",
        "Begin inception planning and reporting schedule setup.",
    ] if is_proposal else update[4]
    risk = "Startup assumptions may change after inception verification." if is_proposal else update[5]

    doc.add_heading("Dashboard Extraction Summary", level=1)
    table = doc.add_table(rows=6, cols=2)
    table.style = "Table Grid"
    set_cell(table.rows[0].cells[0], "Action", "Add new project" if is_proposal else "Update existing project")
    set_cell(table.rows[0].cells[1], "Lifecycle stage", stage)
    set_cell(table.rows[1].cells[0], "Project title", case["title"])
    set_cell(table.rows[1].cells[1], "Document type", "Project proposal" if is_proposal else "Project update")
    set_cell(table.rows[2].cells[0], "Sector", case["sector"])
    set_cell(table.rows[2].cells[1], "Donor", case["donor"])
    set_cell(table.rows[3].cells[0], "Location", case["location"])
    set_cell(table.rows[3].cells[1], "Beneficiaries", case["beneficiaries"])
    set_cell(table.rows[4].cells[0], "Budget", money(case["budget"]))
    set_cell(table.rows[4].cells[1], "Duration", f"{case['duration']} months")
    set_cell(table.rows[5].cells[0], "Upload sequence", f"Step {upload_step} of 7")
    set_cell(table.rows[5].cells[1], "Expected result", "Accepted - update dashboard and save file")

    doc.add_heading("Goal and Objective", level=1)
    doc.add_paragraph(f"Goal: {case['goal']}")

    doc.add_heading("Narrative", level=1)
    doc.add_paragraph(summary)

    doc.add_heading("Key Figures", level=1)
    add_bullets(doc, metrics)

    doc.add_heading("Activities and Next Actions", level=1)
    add_bullets(doc, actions)

    doc.add_heading("Risk and Mitigation", level=1)
    risk_table = doc.add_table(rows=2, cols=3)
    risk_table.style = "Table Grid"
    for index, header in enumerate(["Risk", "Rating", "Mitigation"]):
        run = risk_table.rows[0].cells[index].paragraphs[0].add_run(header)
        run.bold = True
    risk_table.rows[1].cells[0].text = risk
    risk_table.rows[1].cells[1].text = "Medium"
    risk_table.rows[1].cells[2].text = "Track this item through the intake record, project update history, and next management review."

    doc.save(path)


def write_guide():
    lines = [
        "# Manager Start-to-Finish Project Test Cases",
        "",
        "Use these five test cases to show a complete project journey: proposal upload, project creation, startup, implementation, midterm, final narrative, and final financial closure.",
        "",
        "General flow for each case:",
        "",
        "1. Click `Add project`.",
        "2. Upload `01_project_proposal_...docx` and leave `Project title override` blank.",
        "3. Wait for processing to finish and the intake to show `Updated` with a brief summary.",
        "4. Select the newly created project.",
        "5. Open the `Documents` tab.",
        "6. Upload files `02` through `07` in order as project updates.",
        "7. After each upload, show the saved local path, the brief update summary, and the document register update.",
        "",
        "The local demo saves each uploaded file under `storage/project-files/<project-folder>/`.",
        "",
    ]

    for index, case in enumerate(PROJECTS, start=1):
        lines.extend(
            [
                f"## Test Case {index}: {case['title']}",
                "",
                f"- Sector: {case['sector']}",
                f"- Donor: {case['donor']}",
                f"- Location: {case['location']}",
                f"- Budget: {money(case['budget'])}",
                f"- Duration: {case['duration']} months",
                "",
                "Start-to-finish upload order:",
                "",
                f"1. `{case['folder']}/01_project_proposal_{slug(case['title'])}.docx`",
            ]
        )
        for update_index, update in enumerate(case["updates"], start=2):
            file_name = f"{update_index:02d}_{slug(update[1])}_{slug(update[0])}.docx"
            lines.append(f"{update_index}. `{case['folder']}/{file_name}`")
        lines.append("")

    (OUT_DIR / "MANAGER_TEST_CASES.md").write_text("\n".join(lines), encoding="utf-8")


def main():
    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    for case in PROJECTS:
        case_dir = OUT_DIR / case["folder"]
        case_dir.mkdir(parents=True, exist_ok=True)
        build_document(
            case_dir / f"01_project_proposal_{slug(case['title'])}.docx",
            case,
            1,
        )
        for update_index, update in enumerate(case["updates"], start=2):
            build_document(
                case_dir / f"{update_index:02d}_{slug(update[1])}_{slug(update[0])}.docx",
                case,
                update_index,
                update,
            )

    write_guide()


if __name__ == "__main__":
    main()
