export type HubCrisisScenario = {
  id: string;
  title: string;
  warning: string;
  now: string;
  followUp: string;
};

export type HubCrisisGuide = {
  slug: string;
  hubName: string;
  hubPath: string;
  accent: string;
  description: string;
  boundary: string;
  warningSigns: string[];
  responseSteps: string[];
  scenarios: HubCrisisScenario[];
  resources: { label: string; href: string; note: string }[];
};

const crisisLine = { label: "Call or text 988", href: "tel:988", note: "U.S. Suicide & Crisis Lifeline — call, text, or chat when emotional safety is at risk." };
const community211 = { label: "Find local help: 211", href: "https://www.211.org/", note: "Local housing, food, transport, utility, and crisis-support referrals." };

export const HUB_CRISIS_GUIDES: HubCrisisGuide[] = [
  {
    slug: "foster-care", hubName: "Foster Care", hubPath: "/foster-care", accent: "oklch(0.60 0.16 20)",
    description: "A trauma-informed safety and stabilization guide for foster parents, kinship caregivers, youth, and professionals.",
    boundary: "If a child or anyone else is in immediate danger, call 911 or follow the emergency procedure required by the child’s placement agency. This guide supports planning; it does not replace agency, medical, or emergency direction.",
    warningSigns: ["A placement may end suddenly or a child says they cannot stay safely.", "Behavior, self-harm risk, running away, or aggression escalates beyond the current safety plan.", "There are concerns about abuse, neglect, exploitation, or immediate loss of supervision."],
    responseSteps: ["Reduce stimulation, protect immediate safety, and use the child’s known regulation plan when possible.", "Contact the placement agency or on-call worker and document the facts, time, and safety steps taken.", "Ask for a written next-step plan: who is responsible, what happens tonight, and when the plan will be reviewed."],
    scenarios: [
      { id: "placement-disruption", title: "Placement disruption or unplanned removal", warning: "The child, caregiver, or agency says the placement cannot continue safely.", now: "Use the agency’s emergency placement process and ask for the on-call worker; do not make a child safety decision alone.", followUp: "Request a trauma-informed transition plan, medication and school continuity steps, and the next team meeting in writing." },
      { id: "trauma-escalation", title: "Trauma-driven behavioral escalation", warning: "Rapid changes in behavior, threats, unsafe running away, or inability to regulate.", now: "Follow the child’s safety plan, create space, avoid power struggles, and call emergency help if there is imminent harm.", followUp: "Share observations with the treatment and placement team; ask for a prevention and de-escalation update." },
      { id: "rights-safety", title: "Safety, abuse, or neglect concern", warning: "A child discloses harm, lacks safe supervision, or an essential need is not being met.", now: "Use required reporting and emergency channels immediately; preserve factual notes without investigating on your own.", followUp: "Ask the agency how the report, safety plan, and supports will be documented and monitored." },
    ],
    resources: [crisisLine, { label: "Childhelp hotline", href: "tel:18004224453", note: "Childhelp National Child Abuse Hotline: 1-800-422-4453." }, { label: "Child Welfare Information Gateway", href: "https://www.childwelfare.gov/", note: "Family and child welfare information and state contacts." }, community211],
  },
  {
    slug: "parents", hubName: "Parents & Families", hubPath: "/parents", accent: "oklch(0.72 0.15 55)",
    description: "A family-centered crisis guide for moments when health, behavior, school, or caregiver capacity changes quickly.",
    boundary: "Call 911 for immediate danger. If emotional safety is at risk, call or text 988. These steps help families organize support while seeking the right professional or emergency care.",
    warningSigns: ["A child’s behavior, mood, communication, or physical condition changes suddenly.", "A caregiver feels unable to keep everyone safe or is approaching burnout.", "A school, provider, or care arrangement breaks down without a safe alternative."],
    responseSteps: ["Name the immediate safety need first: medical care, emotional support, supervision, transport, or a safe place.", "Use a short factual record of what changed, what has been tried, and who needs to be contacted.", "Ask for a concrete next step, time frame, and follow-up contact rather than trying to solve every issue at once."],
    scenarios: [
      { id: "behavioral-escalation", title: "Acute behavioral escalation", warning: "Physical aggression, self-harm risk, elopement, or distress beyond the family’s usual plan.", now: "Reduce demands and stimulation, protect safety, use familiar regulation tools, and call emergency help if harm is imminent.", followUp: "Contact the treating team and update the written safety or behavior plan with what happened and what helped." },
      { id: "school-crisis", title: "School safety or placement crisis", warning: "A child is excluded, unsafe, restrained, bullied, or sent home without an appropriate support plan.", now: "Document facts, request the school’s written incident record and immediate safety plan, and prioritize the child’s wellbeing.", followUp: "Request a team meeting and use the IEP, 504, or advocacy resources to plan next steps." },
      { id: "caregiver-collapse", title: "Caregiver capacity collapse", warning: "Sleep loss, panic, isolation, or exhaustion means the family cannot maintain safe routines.", now: "Call a trusted person, provider, respite contact, or crisis line; do not wait until the situation becomes unsafe.", followUp: "Make a short backup-care list and schedule a realistic review of supports and respite." },
    ],
    resources: [crisisLine, { label: "Text HOME to 741741", href: "sms:741741?body=HOME", note: "Crisis Text Line for free, confidential text support in the U.S." }, { label: "Find a Parent Center", href: "https://www.parentcenterhub.org/find-your-center/", note: "Parent Training and Information Centers for education support." }, community211],
  },
  {
    slug: "caregivers", hubName: "Caregivers", hubPath: "/caregivers", accent: "oklch(0.55 0.15 140)",
    description: "A safety and backup-planning guide for family and professional caregivers when care needs change faster than support.",
    boundary: "Call 911 when someone is in immediate danger. A caregiver crisis is a real safety concern; asking for backup early protects both the caregiver and care recipient.",
    warningSigns: ["You are too exhausted, ill, or overwhelmed to safely complete essential care.", "A care recipient’s medical, behavioral, or mobility needs change abruptly.", "A paid or family caregiver suddenly cannot continue and there is no backup."],
    responseSteps: ["Secure immediate safety, medications, mobility needs, and supervision before addressing paperwork or schedules.", "Call the listed backup person, provider, agency, or 211; state the specific coverage gap and the time it begins.", "Write down key medications, routines, contacts, and access needs for the next helper."],
    scenarios: [
      { id: "burnout", title: "Severe burnout or compassion fatigue", warning: "Persistent panic, anger, numbness, insomnia, or thoughts that you cannot go on safely.", now: "Put another safe adult or service in the loop and use 988 or emergency support if emotional safety is at risk.", followUp: "Arrange respite, a medical or mental-health check-in, and a realistic backup-care plan." },
      { id: "care-escalation", title: "Sudden escalation in care needs", warning: "New falls, wandering, medication problems, unsafe behavior, or rapid functional decline.", now: "Use the clinical or emergency plan and seek urgent medical direction when symptoms are acute or dangerous.", followUp: "Update provider instructions, equipment needs, and who can safely help with the changed routine." },
      { id: "caregiver-loss", title: "Loss of a primary caregiver", warning: "The usual caregiver is hospitalized, incapacitated, or no longer available.", now: "Use the backup contacts and agency after-hours line; call 211 if no safe coverage is available.", followUp: "Document the temporary plan and begin a longer-term continuity-of-care review." },
    ],
    resources: [crisisLine, { label: "Caregiver Action Network", href: "https://www.caregiveraction.org/", note: "Caregiver education and support resources." }, { label: "Eldercare Locator", href: "https://eldercare.acl.gov/", note: "Local aging and caregiver support: 1-800-677-1116." }, community211],
  },
  {
    slug: "self-advocates", hubName: "Self-Advocates", hubPath: "/self-advocates", accent: "oklch(0.60 0.15 30)",
    description: "A self-directed guide for protecting safety, rights, housing, support staff, communication access, and independence.",
    boundary: "You deserve clear, accessible help. Call 911 for immediate danger, and use 988 for emotional crisis support. If possible, ask a trusted person to stay connected while you get help.",
    warningSigns: ["A support worker, housing situation, benefit, or accessible transport arrangement stops without a safe alternative.", "Someone is threatening, exploiting, isolating, or controlling you.", "You cannot safely communicate, travel, access medication, food, or essential care."],
    responseSteps: ["Move toward a safer accessible place or contact a trusted person who knows your communication needs.", "State the immediate need in plain language: safe ride, interpreter/AAC access, medication, housing, or protection.", "Save names, dates, and messages when safe to do so; ask for a written next step."],
    scenarios: [
      { id: "support-loss", title: "Sudden loss of support staff", warning: "A PCA, aide, interpreter, or essential support worker does not arrive.", now: "Call the agency or backup contact and state what essential task cannot be done safely without support.", followUp: "Request a written backup staffing plan and identify at least two alternate contacts." },
      { id: "housing-danger", title: "Unsafe housing or displacement", warning: "Lockout, eviction threat, unsafe utilities, harassment, or a residence that is inaccessible after a change.", now: "Seek a safe accessible location, call 211 or emergency services as needed, and contact tenant or protection resources.", followUp: "Document notices and access barriers; ask a protection and advocacy organization about next steps." },
      { id: "exploitation", title: "Abuse, neglect, or financial exploitation", warning: "Someone controls money, medication, communication, care, or access to leave.", now: "Call 911 if in immediate danger; contact Adult Protective Services or a trusted advocate when safe.", followUp: "Ask for rights-protection support and a safe method of communicating with providers or agencies." },
    ],
    resources: [crisisLine, { label: "Find your P&A agency", href: "https://www.ndrn.org/about/ndrn-member-agencies/", note: "Protection and Advocacy agencies for disability rights support." }, { label: "Adult Protective Services", href: "https://eldercare.acl.gov/", note: "Use local APS reporting channels for adult abuse or neglect concerns." }, community211],
  },
  {
    slug: "advocates", hubName: "Advocates & Legal", hubPath: "/advocates", accent: "oklch(0.55 0.15 260)",
    description: "An escalation guide for urgent disability-rights, service, education, benefits, and housing issues.",
    boundary: "A crisis guide cannot replace an attorney, emergency service, or a program’s official appeal process. Use it to preserve safety, record facts, and identify the right next contact.",
    warningSigns: ["An essential service, medication, support worker, school placement, or housing arrangement stops abruptly.", "There is an appeal, hearing, discharge, or safety deadline with no clear plan.", "A person’s rights, safety, communication access, or due-process protections may be at risk."],
    responseSteps: ["Protect immediate safety and secure time-sensitive documents, notices, and contact names.", "State the remedy needed, deadline, and impact in a short factual request.", "Contact the relevant P&A, Parent Center, ombudsman, or legal aid organization for the next appropriate escalation."],
    scenarios: [
      { id: "service-loss", title: "Loss of essential services", warning: "A school, waiver, Medicaid, or community support service is reduced or ends without a safe alternative.", now: "Request the decision and notice in writing, ask how to keep services in place during review, and record deadlines.", followUp: "Contact the relevant advocate or P&A organization and prepare a short timeline with documents." },
      { id: "rights-violation", title: "Urgent rights or accessibility violation", warning: "A person is excluded, restrained, denied communication access, or unable to safely use a program or service.", now: "Address immediate safety first; request the incident record and interim access plan in writing.", followUp: "Use P&A, OCR, or disability-rights support to identify the correct complaint or advocacy pathway." },
      { id: "deadline", title: "Critical appeal or legal deadline", warning: "A notice sets a short hearing, appeal, discharge, or termination deadline.", now: "Calendar the deadline, save the notice, and contact an advocate or legal aid provider immediately.", followUp: "Maintain a simple timeline and send written confirmation of requested next steps." },
    ],
    resources: [{ label: "National Disability Rights Network", href: "https://www.ndrn.org/", note: "Find Protection and Advocacy support in every state and territory." }, { label: "Find a Parent Center", href: "https://www.parentcenterhub.org/find-your-center/", note: "Education advocacy and parent support." }, community211, crisisLine],
  },
  {
    slug: "technology", hubName: "Assistive Technology", hubPath: "/technology", accent: "oklch(0.48 0.12 192)",
    description: "A safety and continuity guide for AAC, mobility, hearing, vision, power, and essential assistive technology failures.",
    boundary: "Call 911 when a device or power failure creates immediate danger, especially when life-support, safety, or emergency communication is affected. Do not delay urgent care while troubleshooting.",
    warningSigns: ["An AAC, mobility, communication, hearing, vision, or health-support device fails without a safe backup.", "Power, charging, software, or connectivity loss affects safety or essential communication.", "An emergency alert cannot be received or understood accessibly."],
    responseSteps: ["Use the backup communication, mobility, or low-tech plan first.", "Call the manufacturer, supplier, agency, or emergency services based on the immediate safety impact.", "Record model, error, contact, and what backup was used so the prevention plan can be improved."],
    scenarios: [
      { id: "aac-failure", title: "AAC or communication system failure", warning: "The person cannot reliably communicate needs, consent, pain, or emergency information.", now: "Use a printed communication board, gestures, alphabet board, or trusted interpreter; call emergency help if safety cannot be communicated.", followUp: "Ask the AAC team for a low-tech backup and a device-repair or loaner plan." },
      { id: "power-outage", title: "Power loss affecting essential technology", warning: "Charging, refrigeration, lift, oxygen, suction, or other safety-critical equipment is compromised.", now: "Follow the device emergency plan, move to a powered safe location if needed, and call 911 for immediate health risk.", followUp: "Register with local emergency management when appropriate and keep a written power-outage checklist." },
      { id: "mobility-failure", title: "Mobility or transfer equipment failure", warning: "A wheelchair, lift, ramp, or positioning device failure prevents safe movement.", now: "Avoid unsafe transfers; call the supplier, backup support, or emergency help if the person cannot be safely moved.", followUp: "Document the repair need and identify a loaner or backup mobility plan." },
    ],
    resources: [crisisLine, { label: "Assistive Technology Industry Association", href: "https://www.atia.org/", note: "Assistive technology education and resources." }, { label: "Find state AT programs", href: "https://at3center.net/state-at-programs/", note: "State assistive technology program directory." }, community211],
  },
  {
    slug: "housing", hubName: "Housing", hubPath: "/housing", accent: "oklch(0.60 0.13 250)",
    description: "A housing safety and displacement guide for urgent eviction, lockout, unsafe conditions, abuse-related relocation, and utility loss.",
    boundary: "Call 911 when violence, fire, medical danger, or immediate threats are present. This guide helps organize housing support; it is not legal advice.",
    warningSigns: ["An eviction notice, lockout threat, utility shutoff, foreclosure notice, or sudden shelter loss.", "The home is unsafe, inaccessible, uninhabitable, or affected by violence.", "There is no accessible place to sleep or store medication, equipment, or essential supports."],
    responseSteps: ["Secure a safe accessible place for tonight first, including medication, mobility, and communication needs.", "Save notices, photos, names, and dates; call 211 or local legal/housing resources for the fastest appropriate referral.", "Ask for written confirmation of shelter, temporary accommodation, or next agency contact."],
    scenarios: [
      { id: "eviction", title: "Eviction, lockout, or sudden displacement", warning: "A notice, removal threat, or denial of entry leaves the household without safe housing.", now: "Call 211, local legal aid, or emergency shelter resources; call 911 if safety or violence is involved.", followUp: "Keep all notices and request reasonable-accommodation information where applicable." },
      { id: "unsafe-home", title: "Unsafe or uninhabitable home", warning: "Heat, water, accessibility, mold, structural, or safety failures create a health risk.", now: "Move to a safe location if necessary and contact local housing code or emergency resources.", followUp: "Document conditions and request repairs or an accommodation in writing." },
      { id: "abuse-relocation", title: "Emergency relocation because of abuse", warning: "Threats, coercion, stalking, or violence make staying unsafe.", now: "Call 911 if immediate danger exists, or contact a domestic violence hotline for confidential safety planning.", followUp: "Ask about accessible shelter, transportation, benefits, and housing-relocation options." },
    ],
    resources: [community211, { label: "National Domestic Violence Hotline", href: "tel:18007997233", note: "Call 1-800-799-7233 or text START to 88788 for confidential support." }, { label: "HUD housing help", href: "https://www.hud.gov/helping-americans", note: "Federal housing assistance information and local resources." }, crisisLine],
  },
  {
    slug: "education", hubName: "Education", hubPath: "/education", accent: "oklch(0.50 0.15 220)",
    description: "A school safety and urgent advocacy guide for disability-related education crises and high-stakes breakdowns.",
    boundary: "Call 911 for immediate danger. This guide supports school communication and rights planning; it does not replace emergency direction or individualized legal advice.",
    warningSigns: ["A student is unsafe, restrained, bullied, excluded, or sent home repeatedly without a plan.", "A school says it cannot serve the student or changes placement without a clear safety and support process.", "A caregiver receives an urgent notice, suspension, discipline, or meeting request with little time to respond."],
    responseSteps: ["Prioritize the student’s immediate safety and emotional regulation before debating policy.", "Request factual incident records, the interim safety plan, and the next meeting in writing.", "Bring a trusted support person or advocate and use the IEP/504 documentation to focus on needed supports."],
    scenarios: [
      { id: "restraint", title: "Seclusion, restraint, or safety incident", warning: "The student reports harm, fear, restraint, isolation, or an unsafe response at school.", now: "Ask for the incident record and immediate safety plan; seek medical attention when needed.", followUp: "Request a team meeting and review prevention, de-escalation, communication, and support needs." },
      { id: "exclusion", title: "School exclusion or placement breakdown", warning: "The student is sent home, suspended, or told services cannot continue.", now: "Request the decision, reason, and interim educational plan in writing.", followUp: "Contact a Parent Center or advocate and prepare relevant IEP, 504, evaluation, and incident documents." },
      { id: "bullying", title: "Severe bullying or harassment", warning: "The student avoids school, reports threats, experiences disability harassment, or becomes unsafe in transit or class.", now: "Report safety concerns using the school’s process and request immediate supervision or safety supports.", followUp: "Ask for a documented prevention plan and track follow-up dates and contacts." },
    ],
    resources: [{ label: "Find a Parent Center", href: "https://www.parentcenterhub.org/find-your-center/", note: "Family education support and advocacy." }, { label: "U.S. Department of Education OCR", href: "https://www.ed.gov/about/ed-offices/ocr", note: "Civil rights information and complaint resources." }, { label: "National Disability Rights Network", href: "https://www.ndrn.org/", note: "Protection and Advocacy support." }, crisisLine],
  },
  {
    slug: "funding", hubName: "Funding & Grants", hubPath: "/funding", accent: "oklch(0.60 0.14 85)",
    description: "A benefits and financial-stability guide for sudden coverage loss, appeal deadlines, housing risk, and essential-expense gaps.",
    boundary: "Call 911 for immediate danger. This guide is educational and cannot determine benefits eligibility, tax consequences, or legal rights in an individual case.",
    warningSigns: ["A Medicaid, SSI, SSDI, waiver, or insurance notice creates an urgent loss of support.", "Housing, food, utilities, medication, or accessible transportation cannot be maintained.", "A deadline, overpayment notice, collection action, or financial exploitation concern is time-sensitive."],
    responseSteps: ["Protect immediate essentials first: safety, housing, food, medication, and transport.", "Save every notice and calendar the deadline; ask the program how to request review, continuation, or an accommodation.", "Contact 211, benefits counseling, P&A, or a trusted legal/financial resource for the next appropriate referral."],
    scenarios: [
      { id: "benefit-loss", title: "Sudden benefit or coverage loss", warning: "A notice says benefits, care hours, coverage, or a waiver service will stop or change.", now: "Read the deadline, request the decision in writing if needed, and ask how to file a review or appeal.", followUp: "Contact an advocate or benefits counselor with the notice, dates, and service impact." },
      { id: "essential-gap", title: "Essential expense or housing gap", warning: "Rent, utilities, food, medication, or accessible transport cannot be covered.", now: "Call 211 and relevant provider hardship lines; prioritize safety-critical expenses.", followUp: "Build a short expense and contact list, then explore benefits, grants, and payment-plan options." },
      { id: "exploitation", title: "Financial exploitation or predatory debt", warning: "Pressure to sign, unusual withdrawals, threats, scams, or lending practices create risk.", now: "Pause transactions when safe, contact the financial institution, and seek protection or consumer support.", followUp: "Document contacts and ask a trusted advocate, P&A, or legal resource about next steps." },
    ],
    resources: [community211, { label: "Social Security", href: "https://www.ssa.gov/", note: "SSI and SSDI information and contacts." }, { label: "Medicaid.gov", href: "https://www.medicaid.gov/", note: "State Medicaid program information." }, { label: "Consumer Financial Protection Bureau", href: "https://www.consumerfinance.gov/", note: "Consumer financial protection resources." }],
  },
  {
    slug: "dentistry", hubName: "Dentistry", hubPath: "/dentistry", accent: "oklch(0.60 0.15 200)",
    description: "An accessible dental urgent-care guide for severe pain, injury, swelling, medication reactions, sensory distress, and care continuity.",
    boundary: "Call 911 or go to emergency care for trouble breathing, uncontrolled bleeding, spreading facial swelling, severe injury, or signs of a serious medication reaction.",
    warningSigns: ["Facial swelling, fever, trouble breathing or swallowing, uncontrolled bleeding, or severe trauma.", "A broken appliance, tooth injury, or pain makes eating, communicating, or sleeping unsafe.", "Sensory distress, panic, or communication barriers prevent safe dental care."],
    responseSteps: ["Address airway, bleeding, fever, and severe trauma first; seek emergency care when signs are serious.", "Call the dental office or urgent dental provider and state accessibility, communication, medication, and sensory needs clearly.", "Bring communication tools, medication information, and a support person when possible."],
    scenarios: [
      { id: "swelling", title: "Severe dental pain or facial swelling", warning: "Swelling, fever, spreading pain, or difficulty eating, swallowing, or breathing.", now: "Seek urgent dental or emergency care; call 911 if breathing or swallowing is affected.", followUp: "Ask for an accessible follow-up plan, medication instructions, and prevention or specialty referral." },
      { id: "trauma", title: "Dental trauma or uncontrolled bleeding", warning: "A tooth is knocked out, the mouth is injured, or bleeding does not stop.", now: "Use emergency care guidance and seek immediate evaluation; do not delay if bleeding is uncontrolled.", followUp: "Ask the dental team for aftercare, pain, diet, and communication-access instructions." },
      { id: "sensory", title: "Sensory panic or inability to complete care", warning: "Distress, shutdown, panic, or communication needs make a procedure unsafe to continue.", now: "Pause when safe, use the person’s regulation and communication supports, and ask for a sensory-informed plan.", followUp: "Plan a gradual, consent-centered return with accommodations or referral if needed." },
    ],
    resources: [{ label: "Poison Control", href: "tel:18002221222", note: "Medication or exposure guidance: 1-800-222-1222." }, { label: "Find urgent dental care", href: "https://www.mouthhealthy.org/", note: "American Dental Association oral-health information." }, crisisLine, community211],
  },
  {
    slug: "medical-tourism", hubName: "Medical Tourism & Care Travel", hubPath: "/medical-tourism", accent: "oklch(0.48 0.12 192)",
    description: "A specialty-care travel safety and continuity plan for urgent travel disruption, care changes, records access, and post-travel support.",
    boundary: "Medical tourism is not emergency care. If someone is in immediate danger or has a serious acute symptom, use local emergency services first. Do not travel for care until an urgent condition is stabilized.",
    warningSigns: ["A traveler becomes acutely ill, loses access to medication, equipment, communication, or a safe place to stay.", "A provider cancels, changes the plan, requests unexpected payment, or cannot meet disability accommodations.", "There is no clear follow-up, records-transfer, companion, transport, or contingency plan."],
    responseSteps: ["Use local emergency services for immediate danger and contact the treating provider or travel insurer for time-sensitive care coordination.", "Keep copies of the care plan, medication list, accessibility needs, insurance contacts, and return-travel options accessible offline.", "Pause non-urgent travel when continuity, consent, records, or accessibility cannot be safely confirmed."],
    scenarios: [
      { id: "care-cancellation", title: "Care cancellation or unsafe provider change", warning: "A procedure, appointment, or promised accessibility arrangement changes without an acceptable alternative.", now: "Do not proceed under pressure; ask for the updated plan, costs, interpreter/accessibility support, and follow-up in writing.", followUp: "Contact your home clinician, insurer, or patient advocate before agreeing to a non-emergency change." },
      { id: "travel-disruption", title: "Travel disruption affecting care continuity", warning: "Medication, equipment, companion support, accessible lodging, or return travel is interrupted.", now: "Secure essential medication, equipment, and accessible shelter or transport first; use local emergency services when health is at risk.", followUp: "Contact travel insurance, the treating team, and home providers to document the contingency plan." },
      { id: "post-care-concern", title: "Urgent post-care concern away from home", warning: "New severe symptoms, infection signs, uncontrolled pain, or lack of a safe follow-up route.", now: "Use local urgent or emergency care based on symptoms; do not wait for a travel itinerary to resolve.", followUp: "Request records and a clear handoff plan for the home clinician before travel resumes." },
    ],
    resources: [community211, { label: "CDC Travelers’ Health", href: "https://wwwnc.cdc.gov/travel", note: "Travel health information and preparation guidance." }, { label: "U.S. State Department travel emergency help", href: "https://travel.state.gov/", note: "Emergency assistance and international travel resources for U.S. citizens." }, crisisLine],
  },
  {
    slug: "mens-health", hubName: "Men’s Health & Disability Support", hubPath: "/mens-health", accent: "oklch(0.46 0.13 235)",
    description: "A person-centered safety and support guide for men and people using men’s health services when physical health, emotional wellbeing, access, safety, or support needs change quickly.",
    boundary: "Call 911 for immediate danger or a medical emergency. In the U.S., call or text 988 when emotional safety is at risk. This guide supports planning and connection; it does not diagnose or replace emergency or clinical direction.",
    warningSigns: ["Severe emotional distress, hopelessness, substance-use risk, isolation, or a sense that you cannot stay safe.", "New or rapidly worsening symptoms, a fall, severe pain, breathing difficulty, chest symptoms, or inability to access essential medication or care.", "A relationship, work, housing, caregiving, or access barrier creates immediate safety, coercion, or support-continuity risk."],
    responseSteps: ["Name the immediate safety need first and use emergency services when danger may be present.", "Contact a trusted person, clinician, crisis line, or local support service; state the concrete access, health, or safety problem.", "Keep a short factual record of symptoms, changes, supports tried, medications, and next contacts for follow-up."],
    scenarios: [
      { id: "emotional-safety", title: "Emotional safety or substance-use crisis", warning: "Hopelessness, panic, escalating substance use, thoughts of self-harm, or inability to stay safe.", now: "Call or text 988 in the U.S., involve a trusted person, and call 911 if immediate danger exists.", followUp: "Ask for an accessible mental-health, primary-care, peer-support, or recovery follow-up plan." },
      { id: "health-access", title: "Urgent health or access breakdown", warning: "A severe symptom, fall, medication problem, equipment failure, or inaccessible care situation creates immediate risk.", now: "Use emergency or urgent clinical direction based on the seriousness of the situation; do not delay emergency care because of access logistics.", followUp: "Ask for accessible after-visit instructions, referrals, and a plan to prevent the same access barrier." },
      { id: "safety-control", title: "Coercion, violence, or loss of safe support", warning: "Someone controls medication, money, communication, transport, care, or the ability to leave safely.", now: "Move toward a safer place if possible and call 911 when in immediate danger; use local crisis, victim, or disability-rights support when safe.", followUp: "Document facts only when safe and ask for a confidential support or safety-planning contact." },
    ],
    resources: [crisisLine, { label: "Find local help: 211", href: "https://www.211.org/", note: "Local health, housing, food, transport, and support referrals." }, { label: "SAMHSA treatment locator", href: "https://findtreatment.gov/", note: "Mental-health and substance-use treatment locator." }, community211],
  },
  {
    slug: "womens-health", hubName: "Women’s Health & Disability Support", hubPath: "/womens-health", accent: "oklch(0.58 0.15 345)",
    description: "A person-centered safety and support guide for women and people using women’s health services when health, autonomy, access, emotional wellbeing, or relationship safety changes quickly.",
    boundary: "Call 911 for immediate danger or a medical emergency. In the U.S., call or text 988 when emotional safety is at risk. This guide supports planning; it does not replace emergency, clinical, legal, or survivor-advocacy direction.",
    warningSigns: ["Severe emotional distress, escalating fear, thoughts of self-harm, or feeling unable to remain safe.", "New or rapidly worsening symptoms, a serious pregnancy or postpartum concern, severe pain, bleeding, breathing difficulty, or inability to access urgent care.", "Someone controls communication, medication, money, transportation, care decisions, sexual boundaries, or the ability to leave safely."],
    responseSteps: ["Use emergency services for immediate danger or serious medical symptoms; do not delay care because you are uncertain whether the situation is serious enough.", "Ask for private, accessible, direct communication with a clinician or advocate when possible.", "Contact a trusted person, 988, a survivor-support service, or 211; state the immediate safety and access need."],
    scenarios: [
      { id: "emotional-safety", title: "Emotional safety or mental-health crisis", warning: "Panic, hopelessness, isolation, thoughts of self-harm, or inability to stay safe.", now: "Call or text 988 in the U.S., involve a trusted person, and call 911 if immediate danger exists.", followUp: "Ask for accessible mental-health, primary-care, peer-support, or perinatal follow-up when relevant." },
      { id: "medical-urgent", title: "Urgent health or reproductive-care concern", warning: "A severe or rapidly worsening symptom, serious pain, bleeding, breathing problem, pregnancy or postpartum concern, or medication problem.", now: "Use emergency or urgent clinical direction based on the seriousness of the situation; do not wait for a routine appointment if safety may be at risk.", followUp: "Request accessible instructions, a clear follow-up contact, and accommodations for future care." },
      { id: "relationship-safety", title: "Relationship violence, coercion, or sexual-safety concern", warning: "Threats, control, violence, sexual coercion, stalking, or lack of a safe private way to ask for help.", now: "Call 911 for immediate danger. When it is safe, contact a confidential survivor-support service and ask about accessible safety-planning options.", followUp: "Use a trusted advocate or clinician to identify a confidential, accessible next step and protect records safely." },
    ],
    resources: [crisisLine, { label: "National Domestic Violence Hotline", href: "tel:18007997233", note: "Call 1-800-799-7233 or text START to 88788 for confidential support." }, { label: "RAINN National Sexual Assault Hotline", href: "tel:18006564673", note: "Call 1-800-656-4673 for confidential sexual-assault support." }, community211],
  },
];

export const getHubCrisisGuide = (slug: string | undefined) => HUB_CRISIS_GUIDES.find(guide => guide.slug === slug);
