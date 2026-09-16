import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, ChevronRight, ExternalLink, FileText, Info, Shield } from "lucide-react";

type OfficialLink = { label: string; href: string };
type Guide = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  introduction: string;
  firstSteps: string[];
  keepReady: string[];
  questions: string[];
  officialLinks: OfficialLink[];
};

export const VETERANS_TRANSITION_GUIDES: Guide[] = [
  {
    slug: "before-discharge",
    eyebrow: "Guide 0 · Transition planning",
    title: "Before You Leave the Military",
    description: "Organize records, health concerns, transition support, and benefits questions before separation.",
    introduction: "Separation planning is easier when you capture records and questions while the details are still accessible. If you may be eligible for a pre-discharge claim, official VA guidance describes the Benefits Delivery at Discharge program and its current timing requirements.",
    firstSteps: ["Make a private list of injuries, illnesses, exposures, and changes that still affect daily life.", "Save copies of service treatment records, personnel records, orders, profiles, evaluations, and relevant civilian care records.", "Ask your Transition Assistance Program office about available benefits briefings and local support.", "If you are within VA’s current time window, review the official pre-discharge claim information rather than relying on informal timelines."],
    keepReady: ["Separation date and contact information", "DD-214 or separation-document plan", "Service and civilian medical-record locations", "A list of questions for an accredited representative or VSO"],
    questions: ["Which records should I request before my account access changes?", "Do I have time to explore a pre-discharge claim?", "What health-care or counseling transition support is available now?"],
    officialLinks: [
      { label: "VA pre-discharge claims and BDD", href: "https://www.va.gov/disability/how-to-file-claim/when-to-file/pre-discharge-claim/" },
      { label: "VA Transition Assistance Program", href: "https://www.va.gov/transition-assistance/" },
      { label: "Find a VA-accredited representative", href: "https://www.va.gov/get-help-from-accredited-representative/" },
    ],
  },
  {
    slug: "after-discharge",
    eyebrow: "Guide 1 · First steps after service",
    title: "After Discharge: Build Your First-Week Plan",
    description: "A calm first set of steps for records, VA enrollment, claims, work, housing, and support.",
    introduction: "The first weeks after discharge can bring several systems into view at once. Begin with records, contact information, health-care options, and a trusted source of benefits help. You do not have to solve every benefit question in one day.",
    firstSteps: ["Store your DD-214 and separation records in a secure, accessible place; keep a backup copy.", "Review VA health-care enrollment and the information VA asks applicants to gather.", "Make a plain-language list of current health concerns, work barriers, housing questions, and family needs.", "Use an accredited representative or local Veterans service office to discuss options and deadlines."],
    keepReady: ["DD-214 and service history", "Current mailing address, phone, and email", "Insurance information and current medication list", "Important dates, deadlines, and copies of applications"],
    questions: ["What needs attention in the next week, and what can wait?", "Where will I keep my records and application copies?", "Who is my local accredited or Veterans service contact?"],
    officialLinks: [
      { label: "Apply for VA health care", href: "https://www.va.gov/health-care/how-to-apply/" },
      { label: "File a VA disability claim", href: "https://www.va.gov/disability/how-to-file-claim/" },
      { label: "VA accredited representative or VSO", href: "https://www.va.gov/get-help-from-accredited-representative/" },
    ],
  },
  {
    slug: "dd214",
    eyebrow: "Guide 2 · Service records",
    title: "Understanding Your DD-214",
    description: "Why this separation record matters, where it is commonly used, and how to request another copy.",
    introduction: "A DD-214 is commonly used to verify military service for benefits, employment, retirement, and membership purposes. Keep it private and share it only when a legitimate program or agency needs it.",
    firstSteps: ["Check that your name, service dates, branch, character of discharge, and other key information are complete and readable.", "Keep a secure digital copy and a paper copy in a protected place.", "Use official government record-request pathways if you need another copy.", "Ask the receiving agency exactly which portions it needs before sharing a full copy."],
    keepReady: ["A protected copy of your DD-214", "A list of agencies or employers that received a copy", "Record-request confirmation details", "Any correction or discharge-review paperwork, if applicable"],
    questions: ["What document does this program actually require?", "Can I redact nonessential personal information?", "Do I need a service-record copy in addition to my DD-214?"],
    officialLinks: [
      { label: "VA: Request military service records", href: "https://www.va.gov/records/get-military-service-records/" },
      { label: "National Archives: Military service records", href: "https://www.archives.gov/veterans/military-service-records" },
      { label: "National Archives: DD-214 information", href: "https://www.archives.gov/personnel-records-center/dd-214" },
    ],
  },
  {
    slug: "first-va-claim",
    eyebrow: "Guide 3 · Disability compensation",
    title: "Filing Your First VA Disability Claim",
    description: "A practical way to organize conditions, records, evidence locations, and free accredited help before filing.",
    introduction: "A VA disability claim may involve a current condition, an in-service event, illness, injury, or exposure, and evidence VA can use to evaluate a connection. An accredited representative can help explain the process without promising an outcome.",
    firstSteps: ["Make a condition list focused on what is affecting you now, when it began, and what records may exist.", "Identify service treatment records, personnel records, current medical records, and people with first-hand knowledge.", "Review official VA evidence guidance and consider whether an Intent to File is relevant to your situation.", "Use VA’s accredited-representative directory before paying anyone for claims help."],
    keepReady: ["Condition list and symptom timeline", "Locations of service and current medical records", "Copies of evidence you submit", "Claim, exam, and decision letters"],
    questions: ["What evidence may VA already have, and what evidence should I identify?", "Would an Intent to File be relevant for my timing?", "What does the decision letter say about each claimed condition?"],
    officialLinks: [
      { label: "VA: File a disability claim", href: "https://www.va.gov/disability/how-to-file-claim/" },
      { label: "VA: Evidence needed for a claim", href: "https://www.va.gov/disability/how-to-file-claim/evidence-needed/" },
      { label: "VA: Intent to File", href: "https://www.va.gov/resources/your-intent-to-file-a-va-claim/" },
      { label: "VA: Find an accredited representative", href: "https://www.va.gov/get-help-from-accredited-representative/" },
    ],
  },
  {
    slug: "va-healthcare",
    eyebrow: "Guide 4 · Care access",
    title: "VA Health Care: How It Works",
    description: "A general guide to applying, preparing for enrollment, and asking about care, copays, community care, and support.",
    introduction: "VA health-care eligibility and VA disability compensation are different processes. The safest next step is to review the current VA application guidance and let VA make an eligibility decision for your situation.",
    firstSteps: ["Review VA’s eligibility and application guidance before assuming you do or do not qualify.", "Gather service information, discharge papers, insurance information, and other application details VA identifies.", "After enrollment, ask where to establish primary care and how to reach your care team.", "For community care or urgent-care questions, verify authorization and current rules with VA before relying on coverage."],
    keepReady: ["DD-214 or other separation information", "Insurance card information", "Medication, allergy, and provider lists", "VA enrollment, referral, and authorization details"],
    questions: ["What information is needed for my application?", "What is my current enrollment or priority-group status?", "Is this community-care service authorized, and what dates or visits does the authorization cover?"],
    officialLinks: [
      { label: "VA: Apply for health care", href: "https://www.va.gov/health-care/how-to-apply/" },
      { label: "VA health-care eligibility", href: "https://www.va.gov/health-care/eligibility/" },
      { label: "VA community care", href: "https://www.va.gov/resources/getting-community-care-through-va/" },
      { label: "VA mental health", href: "https://www.va.gov/health-care/health-needs-conditions/mental-health/" },
    ],
  },
  {
    slug: "benefits-review",
    eyebrow: "Guide 5 · Benefits review",
    title: "Benefits Veterans Often Miss",
    description: "A review prompt for federal, state, local, caregiver, and family programs that may require a separate application.",
    introduction: "Benefits are administered by different agencies and can change as service history, disability ratings, family circumstances, residence, or program rules change. A local Veterans service office can help identify programs without predicting eligibility.",
    firstSteps: ["Review federal benefits, state programs, local or county help, and family or caregiver supports together.", "Ask about employment, education, travel, housing accessibility, caregiver, survivor, and dependent programs when relevant.", "Use the state navigator to reach your official state agency and the closest documented local-service locator.", "Review benefits again after a significant change in rating, household, residence, work, or care needs."],
    keepReady: ["Current VA decision letters, if any", "Dependency and family-information updates", "State and county benefit applications", "A list of questions for a local Veterans service office"],
    questions: ["Are there benefits for my family member or caregiver?", "Does my state or county administer an additional program?", "What deadlines or documents apply to this specific benefit?"],
    officialLinks: [
      { label: "VA: Veteran Readiness and Employment", href: "https://www.va.gov/careers-employment/vocational-rehabilitation/" },
      { label: "VA: Family and caregiver benefits", href: "https://www.va.gov/family-member-benefits/" },
      { label: "VA Discover: State Veterans Affairs Offices", href: "https://discover.va.gov/external-resources/?_per_page=100&_resource_type=state-veterans-affairs-office" },
      { label: "Open the 50-state navigator", href: "/veterans/state-benefits" },
    ],
  },
];

