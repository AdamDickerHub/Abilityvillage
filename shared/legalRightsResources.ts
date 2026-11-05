export const LEGAL_RIGHTS_PATH = "/advocates/legal-rights-resources";
export const LEGAL_RIGHTS_TITLE = "Legal Rights & Resources Hub";
export const LEGAL_RIGHTS_DESCRIPTION = "Explore disability, education, benefits, housing and employment rights, supported decision-making, and injury or insurance questions with jurisdiction-labeled official and nonprofit resources.";
export const LEGAL_RIGHTS_REVIEWED = "2026-11-05";

export const LEGAL_RIGHTS_TOPICS = [
  { id: "disability", name: "Disability rights and accommodations", guideHref: "/advocates/ada", guideLabel: "Existing disability-rights guide" },
  { id: "education", name: "Education rights and advocacy", guideHref: "/advocates/iep", guideLabel: "Existing education-advocacy guide" },
  { id: "benefits", name: "Benefits and appeals", guideHref: "/benefits/appeal-readiness", guideLabel: "Appeal preparation tools" },
  { id: "housing-employment", name: "Housing and employment rights", guideHref: "/advocates/housing", guideLabel: "Existing housing-rights guide" },
  { id: "decision-making", name: "Guardianship and supported decision-making", guideHref: "/future-planning", guideLabel: "Existing future-planning guide" },
  { id: "injury-insurance", name: "Injury, insurance, and legal recourse", guideHref: "/advocates/legal-aid", guideLabel: "More legal-aid starting points" },
] as const;
export type LegalRightsTopicId = (typeof LEGAL_RIGHTS_TOPICS)[number]["id"];
export type LegalRightsResource = {
  name: string;
  url: string;
  jurisdiction: string;
  cost: string;
  authorship: string;
  commercial: string;
  summary: string;
  sourceEvidence: string;
};
export type LegalRightsPathway = {
  id: LegalRightsTopicId;
  intro: string;
  steps: string[];
  resources: LegalRightsResource[];
  cautions: string[];
};

export const legalHelpDirectories: LegalRightsResource[] = [
  {
    name: "USAGov — Find free and low-cost legal help",
    url: "https://www.usa.gov/legal-aid",
    jurisdiction: "United States — find local programs by state; service areas and case types vary.",
    cost: "Free public directory guidance. Linked programs may offer free or low-cost help; income eligibility, fees and case acceptance vary.",
    authorship: "USAGov, an official U.S. government information service.",
    commercial: "Government guidance, not a private-law-firm advertisement. External programs and any professional fees must be checked separately.",
    summary: "Find legal aid, pro bono programs, and free or low-cost assistance. Includes Legal Services Corporation and LawHelp directories; help depends on location and eligibility.",
    sourceEvidence: "USAGov describes free/low-cost help, low-income eligibility and local search, with links to LSC and LawHelp. https://www.usa.gov/legal-aid",
  },
  {
    name: "NDRN — Find your Protection & Advocacy agency",
    url: "https://www.ndrn.org/about/ndrn-member-agencies/",
    jurisdiction: "United States — state and territory P&A/CAP agencies, plus a Native American-serving agency in the Four Corners region.",
    cost: "Free public directory. Ask the local agency about service eligibility and any external referral costs; inclusion does not guarantee representation.",
    authorship: "National Disability Rights Network, a nonprofit membership organization for P&A systems and Client Assistance Programs.",
    commercial: "Nonprofit agency directory, not a private-law-firm recommendation. This page does not establish all member funding or referral relationships.",
    summary: "Find your state or territory disability-rights agency and contact it about its scope and priorities. Advocacy or representation depends on the agency and issue.",
    sourceEvidence: "NDRN states P&A/CAP agencies serve each state/territory and lists member contacts by jurisdiction. https://www.ndrn.org/about/ndrn-member-agencies/",
  },
];

