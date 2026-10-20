export type NewRootsCountry = "canada" | "usa";
export type NewRootsGoal = "business" | "financing" | "job" | "work-business" | "settle";

export type NewRootsResource = {
  id: string;
  category: "business" | "financing" | "employment" | "settlement" | "childcare" | "network";
  title: string;
  description: string;
  sourceLabel: string;
  sourceUrl: string;
  localCheck: string;
};

export type NewRootsRoadmapStep = {
  title: string;
  detail: string;
  sourceLabel: string;
  sourceUrl: string;
};

export type NewRootsPlan = {
  title: string;
  lead: string;
  primaryAnchor: string;
  primaryLabel: string;
};

export const NEW_ROOTS_LAST_REVIEWED = "October 20, 2026";

export const NEW_ROOTS_COUNTRY_COPY: Record<NewRootsCountry, {
  name: string;
  shortName: string;
  currency: string;
  locationLabel: string;
  locationDetail: string;
  safetySourceLabel: string;
  safetySourceUrl: string;
}> = {
  canada: {
    name: "Canada",
    shortName: "Canada",
    currency: "CAD",
    locationLabel: "Province or territory",
    locationDetail: "city or municipality",
    safetySourceLabel: "IRCC work-permit guidance",
    safetySourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/need-permit.html",
  },
  usa: {
    name: "United States",
    shortName: "U.S.",
    currency: "USD",
    locationLabel: "State or territory",
    locationDetail: "city or ZIP code",
    safetySourceLabel: "USCIS work guidance",
    safetySourceUrl: "https://www.uscis.gov/working-in-the-united-states",
  },
};

export const NEW_ROOTS_ROADMAPS: Record<NewRootsCountry, readonly NewRootsRoadmapStep[]> = {
  canada: [
    {
      title: "Check the activity before you begin",
      detail: "Read the conditions on your own immigration document and use IRCC’s current guidance before paid work, self-employment, sales, or operating a business. A registration or business number does not answer this question.",
      sourceLabel: "IRCC: Find out what type of work permit you need",
      sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/need-permit.html",
    },
    {
      title: "Choose the actual province or territory and activity",
      detail: "Business rules can involve federal, provincial or territorial, municipal, and professional authorities. Identify where and what you plan to do before relying on a general checklist.",
      sourceLabel: "Government of Canada: Starting a business",
      sourceUrl: "https://www.canada.ca/en/services/business/start.html",
    },
    {
      title: "Check registration and operating requirements",
      detail: "Use the relevant registrar and BizPaL to research potential permits and licences. Treat results as a starting list, then verify every requirement with the issuing authority.",
      sourceLabel: "ISED: BizPaL Initiative",
      sourceUrl: "https://ised-isde.canada.ca/site/bizpal/en/bizpal-initiative",
    },
    {
      title: "Use the CRA route only when it applies",
      detail: "A Business Number and CRA program accounts may be relevant depending on the facts. Use CRA’s current instructions; this hub does not determine tax duties, structure, or filing dates.",
      sourceLabel: "CRA: Business number and CRA program accounts",
      sourceUrl: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/business-registration/business-number-program-account/how-register.html",
    },
    {
      title: "Build support around your location",
      detail: "Ask a verified settlement or business-support organization what it currently offers. Support, lending, mentoring, child care, and workshops vary by organization, province or territory, and time.",
      sourceLabel: "IRCC: Find newcomer services",
      sourceUrl: "https://ircc.canada.ca/english/newcomers/services/index.asp",
    },
  ],
  usa: [
    {
      title: "Check whether the activity is authorized",
      detail: "Read your current authorization and USCIS guidance before accepting paid work or operating a business. Ownership, formation, or an EIN does not itself give permission to work for or operate a business.",
      sourceLabel: "USCIS: Working in the United States",
      sourceUrl: "https://www.uscis.gov/working-in-the-united-states",
    },
    {
      title: "Define the state, county, city, and activity",
      detail: "Formation, licensing, zoning, taxes, and permits may depend on the exact location and business activity. Start with the actual place where you plan to work or operate.",
      sourceLabel: "SBA: Launch your business",
      sourceUrl: "https://www.sba.gov/counseling/launch-your-business/",
    },
    {
      title: "Research registration, permits, and licensing locally",
      detail: "Use state and local government sources after the SBA planning step. A national page cannot approve a local permit, professional licence, fee, or operating arrangement.",
      sourceLabel: "USA.gov: Start a business",
      sourceUrl: "https://www.usa.gov/start-business",
    },
    {
      title: "Use the IRS EIN route only if it fits",
      detail: "Use only IRS.gov to determine whether and how to apply. An EIN is not work authorization, business clearance, or a tax outcome.",
      sourceLabel: "IRS: Get an employer identification number",
      sourceUrl: "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number",
    },
    {
      title: "Ask for local learning or mentoring",
      detail: "SBDC, SCORE, and Women’s Business Centers may offer counseling, training, or mentoring. Contact the selected center about its current service area, access, availability, and terms.",
      sourceLabel: "SBA: Resource Partners",
      sourceUrl: "https://www.sba.gov/counseling/local-assistance/resource-partners/",
    },
  ],
};

