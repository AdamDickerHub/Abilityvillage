import { Link } from "wouter";
import SEO from "@/components/SEO";
import PageLayout from "@/components/PageLayout";
import PrintShareBar from "@/components/PrintShareBar";
import { ArrowRight, CheckCircle2, ExternalLink, Info, ShieldCheck } from "lucide-react";

type Source = { label: string; href: string };
type Related = { label: string; href: string };
type Guide = {
  title: string;
  eyebrow: string;
  description: string;
  scope: string;
  sections: { title: string; intro: string; steps: string[] }[];
  sources: Source[];
  related: Related[];
};

const guides: Record<string, Guide> = {
  "start-here": {
    title: "Start Here: Your First Support Steps",
    eyebrow: "New to Ability Village",
    description: "A calm, practical first path for families, caregivers, and self-advocates after a new diagnosis, a new concern, or a major change in support needs.",
    scope: "There is no single correct order. Choose the next step that feels most urgent, and return when you are ready.",
    sections: [
      { title: "1. Capture the essentials", intro: "Create one simple record you can update over time.", steps: ["Write down questions, strengths, needs, medications, school concerns, and recent changes.", "Ask providers and schools for copies of evaluations, visit notes, plans, and contact details.", "Use the Letter of Intent Builder when you are ready to organize daily-life information for future caregivers."] },
      { title: "2. Build the right support team", intro: "Start with the people already involved, then add only the support you need.", steps: ["Use the directory to search by condition, service, ZIP/postal code, or your selected area.", "Prepare questions before calling providers, schools, or support agencies.", "Ask what the next step is, who owns it, and when you should follow up."] },
      { title: "3. Choose your first practical pathway", intro: "Most families begin with health, school, benefits, or daily-support questions.", steps: ["For school questions, begin with Early Intervention, IEP, or Section 504 resources.", "For financial questions, review benefits, Medicaid waivers, ABLE accounts, and grants.", "For urgent safety concerns, use the Crisis Playbook and local emergency resources."] },
    ],
    sources: [],
    related: [
      { label: "Newly Diagnosed Parents", href: "/parents/newly-diagnosed" }, { label: "Search Professionals", href: "/directory" }, { label: "Benefits Guide", href: "/benefits-guide" }, { label: "Parent Resource Library", href: "/resources/parent-library" },
    ],
  },
  "how-to-use": {
    title: "How to Use Ability Village",
    eyebrow: "Site guide",
    description: "Find the right guide, professional, hub, or printable tool without having to understand the whole site at once.",
    scope: "Ability Village provides educational information and connections, not a diagnosis, legal advice, tax advice, or emergency response.",
    sections: [
      { title: "Find a starting point", intro: "Use the route that matches your immediate question.", steps: ["Search Conditions A–Z for condition-specific guidance and resource packs.", "Search the directory for professionals, organizations, and local support using area, ZIP/postal code, service, and condition filters.", "Open a Community Hub when your question is about a life role, such as parenting, caregiving, school, housing, veterans, or self-advocacy."] },
      { title: "Use guides and tools safely", intro: "Tools help organize questions and records; they do not replace a professional review.", steps: ["Use checklists before calls, school meetings, and provider interviews.", "Use printable resource packs to bring a concise list of questions and official resources to appointments.", "Use the Ask AI feature for navigation help, then confirm time-sensitive or personal decisions with the relevant agency or professional."] },
      { title: "Contribute responsibly", intro: "Listings, events, and public submissions are reviewed before publication.", steps: ["Submit a practice, organization, or event only when you can provide accurate public information.", "Use Community Q&A for general support; do not post private medical, school, account, or crisis information.", "Report inaccurate or harmful public content so it can be reviewed."] },
    ],
    sources: [],
    related: [{ label: "Resource Library", href: "/resources/parent-library" }, { label: "Community Q&A", href: "/community/ask" }, { label: "Find Help", href: "/find-help" }, { label: "Contact Us", href: "/contact" }],
  },
  "legal-advocacy": {
    title: "Legal & Advocacy Navigator",
    eyebrow: "Rights, records, and next steps",
    description: "A plain-language starting point for disability rights, school rights, advocacy preparation, and official government contact tools.",
    scope: "This guide is educational, not legal advice. Deadlines and procedures vary by program and location; contact a qualified advocate or attorney for advice about your situation.",
    sections: [
      { title: "Match the question to the right framework", intro: "The same issue can involve different laws or agencies.", steps: ["Use IDEA resources for special education eligibility, IEPs, evaluations, and procedural safeguards in public schools.", "Use Section 504 resources for disability discrimination and access in federally funded education programs.", "Use ADA resources for disability discrimination and access in employment, public services, public accommodations, transportation, and other covered settings."] },
      { title: "Prepare before you escalate", intro: "Clear records make a conversation more productive.", steps: ["Keep dated copies of evaluations, plans, emails, notices, meeting notes, and the relief you requested.", "Write a short timeline: what happened, who was involved, what you asked for, and what response you received.", "Start with the program’s designated process, then seek a parent center, protection and advocacy organization, legal aid office, or qualified attorney when needed."] },
      { title: "Speak up with the right contacts", intro: "Advocacy can include both individual problem-solving and policy engagement.", steps: ["Use Congress.gov to find federal representatives by address and access official contact information.", "Use national advocacy organizations for issue education and state or local referral pathways.", "For immediate safety risks, contact emergency services or a crisis line instead of waiting for an advocacy response."] },
    ],
    sources: [
      { label: "ADA.gov: Guide to Disability Rights Laws", href: "https://www.ada.gov/resources/disability-rights-guide/" },
      { label: "U.S. Department of Education: IDEA", href: "https://sites.ed.gov/idea/" },
      { label: "U.S. Department of Education: Section 504", href: "https://www.ed.gov/laws-and-policy/individuals-disabilities/section-504" },
      { label: "Congress.gov: Find Your Member", href: "https://www.congress.gov/members/find-your-member" },
    ],
    related: [{ label: "ADA & Disability Rights", href: "/advocates/ada" }, { label: "IEP Advocacy", href: "/advocates/iep" }, { label: "Legal Aid", href: "/advocates/legal-aid" }, { label: "School Rights", href: "/parents/school-rights" }],
  },
  taxes: {
    title: "Taxes, Credits & Records",
    eyebrow: "Financial organization guide",
    description: "Organize the records and questions that can help you have a clearer tax conversation about disability-related benefits, supports, and expenses.",
    scope: "This page is educational, not tax or legal advice. Eligibility and tax treatment depend on individual facts; use current IRS guidance and consult a qualified tax professional when needed.",
    sections: [
      { title: "Build a tax-season record folder", intro: "Keep a single secure place for records you may need to review.", steps: ["Collect year-end forms, benefit notices, invoices, payment records, and any letters explaining coverage or reimbursements.", "Separate medical, education, work-accommodation, dependent-care, and benefit documents so questions are easier to research.", "Keep records for the period required by current tax rules or a qualified adviser; do not rely on this page for a retention deadline."] },
      { title: "Ask focused eligibility questions", intro: "Tax treatment is not the same for every benefit or payment.", steps: ["Ask how disability retirement, insurance payments, SSI, SSDI, VA payments, and work income are treated in your specific situation.", "Use the IRS EITC assistant and current publications rather than assuming that a diagnosis alone establishes eligibility.", "Ask a preparer about accessible filing, free preparation assistance, and any state-specific credits or deductions."] },
      { title: "Use accessible tax help", intro: "You do not have to manage every question alone.", steps: ["The IRS describes free tax assistance options through Volunteer Income Tax Assistance and Tax Counseling for the Elderly partners.", "Ask providers about accessible formats or communication accommodations before an appointment.", "Bring a short written list of questions and do not share more personal information than a preparer needs."] },
    ],
    sources: [
      { label: "IRS: Disability Information and Tax Preparation Assistance", href: "https://www.irs.gov/individuals/disability-information-for-individuals-businesses-and-partners-providing-services" },
      { label: "IRS: Disability and the Earned Income Tax Credit", href: "https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit/disability-and-the-earned-income-tax-credit-eitc" },
    ],
    related: [{ label: "Financial Benefits", href: "/financial-benefits" }, { label: "Benefits Guide", href: "/benefits-guide" }, { label: "Caregiver Financial Guide", href: "/caregivers/legal-financial" }, { label: "Funding Hub", href: "/funding" }],
  },
  communication: {
    title: "Communication Choices Guide",
    eyebrow: "AAC, communication access, and shared decisions",
    description: "A respectful starting point for discussing speech, AAC, typing, literacy, communication access, and the questions to bring to a qualified communication team.",
    scope: "Communication needs and methods are individual. This guide does not diagnose, prescribe a method, or make claims about authorship. Work with qualified clinicians and center the communicator’s consent, preferences, and access needs.",
    sections: [
      { title: "Start with access, not assumptions", intro: "Communication can include speech, gesture, sign, writing, pictures, devices, and other methods.", steps: ["Ask how the person prefers to communicate and what makes communication easier or harder in different settings.", "Consider an AAC evaluation when speech is absent, unreliable, exhausting, or insufficient for full participation.", "Ask for environments, materials, and wait time that support the person’s own expression."] },
      { title: "Choose a transparent evaluation process", intro: "A good evaluation should make it clear what is being tested and how independence is supported.", steps: ["Ask who conducts the assessment, what communication modes will be considered, and how progress will be documented.", "Ask how the team will distinguish the communicator’s independent choices from another person’s influence.", "Build in opportunities for the communicator to say no, change their mind, and use multiple forms of expression."] },
      { title: "Discuss spelling methods carefully", intro: "Families may hear about S2C, RPM, spelling-to-communicate, and facilitated approaches.", steps: ["Ask for clear information about training, safeguards, independent authorship, and the evidence base before making a commitment.", "ASHA’s published positions caution against facilitated communication and Rapid Prompting Method as methods for determining independent messages.", "A speech-language pathologist or AAC specialist can help explore communication supports while protecting the person’s voice and autonomy."] },
    ],
    sources: [
      { label: "ASHA: Augmentative and Alternative Communication", href: "https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/" },
      { label: "ASHA: Facilitated Communication Position Statement", href: "https://www.asha.org/policy/ps2018-00352/" },
      { label: "ASHA: Rapid Prompting Method Position Statement", href: "https://www.asha.org/policy/ps2018-00351/" },
    ],
    related: [{ label: "AAC & Communication Technology", href: "/technology/aac" }, { label: "Speech Progress Tracker", href: "/tools/speech-progress-tracker" }, { label: "Therapist Questions Checklist", href: "/education/therapist-questions-checklist" }, { label: "Assistive Technology Hub", href: "/technology" }],
  },
  assessments: {
    title: "Behavioral & Developmental Assessments",
    eyebrow: "Prepare, participate, and follow up",
    description: "Understand the difference between ongoing developmental monitoring, screening, and a more in-depth evaluation—and prepare questions that keep strengths and support needs visible.",
    scope: "This is educational information, not a diagnosis. If you are concerned about safety, regression, or an urgent change in health or behavior, contact an appropriate clinician or emergency service.",
    sections: [
      { title: "Know what type of appointment you have", intro: "Different tools answer different questions.", steps: ["Monitoring tracks development over time through observations and conversations.", "Screening is a more formal check that can indicate whether closer evaluation may be helpful; it is not a diagnosis.", "A developmental or behavioral evaluation is more in-depth and may involve multiple trained specialists, interviews, observations, and questionnaires."] },
      { title: "Prepare a strengths-first snapshot", intro: "Your observations are important data.", steps: ["Bring a short timeline of changes, sleep, communication, sensory needs, health history, school concerns, and strengths.", "Ask what the assessment can and cannot answer, what records are helpful, and when results will be available.", "Ask what supports can be used during the appointment, including breaks, communication accommodations, and sensory needs."] },
      { title: "Plan the follow-up", intro: "A report should lead to understandable next steps.", steps: ["Request a plain-language explanation of findings, recommendations, and any uncertainty.", "Ask which recommendations need an immediate referral, which can begin at home or school, and what should be monitored.", "Keep a copy of the report for future providers and school discussions."] },
    ],
    sources: [
      { label: "CDC: Learn the Signs. Act Early.", href: "https://www.cdc.gov/act-early/about/index.html" },
      { label: "CDC: Autism Screening and Diagnosis", href: "https://www.cdc.gov/autism/diagnosis/index.html" },
    ],
    related: [{ label: "Early Intervention", href: "/education/early-intervention" }, { label: "Medical vs. Educational Disability", href: "/guides/medical-vs-educational-disability" }, { label: "Parents: Therapy", href: "/parents/therapy" }, { label: "Conditions A–Z", href: "/conditions" }],
  },
  "community-health-centers": {
    title: "Community Health Centers & Low-Cost Care",
    eyebrow: "Finding accessible local care",
    description: "Use community health centers and other local pathways to begin a care search when cost, insurance, travel, or specialist availability is a barrier.",
    scope: "A health center may not provide every specialty service. Ask what is available locally, what referrals are possible, and what accommodations can be arranged before an appointment.",
    sections: [
      { title: "Start with an official health-center search", intro: "HRSA’s locator can help identify funded health centers in U.S. states, territories, and the District of Columbia.", steps: ["Search by your area, then confirm current services, hours, accessibility, and new-patient availability directly with the center.", "Ask about primary care, behavioral health, dental, pharmacy, care coordination, language access, and referral options.", "Ask how sliding fees, insurance, Medicaid, or self-pay arrangements work before scheduling."] },
      { title: "Prepare an access request", intro: "Make the appointment experience more workable from the start.", steps: ["Share communication, mobility, sensory, interpreter, caregiver, and scheduling needs when you book.", "Ask whether forms are available in accessible formats and whether a support person can join.", "Bring medication lists, insurance information, a short health history, and questions in a format that works for you."] },
      { title: "Connect specialty care", intro: "Primary care can be a useful starting point even when a specialist is needed.", steps: ["Ask what referral, care-coordination, and telehealth options are available.", "Use Ability Village’s directory to search providers by ZIP/postal code and nearest-first sorting when appropriate.", "For care travel, use the Medical Tourism & Care Travel hub to plan records, accessibility, and follow-up."] },
    ],
    sources: [{ label: "HRSA: Find a Health Center", href: "https://findahealthcenter.hrsa.gov/" }],
    related: [{ label: "Search Professionals", href: "/directory" }, { label: "Medical Tourism & Care Travel", href: "/medical-tourism" }, { label: "Healthcare for Self-Advocates", href: "/self-advocates/healthcare" }, { label: "Benefits Guide", href: "/benefits-guide" }],
  },
  readiness: {
    title: "Readiness for Work, Career & Military Life",
    eyebrow: "Transition and employment companion",
    description: "Bring school, vocational, employment, self-advocacy, and Veteran pathways together so planning can follow the person’s goals rather than a single timeline.",
    scope: "Eligibility, employment supports, military policies, and benefits are individual. Confirm current requirements with the relevant school, workforce program, employer, or VA office.",
    sections: [
      { title: "Build a person-centered transition plan", intro: "Start with what a good adult life looks like to the person.", steps: ["List strengths, interests, access needs, preferred communication, transportation, support people, and work conditions that help.", "Use school transition planning, vocational programs, and local workforce supports to explore practical next steps.", "Include benefits, health coverage, housing, and self-advocacy planning rather than treating employment as a separate task."] },
      { title: "Explore careers and accommodations", intro: "Career preparation can begin long before a first job.", steps: ["Ask for work-based learning, mentoring, career exploration, and accommodations that support meaningful participation.", "Use Job Accommodation Network resources for accommodation and ADA employment information.", "Keep the person involved in choosing goals, supports, and disclosure decisions."] },
      { title: "Use Veteran readiness pathways when relevant", intro: "Veterans and service members may have additional transition and employment supports.", steps: ["VA Veteran Readiness and Employment (VR&E) can help eligible people explore work, training, education, or return-to-work options.", "Use the Veterans Employment hub for Ability Village-specific guides and navigation.", "For transition from military to school or work, ask a VA counselor about current eligibility and application steps."] },
    ],
    sources: [
      { label: "Job Accommodation Network: ODEP Resources", href: "https://askjan.org/topics/odep.cfm" },
      { label: "VA: Veteran Readiness and Employment", href: "https://www.va.gov/careers-employment/vocational-rehabilitation/" },
    ],
    related: [{ label: "Education: Vocational Pathways", href: "/education/vocational" }, { label: "Self-Advocates: Employment", href: "/self-advocates/employment" }, { label: "Veterans: Employment", href: "/veterans/employment" }, { label: "Transition Timeline", href: "/transition-timeline" }],
  },
  "international-rights-benefits": {
    title: "Canada & UK Disability Rights and Benefits Pathways",
    eyebrow: "Country-specific companion guide",
    description: "A jurisdiction-aware starting point for disability rights, benefits, tax, and support questions in Canada and the United Kingdom.",
    scope: "This guide is educational, not legal, tax, benefits, or immigration advice. Programs, eligibility, and complaint procedures vary by province, territory, nation, and individual situation. Use the official source links before taking action.",
    sections: [
      { title: "Canada: start with federal rights and benefits", intro: "Canada has federal pathways as well as province- and territory-specific programs.", steps: ["Use Canada.ca’s disability-rights overview to understand the Canadian Charter of Rights and Freedoms, Canadian Human Rights Act, employment, transportation, and federal-service protections.", "Review the Disability Tax Credit and Canada Disability Benefit information directly with Canada Revenue Agency and Service Canada; approval, income, age, and other rules are individual.", "Then check your province or territory for health, income, education, housing, and disability-support programs."] },
      { title: "United Kingdom: use GOV.UK as the official starting point", intro: "UK benefits and rights routes depend on the nation, benefit, work situation, and individual circumstances.", steps: ["Begin with GOV.UK’s disabled-people portal for benefits, carers, work, education, driving, travel, and Equality Act information.", "Review the Equality Act definition and reasonable-adjustment information before deciding whether a work, education, or service-access concern fits a discrimination pathway.", "Check the relevant nation and local authority for social care, education, housing, and local support; do not assume that a U.S. program or deadline applies in the UK."] },
      { title: "Prepare before contacting a program", intro: "Clear records and a narrow question make it easier to find the right next step.", steps: ["Keep notices, dates, assessment reports, benefit letters, accessibility requests, and contact names in one secure place.", "Ask the agency what decision is being made, what evidence is needed, the deadline, and how to request an accommodation or accessible format.", "For immediate danger or a health emergency, use local emergency services; this guide is not a crisis response service."] },
    ],
    sources: [
      { label: "Canada.ca: Rights of people with disabilities", href: "https://www.canada.ca/en/canadian-heritage/services/rights-people-disabilities.html" },
      { label: "Canada Revenue Agency: Disability Tax Credit", href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit.html" },
      { label: "GOV.UK: Disabled people", href: "https://www.gov.uk/browse/disabilities" },
      { label: "GOV.UK: Equality Act disability definition", href: "https://www.gov.uk/definition-of-disability-under-equality-act-2010" },
    ],
    related: [{ label: "Legal & Advocacy Navigator", href: "/legal-advocacy" }, { label: "Taxes, Credits & Records", href: "/taxes" }, { label: "Funding: Canada", href: "/funding/canada" }, { label: "Funding: UK & Europe", href: "/funding/uk-europe" }],
  },
};

export function OriginalSiteMigrationGuide({ guideKey }: { guideKey: string }) {
  const guide = guides[guideKey] ?? guides["start-here"];
  const path = guideKey === "start-here" ? "/start-here" : `/${guideKey}`;

  return (
    <>
      <SEO title={`${guide.title} — Ability Village`} description={guide.description} url={`https://abilityvillage.com${path}`} breadcrumbs={[{ name: "Resources", url: "/resources" }, { name: guide.title, url: path }]} />
      <PageLayout title={guide.title} subtitle={guide.description} badge={guide.eyebrow} section="resources" heroColor="oklch(0.38 0.12 192)" breadcrumb={[{ label: "Resource Library", href: "/resources/parent-library" }]}>
        <div className="container max-w-5xl py-10 md:py-14">
          <div className="mb-7 print:hidden"><PrintShareBar title={guide.title} pageName="Resources" shareUrl={`https://abilityvillage.com${path}`} /></div>
          <div className="mb-10 flex gap-3 rounded-2xl border border-teal-100 bg-teal-50 p-5 text-sm leading-relaxed text-teal-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
            <p>{guide.scope}</p>
          </div>

          <div className="space-y-7">
            {guide.sections.map((section, index) => (
              <section key={section.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>{index + 1}</span>
                  <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{section.title}</h2>
                </div>
                <p className="mb-5 leading-relaxed text-slate-600">{section.intro}</p>
                <ul className="space-y-3">
                  {section.steps.map(step => <li key={step} className="flex gap-3 leading-relaxed text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />{step}</li>)}
                </ul>
              </section>
            ))}
          </div>

          {guide.sources.length > 0 && <section className="mt-10 rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
            <div className="mb-3 flex items-center gap-2 text-indigo-950"><ShieldCheck className="h-5 w-5" /><h2 className="font-bold">Official resources</h2></div>
            <p className="mb-4 text-sm text-indigo-900">Source links are provided for current details and should be checked directly before acting on a personal decision.</p>
            <div className="flex flex-wrap gap-3">{guide.sources.map(source => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-indigo-800 shadow-sm ring-1 ring-indigo-100 hover:bg-indigo-100"><ExternalLink className="h-4 w-4" />{source.label}</a>)}</div>
          </section>}

          <section className="mt-10 rounded-2xl p-7" style={{ background: "linear-gradient(135deg, oklch(0.22 0.08 192), oklch(0.34 0.10 230))" }}>
            <h2 className="mb-3 text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Continue with Ability Village</h2>
            <p className="mb-5 max-w-2xl text-white/85">These related guides and tools continue the next practical step without making you start over.</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{guide.related.map(item => <Link key={item.href} href={item.href} className="group flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/20">{item.label}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>)}</div>
          </section>
        </div>
      </PageLayout>
    </>
  );
}
