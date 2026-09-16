export type VeteransExtendedSupportPathway = "orientation" | "health" | "stability" | "advocacy" | "safety";
export type VeteransExtendedGuideAudience = "Veteran" | "Family" | "Shared";

export type VeteransExtendedSupportGuide = {
  slug: string;
  title: string;
  description: string;
  pathway: VeteransExtendedSupportPathway;
  audience: VeteransExtendedGuideAudience;
  downloadUrl: string;
  sourceLinks: { label: string; href: string }[];
  hasImmediateHelp?: boolean;
};

export const VETERANS_EXTENDED_SUPPORT_PATHWAYS: {
  id: VeteransExtendedSupportPathway;
  label: string;
  description: string;
}[] = [
  { id: "orientation", label: "Find the right starting point", description: "Use the hub map, fast-access support, and a practical first-step guide." },
  { id: "health", label: "Health, brain, body and care", description: "Choose a Veteran or family perspective for health changes, care conversations, and everyday support planning." },
  { id: "stability", label: "Money, housing and basic needs", description: "Organize a household reset, housing or food concerns, costs, transportation, income gaps, and scam awareness." },
  { id: "advocacy", label: "Advocacy, records and getting unstuck", description: "Separate a decision, record, care-access, or representation question and bring it to the correct official door." },
  { id: "safety", label: "Abuse and rebuilding safety", description: "A survivor-first, separately signposted safety route for sexual or domestic abuse concerns and immediate support." },
];

const VA_HEALTH = [{ label: "VA health care", href: "https://www.va.gov/health-care/" }];
const VA_DECISION_REVIEWS = [{ label: "VA decision reviews and appeals", href: "https://www.va.gov/decision-reviews/" }];
const VA_HOMELESS = [{ label: "VA homeless programs", href: "https://www.va.gov/homeless/" }];
const VETERANS_CRISIS_LINE = [{ label: "Veterans Crisis Line", href: "https://www.veteranscrisisline.net/" }];
const SURVIVOR_SUPPORT_SOURCES = [
  { label: "Veterans Crisis Line", href: "https://www.veteranscrisisline.net/" },
  { label: "National Domestic Violence Hotline", href: "https://www.thehotline.org/" },
  { label: "RAINN National Sexual Assault Hotline", href: "https://rainn.org/" },
  { label: "DoD Safe Helpline", href: "https://safehelpline.org/" },
  { label: "VA military sexual trauma resources", href: "https://www.mentalhealth.va.gov/msthome/index.asp" },
];

type HealthPair = {
  id: string;
  title: string;
  veteranDescription: string;
  familyDescription: string;
  veteranUrl: string;
  familyUrl: string;
  immediate?: boolean;
};

