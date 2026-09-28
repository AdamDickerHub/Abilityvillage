export type PartnershipReviewArea = {
  title: string;
  description: string;
  questions: readonly [string, string];
};

export type PartnershipSource = {
  label: string;
  href: string;
};

export type HubPartnershipProfile = {
  id: string;
  hubLabel: string;
  rootPath: string;
  pagePath: string;
  accent: string;
  eyebrow: string;
  headline: string;
  shortTagline: string;
  purpose: string;
  steps: readonly { title: string; text: string }[];
  reviewAreas: readonly PartnershipReviewArea[];
  urgentBoundary: string;
  sources: readonly PartnershipSource[];
};

const profile = (item: Omit<HubPartnershipProfile, "pagePath">): HubPartnershipProfile => ({
  ...item,
  pagePath: `${item.rootPath}/partner-with-us`,
});

/**
 * Public, hub-specific partnership standards. These are review questions—not
 * a scoring rubric, endorsement, eligibility decision, or professional advice.
 */
export const HUB_PARTNERSHIP_PROFILES = [
  profile({
    id: "parents",
    hubLabel: "Parents Resource Hub",
    rootPath: "/parents",
    accent: "oklch(0.72 0.15 55)",
    eyebrow: "Family-centered community partnerships",
    headline: "Help families make a clearer next choice.",
    shortTagline: "Practical, respectful guidance for families making informed support choices.",
    purpose: "Ability Village welcomes organizations, service providers, educators, advocates, and contributors whose public information can help families understand support options, connect with therapy or family services, and navigate school systems. Review looks for clear, current, family-centered, accessible information with appropriate limits.",
    steps: [
      { title: "Share clear family-facing details", text: "Tell us who the resource serves, where it operates, how families access it, likely costs or funding limits, and a current public contact." },
      { title: "Help us understand fit and safeguards", text: "We may ask about access, credentials, privacy, safeguarding, school or service-navigation materials, and what is outside the resource’s role." },
      { title: "Keep the pathway current", text: "Review the plain-language description with us and let Ability Village know when availability, access, contact details, or material information changes." },
    ],
    reviewAreas: [
      { title: "Family-centered respect and voice", description: "Families should be treated as knowledgeable partners, with space for culture, communication, priorities, and strengths.", questions: ["Does the resource invite the child’s and family’s priorities, preferences, culture, and communication needs into decisions?", "Is its language respectful and strengths-based rather than stigmatizing, coercive, or dismissive of parent knowledge?"] },
      { title: "Clear scope and trustworthy guidance", description: "Families need to know what a resource offers, who it is for, what it does not provide, and when information was checked.", questions: ["Does the description identify the service, intended audience, service area, eligibility, costs or funding limits, and important exclusions?", "Does it distinguish general education from individualized medical, therapeutic, educational, legal, or crisis advice and identify suitable referrals when needed?"] },
      { title: "Therapy and developmental-service transparency", description: "Therapy information should help families compare options without implying one approach is universally right.", questions: ["Are qualifications, setting, expected goals, family participation, and discussion of progress or concerns explained understandably?", "Does the resource avoid guaranteed outcomes and explain how families can ask questions, pause or change services, or seek another qualified opinion?"] },
      { title: "School navigation and educational access", description: "School guidance should support effective participation while recognizing that rights, eligibility, and timelines depend on context.", questions: ["Does the resource explain how families can communicate with school staff, request information or evaluation, prepare for meetings, and find support?", "Are rights, responsibilities, timelines, and local variation presented accurately without promising eligibility, placement, or school outcomes?"] },
      { title: "Safety, privacy, and practical access", description: "Children and families need proportionate information practices and realistic ways to use a service.", questions: ["Does the contributor explain what child or family information it collects, why, who may receive it, and how families can limit sharing?", "Can families identify accessible contact methods, language or communication accommodations, likely costs, and a realistic next step if the service is unavailable?"] },
    ],
    urgentBoundary: "For immediate danger, abuse, a medical emergency, or a mental-health crisis, contact local emergency or crisis services. This partnership page is not monitored for urgent support.",
    sources: [
      { label: "U.S. Department of Education: IDEA families", href: "https://sites.ed.gov/idea/parents-families/" },
      { label: "Family Voices: family-centered care", href: "https://familyvoices.org/familycenteredcare/" },
    ],
  }),
  profile({
    id: "caregivers",
    hubLabel: "Caregivers Resource Hub",
    rootPath: "/caregivers",
    accent: "oklch(0.55 0.15 140)",
    eyebrow: "Person-led caregiver partnerships",
    headline: "Make support easier to find for the people who provide care.",
    shortTagline: "Practical, person-led support for family and professional caregivers.",
    purpose: "The Caregivers Resource Hub welcomes contributors who help family or professional caregivers find trustworthy, respectful support. Review considers what a resource offers, who it serves, access, training or safeguards, costs and eligibility, and how public information stays current.",
    steps: [
      { title: "Describe the support plainly", text: "Share what the resource does, who it serves, where it is available, and the best public contact or referral link." },
      { title: "Answer fit and safety questions", text: "We may ask about access, costs, qualifications, supervision, privacy, accommodations, and the resource’s practical limits." },
      { title: "Confirm the public pathway", text: "Work with Ability Village on a clear description and provide updates when access, availability, or important details change." },
    ],
    reviewAreas: [
      { title: "Person-led, disability-respecting support", description: "Caregiver resources should center the cared-for person’s preferences, autonomy, communication, culture, and dignity.", questions: ["How does the resource include the cared-for person’s voice, choices, communication style, and accessibility needs?", "How does it avoid treating disability, dependence, or family caregiving as a lesser life or a single story?"] },
      { title: "Caregiver wellbeing and meaningful respite", description: "Useful support makes room for caregiver wellbeing, realistic breaks, and changing needs.", questions: ["What respite, peer support, education, or practical help is available to family and professional caregivers, and what limits apply?", "How are backup plans, cancellations, changing needs, and the caregiver’s own accessibility or language needs handled?"] },
      { title: "Care coordination and clear communication", description: "Care can involve many people, so consent, handoffs, roles, and next steps should be understandable.", questions: ["How does the resource support coordinated communication among people the cared-for person chooses to involve?", "What information is shared, with whom, and how can a person correct, withdraw, or limit that sharing?"] },
      { title: "Safety, boundaries, and trustworthy practice", description: "Caregiving resources should describe qualifications, supervision, safeguarding, complaints, and limits honestly.", questions: ["What training, oversight, safeguarding practices, and complaint or incident process apply to the service or program?", "What does the resource not provide, and how does it direct people to an appropriate professional or emergency service when needed?"] },
      { title: "Access, affordability, and practical fit", description: "A helpful resource should be reachable across cost, location, timing, transportation, language, and technology barriers.", questions: ["Who can use the resource, where and when is it available, and what barriers such as fees, eligibility, waitlists, transport, technology, or language should people know?", "Does the description explain how to request accommodations and what a person can expect at first contact?"] },
    ],
    urgentBoundary: "If someone may be in immediate danger, having a medical emergency, or unable to stay safe, contact local emergency services or an appropriate urgent-care professional now.",
    sources: [
      { label: "Family Caregiver Alliance", href: "https://www.caregiver.org/" },
      { label: "National Institute on Aging: end-of-life care", href: "https://www.nia.nih.gov/health/end-life/providing-care-and-comfort-end-life" },
    ],
  }),
  profile({
    id: "funding",
    hubLabel: "Funding & Grants Resource Hub",
    rootPath: "/funding",
    accent: "oklch(0.48 0.18 145)",
    eyebrow: "Transparent funding-resource partnerships",
    headline: "Help people find funding information they can verify.",
    shortTagline: "Clearer paths to disability funding, benefits, and planning resources.",
    purpose: "Ability Village welcomes contributors who make benefits navigation, grants, waivers, trusts, ABLE-style savings, and financial-planning education more understandable. The hub shares education and pathways—not individual legal, medical, or financial advice—and does not promise eligibility, funding, approval, or outcomes.",
    steps: [
      { title: "Share the public resource and scope", text: "Send a plain-language description, geographic or program scope, intended audience, and the official source or contact path." },
      { title: "Make rules and disclosures reviewable", text: "Provide eligibility details, dates, privacy and fee information, accessibility details, and any conflicts or referral incentives." },
      { title: "Keep changing information current", text: "Work with Ability Village on a verification-linked description and report updates to rules, deadlines, availability, or access." },
    ],
    reviewAreas: [
      { title: "Purpose, authority, and fit", description: "Benefits, grant, waiver, trust, and financial-tool information should have a clear public purpose and accountable source.", questions: ["Who operates or authorizes the resource, and can visitors verify that relationship from a public source?", "Does it fit this hub’s focus and explain its limits without implying guaranteed eligibility or funding?"] },
      { title: "Eligibility, geography, and pathway", description: "Rules can vary by program, location, applicant type, age, disability status, income, and resources.", questions: ["Does the resource identify who may apply or qualify, where it applies, and whether it serves individuals, families, organizations, or more than one audience?", "Does it point people to an official application, contact, referral, or verification pathway rather than asking the hub to determine eligibility?"] },
      { title: "Accuracy, currency, and verification", description: "Funding programs and deadlines change; people need dates and sources to confirm important details.", questions: ["When was the information reviewed or updated, and does it link to the governing agency, notice, plan, or rule?", "Can a visitor confirm deadlines, reporting duties, fees, or program availability before acting?"] },
      { title: "Plain-language and accessible education", description: "Complex topics should be understandable without oversimplification and usable across communication needs.", questions: ["Are terms such as waiver, special needs trust, ABLE account, benefits reporting, or grant eligibility explained in plain language with suitable caveats?", "Are materials usable with common assistive technologies and available in practical formats, languages, or contact methods for the intended audience?"] },
      { title: "Safety, privacy, and financial boundaries", description: "People seeking funding information can be vulnerable to scams, pressure, or unnecessary disclosure.", questions: ["Does the resource explain what personal or financial information it requests, why, how it protects it, and whether sharing is optional?", "Are fees, commissions, referrals, conflicts of interest, and professional limitations clear, with no pressure to buy a product or share account credentials?"] },
    ],
    urgentBoundary: "If benefits, food, housing, or personal safety are at immediate risk, contact the relevant local emergency or benefits agency. This hub cannot make an individual eligibility, legal, or financial determination.",
    sources: [
      { label: "Social Security: SSI", href: "https://www.ssa.gov/ssi" },
      { label: "Medicaid: Home & Community-Based Services", href: "https://www.medicaid.gov/medicaid/home-community-based-services" },
    ],
  }),
  profile({
    id: "education",
    hubLabel: "Education Resource Hub",
    rootPath: "/education",
    accent: "oklch(0.48 0.18 260)",
    eyebrow: "Accessible education-resource partnerships",
    headline: "Help families and students make informed school decisions.",
    shortTagline: "Review-first education support for informed family decisions.",
    purpose: "Ability Village welcomes contributors whose public resources help families understand special education, early intervention, IEPs, Section 504, schooling options, education tools, or school decisions. Review considers audience, service area, evidence or governing guidance, access and language, privacy, costs, conflicts, and a way to verify or update information.",
    steps: [
      { title: "Share the educational purpose", text: "Describe the resource, who it serves, where it applies, and how students or families can verify or contact the contributor." },
      { title: "Show the evidence and access details", text: "Provide supporting public guidance, accessibility information, cost or sponsorship disclosures, privacy practices, and clear limits." },
      { title: "Keep school information accurate", text: "Review the plain-language description and notify Ability Village when the resource, policy references, access path, or scope changes." },
    ],
    reviewAreas: [
      { title: "Right fit for the child’s stage and school context", description: "Resources should clearly identify their age range, setting, geography, eligibility assumptions, and limits.", questions: ["Does the resource identify the age range, education setting, location, and eligibility assumptions it applies to?", "Does it explain what it does not cover and point families toward an appropriate next step when fit is unclear?"] },
      { title: "Family and student participation", description: "Education decisions work best when families and students can understand the process and contribute.", questions: ["Can a family or student understand the resource well enough to prepare questions, participate in meetings, or compare options?", "Does it describe communication accommodations and avoid presenting one professional or school viewpoint as the only valid choice?"] },
      { title: "IEP, 504, and early-intervention accuracy", description: "Process information should use current, checkable guidance and carefully state local variation.", questions: ["Are legal or process explanations tied to current, checkable public guidance and careful about differences across states and school systems?", "Does the resource avoid promising an eligibility result, service, placement, or outcome for an individual child?"] },
      { title: "Useful tools, evidence, and transparency", description: "Checklists, assessments, and educational tools should explain purpose, limits, data practices, and commercial relationships.", questions: ["Does the contributor explain how the tool or recommendation was developed, what it can and cannot show, and when school-team input is appropriate?", "Are costs, sponsorship, commercial relationships, data collection, and privacy terms easy to find before a family signs up or shares information?"] },
      { title: "School choice, inclusion, and transition planning", description: "Families may weigh many settings and transition points; balanced information matters.", questions: ["Does the resource help families compare options using the child’s goals, access needs, learning environment, transportation, communication, and continuity of support rather than marketing alone?", "Does it identify transition points and encourage families to confirm services, timelines, and responsibilities with the relevant school or public agency?"] },
    ],
    urgentBoundary: "If a child is in immediate danger or there is suspected abuse, neglect, or a serious health or safety emergency, contact local emergency or safeguarding services right away.",
    sources: [
      { label: "U.S. Department of Education: IDEA", href: "https://sites.ed.gov/idea/about-idea/" },
      { label: "U.S. Department of Education: Section 504", href: "https://www.ed.gov/laws-and-policy/individuals-disabilities/section-504" },
    ],
  }),
  profile({
    id: "self-advocates",
    hubLabel: "Self-Advocates Resource Hub",
    rootPath: "/self-advocates",
    accent: "oklch(0.60 0.15 30)",
    eyebrow: "Self-advocate-led partnerships",
    headline: "Build resources that keep choice and voice with the person.",
    shortTagline: "Resources that keep choice, rights, and community life in the hands of self-advocates.",
    purpose: "Ability Village welcomes contributors who help people with disabilities make their own choices, understand and exercise rights, pursue work and education, find and keep housing, and participate fully in community life. Review considers accuracy, accessibility, person-centered practice, transparent eligibility and costs, and respect for self-advocacy and supported decision-making.",
    steps: [
      { title: "Lead with a clear, accessible overview", text: "Share who the resource serves, where it operates, available access features, costs or eligibility limits, and a contact for questions." },
      { title: "Show how choice and safety work", text: "We may ask about self-advocate involvement, consent, communication access, privacy, safeguards, feedback, and complaints." },
      { title: "Keep the listing accountable", text: "Clarify or update the description before publication and report material changes so the resource can be reviewed again." },
    ],
    reviewAreas: [
      { title: "Self-advocate voice and leadership", description: "People with disabilities should meaningfully shape a resource—not solely be its audience.", questions: ["How do people with disabilities shape the resource and have their feedback acted on?", "Does the resource support people to speak for themselves, choose allies, and take leadership roles?"] },
      { title: "Choice and supported decision-making", description: "Supports should help a person make informed choices while keeping control with the person.", questions: ["What choices can the person make, and how can they request the type of support that works for them?", "How does the resource avoid pressure, substitute decision-making, or treating a diagnosis or guardianship status as a reason to dismiss wishes?"] },
      { title: "Rights, accessibility, and communication", description: "Information should be usable across communication, sensory, cognitive, language, and mobility needs.", questions: ["What accessible formats, communication supports, and accommodation information are available?", "How are rights, eligibility limits, costs, conflicts of interest, and complaint or feedback routes explained in plain language?"] },
      { title: "Employment, education, and meaningful contribution", description: "Pathways to work, learning, volunteering, and civic life should reflect a person’s goals and needed accommodations.", questions: ["How does the resource help people pursue the work, education, or community role they choose, including reasonable supports?", "Does it describe real participation and advancement opportunities rather than only placement, attendance, or unpaid activity?"] },
      { title: "Housing, community inclusion, and safety", description: "Resources should promote privacy, community life, informed choice, and protection from coercion or harm.", questions: ["How does the resource support community-based housing and choices about location, roommates, visitors, and daily routines?", "What consent, privacy, safeguarding, and incident-response practices apply, and how can a person raise a concern without retaliation?"] },
    ],
    urgentBoundary: "If someone is in immediate danger or needs urgent protection, contact local emergency services or an appropriate crisis or safeguarding service.",
    sources: [
      { label: "Administration for Community Living: supported decision-making", href: "https://acl.gov/programs/consumer-control/supported-decision-making-program" },
      { label: "ADA: community integration", href: "https://www.ada.gov/topics/community-integration/" },
    ],
  }),
  profile({
    id: "housing",
    hubLabel: "Housing Resource Hub",
    rootPath: "/housing",
    accent: "oklch(0.48 0.15 145)",
    eyebrow: "Accessible housing-resource partnerships",
    headline: "Help people compare housing pathways with clarity and choice.",
    shortTagline: "Clear housing pathways, accessibility-aware supports, and informed choice.",
    purpose: "The Housing Resource Hub welcomes contributors sharing clear, current information about accessible, stable, and more independent living. Review considers housing or service fit, eligibility, physical and communication access, tenant rights, choice, privacy, practical supports, and a way to verify or update public information.",
    steps: [
      { title: "Share concrete housing details", text: "Provide the housing or service type, service area, eligibility, access features, contact path, costs or funding disclosures, and last-confirmed date." },
      { title: "Make access and rights reviewable", text: "We may ask about accommodations, modifications, tenancy boundaries, choice, privacy, complaints, and how a person can check availability." },
      { title: "Keep people from hitting dead ends", text: "Review the draft listing, report changes quickly, and support correction or removal if information becomes outdated or no longer fits the hub’s standards." },
    ],
    reviewAreas: [
      { title: "Housing option and eligibility clarity", description: "People need to understand the option, service area, eligibility, availability limits, and first steps.", questions: ["Can a person understand what housing option or housing-related service is offered, where it is available, and who may be eligible?", "Does the resource explain application, referral, waitlist, cost, and verification steps without promising placement or availability?"] },
      { title: "Accessibility and reasonable accommodation", description: "Accessibility should be described specifically, with a clear accommodation or modification process.", questions: ["What accessibility features, communication formats, and access barriers are documented for the housing or service?", "How can a person request an accommodation or modification, and who explains the process and any limits?"] },
      { title: "Supported living and person-directed choice", description: "Supports should help people live in the community while preserving privacy, dignity, and daily control.", questions: ["Which daily-living, tenancy, transportation, or community supports are available, and which are optional or provided by another entity?", "How does the resource support preferences, informed choice, privacy, and the ability to change or end services?"] },
      { title: "Tenant rights, safety, and fair treatment", description: "Nondiscrimination, accommodations, agreements, grievance routes, and non-retaliation should be clear.", questions: ["Does the resource explain relevant tenant responsibilities, complaint or appeal routes, and how disability-related accommodation requests are handled?", "Are safety expectations, privacy practices, incident reporting, and non-retaliation or anti-discrimination commitments easy to find?"] },
      { title: "Service quality and community connection", description: "Public information should show accountability and how a housing pathway connects to a fuller community life.", questions: ["Who is responsible for the housing or service, what are its boundaries, and are costs, funding, referrals, or conflicts of interest disclosed?", "What connections or supports help a person live, work, learn, travel, and participate in the community according to their goals?"] },
    ],
    urgentBoundary: "This hub is not emergency placement or individual legal advice. If someone faces immediate danger, abuse, or imminent homelessness, contact local emergency, crisis, shelter, or housing-authority services promptly.",
    sources: [
      { label: "HUD: Fair Housing Act overview", href: "https://www.hud.gov/helping-americans/fair-housing-act-overview" },
      { label: "Administration for Community Living: independent living", href: "https://acl.gov/ils-programs" },
    ],
  }),
  profile({
    id: "foster-care",
    hubLabel: "Foster Care Resource Hub",
    rootPath: "/foster-care",
    accent: "oklch(0.65 0.15 10)",
    eyebrow: "Child-centered, trauma-informed partnerships",
    headline: "Help children and families find safer, clearer support pathways.",
    shortTagline: "Review-first connections for children, families, kin, caregivers, and the people who support them.",
    purpose: "The Foster Care Resource Hub welcomes contributors offering clear, current, and respectful information or support related to foster care, child welfare, disability access, family and kinship support, placement services, reunification, guardianship, and adoption pathways. Review considers service scope, audience, access, safeguarding, accessibility, and information currency.",
    steps: [
      { title: "Describe the service and its audience", text: "Share the people and places served, access details, and relevant safety, privacy, and disability-accommodation information." },
      { title: "Help us review child and family safeguards", text: "We may ask about caregiver readiness, kinship and cultural respect, trauma-informed practice, accessibility, confidentiality, and public accountability." },
      { title: "Maintain an accurate, protective listing", text: "Review the public description and report changes, safety concerns, or material updates that could affect a family’s decision." },
    ],
    reviewAreas: [
      { title: "Placement safety and caregiver readiness", description: "Resources should support safe, stable, appropriately supported care without overstating what they can provide.", questions: ["What placement, caregiver, or support need does the resource address, and what is outside its scope?", "How are safety concerns, caregiver readiness, supervision, and referrals handled and explained to families?"] },
      { title: "Kinship, family connection, and cultural respect", description: "Families and trusted adults should be respected when safe connection is possible.", questions: ["How does the resource include relatives, fictive kin, parents, siblings, or other trusted connections where appropriate?", "How does it support culturally responsive communication and respect for a child’s identity, community, language, and family relationships?"] },
      { title: "Reunification and permanency pathways", description: "Temporary care, reunification, guardianship, kinship care, and adoption should be explained clearly and non-promotively.", questions: ["How does the resource explain its role in reunification, guardianship, adoption, or another permanency plan without promising an outcome?", "What information helps families understand eligibility, decision-making roles, timelines, or referrals to the responsible public agency or court?"] },
      { title: "Disability access and individualized support", description: "Children and adults with disabilities need accessible communication and individualized supports without stereotypes.", questions: ["What communication formats, accommodations, or reasonable modifications are available, and how can a person request them?", "How does the resource avoid disability stereotypes and account for individual strengths and support needs of children and adults?"] },
      { title: "Trauma-informed practice and accountability", description: "Public information should prioritize safety, participation, confidentiality, and clear routes for concerns.", questions: ["How does the service promote emotional and physical safety, choice, dignity, and participation for children and families?", "Who is responsible for keeping information current and responding to accessibility, safety, privacy, or service-quality concerns?"] },
    ],
    urgentBoundary: "If a child or another person may be in immediate danger, contact local emergency services or the appropriate child-protection reporting channel now.",
    sources: [
      { label: "Child Welfare Information Gateway: foster care", href: "https://www.childwelfare.gov/topics/permanency/foster-care/" },
      { label: "Child Welfare Information Gateway: trauma-informed practice", href: "https://www.childwelfare.gov/topics/casework-practice/trauma-informed-practice/" },
    ],
  }),
  profile({
    id: "dentistry",
    hubLabel: "Dentistry Resource Hub",
    rootPath: "/dentistry",
    accent: "oklch(0.60 0.15 200)",
    eyebrow: "Inclusive oral-health partnerships",
    headline: "Help people find more welcoming paths to dental care.",
    shortTagline: "Find more welcoming, accessible paths to dental and oral-health support.",
    purpose: "Ability Village welcomes dental practices, special-care dentistry services, educators, advocates, referral networks, and contributors that help people find respectful, accessible oral-health support. Review may cover public contacts and services, people served, access and communication options, referrals, geography, sedation or clinical boundaries, and currency. Inclusion is not an endorsement, clinical supervision, or guaranteed access.",
    steps: [
      { title: "Share practical access and service details", text: "Describe the public contact path, service area, eligibility, access features, referral details, and relevant sedation or clinical boundaries." },
      { title: "Explain special-care fit and safety", text: "We may ask about accommodations, communication, experience, consent, prevention education, referrals, and how information stays current." },
      { title: "Keep the next call informed", text: "Review the draft listing, support a review date, and report changes so people do not arrive expecting care that is unavailable." },
    ],
    reviewAreas: [
      { title: "Inclusive access and accommodations", description: "People should know what physical, sensory, communication, and appointment accommodations can be discussed before booking.", questions: ["What access features or reasonable accommodations can people request, and how do they request them?", "Can you explain limits such as equipment, building access, transport, appointment length, or support-person arrangements before booking?"] },
      { title: "Special-care expertise and person-centred communication", description: "Care should be tailored to a person’s communication, health, sensory, behavioral, and consent needs.", questions: ["What experience, training, or care pathways help the team support people with additional or special health-care needs?", "How do you learn a person’s communication preferences, medical and dental history, anxiety or sensory needs, and preferred involvement of a caregiver or supporter?"] },
      { title: "Prevention and everyday oral health", description: "Prevention information should be useful for people, families, caregivers, and support teams.", questions: ["What practical prevention or home-care education is available for the person, family, caregiver, or support team?", "How do you adapt education and follow-up for communication, sensory, dexterity, learning, or access needs?"] },
      { title: "Sedation and treatment-safety transparency", description: "Where sedation is relevant, a public description should be careful about assessment, consent, monitoring, alternatives, and limits.", questions: ["If sedation is offered or arranged, who assesses suitability, what consent and monitoring processes apply, and what preparation and aftercare information is provided?", "What alternatives, referral routes, and boundaries apply when a person’s needs exceed the service’s equipment, training, or setting?"] },
      { title: "Referral, continuity, and service clarity", description: "People need a clear picture of referrals, timing, coordination, and what happens if a service cannot meet needs.", questions: ["Who can refer, what information is needed, where is the service available, and what should a person expect after a referral is sent?", "How do you support continuity, information-sharing with consent, transitions between services, and return or onward referral when needed?"] },
    ],
    urgentBoundary: "For severe dental pain, uncontrolled bleeding, facial swelling, breathing or swallowing difficulty, or another suspected emergency, seek urgent local dental or emergency medical help rather than relying on this hub.",
    sources: [
      { label: "American Dental Association: special considerations", href: "https://www.ada.org/resources/practice/practice-management/special-considerations" },
      { label: "American Academy of Pediatric Dentistry: special health care needs", href: "https://www.aapd.org/research/oral-health-policies--recommendations/management-of-dental-patients-with-special-health-care-needs/" },
    ],
  }),
  profile({
    id: "advocates",
    hubLabel: "Advocates & Legal Resource Hub",
    rootPath: "/advocates",
    accent: "oklch(0.48 0.12 192)",
    eyebrow: "Rights-respecting advocacy partnerships",
    headline: "Help people understand rights and find the right kind of support.",
    shortTagline: "Connect with clear, accessible rights education and practical advocacy support.",
    purpose: "Ability Village welcomes disability advocates, legal-aid and rights organizations, educators, service providers, and community contributors who help people understand and exercise their rights. Review considers purpose, service area, accessibility, qualifications or authority, privacy, costs, eligibility, and how people can get help without being misled or pressured.",
    steps: [
      { title: "Describe the rights-support role", text: "Tell us who the resource serves, what disability-rights or advocacy support it provides, where it operates, and how people can reach it." },
      { title: "Make authority and boundaries clear", text: "Share public materials about qualifications, eligibility, accessible contact methods, costs, privacy, and referral limits." },
      { title: "Keep access honest and current", text: "Review the plain-language description and promptly report changes, corrections, complaints, or service closures for reconsideration." },
    ],
    reviewAreas: [
      { title: "Disability-rights focus and scope", description: "People should be able to tell whether a resource offers information, navigation, advocacy, or legal representation.", questions: ["Does the resource explain which disability-rights, advocacy, education, benefits, or accommodation needs it addresses?", "Does it distinguish general information, navigation, self-advocacy support, and legal representation so people know what to expect?"] },
      { title: "Education rights and systems navigation", description: "Education-related support should be understandable and point people toward appropriate public processes.", questions: ["Does the resource explain its role in education-rights support, such as IEP information, meeting preparation, referral, or dispute-process navigation?", "Are age, school, location, eligibility, and referral limits clear without promising a particular school outcome?"] },
      { title: "Benefits and legal-help boundaries", description: "Legal and benefits systems have rules, deadlines, jurisdictions, and limitations that need clear disclosure.", questions: ["Does the resource state whether it provides legal representation, benefits application help, advocacy, document support, or only education and referrals?", "Are jurisdiction, eligibility, costs, funding limits, conflicts of interest, and time-sensitive limits explained in plain language?"] },
      { title: "Accessibility and reasonable accommodations", description: "A referral should be reachable by people with different communication, sensory, cognitive, mobility, and technology needs.", questions: ["Does the resource offer accessible ways to contact it and explain how to request reasonable accommodations or communication support?", "Are language access, relay or alternative formats, physical or digital access, and expected response times described where relevant?"] },
      { title: "Privacy, safety, and trustworthy information", description: "Sensitive disability, education, benefits, and legal information requires careful data and source practices.", questions: ["Does the resource minimize sensitive information, explain consent and information-sharing practices, and provide a safe contact route?", "Are laws, agency procedures, forms, and educational materials dated or linked to authoritative sources so people can check for changes?"] },
    ],
    urgentBoundary: "This hub is not an emergency service or a substitute for individualized legal advice. If someone faces immediate danger, abuse, or a deadline that may affect their rights, contact emergency services or a qualified local legal or advocacy provider promptly.",
    sources: [
      { label: "ADA: disability rights guide", href: "https://www.ada.gov/resources/disability-rights-guide/" },
      { label: "National Disability Rights Network", href: "https://www.ndrn.org/about/" },
    ],
  }),
  profile({
    id: "technology",
    hubLabel: "Assistive Technology Resource Hub",
    rootPath: "/technology",
    accent: "oklch(0.55 0.15 260)",
    eyebrow: "User-informed technology partnerships",
    headline: "Help people choose technology that fits real life.",
    shortTagline: "Practical technology information, reviewed with the people who use it.",
    purpose: "Ability Village welcomes contributors who help people find assistive technology that is relevant, usable, safe, supported, and realistically accessible. Partnership is review-first: information about users, function, support, cost, safety, and informed choice helps the hub describe a resource carefully.",
    steps: [
      { title: "Share a useful, plain-language overview", text: "Explain who the resource serves, what it helps with, how to access it, and any costs, limits, safety information, or conflicts of interest." },
      { title: "Show access, privacy, and support details", text: "We may ask about compatibility, accessibility, data practices, training, repair, replacement, funding, and input from users and families." },
      { title: "Keep the listing ready for real-world change", text: "Review factual content and report changes to price, access, support, safety information, or availability." },
    ],
    reviewAreas: [
      { title: "Purpose, users, and real-world fit", description: "A resource should describe the activity or access barrier it supports, with match guided by the person’s goals and daily setting.", questions: ["What activity or access barrier is the resource intended to help with, and who may find it useful?", "How can a person, family, or support team tell whether it fits their goals, preferences, language, and everyday settings?"] },
      { title: "AAC and communication access", description: "Communication tools should support current and changing communication, not just a device purchase.", questions: ["What communication methods, languages, access options, and customization features does it support?", "What onboarding, partner training, ongoing review, or alternatives are available if communication needs change?"] },
      { title: "Physical, sensory, and safety considerations", description: "Equipment can affect positioning, movement, comfort, attention, durability, and safety.", questions: ["What setup, environment, user skills, or professional involvement does safe use require, and what are the important limits?", "How are comfort, positioning, sensory preferences, durability, cleaning, repair, and safety concerns addressed?"] },
      { title: "Accessibility, privacy, and dependable technology", description: "Apps and connected devices should be accessible, compatible, transparent about data, and dependable when people rely on them.", questions: ["What accessibility features, device requirements, offline or backup options, and compatibility information should users know before trying it?", "What personal data is collected or shared, what user controls exist, and how are updates, outages, account loss, or device failure handled?"] },
      { title: "Service, continuity, cost, and choice", description: "Selection, training, repair, replacement, and total cost can determine whether technology remains useful.", questions: ["What support is available for setup, training, troubleshooting, customization, repair, replacement, and changing needs, and who provides it?", "What are the full expected costs and locally verifiable funding, loan, trial, reuse, school, insurance, or other pathways?"] },
    ],
    urgentBoundary: "Assistive technology information is not emergency, diagnostic, treatment, mobility-fitting, or crisis advice. For an urgent safety or health concern, contact local emergency services or an appropriate qualified professional.",
    sources: [
      { label: "World Health Organization: assistive technology", href: "https://www.who.int/news-room/fact-sheets/detail/assistive-technology" },
      { label: "ASHA: augmentative and alternative communication", href: "https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/" },
    ],
  }),
  profile({
    id: "medical-tourism",
    hubLabel: "Medical Tourism Resource Hub",
    rootPath: "/medical-tourism",
    accent: "oklch(0.48 0.12 192)",
    eyebrow: "Accessible healthcare-travel partnerships",
    headline: "Help people plan healthcare travel with access and continuity in mind.",
    shortTagline: "Practical, accessible guidance for healthcare travel—and the care that continues after you return.",
    purpose: "Ability Village welcomes contributors who help people understand cross-border healthcare travel with dignity, accessibility, informed choice, and a realistic plan for care before, during, and after a trip. Review may cover role, geography, audience, accessibility, clinical or travel-health boundaries, coordination, privacy, and information currency. A listing is not an endorsement, referral, medical evaluation, or outcome guarantee.",
    steps: [
      { title: "Define the role and travel scope", text: "Share what part of the journey you support, the people and places served, accessibility features, and relevant credentials or policies." },
      { title: "Show how access, safety, and continuity work", text: "We may ask about accommodations, pricing or incentives, records, care handoffs, privacy, emergency boundaries, and public source material." },
      { title: "Keep details ready for change", text: "Review the description and report material changes, corrections, complaints, or safety concerns so Ability Village can revise or pause a listing." },
    ],
    reviewAreas: [
      { title: "Purpose, role, and scope", description: "People need to distinguish education, navigation, travel support, clinical care, advocacy, and commercial services.", questions: ["What specific part of cross-border healthcare travel do you support, and who is the intended audience?", "Which services, destinations, conditions, or decisions are outside your role, and how are those limits communicated?"] },
      { title: "Disability access across the journey", description: "Access can matter in planning, transportation, lodging, facilities, communication, equipment, and return travel.", questions: ["What concrete accommodations, communication options, equipment support, or accessibility information can you provide or verify?", "How do you identify and address access barriers that may differ by destination, airline, facility, language, or disability experience?"] },
      { title: "Informed choice and care quality", description: "A resource should support questions and realistic expectations without pressure or risk-free claims.", questions: ["What information helps people compare providers or facilities, understand uncertainties, and ask informed questions before committing to care?", "How do you avoid pressure, misleading promises, undisclosed incentives, or treating accreditation or testimonials as a guarantee of results?"] },
      { title: "Care coordination and records", description: "Cross-border care requires a workable handoff and usable records for subsequent support.", questions: ["How do you help coordinate pre-travel discussions, destination care, return-home follow-up, and responsibility for non-emergency concerns?", "Can people obtain understandable, complete records, including procedures, medications, devices, test results, and clinician contacts, in a usable format and language?"] },
      { title: "Safety, complications, privacy, and accountability", description: "Emergency access, complications, data practices, funding, referral incentives, and current information should be clear.", questions: ["What documented plan covers urgent evaluation, complications, disrupted travel, or continuity of essential treatment before and after the trip?", "What are your ownership, funding, referral, advertising, and information-sharing arrangements, and how can people verify or report concerns?"] },
    ],
    urgentBoundary: "If someone may be seriously ill, injured, or experiencing a complication during or after travel, contact local emergency services or an appropriate urgent healthcare service.",
    sources: [
      { label: "CDC Yellow Book: medical tourism", href: "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html" },
      { label: "CDC Travelers’ Health: disability", href: "https://wwwnc.cdc.gov/travel/page/disability" },
    ],
  }),
  profile({
    id: "mens-health",
    hubLabel: "Men’s Health Resource Hub",
    rootPath: "/mens-health",
    accent: "oklch(0.46 0.13 235)",
    eyebrow: "Accessible men’s health partnerships",
    headline: "Help people find respectful, disability-aware health support.",
    shortTagline: "Practical, inclusive paths to better health and support.",
    purpose: "Ability Village welcomes health services, care providers, educators, advocates, and contributors whose public resources help men find respectful mental and physical healthcare, disability-aware support, prevention information, wellness options, or practical routes into care. Review considers fit, accessibility, safety, and usefulness; it is not an endorsement or substitute for professional care.",
    steps: [
      { title: "Describe the health-support pathway", text: "Tell us what you offer, who it serves, where it is available, and the best public contact or resource link." },
      { title: "Show how access and safety are handled", text: "We may ask about accommodations, eligibility, costs, language, privacy, scope, crisis boundaries, and public information currency." },
      { title: "Keep the information welcoming and current", text: "Review the draft description, correct outdated details, and agree how changes or removal requests will be handled." },
    ],
    reviewAreas: [
      { title: "Whole-person mental and physical care", description: "Resources should recognize mental, emotional, social, and physical health as connected while clearly describing services and intended users.", questions: ["What mental-health, primary-care, specialty-care, or care-navigation support does the resource provide, and who is eligible to use it?", "How does it explain scope, limits, referrals, privacy, and the difference between education, peer support, and clinical care?"] },
      { title: "Men’s mental-health support and safety", description: "Support should be welcoming and non-stigmatizing without assumptions about masculinity, identity, or communication.", questions: ["How can a person seek help, ask questions, or involve a trusted support person, and what communication or appointment options are available?", "What guidance does the resource provide for urgent distress, crisis, or risk, including where to turn outside normal service hours?"] },
      { title: "Disability-aware and accessible care", description: "Care pathways should address mobility, sensory, cognitive, psychiatric, communication, and other access needs.", questions: ["What accessibility features, accommodations, communication aids, support-person policies, and accessible equipment or locations can people request?", "How can someone learn about barriers before an appointment and report an unmet accommodation or request an alternative way to receive service?"] },
      { title: "Physical health, prevention, and informed choice", description: "Health information should support professional evaluation and informed questions rather than self-diagnosis or guarantees.", questions: ["How is health information reviewed, dated, and presented so people can understand benefits, risks, alternatives, and when professional evaluation is appropriate?", "Does the resource help people prepare for visits, locate ongoing care, or follow up on concerns without promising outcomes or pressuring a choice?"] },
      { title: "Wellness, reach, and trust", description: "Wellness support should be realistic and people should be able to use it despite access barriers.", questions: ["What activities, classes, tools, or peer supports are offered, and how can participants adapt them to disability, health conditions, communication needs, or changing energy levels?", "What are the service area, hours, costs, referral requirements, language supports, transportation or remote options, and contact methods?"] },
    ],
    urgentBoundary: "If someone may be in immediate danger, is experiencing a medical emergency, or may act on thoughts of suicide or serious self-harm, contact local emergency services or an appropriate crisis service now.",
    sources: [
      { label: "National Institute of Mental Health: men and mental health", href: "https://www.nimh.nih.gov/health/topics/men-and-mental-health" },
      { label: "CDC: disability and healthcare access", href: "https://www.cdc.gov/disability-and-health/articles-documents/disabilities-health-care-access.html" },
    ],
  }),
  profile({
    id: "womens-health",
    hubLabel: "Women’s Health Resource Hub",
    rootPath: "/womens-health",
    accent: "oklch(0.58 0.15 345)",
    eyebrow: "Accessible women’s health partnerships",
    headline: "Help people find women’s health support that respects access and choice.",
    shortTagline: "Helping people find women’s health resources that respect access, choice, safety, and dignity.",
    purpose: "Ability Village welcomes health services, reproductive and maternal care teams, educators, advocates, and contributors whose public information can help people find respectful, accessible, and informed women’s health support. Review is supportive and information-focused, not an endorsement, clinical assessment, or promise of inclusion.",
    steps: [
      { title: "Share a clear service description", text: "Describe the people and places served, access and accommodation details, contact method, and important limits or referral information." },
      { title: "Explain how choice, access, and safety work", text: "We may ask about scope, consent, disability-aware access, trauma-informed practice, privacy, and continuity without requesting personal health information." },
      { title: "Maintain the public record", text: "Review the draft listing, confirm what is current, and report changes or corrections so the hub can update or remove information when needed." },
    ],
    reviewAreas: [
      { title: "Women’s health and reproductive-care scope", description: "Resources should clearly describe care, education, navigation, or support across reproductive, gynecologic, pregnancy, postpartum, and broader health needs.", questions: ["What women’s health, reproductive, pregnancy, postpartum, or educational support do you provide, and what is outside your scope?", "Who can use the resource, and what location, age, referral, appointment, or eligibility limits should be stated plainly?"] },
      { title: "Respectful choice and informed participation", description: "People should be addressed directly, treated with dignity, and supported to make informed choices about their bodies and care.", questions: ["How do you support a person’s questions, informed consent, preferences, and ability to accept, decline, or pause care?", "How can someone request private conversation, a chosen support person, or communication in a way that works for them?"] },
      { title: "Disability-aware access and accommodations", description: "Public information should cover physical, sensory, cognitive, communication, digital, scheduling, transport, and equipment access.", questions: ["What physical, sensory, cognitive, communication, digital, or scheduling accommodations can you provide, and how does a person request them?", "Are accessible equipment, interpreters or other communication supports, service-animal access, transportation information, or fee or coverage details available and current?"] },
      { title: "Trauma-informed and emotionally safe care", description: "Respectful care supports safety, voice, choice, collaboration, and resistance to retraumatization.", questions: ["How do staff seek permission, explain sensitive questions or examinations, offer choices, and respond if someone wants to stop or change the plan?", "What training, policies, or referral pathways help the team respond respectfully to trauma, abuse, violence, distress, or a difficult birth experience?"] },
      { title: "Continuity, maternal support, and safe referral", description: "People should understand follow-up, coordination, referral routes, and what happens when a resource cannot meet their needs.", questions: ["How do you support follow-up, care coordination, referrals, or transitions during pregnancy, birth, postpartum recovery, or ongoing reproductive care?", "How do you keep service details, availability, contact routes, and limits current, and what should someone do when you cannot meet their needs?"] },
    ],
    urgentBoundary: "If someone may be in immediate danger or needs urgent medical care, contact local emergency services or an appropriate urgent-care or crisis resource now.",
    sources: [
      { label: "ACOG: access to obstetric and gynecologic care for patients with disabilities", href: "https://www.acog.org/clinical/clinical-guidance/committee-statement/articles/2025/04/access-to-obstetric-and-gynecologic-care-for-patients-with-disabilities" },
      { label: "CDC: women with disabilities", href: "https://www.cdc.gov/womens-health/features/women-disabilities.html" },
    ],
  }),
  profile({
    id: "volunteers",
    hubLabel: "Volunteers Resource Hub",
    rootPath: "/volunteers",
    accent: "oklch(0.55 0.15 140)",
    eyebrow: "Inclusive volunteer-resource partnerships",
    headline: "Create meaningful, accessible ways for people to contribute.",
    shortTagline: "Connect people with meaningful, accessible volunteering—reviewed with care.",
    purpose: "Ability Village welcomes contributors who help people find meaningful, accessible volunteer roles or reliable community-service resources. Review helps public listings be clear about people served, volunteer tasks, available support, and protection of safety and dignity. A partnership invitation is not an endorsement, certification, or promise of placement.",
    steps: [
      { title: "Describe the opportunity honestly", text: "Share people served, volunteer tasks, location or format, access details, contact information, and public safeguarding or participation policies." },
      { title: "Review inclusion and safeguarding", text: "We may ask fair follow-up questions about adjustments, orientation, supervision, role boundaries, safer recruitment, reporting, and consent." },
      { title: "Keep the role accurate", text: "Confirm the plain-language listing and a review contact, then promptly report material changes, pauses, or safety concerns." },
    ],
    reviewAreas: [
      { title: "Meaningful role and community purpose", description: "Volunteer opportunities should have a clear community benefit and understandable expectations.", questions: ["What would a volunteer actually do, who would benefit, and what would a typical shift or activity involve?", "How do people with disabilities, families, or local community members shape or give feedback on the opportunity?"] },
      { title: "Accessibility and inclusive participation", description: "Inclusive volunteering removes avoidable barriers and makes reasonable adjustments possible.", questions: ["Which parts of the location, online platform, transport route, materials, and communication are accessible, and what adjustments or support can be discussed?", "How can a volunteer request an adjustment, use a preferred communication method, or take part through a flexible or remote option?"] },
      { title: "Volunteer welcome, supervision, and boundaries", description: "A safe role should explain orientation, training, supervision, and the limits of what a volunteer is expected to do.", questions: ["What induction, role-specific training, named supervision, and feedback route will volunteers receive?", "Which tasks are outside the role, and who is responsible when a volunteer or participant needs specialist, personal, or urgent support?"] },
      { title: "Safeguarding and reporting", description: "When roles include children or people at increased risk, safeguards and accessible reporting routes are essential.", questions: ["What screening, code of conduct, safeguarding training, supervision, and incident-reporting process applies to volunteers?", "How can a participant or volunteer report harm, bullying, exploitation, or a concern privately using an accessible communication route?"] },
      { title: "Clear information, consent, and accountability", description: "People should know commitments, conditions, data use, and who is responsible for responding to concerns.", questions: ["What should someone know before agreeing, including schedule, accessibility limits, expenses, checks, risks, and how to withdraw?", "Who is accountable for keeping the opportunity current and responding to questions, access requests, or complaints?"] },
    ],
    urgentBoundary: "If someone may be in immediate danger or abuse is suspected, do not wait for a listing review: contact local emergency services or the appropriate safeguarding or protection authority.",
    sources: [
      { label: "United Nations Volunteers: disability inclusion and volunteering", href: "https://knowledge.unv.org/index.php/theme/disability-inclusion-and-volunteering" },
      { label: "The Arc: inclusive volunteering", href: "https://thearc.org/resource/partnering-with-the-arc-on-inclusive-volunteering-projects/" },
    ],
  }),
  profile({
    id: "history",
    hubLabel: "History Resource Hub",
    rootPath: "/history",
    accent: "oklch(0.48 0.13 250)",
    eyebrow: "Accessible history-learning partnerships",
    headline: "Help children and families explore history with context and care.",
    shortTagline: "Help children and families explore history with context, curiosity, and access.",
    purpose: "The History Resource Hub welcomes organizations, educators, historians, families, and contributors who help children and caregivers explore the past in accessible, age-appropriate, well-contextualized ways. Review may cover audience, learning purpose, sources, accessibility, contributor permissions, and child-safety practices. A possible listing is not an endorsement or publication guarantee.",
    steps: [
      { title: "Share the learning purpose", text: "Describe the intended learners, learning goal, access options, sensitive content, and external links." },
      { title: "Make sources and safeguards reviewable", text: "We may ask about evidence, context, accessibility, permissions, attribution, data practices, and child-safety considerations." },
      { title: "Agree clear public wording", text: "If a resource fits the hub, review its wording, attribution, links, and review date, then report material changes or concerns." },
    ],
    reviewAreas: [
      { title: "Learning purpose and age fit", description: "History resources should have age-appropriate language, activities, and support for difficult topics.", questions: ["What ages, learning settings, and learning goals is the resource designed for?", "How do educators or caregivers introduce, explain, or follow up on difficult historical topics?"] },
      { title: "Evidence, context, and multiple perspectives", description: "Learners should be able to distinguish evidence from interpretation and understand context and gaps.", questions: ["What are the resource’s primary and secondary sources, and how are they identified or linked for review?", "How does the resource provide context and acknowledge perspectives that may be missing, contested, or represented through harmful stereotypes?"] },
      { title: "Accessible participation", description: "Materials should be meaningfully usable by children with varied disabilities, reading levels, communication styles, and sensory needs.", questions: ["Which access features or alternative formats are available for text, images, audio, video, and interactive activities?", "How have disabled learners, families, or accessibility practitioners informed testing, design, or feedback?"] },
      { title: "Child-friendly and family learning experience", description: "Resources should support curiosity without unnecessary data collection, commercial pressure, or unsafe exposure.", questions: ["What will a child see, hear, download, or be asked to do, and are sensitive themes clearly signposted?", "Does the resource require an account, collect personal information, show advertising, or link to third-party content, and how can families use it safely?"] },
      { title: "Educator usability, contributor rights, and safeguarding", description: "Preparation, permissions, attribution, and protections for children and contributors should be clear.", questions: ["What preparation, time, materials, permissions, or professional context does an educator need?", "Who owns or controls submitted material, and what consent, privacy, moderation, and reporting arrangements apply if children or identifiable people appear?"] },
    ],
    urgentBoundary: "If a resource presents an immediate risk to a child or includes suspected abuse, exploitation, or unsafe contact, do not use it while waiting for review; follow the relevant local safeguarding or emergency reporting route.",
    sources: [
      { label: "Library of Congress: primary sources for teachers", href: "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/" },
      { label: "U.S. National Archives: education", href: "https://www.archives.gov/education" },
    ],
  }),
] as const satisfies readonly HubPartnershipProfile[];

export const HUB_PARTNERSHIP_BY_ROOT = new Map(
  HUB_PARTNERSHIP_PROFILES.map((item) => [item.rootPath, item]),
);

export const HUB_PARTNERSHIP_BY_PAGE = new Map(
  HUB_PARTNERSHIP_PROFILES.map((item) => [item.pagePath, item]),
);