// Official/nonprofit sources reviewed November 5, 2026; no held article or private-provider approval.
export const legalRightsPathways: LegalRightsPathway[] = [
  {
    "cautions": [
      "This is general information, not individual legal or medical advice. Complaint routes and deadlines vary; seek qualified local help promptly.",
      "The ADA does not cover every situation. Other laws or agencies may apply; confirm the correct jurisdiction and process."
    ],
    "id": "disability",
    "intro": "Disability rights depend on your country, state and the setting involved. These starting points cover U.S. federal access information and North Carolina disability-related help. They do not establish legal rights in other countries or promise representation.",
    "resources": [
      {
        "authorship": "U.S. Department of Justice; official federal agency.",
        "commercial": "Government information service, not a private law-firm marketing page.",
        "cost": "Free public web information. The reviewed page does not specify a telephone-service fee. Information and technical assistance, not individual legal representation.",
        "jurisdiction": "United States — federal Americans with Disabilities Act information; not other countries' law.",
        "name": "U.S. Department of Justice — ADA Information Line",
        "sourceEvidence": "The official page identifies DOJ's ADA Information Line, says specialists answer questions about ADA requirements and complaints, and states calls are confidential. It notes employment, housing and air-travel referrals. Source: https://www.ada.gov/infoline/",
        "summary": "Ask accessibility specialists about ADA requirements, accommodations and complaint routes. Employment, housing and air-travel questions may be referred to other federal agencies.",
        "url": "https://www.ada.gov/infoline/"
      },
      {
        "authorship": "Disability Rights North Carolina; private, independent 501(c)(3) nonprofit and North Carolina's Protection and Advocacy agency.",
        "commercial": "DRNC discloses federal grants, private grants and donations as funding. Reviewed pages do not disclose commercial referral fees; this does not establish every donor or relationship.",
        "cost": "Information and services are free to North Carolinians with disabilities. Representation is selective and unavailable in most individual cases. Confirm intake availability by phone: 919-856-2195.",
        "jurisdiction": "North Carolina, United States — disability-related rights issues affecting North Carolinians with disabilities; priorities and resources limit case acceptance.",
        "name": "Disability Rights North Carolina — How We Help",
        "sourceEvidence": "DRNC identifies itself as an independent nonprofit with no-cost services: https://disabilityrightsnc.org/about/about-us/ . It cannot represent most individual cases: https://disabilityrightsnc.org/get-help/continuum-of-services/ . It lists supported decision-making among guardianship alternatives: https://disabilityrightsnc.org/our-work/guardianship/ . Its application page displayed an outdated holiday notice, so current intake availability should be confirmed: https://disabilityrightsnc.org/get-help/apply-for-legal-help/",
        "summary": "Free disability-rights information and selective legal help for North Carolinians with disabilities. Explore supported decision-making before guardianship; injury-insurance representation is not promised.",
        "url": "https://disabilityrightsnc.org/get-help/continuum-of-services/"
      }
    ],
    "steps": [
      "Identify your location and the setting, then describe the access barrier and the change you are requesting.",
      "Keep correspondence and dates; ask for the organization’s accessible request and complaint process.",
      "Use the appropriate official guidance and ask qualified local help about coverage, deadlines and next steps."
    ]
  },
  {
    "cautions": [
      "These US resources do not establish rights elsewhere. IDEA eligibility and school coverage differ from Section 504/ADA; disability does not automatically establish eligibility.",
      "General information, not individual legal or medical advice. Deadlines vary by jurisdiction and procedure; promptly consult qualified local help, and do not assume representation."
    ],
    "id": "education",
    "intro": "Education-rights routes depend on location, school type, and eligibility. These resources cover US special education and disability-discrimination protections, plus a North Carolina nonprofit advocacy service. They do not describe rights in other countries. Source-reviewed: November 5, 2026.",
    "resources": [
      {
        "authorship": "US federal government: US Department of Education. The page identifies federally funded parent support centers.",
        "commercial": "Government resource hub, not a commercial law-firm service. It links to Department-funded centers; the reviewed page does not describe paid legal referrals.",
        "cost": "Free public information. This hub does not provide individual legal representation; confirm particular services and any costs with linked centers.",
        "jurisdiction": "United States; IDEA early intervention and special education for eligible children and youth, with state-specific implementation.",
        "name": "US Department of Education — IDEA Parents and Families",
        "sourceEvidence": "Official page: Parent Training and Information Centers provide services in every state and listed US territories. It distinguishes IDEA from OCR's Section 504/ADA enforcement. https://sites.ed.gov/idea/parents-families/",
        "summary": "Find official special-education information and a local parent training center. The hub supports families navigating disability-related education needs; it is not a legal representation service.",
        "url": "https://sites.ed.gov/idea/parents-families/"
      },
      {
        "authorship": "Legal Aid of North Carolina, a nonprofit law firm; its Right to Education Project provides education advocacy resources.",
        "commercial": "The organization identifies itself as a nonprofit law firm providing free legal assistance; its homepage solicits donations. Reviewed education pages do not describe paid-service referrals.",
        "cost": "Free online information and advertised free civil legal help. Intake must confirm eligibility, case fit, and availability; representation is not guaranteed. No project-specific income threshold was established by the reviewed pages.",
        "jurisdiction": "North Carolina, United States; students in NC public schools, including charter schools. Individual representation is not offered for short-term suspensions or bullying, although workshops cover these issues.",
        "name": "Legal Aid of North Carolina — Education / Right to Education Project",
        "sourceEvidence": "Education page: 'Our team has limited capacity to take on individual cases.' https://legalaidnc.org/topic/education/ Project scope includes NC public-school students, including charter schools: https://legalaidnc.org/project/rep/ Nonprofit status/free-help description: https://legalaidnc.org/",
        "summary": "Provides self-advocacy tools and free civil legal-help intake for North Carolina public-school families facing enrollment, exclusionary discipline, special-education needs, or discrimination. Individual-case capacity is limited.",
        "url": "https://legalaidnc.org/topic/education/"
      },
      {
        "authorship": "US federal government: US Department of Education, Office for Civil Rights.",
        "commercial": "Federal agency complaint guidance, not a commercial legal-provider advertisement. The reviewed page does not describe paid legal referrals.",
        "cost": "Free public complaint guidance. OCR is a government enforcement route, not personal legal representation. The reviewed page does not expressly address filing fees.",
        "jurisdiction": "United States; Section 504 covers education programs receiving Department of Education financial assistance; ADA Title II covers public entities regardless of that funding. Verify institutional and issue coverage.",
        "name": "US Department of Education — Office for Civil Rights complaint guidance",
        "sourceEvidence": "Official guidance states that disability discrimination is prohibited by Section 504 and ADA Title II and explains covered educational institutions and consent when filing for others. https://www.ed.gov/laws-and-policy/civil-rights-laws/file-complaint/how-file-discrimination-complaint-ocr IDEA enforcement distinction: https://sites.ed.gov/idea/parents-families/",
        "summary": "Explains disability-discrimination complaints under Section 504 and ADA Title II, including covered schools and colleges. OCR enforces civil-rights laws; it does not enforce IDEA or serve as your lawyer.",
        "url": "https://www.ed.gov/laws-and-policy/civil-rights-laws/file-complaint/how-file-discrimination-complaint-ocr"
      }
    ],
    "steps": [
      "Gather school records, accommodation plans, evaluations, correspondence, and a dated account of concerns; keep copies.",
      "Ask the school in writing about evaluation, supports, and the applicable complaint or review process.",
      "Use the resource for your jurisdiction; confirm eligibility, current availability, and time limits with a parent center or qualified local adviser."
    ]
  },
  {
    "cautions": [
      "Appeal deadlines and rules vary by program, decision and jurisdiction. Read your notice and seek qualified local help promptly; do not assume one deadline applies everywhere.",
      "This is general information, not individual legal or medical advice. Agency guidance is not representation, and nonprofit intake does not guarantee assistance or a particular outcome."
    ],
    "id": "benefits",
    "intro": "A benefits denial, reduction or overpayment notice may offer a way to challenge the decision. Start with the program named in your notice. These resources cover United States Social Security appeals and North Carolina nonprofit help; they do not establish rules elsewhere. Sources reviewed: 2026-11-05.",
    "resources": [
      {
        "authorship": "Social Security Administration, a United States federal agency.",
        "commercial": "Agency-authored guidance; the page permits attorney or qualified-person assistance but does not recommend a named private provider.",
        "cost": "Free public information. This page does not provide legal representation or establish fees for hiring a representative.",
        "jurisdiction": "United States federal; Social Security Administration decisions only.",
        "name": "Social Security Administration — Appeal a decision we made",
        "sourceEvidence": "Reviewed 2026-11-05. SSA describes four review levels and states: ‘You may choose an attorney or other qualified person to help you with the appeal.’ Source: https://www.ssa.gov/apply/appeal-decision-we-made",
        "summary": "Explains reconsideration, a hearing, Appeals Council review and federal court review. You may choose an attorney or another qualified person to help; this is not guidance for every benefit program.",
        "url": "https://www.ssa.gov/apply/appeal-decision-we-made"
      },
      {
        "authorship": "Legal Aid of North Carolina, a statewide nonprofit law firm, as identified on its About Us page.",
        "commercial": "Nonprofit legal-service provider offering free assistance, not a paid private-law-firm referral. Its About Us page describes pro bono lawyer partnerships; this review does not establish every funding relationship.",
        "cost": "Free public information; free civil legal help for eligible low-income North Carolinians when assistance is accepted. Requesting help does not guarantee representation. Its separate free disability clinic provides general information only.",
        "jurisdiction": "North Carolina, United States; civil legal services for low-income North Carolinians.",
        "name": "Legal Aid of North Carolina — Government Benefits",
        "sourceEvidence": "Reviewed 2026-11-05. The benefits page says it represents denial, termination, reduction and overpayment cases: https://legalaidnc.org/topic/government-benefits/ . Its services page excludes new government-benefit applications: https://legalaidnc.org/our-services/ . Nonprofit status and free low-income civil services: https://legalaidnc.org/about-us/ .",
        "summary": "Apply for help with denial, termination, reduction or overpayment of public benefits. Services target low-income North Carolinians; new benefit applications are excluded, and requesting help does not guarantee representation.",
        "url": "https://legalaidnc.org/topic/government-benefits/"
      }
    ],
    "steps": [
      "Identify the benefit program, decision date, and appeal instructions in your notice; keep copies of the notice and supporting records.",
      "Use the responsible agency’s appeal guidance; ask about accessible formats or assistance if needed.",
      "Contact qualified local legal help promptly to check deadlines, eligibility, and whether representation is available."
    ]
  },
  {
    "cautions": [
      "These are U.S. resources; North Carolina nonprofit services are state-specific. Coverage and deadlines vary by law, location, employer, housing, and complaint route; seek qualified local help promptly.",
      "General information is not individual legal or medical advice. Agency reporting does not guarantee a remedy or a personal lawyer; DRNC representation is selective and may be delayed."
    ],
    "id": "housing-employment",
    "intro": "These resources explain disability-related housing and employment protections in the United States, with additional nonprofit help specifically for North Carolina residents. Use the jurisdiction labels to choose the appropriate route. They provide general information, not individual legal or medical advice. Sources reviewed November 5, 2026.",
    "resources": [
      {
        "authorship": "U.S. Department of Housing and Urban Development, Office of Fair Housing and Equal Opportunity — federal government agency.",
        "commercial": "Agency-authored resource; no commercial sponsor or paid-product endorsement identified on the reviewed HUD pages.",
        "cost": "Information is free to read. Agency complaint intake is not a personal legal-representation agreement. The reviewed page does not specify a filing fee; confirm separately retained legal-help costs.",
        "jurisdiction": "United States — federal fair housing and specified HUD-program civil-rights protections; not every landlord–tenant dispute or housing situation.",
        "name": "HUD — Report Housing Discrimination",
        "sourceEvidence": "HUD lists disability among Fair Housing Act protected classes and says anyone harmed or facing harm from a discriminatory housing practice may file an allegation. It provides online, phone, and mail routes. Source: https://www.hud.gov/reporthousingdiscrimination — reviewed 2026-11-05.",
        "summary": "Learn how to report suspected disability-related housing discrimination to HUD online, by phone, or by mail. Covers housing discrimination, not every landlord–tenant dispute.",
        "url": "https://www.hud.gov/reporthousingdiscrimination"
      },
      {
        "authorship": "U.S. Equal Employment Opportunity Commission — federal government agency.",
        "commercial": "Agency-authored resource; no commercial sponsor or paid-product endorsement identified on the reviewed EEOC rights and filing pages.",
        "cost": "Information is free to read. Rights guidance and agency enforcement are not a personal legal-representation agreement; confirm any independently retained lawyer’s costs separately.",
        "jurisdiction": "United States — ADA Title I generally covers employers with 15 or more employees. Federal employment falls under the Rehabilitation Act and uses a different complaint process; state/local laws may differ.",
        "name": "EEOC — Disability Discrimination and Employment Decisions",
        "sourceEvidence": "EEOC says accommodations can help someone apply for a job, perform duties, or enjoy employment benefits, subject to undue-hardship limits. It lists employer coverage as 15 or more employees. Source: https://www.eeoc.gov/disability-discrimination-and-employment-decisions . Separate federal complaint procedure: https://www.eeoc.gov/filing-charge-discrimination — reviewed 2026-11-05.",
        "summary": "Understand workplace disability discrimination, reasonable accommodations, confidentiality, and retaliation protections. Use EEOC’s linked filing guidance; federal employees and applicants follow a different complaint process.",
        "url": "https://www.eeoc.gov/disability-discrimination-and-employment-decisions"
      },
      {
        "authorship": "Disability Rights North Carolina — nonprofit, independent of state government, and North Carolina’s Protection and Advocacy organization.",
        "commercial": "DRNC discloses partial federal-grant funding plus private grants and donations. The reviewed service page does not name donors or establish particular commercial affiliations.",
        "cost": "Information and DRNC services are free. Free representation is limited to selected cases and unavailable in most individual cases. Confirm costs of external referrals separately.",
        "jurisdiction": "North Carolina, United States — residents with disabilities; information/technical assistance also for their families and advocates. Services depend on issue priorities and capacity, not every civil dispute.",
        "name": "Disability Rights North Carolina — How We Help",
        "sourceEvidence": "DRNC says it is 'unable to provide legal representation in most individual cases': https://disabilityrightsnc.org/get-help/continuum-of-services/ . Its homepage says services are free for NC residents with disabilities and lists employment and housing access: https://disabilityrightsnc.org/ — reviewed 2026-11-05. Homepage warns of longer response times; a stale intake closure notice does not establish current availability.",
        "summary": "North Carolina residents with disabilities can seek information, self-advocacy assistance, referrals, and sometimes free legal services. Housing and employment access are covered; individual representation is limited and not guaranteed.",
        "url": "https://disabilityrightsnc.org/get-help/continuum-of-services/"
      }
    ],
    "steps": [
      "Identify your location and whether the issue concerns housing discrimination, workplace accommodation, or another employment problem.",
      "Keep relevant notices, dates, messages, and accommodation requests together; use the appropriate agency’s guidance to understand available routes.",
      "Seek qualified local help promptly; ask about eligibility, representation availability, fees, and applicable deadlines before relying on a service."
    ]
  },
  {
    "cautions": [
      "Disability does not by itself establish incapacity. Guardianship restricts rights; consider less restrictive support. This information is not individual legal or medical advice.",
      "Laws, service eligibility, and deadlines vary by jurisdiction and proceeding. Confirm current service availability and seek qualified local help promptly for time-sensitive matters."
    ],
    "id": "decision-making",
    "intro": "Start with supported decision-making: a person chooses trusted supporters while keeping control of their decisions. Disability alone does not establish lack of capacity. These resources separate U.S. national education from North Carolina disability-rights help; they do not describe law worldwide. Source-reviewed: 2026-11-05.",
    "resources": [
      {
        "authorship": "Administration for Community Living, U.S. federal agency.",
        "commercial": "Government educational page; no commercial referral offer identified on the reviewed page. Linked outside organizations were not separately vetted.",
        "cost": "Free public information; individual representation is not offered on this resource page. Legal-document preparation and outside professional fees are not covered by this statement.",
        "jurisdiction": "United States — national education; guardianship law and procedures vary by state. Not a legal-representation service.",
        "name": "ACL — Alternatives to Guardianship",
        "sourceEvidence": "Reviewed 2026-11-05. ACL states: ‘SDM keeps decision-making control in the hands of the individual’ and explains that state guardianship laws vary. Source: https://acl.gov/programs/empowering-advocacy/alternatives-guardianship",
        "summary": "Explains supported decision-making, informal supports, and other guardianship alternatives. National education for people needing decision support and their supporters; state-specific legal requirements still need local checking.",
        "url": "https://acl.gov/programs/empowering-advocacy/alternatives-guardianship"
      },
      {
        "authorship": "Disability Rights North Carolina, nonprofit independent of state government and North Carolina's Protection and Advocacy agency.",
        "commercial": "Nonprofit; reports federal grants plus private grants and donations. No paid referral offer identified in the reviewed guardianship guidance; this is not a claim of no financial relationships.",
        "cost": "Free public information; DRNC states its services are free. Acceptance is not guaranteed, and it cannot represent most individual cases. Confirm current availability directly; the application page contains a stale holiday notice.",
        "jurisdiction": "North Carolina, United States — disability-related help for NC residents with disabilities; information and technical assistance also support their families and professional advocates. Representation is limited and priority-dependent.",
        "name": "Disability Rights NC — Self-determination and Guardianship",
        "sourceEvidence": "Reviewed 2026-11-05. DRNC says alternatives provide help ‘without taking away their freedom and independence’: https://disabilityrightsnc.org/our-work/guardianship/ . Its service page confirms nonprofit status and inability to represent most individual cases: https://disabilityrightsnc.org/get-help/continuum-of-services/ . Free-service statement: https://disabilityrightsnc.org/",
        "summary": "Explains guardianship alternatives and DRNC's work supporting autonomy and ending guardianships. North Carolina disability-related help; check service availability because individual representation is limited.",
        "url": "https://disabilityrightsnc.org/our-work/guardianship/"
      }
    ],
    "steps": [
      "Identify which decisions need support, the person's preferences, and trusted supporters they choose.",
      "Explore supported decision-making and other less restrictive options before considering guardianship.",
      "Check local rules and service eligibility; ask qualified local legal help about documents, existing orders, and any time-sensitive proceedings."
    ]
  },
  {
    "cautions": [
      "Deadlines, appeal routes, and eligibility vary by jurisdiction, policy, and claim. Seek qualified local help promptly; a regulator complaint may not preserve legal rights.",
      "General information only—not individual medical or legal advice. NCDOI cannot represent you or determine fault or claim value; Legal Aid NC excludes personal-injury cases."
    ],
    "id": "injury-insurance",
    "intro": "After an injury, health-coverage disputes, insurance complaints, and compensation claims may require different routes. These resources explain U.S. health-plan appeals and North Carolina assistance; they are not interchangeable or international legal guidance. Legal Aid’s limited civil services do not include personal-injury cases. Sources reviewed: 2026-11-05.",
    "resources": [
      {
        "authorship": "U.S. federal government resource operated by the Centers for Medicare & Medicaid Services, identified in its privacy policy.",
        "commercial": "Federal information, not a private law-firm recommendation. Its external-review page names MAXIMUS Federal Services as a submission route specifically for the HHS-administered process, not every plan.",
        "cost": "Free public information; no legal representation offered. HHS-administered external review is free; some other review routes may charge up to $25, as described on the external-review page.",
        "jurisdiction": "United States; general health-plan appeal information. The applicable review process depends on the plan and state; not personal-injury damages guidance.",
        "name": "HealthCare.gov — Appealing a health plan decision",
        "sourceEvidence": "Paraphrase: internal appeal asks the insurer to reconsider; external review uses an independent third party. https://www.healthcare.gov/appeal-insurance-company-decision/appeals/ Process and fee qualifications: https://www.healthcare.gov/appeal-insurance-company-decision/external-review/ CMS authorship: https://www.healthcare.gov/privacy/",
        "summary": "Explains internal appeals and independent external review for health-plan claim denials or coverage cancellation. Check your denial notice for the applicable process; this is not injury-compensation guidance.",
        "url": "https://www.healthcare.gov/appeal-insurance-company-decision/appeals/"
      },
      {
        "authorship": "North Carolina state insurance agency, Consumer Services Division.",
        "commercial": "State regulator, not an insurer or private law firm. No commercial legal referral is identified on the cited assistance page.",
        "cost": "Free public information. The cited complaint page does not state a filing fee; the department does not provide legal representation.",
        "jurisdiction": "North Carolina; insurance plans and companies subject to the department’s authority. Plans outside its authority are excluded.",
        "name": "North Carolina Department of Insurance — Assistance or File a Complaint",
        "sourceEvidence": "Paraphrase: can forward complaints and review insurer compliance; cannot act as your legal representative, establish fault or claim value, or address plans outside its authority. Consumer Services: 855-408-1212. https://www.ncdoi.gov/consumers/assistance-or-file-complaint",
        "summary": "Helps explain policies and investigate complaints involving insurance under North Carolina authority. It can review insurer compliance, but cannot determine fault, value claims, or provide legal representation.",
        "url": "https://www.ncdoi.gov/consumers/assistance-or-file-complaint"
      },
      {
        "authorship": "Legal Aid of North Carolina, a statewide nonprofit law firm providing civil legal services to low-income people.",
        "commercial": "Nonprofit law firm providing free civil services. Its About Us page describes pro bono lawyer partnerships; this does not establish paid personal-injury representation.",
        "cost": "Free public information and free eligible civil legal services; representation is not guaranteed for every applicant or issue.",
        "jurisdiction": "North Carolina; low-income residents with eligible civil issues involving basic human needs. Assistance depends on intake and case priorities; personal-injury cases are excluded.",
        "name": "Legal Aid of North Carolina — Our Services",
        "sourceEvidence": "Quote: ‘We do not handle personal injury cases or traffic cases.’ The page lists selected Medicaid, Medicare, Social Security and consumer disputes. https://legalaidnc.org/our-services/ Nonprofit status and free services: https://legalaidnc.org/about-us/",
        "summary": "Free civil legal help for eligible low-income North Carolinians, including selected benefits and consumer disputes. It explicitly excludes personal-injury cases; do not use it as an injury-damages referral.",
        "url": "https://legalaidnc.org/our-services/"
      }
    ],
    "steps": [
      "Keep policies, denial letters, bills, incident records, and a dated contact log; read each notice’s instructions.",
      "Identify your jurisdiction and insurance type; ask the appropriate regulator whether it can handle your complaint or help with an appeal.",
      "Ask a qualified local lawyer about injury compensation, deadlines, costs, and representation; check nonprofit eligibility for related benefits or consumer problems."
    ]
  }
];

export function filterLegalRightsResources(pathway: LegalRightsPathway, jurisdiction: string, query: string) {
  const normalized = query.trim().toLowerCase();
  return pathway.resources.filter(resource =>
    (jurisdiction === "all" || (jurisdiction === "north-carolina"
      ? /North Carolina|\bNC\b/.test(resource.jurisdiction)
      : jurisdiction === "us-national"
        ? !/North Carolina|\bNC\b/.test(resource.jurisdiction)
        : resource.jurisdiction === jurisdiction)) &&
    (!normalized || [resource.name, resource.summary, resource.jurisdiction, resource.authorship, resource.cost].some(value => value.toLowerCase().includes(normalized)))
  );
}
