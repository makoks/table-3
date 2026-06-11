import type { Project, ReportingTemplate } from "./types";

const proposalSource = "adpc_demo_ten_donor_project_proposals.docx.pdf";
const humanitarianPortfolioSource = "Humanitarian_Project_Proposal_Portfolio.docx";
const templateSource = "Humanitarian_Donor_Reporting_Templates.docx.pdf";

const standardReports = (projectId: string) => [
  {
    id: `${projectId}-monthly-1`,
    type: "Monthly Situation Report",
    dueDate: "2026-08-31",
    status: "Due soon" as const,
    templateId: "tpl-monthly-sitrep"
  },
  {
    id: `${projectId}-quarterly-1`,
    type: "Quarterly Donor Progress Report",
    dueDate: "2026-09-30",
    status: "Upcoming" as const,
    templateId: "tpl-quarterly-progress"
  },
  {
    id: `${projectId}-closeout-1`,
    type: "Final Project Closeout Report",
    dueDate: "2029-06-30",
    status: "Upcoming" as const,
    templateId: "tpl-final-closeout"
  }
];

const proposalDoc = (projectId: string, summary: string) => [
  {
    id: `${projectId}-proposal-doc`,
    type: "Grant agreement / proposal concept",
    name: proposalSource,
    uploadedAt: "2026-06-01",
    status: "Extracted" as const,
    summary
  }
];

const humanitarianReports = (projectId: string) => [
  {
    id: `${projectId}-monthly-1`,
    type: "Monthly Situation Report",
    dueDate: "2026-08-31",
    status: "Due soon" as const,
    templateId: "tpl-monthly-sitrep"
  },
  {
    id: `${projectId}-quarterly-1`,
    type: "Quarterly Donor Progress Report",
    dueDate: "2026-09-30",
    status: "Upcoming" as const,
    templateId: "tpl-quarterly-progress"
  },
  {
    id: `${projectId}-closeout-1`,
    type: "Final Project Closeout Report",
    dueDate: "2027-06-30",
    status: "Upcoming" as const,
    templateId: "tpl-final-closeout"
  }
];

const humanitarianProposalDoc = (projectId: string, summary: string) => [
  {
    id: `${projectId}-humanitarian-proposal-doc`,
    type: "Humanitarian project proposal",
    name: humanitarianPortfolioSource,
    uploadedAt: "2026-06-11",
    status: "Extracted" as const,
    summary
  }
];

