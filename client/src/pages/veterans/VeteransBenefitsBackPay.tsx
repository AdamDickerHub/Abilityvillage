import { Link } from "wouter";
import { AlertTriangle, ArrowRight, BookOpenCheck, BriefcaseBusiness, Building2, FileText, HeartHandshake, Landmark, ReceiptText, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import PrintShareBar from "@/components/PrintShareBar";
import SEO from "@/components/SEO";

const navy = "oklch(0.22 0.06 240)";
const blue = "oklch(0.45 0.12 260)";
const paleBlue = "oklch(0.97 0.02 260)";

const childPriorities = [
  { icon: HeartHandshake, title: "Health, therapy & care", text: "Create a written plan for medical visits, therapy, behavioral-health support, medications, adaptive care, respite, and unpaid costs that directly support your child." },
  { icon: BookOpenCheck, title: "Education & learning", text: "Consider evaluations, tutoring, accessible learning tools, assistive technology, transition planning, training, or other supports documented in your child’s education plan." },
  { icon: Building2, title: "Home & accessibility", text: "Identify safety and accessibility needs such as a ramp, bathroom adaptation, sensory space, air quality support, a safer bedroom setup, or a move tied to the child’s disability needs." },
  { icon: BriefcaseBusiness, title: "Communication & independence", text: "Plan for AAC, hearing or vision support, mobility equipment, adaptive recreation, transportation to services, or skills that help your child participate more fully." },
  { icon: Landmark, title: "A stable family foundation", text: "Build a realistic family plan for high-priority needs, emergency reserves, benefit coordination, and future-care conversations. Check every program’s rules before moving money into savings, trusts, or investment accounts." },
  { icon: ReceiptText, title: "Records & future choices", text: "Keep award letters, invoices, receipts, bank statements, provider notes, and a short explanation of how a child-related purchase supports the child’s needs." },
];

const firstSteps = [
  "Read the award letter first. Identify the program, the period covered, whether the payment belongs to the veteran or child, and any instructions attached to the award.",
  "Keep the payment traceable. Save the award letter, deposit record, and a simple written spending plan before making large purchases.",
  "List the child’s current needs in order: health and therapy, education, access and safety, communication, caregiver support, and future planning.",
  "Check interaction with other programs before transferring, investing, or gifting funds. Means-tested programs, SSI, trusts, and representative-payee rules may change the right approach.",
  "Ask before a gray-area purchase. A VA-accredited representative, SSA office, benefits counselor, or qualified attorney can help you check program-specific rules.",
];

const dedicatedAccount = [
  ["Generally permitted", "Medical treatment, education, job-skills training, plus impairment-related personal assistance, special equipment, housing modification, therapy, rehabilitation, and other SSA-approved child-related items."],
  ["Generally not permitted", "Basic food, clothing, shelter, and personal maintenance costs not connected to the child’s impairment. SSA describes a narrow emergency exception; ask SSA before relying on it."],
  ["Account handling", "Keep the account separate from regular monthly SSI and other funds. It must show the child owns the money and is subject to dedicated-account rules."],
  ["Documentation", "Keep receipts, statements, and notes that explain how the expense helps the child. Representative payees have annual reporting responsibilities."],
];

export default function VeteransBenefitsBackPay() {
  return <>
    <SEO
      title="Veterans Benefits & Back Pay for a Child"
      description="A family-centered planning guide for veterans using benefits and retroactive payments to support a child’s care, education, accessibility, and future needs."
      url="/veterans/benefits-back-pay"
      keywords="veteran benefits child, VA back pay family planning, SSI dedicated account child, veteran disability benefits dependents"
    />
    <PageLayout
      section="community"
      title="Veterans Benefits & Back Pay: Supporting Your Child"
      subtitle="Turn a complex award into a careful child-centered plan for care, access, education, stability, and tomorrow."
      heroImage="/manus-storage/section-veterans_7db60993-optimized_e7710c9a.webp"
      heroColor={blue}
      badge="Benefits Planning · Back Pay · Child Support"
      breadcrumb={[{ label: "Veterans", href: "/veterans" }, { label: "Benefits & Back Pay", href: "/veterans/benefits-back-pay" }]}
    >
      <main className="py-12 md:py-16">
        <div className="container max-w-6xl space-y-12">
          <section className="grid gap-6 lg:grid-cols-[1.35fr_.65fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em]" style={{ color: blue }}>A practical family planning guide</p>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-[oklch(0.22_0.06_240)] md:text-5xl">Use a benefits award to build support around your child.</h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-700">A retroactive award can feel urgent, emotional, and full of choices. Start with the child’s needs, keep good records, and check the exact rules of the program that issued the money before making a major move.</p>
              <div className="mt-6 flex flex-wrap gap-3"><a href="#first-steps" className="rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ backgroundColor: blue }}>Start the planning checklist</a><PrintShareBar title="Veterans Benefits & Back Pay: Supporting Your Child" accentColor={blue} /></div>
            </div>
            <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" /><div><h2 className="font-semibold text-amber-950">Important: identify the benefit before spending.</h2><p className="mt-2 text-sm leading-relaxed text-amber-900">This guide is educational, not legal, tax, financial, VA, or Social Security advice. VA disability compensation, a child’s SSI dedicated account, dependent benefits, a settlement, and a trust can each have different rules.</p></div></div>
            </aside>
          </section>

          <section className="rounded-2xl p-6 md:p-8" style={{ backgroundColor: paleBlue }}>
            <div className="flex items-center gap-3"><div className="h-1 w-10 rounded-full" style={{ backgroundColor: blue }} /><p className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: blue }}>Start here</p></div>
            <h2 className="mt-3 font-serif text-3xl font-bold" style={{ color: navy }}>First, identify what kind of money you received.</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-xl bg-white p-5 shadow-sm"><h3 className="font-semibold text-slate-900">VA disability compensation or retroactive VA compensation</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">VA describes disability compensation as a tax-free monetary benefit for eligible service-connected disabilities. Use the award letter and a VA-accredited representative to understand what the award covers and how it fits with other benefits.</p><a className="mt-3 inline-flex text-sm font-semibold text-teal-700" href="https://www.va.gov/disability/" target="_blank" rel="noreferrer">Review VA disability information <ArrowRight className="ml-1 h-4 w-4" /></a></article>
              <article className="rounded-xl bg-white p-5 shadow-sm"><h3 className="font-semibold text-slate-900">A child’s SSI dedicated account</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">Large past-due SSI payments for a child under 18 may be placed in a dedicated account with special spending, recordkeeping, and account-separation rules. These rules are not the same as general family budgeting.</p><a className="mt-3 inline-flex text-sm font-semibold text-teal-700" href="#ssi-dedicated-account">Read the dedicated-account checkpoint <ArrowRight className="ml-1 h-4 w-4" /></a></article>
              <article className="rounded-xl bg-white p-5 shadow-sm"><h3 className="font-semibold text-slate-900">Dependent, education, caregiver, or survivor benefits</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">The payment may have a specific beneficiary, purpose, enrollment requirement, or reporting rule. Keep the notice with your records and ask the issuing program before combining funds or creating a long-term account.</p></article>
              <article className="rounded-xl bg-white p-5 shadow-sm"><h3 className="font-semibold text-slate-900">Other funds: settlement, insurance, trust, or state program</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">These funds can affect SSI, Medicaid, taxes, support obligations, or special-needs planning. Obtain individualized advice before transferring, gifting, investing, or placing the money in a trust.</p></article>
            </div>
          </section>

          <section id="first-steps" className="scroll-mt-28">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: blue }}>Your first 30 days</p><h2 className="mt-2 font-serif text-3xl font-bold" style={{ color: navy }}>A calm plan before big spending.</h2></div><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">Use, print, and discuss</span></div>
            <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">{firstSteps.map((step, index) => <li key={step} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><span className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: blue }}>{index + 1}</span><p className="mt-4 text-sm leading-relaxed text-slate-700">{step}</p></li>)}</ol>
          </section>

          <section>
            <p className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: blue }}>Child-centered priorities</p>
            <h2 className="mt-2 font-serif text-3xl font-bold" style={{ color: navy }}>What could strengthen your child’s day-to-day life?</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">For a veteran’s own benefits, these are planning categories—not a promise that a particular benefit program permits every expense. For funds in an SSI dedicated account, use the more restrictive SSA rules below. When a purchase is close to the line, ask first and document the connection to your child.</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{childPriorities.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><Icon className="h-6 w-6" style={{ color: blue }} /><h3 className="mt-3 font-semibold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p></article>)}</div>
          </section>

          <section id="ssi-dedicated-account" className="scroll-mt-28 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 md:p-8">
            <div className="flex items-start gap-3"><ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-indigo-800" /><div><p className="text-sm font-bold uppercase tracking-[0.14em] text-indigo-800">A separate checkpoint for child SSI back pay</p><h2 className="mt-2 font-serif text-3xl font-bold text-indigo-950">Dedicated-account funds have special rules.</h2><p className="mt-3 max-w-3xl leading-relaxed text-indigo-950/80">SSA says a dedicated account is separate from regular monthly SSI when a child under 18 receives certain large past-due SSI payments. Use the funds only in the permitted categories, preserve records, and contact SSA about a proposed purchase you are unsure about.</p></div></div>
            <div className="mt-6 overflow-hidden rounded-xl border border-indigo-100 bg-white"><table className="w-full text-left text-sm"><tbody>{dedicatedAccount.map(([label, detail]) => <tr key={label} className="border-b border-indigo-50 last:border-b-0"><th className="w-40 bg-indigo-50/60 px-4 py-4 align-top font-semibold text-indigo-950">{label}</th><td className="px-4 py-4 leading-relaxed text-slate-700">{detail}</td></tr>)}</tbody></table></div>
            <div className="mt-5 flex flex-wrap gap-3"><a href="https://www.ssa.gov/ssi/spotlights/spot-dedicated-accounts.htm" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-indigo-800 px-4 py-2.5 text-sm font-semibold text-white">SSA dedicated-account overview <ArrowRight className="h-4 w-4" /></a><a href="https://secure.ssa.gov/poms.nsf/lnx/0200602140" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-900">Read SSA permitted-expenditure guidance</a></div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"><h2 className="font-serif text-2xl font-bold" style={{ color: navy }}>A simple “before you buy” filter</h2><div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700"><p><strong>1. Who owns this money and what rules apply?</strong> Read the award notice and keep it with your plan.</p><p><strong>2. How does this directly support the child?</strong> Write one sentence connecting the expense to health, access, education, care, safety, communication, or independence.</p><p><strong>3. What proof should you keep?</strong> Save the estimate, prescription or provider recommendation when relevant, receipt, payment record, and a short note.</p><p><strong>4. Who should confirm a hard question?</strong> Ask the program office, a VSO, benefits counselor, SSA, or a qualified professional before you commit.</p></div></article>
            <article className="rounded-2xl border border-teal-100 bg-teal-50 p-6"><h2 className="font-serif text-2xl font-bold text-teal-950">Build a small support team</h2><p className="mt-3 leading-relaxed text-teal-950/80">You do not have to sort this out alone. A VA-accredited VSO can help with VA benefit questions. SSA can explain dedicated-account rules. A school team, treating provider, parent center, caregiver program, or special-needs planning professional can help turn needs into a workable plan.</p><div className="mt-5 grid gap-2 sm:grid-cols-2"><a href="https://www.va.gov/get-help-from-accredited-representative/" target="_blank" rel="noreferrer" className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-teal-800 shadow-sm">Find VA-accredited help</a><Link href="/benefits" className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-teal-800 shadow-sm">Open Benefits Guide</Link><Link href="/education/iep-prep" className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-teal-800 shadow-sm">Prepare for an IEP</Link><Link href="/plan-ahead" className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-teal-800 shadow-sm">Plan ahead together</Link></div></article>
          </section>

          <section className="rounded-2xl p-6 md:p-8" style={{ backgroundColor: navy }}>
            <h2 className="font-serif text-3xl font-bold text-white">Keep the plan flexible—and the child at the center.</h2><p className="mt-3 max-w-3xl leading-relaxed text-slate-200">A strong plan is not about spending quickly. It gives your family a clear picture of the child’s needs today, preserves options for tomorrow, and creates a paper trail you can explain with confidence.</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/veterans/benefits" className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900">Explore Veteran benefits</Link><Link href="/veterans/resource-pack" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white">Print Veterans Resource Pack</Link></div>
          </section>
        </div>
      </main>
    </PageLayout>
  </>;
}