const HEALTH_PAIRS: HealthPair[] = [
  {
    id: "something-feels-off",
    title: "Something Feels Off",
    veteranDescription: "Use a plain-language starting point to notice health changes and prepare questions for an appropriate care team.",
    familyDescription: "Support a Veteran in noticing changes, documenting concerns, and preparing for a respectful care conversation.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8A_V_Something_Feels_Off_551a5edc.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8A_F_Something_Feels_Off_b9c48635.docx",
  },
  {
    id: "sleep",
    title: "Sleep",
    veteranDescription: "Organize questions about sleep changes and their effect on daily life before speaking with a qualified clinician.",
    familyDescription: "Understand how sleep changes can affect a household and prepare supportive questions without trying to diagnose.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8B_V_Sleep_86eb46b0.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8B_F_Sleep_e5f2c5b7.docx",
  },
  {
    id: "chronic-pain-mobility",
    title: "Chronic Pain and Mobility",
    veteranDescription: "Prepare to describe pain, mobility barriers, daily activities, and care questions in your own words.",
    familyDescription: "Consider practical household support and care questions when pain or mobility changes affect daily routines.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8C_V_Chronic_Pain_and_Mobility_8119448f.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8C_F_Chronic_Pain_and_Mobility_16266a6d.docx",
  },
  {
    id: "tbi-concussion-head-injury",
    title: "TBI, Concussion and Head Injury",
    veteranDescription: "Organize symptoms, records, and questions for a care team when head injury or concussion concerns arise.",
    familyDescription: "Prepare supportive observations and practical questions for care conversations about a Veteran’s head-injury concerns.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8D_V_TBI_Concussion_and_Head_Injury_15d8e4c5.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8D_F_TBI_Concussion_and_Head_Injury_3de7503b.docx",
  },
  {
    id: "headaches-migraines",
    title: "Headaches and Migraines",
    veteranDescription: "Use a structured starting point to prepare questions about recurring headaches or migraines for a clinician.",
    familyDescription: "Support a Veteran with everyday planning and care questions when headaches or migraines affect routines.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8E_V_Headaches_and_Migraines_611a2783.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8E_F_Headaches_and_Migraines_0008e13c.docx",
  },
  {
    id: "hearing-loss-tinnitus",
    title: "Hearing Loss and Tinnitus",
    veteranDescription: "Organize hearing or tinnitus concerns and prepare questions for appropriate clinical or benefits conversations.",
    familyDescription: "Consider communication and home-routine adjustments while preparing supportive care questions.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8F_V_Hearing_Loss_and_Tinnitus_ae839942.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8F_F_Hearing_Loss_and_Tinnitus_d7c0ecde.docx",
  },
  {
    id: "gi-digestive-changes",
    title: "GI and Digestive Changes",
    veteranDescription: "Prepare a clear care conversation about digestive changes and their effects on daily life.",
    familyDescription: "Support practical routines and care questions when digestive changes affect a Veteran or household.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8G_V_GI_and_Digestive_Changes_e38057fa.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8G_F_GI_and_Digestive_Changes_47fc7ade.docx",
  },
  {
    id: "military-exposures",
    title: "Military Exposures",
    veteranDescription: "Gather service, exposure, and health-history questions to discuss through current VA channels.",
    familyDescription: "Help organize service history and care questions around possible military exposures without assuming a diagnosis.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8H_V_Military_Exposures_15d05906.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8H_F_Military_Exposures_5a533059.docx",
  },
  {
    id: "memory-brain-fog-concentration",
    title: "Memory, Brain Fog and Concentration",
    veteranDescription: "Prepare examples of concentration or memory changes and questions to take to a qualified care team.",
    familyDescription: "Support day-to-day planning and thoughtful care conversations around memory or concentration concerns.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8I_V_Memory_Brain_Fog_and_Concentration_8100d6ca.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8I_F_Memory_Brain_Fog_and_Concentration_859b33e0.docx",
  },
  {
    id: "alert-sensory-overload",
    title: "Always on Alert and Sensory Overload",
    veteranDescription: "Explore general planning prompts for environmental stress, alertness, and sensory overload without self-diagnosing.",
    familyDescription: "Understand household effects and prepare supportive questions about alertness or sensory overload.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8J_V_Always_on_Alert_and_Sensory_Overload_28bdc126.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8J_F_Always_on_Alert_and_Sensory_Overload_f7dfe161.docx",
  },
  {
    id: "medication-safety",
    title: "Medication Safety",
    veteranDescription: "Use a general medication-safety checklist and bring questions to a pharmacist or qualified care team.",
    familyDescription: "Support safer medication conversations and household planning while respecting the Veteran’s care decisions.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8K_V_Medication_Safety_45a974c7.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8K_F_Medication_Safety_f5ca6408.docx",
    immediate: true,
  },
  {
    id: "neurodivergence-after-service",
    title: "Neurodivergence After Service",
    veteranDescription: "Explore questions about neurodivergence, identity, support needs, and care without applying a label to yourself.",
    familyDescription: "Prepare supportive questions about neurodivergence and daily-life needs after service.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8L_V_Neurodivergence_After_Service_bcfe0583.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8L_F_Neurodivergence_After_Service_b7f83070.docx",
  },
  {
    id: "coordinating-care",
    title: "Coordinating Care",
    veteranDescription: "Use a practical starting point for organizing appointments, records, questions, and care-team communication.",
    familyDescription: "Help coordinate care while preserving the Veteran’s privacy, choice, and decision-making role.",
    veteranUrl: "/manus-storage/Ability_Village_Veterans_Guide_8M_V_Coordinating_Care_b5ccdbb8.docx",
    familyUrl: "/manus-storage/Ability_Village_Veterans_Guide_8M_F_Coordinating_Care_5337f75a.docx",
  },
];