export default function VeteransTransitionGuide({ slug }: { slug: string }) {
  const guide = VETERANS_TRANSITION_GUIDES.find((item) => item.slug === slug);
  if (!guide) return null;

  return (
    <>
      <SEO title={`${guide.title} | Ability Village Veterans Resource Hub`} description={guide.description} url={`/veterans/${guide.slug}`} breadcrumbs={[{ name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" }, { name: guide.title, url: `https://abilityvillage.com/veterans/${guide.slug}` }]} />
      <Header />
      <main className="min-h-screen pt-[88px]">
        <section className="py-12 md:py-16" style={{ background: "linear-gradient(135deg, oklch(0.2 0.1 260), oklch(0.31 0.1 245))" }}>
          <div className="container max-w-4xl">
            <nav className="mb-5 flex items-center gap-1.5 text-sm text-white/70" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white">Home</Link><ChevronRight className="h-3.5 w-3.5" />
              <Link href="/veterans" className="hover:text-white">Veterans Resource Hub</Link><ChevronRight className="h-3.5 w-3.5" />
              <span className="text-white">{guide.title}</span>
            </nav>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-100">{guide.eyebrow}</p>
            <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{guide.title}</h1>
            <p className="max-w-3xl text-lg leading-relaxed text-white/85">{guide.description}</p>
          </div>
        </section>

        <div className="container max-w-4xl py-10 md:py-14">
          <div className="mb-10 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-slate-800">
            <div className="flex gap-3"><Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" /><p className="leading-relaxed">{guide.introduction} This is general information, not legal, medical, or individualized benefits advice. Requirements and deadlines can change; verify details with the official agency or an accredited representative.</p></div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}><CheckCircle2 className="h-5 w-5 text-blue-800" />A practical place to begin</h2>
              <ol className="space-y-3 text-slate-700">{guide.firstSteps.map((step, index) => <li key={step} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-900 text-xs font-bold text-white">{index + 1}</span><span className="leading-relaxed">{step}</span></li>)}</ol>
            </section>
            <section className="rounded-2xl bg-slate-50 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}><FileText className="h-5 w-5 text-blue-800" />Keep ready</h2>
              <ul className="space-y-3 text-slate-700">{guide.keepReady.map((item) => <li key={item} className="flex gap-2 leading-relaxed"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-800" />{item}</li>)}</ul>
              <h3 className="mt-6 mb-3 text-base font-bold text-slate-900">Questions to bring</h3>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700">{guide.questions.map((question) => <li key={question}>• {question}</li>)}</ul>
            </section>
          </div>

          <section className="mt-10 rounded-2xl p-6 md:p-8" style={{ backgroundColor: "oklch(0.97 0.02 260)" }}>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-800">Official sources</p>
            <h2 className="mb-5 text-3xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Verify with the agency that administers the program</h2>
            <div className="grid gap-3 sm:grid-cols-2">{guide.officialLinks.map((source) => source.href.startsWith("/") ? <Link key={source.label} href={source.href} className="group flex items-center justify-between rounded-xl border border-blue-100 bg-white p-4 font-semibold text-blue-900 hover:bg-blue-50"><span>{source.label}</span><ArrowRight className="h-4 w-4" /></Link> : <a key={source.label} href={source.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-xl border border-blue-100 bg-white p-4 font-semibold text-blue-900 hover:bg-blue-50"><span>{source.label}</span><ExternalLink className="h-4 w-4" /></a>)}</div>
          </section>
          <div className="mt-10 flex flex-wrap gap-3"><Link href="/veterans" className="inline-flex items-center gap-2 rounded-xl bg-blue-900 px-5 py-3 font-semibold text-white"><Shield className="h-4 w-4" />Back to Veterans Resource Hub</Link><Link href="/veterans/state-benefits" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-semibold text-blue-900">Find state and local help <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </main>
      <Footer />
    </>
  );
}