export const NEW_ROOTS_RESOURCES: Record<NewRootsCountry, readonly NewRootsResource[]> = {
  canada: [
    {
      id: "canada-permits",
      category: "business",
      title: "Business registration, permits, and CRA questions",
      description: "Use Canada’s business-start guide, your provincial or territorial registrar, BizPaL, and CRA as separate checks. Registration, a BN, or a plan does not establish work permission or authority to operate.",
      sourceLabel: "Government of Canada: Starting a business",
      sourceUrl: "https://www.canada.ca/en/services/business/start.html",
      localCheck: "Confirm province or territory, municipality, activity, regulator, current permit list, and any CAD costs directly with the issuing authority.",
    },
    {
      id: "canada-finance",
      category: "financing",
      title: "Banking, credit, and financing navigation",
      description: "Compare account information, get credit-report guidance, and explore the federal Canada Small Business Financing Program through current official sources. No card promises an account, correction, credit, or loan.",
      sourceLabel: "FCAC: Opening a bank account",
      sourceUrl: "https://www.canada.ca/en/financial-consumer-agency/services/banking/opening-bank-account.html",
      localCheck: "Verify an institution’s current identity process, agreement, fees, and eligibility. Confirm lender participation, CAD terms, and availability directly.",
    },
    {
      id: "canada-employment",
      category: "employment",
      title: "Work search and credential recognition",
      description: "Use Job Bank, the federal Foreign Credential Recognition route, and the responsible provincial or territorial regulator. An assessment or listing does not establish a licence, job, or work authorization.",
      sourceLabel: "Government of Canada: Foreign Credential Recognition",
      sourceUrl: "https://www.canada.ca/en/employment-social-development/programs/foreign-credential-recognition.html",
      localCheck: "Ask the receiving employer, school, or regulator what it accepts before paying for an assessment, course, exam, or application.",
    },
    {
      id: "canada-settlement",
      category: "settlement",
      title: "Settlement and community support",
      description: "Outside Québec, begin with IRCC’s settlement-service finder. In Québec, use the provincial settlement route instead. A referral is not a promise of eligibility, language support, an appointment, or a service place.",
      sourceLabel: "IRCC: Find free newcomer services near you",
      sourceUrl: "https://ircc.canada.ca/english/newcomers/services/index.asp",
      localCheck: "Confirm the provider’s client group, service area, language, access supports, timing, and availability. The federal finder does not include Québec providers.",
    },
    {
      id: "canada-childcare",
      category: "childcare",
      title: "Child care while you settle or work",
      description: "Start with the official system for your province or territory, then contact providers directly. Federal policy information does not establish an individual fee, subsidy, wait-list position, or child-care space.",
      sourceLabel: "Government of Canada: Early learning and child care",
      sourceUrl: "https://www.canada.ca/en/employment-social-development/campaigns/child-care.html",
      localCheck: "Verify current provincial or territorial rules, fees in CAD, provider opening, accessibility, language, hours, and wait-list details.",
    },
    {
      id: "canada-network",
      category: "network",
      title: "Mentors, workshops, and local networks",
      description: "A settlement organization can explain whether Canada Connects or comparable local community activities are available. Women who want a women-centered business connection may explore the federal Women Entrepreneurship Strategy directory.",
      sourceLabel: "IRCC: Connecting with your community",
      sourceUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/settle-canada/community-connections.html",
      localCheck: "A match, workshop, child-care support, or lending opportunity is not guaranteed. Confirm the local organization’s current program and eligibility directly.",
    },
  ],
  usa: [
    {
      id: "usa-permits",
      category: "business",
      title: "Business formation, permits, and operating checks",
      description: "Use USCIS separately for work authorization and use the SBA, state, county, and city authorities for business planning, formation, zoning, permits, and licences. These questions have different decision-makers.",
      sourceLabel: "SBA: Launch your business",
      sourceUrl: "https://www.sba.gov/counseling/launch-your-business/",
      localCheck: "Confirm the state, county, city, activity, location, current permit or licence requirements, and any USD costs directly with each issuing authority.",
    },
    {
      id: "usa-finance",
      category: "financing",
      title: "Banking, credit, and business-financing navigation",
      description: "Use FDIC, NCUA, AnnualCreditReport.com, CFPB, and SBA resources to compare options and prepare questions. No resource card promises account approval, membership, a loan, grant, or credit outcome.",
      sourceLabel: "FDIC: GetBanked",
      sourceUrl: "https://www.fdic.gov/getbanked",
      localCheck: "Verify a financial institution’s current requirements, fees, service area, and terms. Confirm current SBA intermediary or lender criteria directly.",
    },
    {
      id: "usa-employment",
      category: "employment",
      title: "Employment, licensing, and overseas credentials",
      description: "Use CareerOneStop and an American Job Center to find local employment navigation. The receiving employer, school, or state licensing board decides what it accepts.",
      sourceLabel: "CareerOneStop: New Americans",
      sourceUrl: "https://www.careeronestop.org/ResourcesFor/NewAmericans/new-americans.aspx?frd=true",
      localCheck: "Verify the applicable state board, employer, school, center, service, and work authorization. A license search or evaluation is not a licence or job offer.",
    },
    {
      id: "usa-settlement",
      category: "settlement",
      title: "Settlement and community navigation",
      description: "Use USCIS orientation information, USA.gov’s state-agency route, and 211 to find the next local conversation. A directory or referral is not a finding of eligibility, funding, capacity, or immigration status.",
      sourceLabel: "USCIS: Settling in the U.S.",
      sourceUrl: "https://www.uscis.gov/citizenship/civic-assimilation/settling-in-the-us",
      localCheck: "Confirm the selected organization’s state or territory, city, language access, service area, hours, cost, eligibility, and capacity directly.",
    },
    {
      id: "usa-childcare",
      category: "childcare",
      title: "Child care and early learning navigation",
      description: "Use ChildCare.gov to reach the relevant state or territory search and payment-assistance information. A listing, licence, rating, or locator does not confirm a current opening, price, assistance, or enrollment.",
      sourceLabel: "ChildCare.gov: Find and choose child care",
      sourceUrl: "https://childcare.gov/consumer-education/find-and-choose-quality-child-care/simple-steps-for-finding-and-choosing-child-care",
      localCheck: "Confirm current state or territory requirements, provider capacity, cost in USD, wait list, accessibility, language, and hours directly with each provider.",
    },
    {
      id: "usa-network",
      category: "network",
      title: "Mentors, workshops, and local business networks",
      description: "SBA’s local-assistance directory can help people find SBDCs, SCORE mentors, and optional Women’s Business Centers. These are learning and networking routes, not operating permission or funding approval.",
      sourceLabel: "SBA: Resource Partners",
      sourceUrl: "https://www.sba.gov/counseling/local-assistance/resource-partners/",
      localCheck: "Search by ZIP code and confirm the selected center’s current coverage, cost, availability, access supports, language, and participation requirements.",
    },
  ],
};