const HEALTH_GUIDES: VeteransExtendedSupportGuide[] = HEALTH_PAIRS.flatMap((guide) => [
  {
    slug: `${guide.id}-veteran`,
    title: guide.title,
    description: guide.veteranDescription,
    pathway: "health",
    audience: "Veteran",
    downloadUrl: guide.veteranUrl,
    sourceLinks: VA_HEALTH,
    hasImmediateHelp: guide.immediate,
  },
  {
    slug: `${guide.id}-family`,
    title: `${guide.title}: a family perspective`,
    description: guide.familyDescription,
    pathway: "health",
    audience: "Family",
    downloadUrl: guide.familyUrl,
    sourceLinks: VA_HEALTH,
    hasImmediateHelp: guide.immediate,
  },
]);

export const VETERANS_EXTENDED_SUPPORT_GUIDES: VeteransExtendedSupportGuide[] = [
  {
    slug: "veterans-hub-start-here",
    title: "Veterans Resource Hub: Start Here",
    description: "Use a practical hub map to decide whether transition, health, family, stability, advocacy, or urgent support is the most useful next door.",
    pathway: "orientation",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Hub_Start_Here_91524df9.docx",
    sourceLinks: VA_HEALTH,
  },
  {
    slug: "veterans-hub-master-directory",
    title: "Veterans Resource Hub: Master Guide and Resource Directory",
    description: "See how the transition, career, family, health, stability, advocacy, and safety guides fit together without needing to read everything.",
    pathway: "orientation",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Hub_Master_Guide_and_Resource_Directory_0b09d36f.docx",
    sourceLinks: VA_HEALTH,
  },
  {
    slug: "need-help-now",
    title: "Need Help Now",
    description: "Find fast official routes for immediate danger, crisis, housing loss, substance-use concerns, and urgent basic-needs emergencies.",
    pathway: "orientation",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Hub_Need_Help_Now_e8871814.docx",
    sourceLinks: VETERANS_CRISIS_LINE,
    hasImmediateHelp: true,
  },
  ...HEALTH_GUIDES,
  {
    slug: "household-financial-reset",
    title: "Household Financial Reset",
    description: "Use a general household reset to organize priorities, bills, records, and the next question without assuming a benefit outcome.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9A_Household_Financial_Reset_372d3829.docx",
    sourceLinks: [],
  },
  {
    slug: "emergency-financial-help",
    title: "Emergency Financial Help",
    description: "Identify a safer next contact for urgent bills, housing, food, utilities, transportation, or other basic-needs pressure.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9B_Emergency_Financial_Help_f630a80d.docx",
    sourceLinks: VA_HOMELESS,
    hasImmediateHelp: true,
  },
  {
    slug: "housing-stability",
    title: "Housing Stability",
    description: "Organize housing concerns and find the appropriate official support door before a crisis becomes more urgent.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9C_Housing_Stability_1eb970ab.docx",
    sourceLinks: VA_HOMELESS,
    hasImmediateHelp: true,
  },
  {
    slug: "food-utilities-basic-needs",
    title: "Food, Utilities and Basic Needs",
    description: "Use a general starting point for household basics while confirming local programs and eligibility directly with providers.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9D_Food_Utilities_and_Basic_Needs_1487ba95.docx",
    sourceLinks: [],
  },
  {
    slug: "debt-credit-collections",
    title: "Debt, Credit and Collections",
    description: "Organize debt or credit concerns, documents, and questions before deciding which qualified source to contact.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9E_Debt_Credit_and_Collections_40e7ba4a.docx",
    sourceLinks: [],
  },
  {
    slug: "transportation-car-emergencies",
    title: "Transportation and Car Emergencies",
    description: "Plan a practical next step when transportation or a vehicle problem affects work, care, school, or household stability.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9F_Transportation_and_Car_Emergencies_779df1cc.docx",
    sourceLinks: [],
  },
  {
    slug: "medical-prescription-health-costs",
    title: "Medical, Prescription and Health Costs",
    description: "Organize cost concerns and prepare questions for the program, care team, pharmacy, or qualified benefit source involved.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9G_Medical_Prescription_and_Health_Costs_3e8ebde2.docx",
    sourceLinks: VA_HEALTH,
  },
  {
    slug: "income-loss-unemployment-benefit-gaps",
    title: "Income Loss, Unemployment and Benefit Gaps",
    description: "Use a general checklist for an income interruption and identify the next official or local support question to ask.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9H_Income_Loss_Unemployment_and_Benefit_Gaps_f996ae0d.docx",
    sourceLinks: [],
  },
  {
    slug: "scams-predatory-lending-fake-help",
    title: "Scams, Predatory Lending and Fake Help",
    description: "Use a cautious planning guide to recognize pressure, preserve information, and verify help before sharing money or personal records.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9I_Scams_Predatory_Lending_and_Fake_Help_1177b831.docx",
    sourceLinks: [],
  },
  {
    slug: "rebuilding-financial-stability",
    title: "Rebuilding Financial Stability",
    description: "Build a general longer-term plan around household priorities, documents, support, and realistic next steps.",
    pathway: "stability",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_9J_Rebuilding_Financial_Stability_58fb2d7c.docx",
    sourceLinks: [],
  },
  {
    slug: "they-said-no-now-what",
    title: "They Said No. Now What?",
    description: "Separate a denial, care-access issue, record problem, or repeated transfer so you can bring the question to the right official channel.",
    pathway: "advocacy",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10A_They_Said_No_Now_What (1)_8dddcaea.docx",
    sourceLinks: VA_DECISION_REVIEWS,
  },
  {
    slug: "problems-with-va-healthcare",
    title: "Problems With VA Health Care",
    description: "Organize care-access concerns, questions, and records before contacting the relevant VA team or patient-advocacy channel.",
    pathway: "advocacy",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10C_Problems_With_VA_Healthcare_074802a7.docx",
    sourceLinks: VA_HEALTH,
  },
  {
    slug: "missing-wrong-records",
    title: "Missing or Wrong Records",
    description: "Use a general record-organizing guide when military, medical, or service documents appear missing or incorrect.",
    pathway: "advocacy",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10D_Missing_or_Wrong_Records_8763f6f9.docx",
    sourceLinks: [],
  },
  {
    slug: "discharge-upgrades-record-corrections",
    title: "Discharge Upgrades and Record Corrections",
    description: "Understand the difference between record questions and discharge-review questions before seeking qualified legal or accredited help.",
    pathway: "advocacy",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10E_Discharge_Upgrades_and_Record_Corrections_1246aacf.docx",
    sourceLinks: [],
  },
  {
    slug: "finding-right-representative",
    title: "Finding the Right Representative",
    description: "Prepare questions for an accredited representative, Veterans Service Organization, or other qualified helper without assuming representation is automatic.",
    pathway: "advocacy",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10F_Finding_the_Right_Representative_1b555479.docx",
    sourceLinks: [{ label: "Find VA-accredited help", href: "https://www.va.gov/get-help-from-accredited-representative/" }],
  },
  {
    slug: "building-paper-trail",
    title: "Building the Paper Trail",
    description: "Keep a clear record of notices, submissions, calls, appointments, and questions without giving up control of your documents.",
    pathway: "advocacy",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10G_Building_the_Paper_Trail_dfaee1a9.docx",
    sourceLinks: [],
  },
  {
    slug: "sent-in-circles",
    title: "Sent in Circles",
    description: "Use a general navigation prompt when repeated transfers or unclear responsibility make it hard to find the right next contact.",
    pathway: "advocacy",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10H_Sent_in_Circles_8ce8b614.docx",
    sourceLinks: [],
  },
  {
    slug: "complaints-escalation",
    title: "Complaints and Escalation",
    description: "Understand how to prepare a clear concern and seek the appropriate official escalation channel without promising an outcome.",
    pathway: "advocacy",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10I_Complaints_and_Escalation_9b88bcc8.docx",
    sourceLinks: VA_DECISION_REVIEWS,
  },
  {
    slug: "family-advocacy",
    title: "Family Advocacy",
    description: "Help a Veteran organize questions, documents, deadlines, and support while respecting their privacy and decision-making role.",
    pathway: "advocacy",
    audience: "Family",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_10J_Family_Advocacy_0db08544.docx",
    sourceLinks: VA_DECISION_REVIEWS,
  },
  {
    slug: "sexual-domestic-abuse-rebuilding-safety",
    title: "Sexual Abuse, Domestic Abuse and Rebuilding Safety",
    description: "A survivor-first guide for Veterans, service members, spouses, families, caregivers, and support people seeking safety, choice, and trusted outside support.",
    pathway: "safety",
    audience: "Shared",
    downloadUrl: "/manus-storage/Ability_Village_Pillar_11_Sexual_Abuse_Domestic_Abuse_and_Rebuilding_Safety_69c09a31.docx",
    sourceLinks: SURVIVOR_SUPPORT_SOURCES,
    hasImmediateHelp: true,
  },
];