export const projects: Project[] = [
  {
    id: "regional-early-warning",
    code: "ADPC-P001",
    title: "Regional Multi-Hazard Early Warning for Last-Mile Action",
    concept: "Strengthen people-centered warning services that translate forecasts into practical local action.",
    sector: "Early warning and preparedness",
    manager: "Amina Rahman",
    managerSource: "Demo placeholder",
    donorFit: "Climate adaptation funder / bilateral resilience window",
    funder: "Climate adaptation funder",
    status: "Concept",
    countries: ["Bangladesh", "Nepal", "Pakistan", "Sri Lanka"],
    durationMonths: 36,
    startDate: "2026-07-01",
    endDate: "2029-06-30",
    budget: 4850000,
    currency: "USD",
    beneficiaries: "2.1 million people in high-risk riverine, coastal, and mountain districts",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Reduce avoidable disaster losses by improving end-to-end multi-hazard early warning systems and last-mile preparedness in selected high-risk districts.",
    components: [
      "Risk-informed warning protocols and standard operating procedures",
      "District simulation exercises and after-action reviews",
      "Accessible warning products in local languages",
      "Regional learning exchanges for warning-to-action systems"
    ],
    risks: [
      {
        label: "Low institutional uptake",
        rating: "Medium",
        mitigation: "Secure formal agency nomination and embed protocols in existing DRR plans."
      },
      {
        label: "Warning fatigue",
        rating: "Medium",
        mitigation: "Use impact-based thresholds and test messages with communities before rollout."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("regional-early-warning", "Extracted title, countries, duration, budget, donor fit, beneficiaries, objectives, components, and risks."),
    reports: standardReports("regional-early-warning")
  },
  {
    id: "urban-planning-secondary-cities",
    code: "ADPC-P002",
    title: "Climate-Resilient Urban Planning in Secondary Cities",
    concept: "Help fast-growing secondary cities integrate risk evidence into investment, land-use, and service planning.",
    sector: "Urban resilience",
    manager: "Krit Arunrat",
    managerSource: "Demo placeholder",
    donorFit: "Urban resilience foundation / multilateral city program",
    funder: "Urban resilience foundation",
    status: "Pipeline",
    countries: ["Cambodia", "Lao PDR", "Thailand", "Viet Nam"],
    durationMonths: 42,
    startDate: "2026-08-01",
    endDate: "2030-01-31",
    budget: 5600000,
    currency: "USD",
    beneficiaries: "Municipal governments and 1.4 million residents in twelve secondary cities",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Improve urban resilience by embedding climate and disaster risk considerations into city planning, investment pipelines, and municipal service delivery.",
    components: [
      "City risk diagnostics covering flooding, heat stress, drainage, and critical facilities",
      "Technical clinics for municipal engineers, planners, finance teams, and elected officials",
      "Participatory neighborhood resilience planning",
      "Investment concept notes for drainage, shelter, cooling, nature-based solutions, and resilient public services"
    ],
    risks: [
      {
        label: "Political turnover",
        rating: "Medium",
        mitigation: "Engage technical departments and establish city working groups."
      },
      {
        label: "Limited municipal data",
        rating: "Medium",
        mitigation: "Use rapid risk-screening templates and open geospatial sources."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("urban-planning-secondary-cities", "Extracted title, geographic focus, duration, budget, donor fit, beneficiary statement, components, and risks."),
    reports: standardReports("urban-planning-secondary-cities")
  },
  {
    id: "anticipatory-action-floods",
    code: "ADPC-P003",
    title: "Forecast-Based Financing and Anticipatory Action for Floods",
    concept: "Pre-position triggers, funds, and local action plans before floods become disasters.",
    sector: "Anticipatory action",
    manager: "Maya Shrestha",
    managerSource: "Demo placeholder",
    donorFit: "Humanitarian innovation donor / pooled anticipatory action fund",
    funder: "Humanitarian innovation donor",
    status: "Concept",
    countries: ["Bangladesh", "Myanmar", "Nepal"],
    durationMonths: 30,
    startDate: "2026-09-01",
    endDate: "2029-02-28",
    budget: 3950000,
    currency: "USD",
    beneficiaries: "900,000 people in flood-prone river basins and delta communities",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Reduce flood impacts by enabling local governments and humanitarian partners to act before flood peaks through agreed triggers and pre-arranged financing.",
    components: [
      "Trigger design workshops with hydrological services and disaster management agencies",
      "Pre-positioned action packages for evacuation, livestock, cash readiness, water safety, and shelter",
      "Small-scale anticipatory action pilots during monsoon seasons",
      "Operational learning products for national scale-up and donor financing decisions"
    ],
    risks: [
      {
        label: "False alarms or missed events",
        rating: "Medium",
        mitigation: "Use probabilistic thresholds and document decisions transparently."
      },
      {
        label: "Delayed fund release",
        rating: "Medium",
        mitigation: "Pre-agree release authority and simplified documentation."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("anticipatory-action-floods", "Extracted flood anticipatory action concept, budget, duration, countries, primary beneficiaries, and risk controls."),
    reports: standardReports("anticipatory-action-floods")
  },
  {
    id: "safe-schools-health-facilities",
    code: "ADPC-P004",
    title: "Safe Schools and Resilient Health Facilities Initiative",
    concept: "Reduce disaster disruption by strengthening critical public facilities and institutional preparedness.",
    sector: "Critical facilities",
    manager: "Rinchen Dorji",
    managerSource: "Demo placeholder",
    donorFit: "Education and health resilience donor / development bank grant",
    funder: "Development bank grant",
    status: "Inception",
    countries: ["Bhutan", "India", "Nepal", "Pakistan"],
    durationMonths: 48,
    startDate: "2026-10-01",
    endDate: "2030-09-30",
    budget: 6200000,
    currency: "USD",
    beneficiaries: "3,000 schools, 350 health facilities, and approximately 2.8 million service users",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Protect education and health service continuity by improving risk-informed facility safety and preparedness systems.",
    components: [
      "Rapid visual screening and facility-level risk classification",
      "Training for administrators, managers, engineers, teachers, nurses, and maintenance staff",
      "Facility safety plans, evacuation routes, non-structural mitigation, and continuity procedures",
      "Policy briefs and investment packages for ministries and finance partners"
    ],
    risks: [
      {
        label: "Expectations for full retrofitting exceed grant scope",
        rating: "Medium",
        mitigation: "Clarify that the project prepares prioritized packages and funds modest non-structural works."
      },
      {
        label: "Maintenance lapses",
        rating: "Medium",
        mitigation: "Embed responsibilities in facility management plans."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("safe-schools-health-facilities", "Extracted critical facility safety concept, countries, duration, budget, beneficiaries, objective, components, and risks."),
    reports: standardReports("safe-schools-health-facilities")
  },
  {
    id: "nature-based-flood-drought",
    code: "ADPC-P005",
    title: "Community-Led Nature-Based Flood and Drought Resilience",
    concept: "Combine local knowledge, watershed management, and inclusive DRR planning for climate-exposed communities.",
    sector: "Nature-based resilience",
    manager: "Siti Lestari",
    managerSource: "Demo placeholder",
    donorFit: "Climate adaptation and biodiversity donor",
    funder: "Climate adaptation and biodiversity donor",
    status: "Pipeline",
    countries: ["Indonesia", "Philippines", "Timor-Leste"],
    durationMonths: 36,
    startDate: "2026-07-15",
    endDate: "2029-07-14",
    budget: 4300000,
    currency: "USD",
    beneficiaries: "650,000 people in coastal, upland, and drought-prone communities",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Strengthen community resilience through locally led, technically sound nature-based disaster risk reduction measures.",
    components: [
      "Participatory risk and ecosystem assessments",
      "Community micro-projects including mangroves, contour planting, retention ponds, and slope stabilization",
      "Local maintenance agreements with village committees, women's groups, and local governments",
      "Policy learning on financing nature-based DRR through local development funds"
    ],
    risks: [
      {
        label: "Micro-projects selected for visibility rather than risk reduction",
        rating: "Medium",
        mitigation: "Use transparent technical screening and community validation."
      },
      {
        label: "Maintenance weakens after project close",
        rating: "Medium",
        mitigation: "Require maintenance plans and local budget linkage before final payment."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("nature-based-flood-drought", "Extracted nature-based resilience concept, country list, budget, duration, beneficiaries, components, and sustainability risks."),
    reports: standardReports("nature-based-flood-drought")
  },
  {
    id: "public-health-heatwave",
    code: "ADPC-P006",
    title: "Public Health Emergency Preparedness and Heatwave Response",
    concept: "Link disaster management and health systems to prepare for heatwaves, disease outbreaks, and compound emergencies.",
    sector: "Climate and health",
    manager: "Linh Nguyen",
    managerSource: "Demo placeholder",
    donorFit: "Global health security donor / climate-health fund",
    funder: "Global health security donor",
    status: "Implementation",
    countries: ["Bangladesh", "Cambodia", "Thailand", "Viet Nam"],
    durationMonths: 36,
    startDate: "2026-08-15",
    endDate: "2029-08-14",
    budget: 4750000,
    currency: "USD",
    beneficiaries: "Public health and disaster management systems serving 5 million people",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Improve national and local readiness for climate-sensitive public health emergencies and compound disaster-health events.",
    components: [
      "Joint emergency preparedness reviews across health and disaster management agencies",
      "Heat-health action plans for cities and districts",
      "Simulation exercises for compound events",
      "Training on public health emergency risk communication and community engagement"
    ],
    risks: [
      {
        label: "Institutional silos",
        rating: "Medium",
        mitigation: "Create joint steering groups and simulation-based accountability."
      },
      {
        label: "Public messaging confusion",
        rating: "Medium",
        mitigation: "Pre-test messages and align spokesperson protocols."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("public-health-heatwave", "Extracted climate-health concept, duration, budget, countries, public health beneficiaries, components, and coordination risks."),
    reports: standardReports("public-health-heatwave")
  },
  {
    id: "climate-services-agriculture",
    code: "ADPC-P007",
    title: "Climate Services for Resilient Agriculture and Smallholder Livelihoods",
    concept: "Make seasonal, sub-seasonal, and local advisories usable for farmers, extension workers, and rural finance actors.",
    sector: "Agriculture climate services",
    manager: "Nabin Gurung",
    managerSource: "Demo placeholder",
    donorFit: "Food security and climate adaptation donor",
    funder: "Food security and climate adaptation donor",
    status: "Pipeline",
    countries: ["Bangladesh", "Lao PDR", "Myanmar", "Nepal"],
    durationMonths: 40,
    startDate: "2026-09-15",
    endDate: "2030-01-14",
    budget: 5100000,
    currency: "USD",
    beneficiaries: "1.2 million smallholder farmers and 4,000 extension actors",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Increase smallholder resilience by improving access to actionable climate services and risk-informed livelihood decisions.",
    components: [
      "Participatory climate service design labs",
      "Seasonal and sub-seasonal advisory products",
      "Training of extension workers and local service providers",
      "Partnerships with rural finance and insurance actors"
    ],
    risks: [
      {
        label: "Advisories not trusted",
        rating: "Medium",
        mitigation: "Co-produce with farmers and incorporate feedback loops."
      },
      {
        label: "Digital divide",
        rating: "Medium",
        mitigation: "Use mixed delivery channels: extension workers, radio, SMS, producer groups."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("climate-services-agriculture", "Extracted agriculture climate services concept, countries, budget, duration, target groups, components, and advisory risks."),
    reports: standardReports("climate-services-agriculture")
  },
  {
    id: "inclusive-drr-governance",
    code: "ADPC-P008",
    title: "Inclusive Disaster Risk Governance and Local DRR Financing",
    concept: "Help national and local institutions move from DRR policy commitments to budgeted, inclusive action.",
    sector: "Governance and DRR finance",
    manager: "Sokha Vann",
    managerSource: "Demo placeholder",
    donorFit: "Governance, inclusion, and resilience donor",
    funder: "Governance and resilience donor",
    status: "Concept",
    countries: ["Bangladesh", "Cambodia", "Philippines", "Sri Lanka"],
    durationMonths: 36,
    startDate: "2026-10-15",
    endDate: "2029-10-14",
    budget: 4050000,
    currency: "USD",
    beneficiaries: "National agencies, 80 local governments, and civil society networks representing vulnerable groups",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Improve inclusive DRR governance by strengthening local planning, financing, and accountability systems.",
    components: [
      "Local DRR planning clinics using risk data, Sendai priorities, and inclusion standards",
      "Budget tagging and local financing guidance",
      "Civil society participation grants",
      "National policy dialogue on local DRR finance and inclusive governance indicators"
    ],
    risks: [
      {
        label: "Local plans remain unfunded",
        rating: "Medium",
        mitigation: "Tie planning support to budget tagging and resource mobilization."
      },
      {
        label: "Tokenistic participation",
        rating: "Medium",
        mitigation: "Fund civil society monitoring and require documented response from authorities."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("inclusive-drr-governance", "Extracted governance and DRR financing concept, country coverage, budget, beneficiary institutions, components, and risks."),
    reports: standardReports("inclusive-drr-governance")
  },
  {
    id: "digital-risk-sendai",
    code: "ADPC-P009",
    title: "Digital Risk Information Platform and Sendai Monitoring Support",
    concept: "Improve open, interoperable disaster loss, exposure, and risk data for policy and investment decisions.",
    sector: "Risk data and Sendai monitoring",
    manager: "Priya Menon",
    managerSource: "Demo placeholder",
    donorFit: "Digital public goods / DRR data donor",
    funder: "Digital public goods donor",
    status: "Pipeline",
    countries: ["Regional Asia-Pacific"],
    durationMonths: 30,
    startDate: "2026-11-01",
    endDate: "2029-04-30",
    budget: 3700000,
    currency: "USD",
    beneficiaries: "National DRR agencies, statistics offices, planning ministries, and research partners",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Improve disaster risk governance through interoperable data systems and stronger Sendai monitoring capacity.",
    components: [
      "Data ecosystem diagnostics",
      "Configurable risk information platform modules using open standards",
      "Training for data stewards on quality assurance, metadata, ethics, privacy, and visualization",
      "Use-case pilots for DRR planning, investment screening, and Sendai reporting"
    ],
    risks: [
      {
        label: "Systems duplicate existing platforms",
        rating: "Medium",
        mitigation: "Prioritize interoperability and government-owned workflows."
      },
      {
        label: "Data privacy or sensitivity concerns",
        rating: "Medium",
        mitigation: "Apply data-sharing protocols and privacy-by-design principles."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("digital-risk-sendai", "Extracted digital risk information concept, regional focus, budget, duration, target agencies, components, and data risks."),
    reports: standardReports("digital-risk-sendai")
  },
  {
    id: "resilient-smes-supply-chains",
    code: "ADPC-P010",
    title: "Resilient SMEs and Climate-Smart Supply Chains",
    concept: "Enable small businesses and supply-chain actors to prepare, continue operations, and recover faster from shocks.",
    sector: "SME resilience",
    manager: "Carlos Santos",
    managerSource: "Demo placeholder",
    donorFit: "Private-sector resilience donor / economic recovery window",
    funder: "Private-sector resilience donor",
    status: "Closing",
    countries: ["Indonesia", "Philippines", "Thailand", "Viet Nam"],
    durationMonths: 32,
    startDate: "2026-11-15",
    endDate: "2029-07-14",
    budget: 3850000,
    currency: "USD",
    beneficiaries: "8,000 SMEs, chambers of commerce, and local economic development agencies",
    proposalStatus: "Demo concept note for adaptation; not an official submission",
    objective: "Strengthen economic resilience by improving SME preparedness, continuity planning, and climate-smart supply-chain practices.",
    components: [
      "SME risk diagnostic toolkits adapted for local business sectors",
      "Training-of-trainers program for chambers and business associations",
      "Continuity planning clinics and simulation exercises",
      "Partnerships with insurers, banks, and fintech providers"
    ],
    risks: [
      {
        label: "Low SME participation",
        rating: "Medium",
        mitigation: "Work through trusted associations and keep tools short and practical."
      },
      {
        label: "Continuity plans not maintained",
        rating: "Medium",
        mitigation: "Create annual review prompts and association-based follow-up services."
      }
    ],
    sourceDocument: proposalSource,
    documents: proposalDoc("resilient-smes-supply-chains", "Extracted SME resilience concept, country coverage, budget, duration, beneficiaries, components, and participation risks."),
    reports: standardReports("resilient-smes-supply-chains")
  },
  {
    id: "clean-water-recovery",
    code: "ADPC-P011",
    title: "Clean Water for Recovery",
    concept: "Address urgent WASH recovery needs in Northern Mozambique through service delivery, community engagement, capacity strengthening, and monitoring.",
    sector: "WASH",
    manager: "Grace Ndlovu",
    managerSource: "Demo placeholder",
    donorFit: "ECHO humanitarian assistance",
    funder: "ECHO",
    status: "Implementation",
    countries: ["Mozambique"],
    durationMonths: 12,
    startDate: "2026-07-01",
    endDate: "2027-06-30",
    budget: 1250000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure supplies and deliver clean water recovery services",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Context and access constraints",
        rating: "Medium",
        mitigation: "Use quarterly implementation updates to revise field plans, logistics routes, and stakeholder coordination."
      },
      {
        label: "Monitoring evidence gaps",
        rating: "Medium",
        mitigation: "Maintain monthly monitoring, beneficiary feedback mechanisms, and a final evaluation."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("clean-water-recovery", "Extracted location, sector, donor, budget, duration, executive summary, deliverables, beneficiary range, and budget split."),
    reports: humanitarianReports("clean-water-recovery")
  },
  {
    id: "health-access-on-wheels",
    code: "ADPC-P012",
    title: "Health Access on Wheels",
    concept: "Expand mobile health access in South Sudan through direct service delivery, community engagement, capacity strengthening, and monitoring.",
    sector: "Health",
    manager: "Bol Deng",
    managerSource: "Demo placeholder",
    donorFit: "USAID/BHA humanitarian health response",
    funder: "USAID/BHA",
    status: "Pipeline",
    countries: ["South Sudan"],
    durationMonths: 12,
    startDate: "2026-08-01",
    endDate: "2027-07-31",
    budget: 2800000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure supplies and operate mobile health delivery activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Service continuity constraints",
        rating: "Medium",
        mitigation: "Update implementation plans quarterly and track service coverage through monthly situation reports."
      },
      {
        label: "Community accountability gaps",
        rating: "Medium",
        mitigation: "Use beneficiary feedback mechanisms and quarterly reviews to adjust outreach."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("health-access-on-wheels", "Extracted South Sudan health proposal fields including donor, budget, duration, deliverables, beneficiary range, and MEL approach."),
    reports: humanitarianReports("health-access-on-wheels")
  },
  {
    id: "safe-roof-initiative",
    code: "ADPC-P013",
    title: "Safe Roof Initiative",
    concept: "Support shelter recovery in Madagascar for vulnerable populations affected by crisis conditions.",
    sector: "Shelter",
    manager: "Miora Rakoto",
    managerSource: "Demo placeholder",
    donorFit: "IFRC Emergency Appeal shelter response",
    funder: "IFRC Emergency Appeal",
    status: "Concept",
    countries: ["Madagascar"],
    durationMonths: 12,
    startDate: "2026-09-01",
    endDate: "2027-08-31",
    budget: 950000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure supplies and implement shelter recovery activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Supply and field operation delays",
        rating: "Medium",
        mitigation: "Track procurement and implementation progress through monthly and quarterly reporting."
      },
      {
        label: "Recovery outcomes not sustained",
        rating: "Medium",
        mitigation: "Use community engagement and final evaluation findings to strengthen handover planning."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("safe-roof-initiative", "Extracted Madagascar shelter proposal fields including IFRC donor source, budget, duration, deliverables, and budget summary."),
    reports: humanitarianReports("safe-roof-initiative")
  },
  {
    id: "dignity-through-cash",
    code: "ADPC-P014",
    title: "Dignity Through Cash",
    concept: "Provide cash assistance in Somalia while strengthening community systems, accountability, and monitoring.",
    sector: "Cash Assistance",
    manager: "Hassan Noor",
    managerSource: "Demo placeholder",
    donorFit: "FCDO cash assistance response",
    funder: "FCDO",
    status: "Implementation",
    countries: ["Somalia"],
    durationMonths: 12,
    startDate: "2026-10-01",
    endDate: "2027-09-30",
    budget: 4200000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure operational support and implement cash assistance activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Targeting and accountability challenges",
        rating: "Medium",
        mitigation: "Use beneficiary feedback mechanisms and quarterly reviews to validate targeting and adapt delivery."
      },
      {
        label: "Operational disruption",
        rating: "Medium",
        mitigation: "Keep implementation plans updated quarterly and maintain documented field monitoring."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("dignity-through-cash", "Extracted Somalia cash assistance fields including FCDO donor, budget, duration, deliverables, and beneficiary range."),
    reports: humanitarianReports("dignity-through-cash")
  },
  {
    id: "stop-cholera-now",
    code: "ADPC-P015",
    title: "Stop Cholera Now",
    concept: "Respond to urgent health and WASH needs in DRC through service delivery, community engagement, and monitoring.",
    sector: "Health & WASH",
    manager: "Aline Mbala",
    managerSource: "Demo placeholder",
    donorFit: "UNICEF health and WASH emergency response",
    funder: "UNICEF",
    status: "Inception",
    countries: ["DRC"],
    durationMonths: 12,
    startDate: "2026-11-01",
    endDate: "2027-10-31",
    budget: 1800000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure supplies and deliver health and WASH response activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Health and WASH coordination gaps",
        rating: "Medium",
        mitigation: "Use quarterly reviews and monthly situation reports to coordinate service restoration and improvement."
      },
      {
        label: "Evidence gaps for restored services",
        rating: "Medium",
        mitigation: "Track indicators for services restored, volunteers trained, and monitoring reports produced."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("stop-cholera-now", "Extracted DRC Health & WASH proposal fields including UNICEF donor, budget, duration, beneficiaries, deliverables, and budget split."),
    reports: humanitarianReports("stop-cholera-now")
  },
  {
    id: "learning-without-interruption",
    code: "ADPC-P016",
    title: "Learning Without Interruption",
    concept: "Support education continuity in Syria through direct service delivery, community systems, and structured monitoring.",
    sector: "Education",
    manager: "Leila Haddad",
    managerSource: "Demo placeholder",
    donorFit: "Education Cannot Wait emergency education response",
    funder: "Education Cannot Wait",
    status: "Pipeline",
    countries: ["Syria"],
    durationMonths: 12,
    startDate: "2026-12-01",
    endDate: "2027-11-30",
    budget: 3100000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure supplies and implement education continuity activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Interrupted access to learning services",
        rating: "Medium",
        mitigation: "Use quarterly implementation updates to adjust delivery and maintain service continuity."
      },
      {
        label: "Limited feedback from affected communities",
        rating: "Medium",
        mitigation: "Maintain beneficiary feedback mechanisms and use findings in quarterly reviews."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("learning-without-interruption", "Extracted Syria education proposal fields including donor, budget, duration, expected results, deliverables, and MEL approach."),
    reports: humanitarianReports("learning-without-interruption")
  },
  {
    id: "nourish-and-thrive",
    code: "ADPC-P017",
    title: "Nourish and Thrive",
    concept: "Address urgent nutrition needs in Ethiopia through assistance delivery, community engagement, capacity strengthening, and monitoring.",
    sector: "Nutrition",
    manager: "Tesfaye Bekele",
    managerSource: "Demo placeholder",
    donorFit: "WFP nutrition response",
    funder: "WFP",
    status: "Concept",
    countries: ["Ethiopia"],
    durationMonths: 12,
    startDate: "2027-01-01",
    endDate: "2027-12-31",
    budget: 2450000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure supplies and implement nutrition response activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Beneficiary reach uncertainty",
        rating: "Medium",
        mitigation: "Validate direct and indirect reach during baseline and monthly monitoring."
      },
      {
        label: "Implementation plan drift",
        rating: "Medium",
        mitigation: "Update detailed implementation plans quarterly and document changes in progress reports."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("nourish-and-thrive", "Extracted Ethiopia nutrition proposal fields including WFP donor, budget, duration, beneficiary range, deliverables, and budget split."),
    reports: humanitarianReports("nourish-and-thrive")
  },
  {
    id: "protection-first",
    code: "ADPC-P018",
    title: "Protection First",
    concept: "Prioritize protection support in Uganda for vulnerable populations affected by crisis conditions.",
    sector: "Protection",
    manager: "Achen Okello",
    managerSource: "Demo placeholder",
    donorFit: "UNHCR protection response",
    funder: "UNHCR",
    status: "Implementation",
    countries: ["Uganda"],
    durationMonths: 12,
    startDate: "2027-02-01",
    endDate: "2028-01-31",
    budget: 1650000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure support and implement protection activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Protection concerns not surfaced quickly",
        rating: "Medium",
        mitigation: "Use beneficiary feedback mechanisms and monthly monitoring to identify issues early."
      },
      {
        label: "Community systems remain weak",
        rating: "Medium",
        mitigation: "Track community volunteer training and service improvements through project indicators."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("protection-first", "Extracted Uganda protection proposal fields including UNHCR donor, budget, duration, beneficiaries, deliverables, and MEL plan."),
    reports: humanitarianReports("protection-first")
  },
  {
    id: "rapid-response-logistics-hub",
    code: "ADPC-P019",
    title: "Rapid Response Logistics Hub",
    concept: "Strengthen rapid response logistics capacity in Bangladesh through field operations, supplies, training, and monitoring.",
    sector: "Logistics",
    manager: "Farhana Islam",
    managerSource: "Demo placeholder",
    donorFit: "CERF rapid response logistics support",
    funder: "CERF",
    status: "Pipeline",
    countries: ["Bangladesh"],
    durationMonths: 12,
    startDate: "2027-03-01",
    endDate: "2028-02-29",
    budget: 5600000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure supplies and operate logistics hub activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Logistics bottlenecks",
        rating: "Medium",
        mitigation: "Use GIS map packages, monthly situation reporting, and quarterly reviews to adjust hub operations."
      },
      {
        label: "Supply visibility gaps",
        rating: "Medium",
        mitigation: "Track procurement, field delivery, and service restoration through required deliverables."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("rapid-response-logistics-hub", "Extracted Bangladesh logistics proposal fields including CERF donor, budget, duration, deliverables, and budget split."),
    reports: humanitarianReports("rapid-response-logistics-hub")
  },
  {
    id: "resilient-communities-initiative",
    code: "ADPC-P020",
    title: "Resilient Communities Initiative",
    concept: "Support DRR-focused community resilience in Nepal through assistance delivery, community systems, accountability, and monitoring.",
    sector: "DRR",
    manager: "Sanjaya Karki",
    managerSource: "Demo placeholder",
    donorFit: "Green Climate Fund resilience programming",
    funder: "Green Climate Fund",
    status: "Inception",
    countries: ["Nepal"],
    durationMonths: 12,
    startDate: "2027-04-01",
    endDate: "2028-03-31",
    budget: 6750000,
    currency: "USD",
    beneficiaries: "Direct: 25,000-150,000 people; indirect: 40,000-250,000 people",
    proposalStatus: "Fictional humanitarian project proposal for testing, analysis, and prototyping.",
    objective: "Reduce humanitarian suffering and improve recovery outcomes by delivering life-saving assistance, strengthening community systems, and improving accountability and monitoring.",
    components: [
      "Conduct assessments and startup field operations",
      "Procure supplies and implement DRR resilience activities",
      "Train local stakeholders and community volunteers",
      "Run baseline assessment, monthly monitoring, beneficiary feedback, quarterly reviews, and final evaluation",
      "Produce inception, situation, progress, GIS map, final narrative, final financial, and lessons learned reports"
    ],
    risks: [
      {
        label: "Community resilience benefits not sustained",
        rating: "Medium",
        mitigation: "Use exit planning, final evaluation, and lessons learned reporting to support handover."
      },
      {
        label: "Accountability and monitoring gaps",
        rating: "Medium",
        mitigation: "Maintain monthly monitoring, beneficiary feedback, and quarterly reviews across the 12-month period."
      }
    ],
    sourceDocument: humanitarianPortfolioSource,
    documents: humanitarianProposalDoc("resilient-communities-initiative", "Extracted Nepal DRR proposal fields including Green Climate Fund donor, budget, duration, beneficiaries, deliverables, and MEL approach."),
    reports: humanitarianReports("resilient-communities-initiative")
  }
];

const metadataFields = [
  "Project ID",
  "Donor",
  "Country",
  "Sector",
  "Reporting Period",
  "Budget",
  "Beneficiaries Targeted",
  "Beneficiaries Reached"
];

export const reportingTemplates: ReportingTemplate[] = [
  {
    id: "tpl-monthly-sitrep",
    name: "Monthly Situation Report",
    cadence: "Monthly",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Project Information",
      "Context Update",
      "Activities Conducted",
      "Beneficiaries Reached",
      "Challenges and Mitigation",
      "Planned Activities Next Month",
      "Attachments"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-quarterly-progress",
    name: "Quarterly Donor Progress Report",
    cadence: "Quarterly",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Executive Summary",
      "Progress Against Objectives",
      "Major Accomplishments",
      "Beneficiary Reach",
      "Budget Burn Rate",
      "Risks",
      "Lessons Learned"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-un-narrative",
    name: "UN Agency Narrative Report",
    cadence: "Narrative",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Project Overview",
      "Results Matrix",
      "Output-Level Progress",
      "Cross-Cutting Themes",
      "Coordination Activities",
      "Challenges",
      "Annexes"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-foundation-grant",
    name: "Foundation Grant Report",
    cadence: "Grant cycle",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Executive Summary",
      "Key Achievements",
      "Strategic Learning",
      "What Worked",
      "What Didn't Work",
      "Adaptations Made",
      "Impact Stories",
      "Financial Narrative"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-emergency-response",
    name: "Emergency Response Donor Report",
    cadence: "Emergency",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Emergency Overview",
      "Response Timeline",
      "Key Outputs",
      "Operational Challenges",
      "Security Incidents",
      "Supply Chain Updates",
      "Beneficiary Feedback"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-cash-assistance",
    name: "Cash Assistance Reporting Template",
    cadence: "Program",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Transfer Overview",
      "Market Monitoring Findings",
      "Post-Distribution Monitoring",
      "Complaints Mechanism Data",
      "Protection Issues",
      "Financial Reconciliation"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-wash-performance",
    name: "WASH Program Performance Report",
    cadence: "Program",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Water Access",
      "Sanitation Coverage",
      "Hygiene Promotion",
      "Infrastructure Status",
      "Water Quality Results",
      "Community Engagement"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-consortium",
    name: "Consortium Reporting Template",
    cadence: "Consortium",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Lead Agency",
      "Consortium Members",
      "Partner Performance",
      "Coordination Meetings",
      "Shared Risks",
      "Budget Status by Partner"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-final-closeout",
    name: "Final Project Closeout Report",
    cadence: "Final",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Project Summary",
      "Achievement of Objectives",
      "Final Indicator Table",
      "Sustainability Measures",
      "Exit Strategy",
      "Assets Handover",
      "Lessons Learned"
    ],
    metadataFields,
    sourceDocument: templateSource
  },
  {
    id: "tpl-portfolio-dashboard",
    name: "Donor Portfolio Dashboard Report",
    cadence: "Portfolio",
    purpose: "Fictional template for humanitarian donor reporting.",
    sections: [
      "Portfolio Overview",
      "Geographic Coverage",
      "Beneficiaries Reached",
      "Funding by Sector",
      "Risks Across Portfolio",
      "Reporting Deadlines"
    ],
    metadataFields,
    sourceDocument: templateSource
  }
];