export const NEW_ROOTS_PLANS: Record<NewRootsCountry, Record<NewRootsGoal, NewRootsPlan>> = {
  canada: {
    business: { title: "Start my business in Canada", lead: "Begin with your actual immigration document and IRCC guidance, then map the province or territory, activity, permits, registration, and CRA questions that apply.", primaryAnchor: "#canada-roadmap", primaryLabel: "Open the Canada business roadmap" },
    financing: { title: "Find financing in Canada", lead: "Prepare questions about the specific account, lender, or support provider. Compare current terms in CAD and confirm availability directly; this hub cannot determine approval or eligibility.", primaryAnchor: "#canada-financing", primaryLabel: "Open Canada financing resources" },
    job: { title: "Find a job in Canada", lead: "Check work authorization separately, then identify the occupation and province or territory. Use Job Bank and confirm credential requirements with the actual employer, school, or regulator.", primaryAnchor: "#canada-employment", primaryLabel: "Open Canada employment resources" },
    "work-business": { title: "Work while building a business in Canada", lead: "Keep work authorization and business setup as two separate questions. Confirm the activity on your own document with IRCC before relying on any registration, BN, permit, or support resource.", primaryAnchor: "#canada-business", primaryLabel: "Read the Canada permission boundary" },
    settle: { title: "Get settled and build my network in Canada", lead: "Choose your province or territory first. Outside Québec, start with IRCC’s finder; in Québec, use the provincial settlement route. Ask each provider what is available now.", primaryAnchor: "#canada-settlement", primaryLabel: "Open Canada settlement resources" },
  },
  usa: {
    business: { title: "Start my business in the United States", lead: "Begin with current USCIS authorization guidance, then map the state, county, city, and activity before considering formation, permits, licensing, or an EIN.", primaryAnchor: "#usa-roadmap", primaryLabel: "Open the U.S. business roadmap" },
    financing: { title: "Find financing in the United States", lead: "Use official banking, credit, and SBA navigation to prepare questions in USD. A comparison or referral is not a promise of account approval, credit, a loan, or grant.", primaryAnchor: "#usa-financing", primaryLabel: "Open U.S. financing resources" },
    job: { title: "Find a job in the United States", lead: "Check work authorization separately, then select the occupation and state. Use CareerOneStop and verify requirements with the receiving employer, school, or state licensing board.", primaryAnchor: "#usa-employment", primaryLabel: "Open U.S. employment resources" },
    "work-business": { title: "Work while building a business in the United States", lead: "Business ownership, formation, and an EIN do not themselves provide permission to work for or operate a business. Confirm the proposed activity directly with USCIS first.", primaryAnchor: "#usa-business", primaryLabel: "Read the U.S. permission boundary" },
    settle: { title: "Get settled and build my network in the United States", lead: "Use USCIS orientation information and a state, territory, city, or ZIP-based local route. Confirm each organization’s current services, language, access, and availability directly.", primaryAnchor: "#usa-settlement", primaryLabel: "Open U.S. settlement resources" },
  },
};

export const NEW_ROOTS_GOALS: readonly { id: NewRootsGoal; label: string; detail: string }[] = [
  { id: "business", label: "Start my business", detail: "Plan a business, registration, permits, and local support." },
  { id: "financing", label: "Find financing", detail: "Explore banking, credit, and finance questions carefully." },
  { id: "job", label: "Find a job", detail: "Explore work search, credentials, and local employment supports." },
  { id: "work-business", label: "Work while building a business", detail: "Keep work permission and business setup separate." },
  { id: "settle", label: "Get settled and build my network", detail: "Find local navigation, child care, community, and mentoring leads." },
];
