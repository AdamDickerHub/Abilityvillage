import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { DollarSign, MapPin, Globe, Building2, Gift, PiggyBank, FileText, Shield, CheckCircle, ChevronRight, AlertCircle, BookOpen, ExternalLink } from "lucide-react";
import SEO from "@/components/SEO";

const FUNDING_NAV: HubNavItem[] = [
  { label: "Funding Hub", href: "/funding", icon: DollarSign },
  { label: "Federal Benefits (USA)", href: "/funding/federal", icon: Shield },
  { label: "State-by-State (USA)", href: "/funding/states", icon: MapPin },
  { label: "Medicaid Waivers", href: "/funding/waivers", icon: Building2 },
  { label: "ABLE Accounts & Trusts", href: "/funding/able-trusts", icon: PiggyBank },
  { label: "Grants Database", href: "/funding/grants", icon: Gift },
  { label: "Canada — Provinces", href: "/funding/canada", icon: Globe },
  { label: "UK & Europe", href: "/funding/uk-europe", icon: BookOpen },
  { label: "International", href: "/funding/international", icon: Globe },
];

const HUB_COLOR = "oklch(0.45 0.18 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function FundingFederal() {
  return (
    <>
    <SEO title="Federal Disability Benefits — Funding Hub" description="Federal disability benefits in the USA — SSI, SSDI, Medicaid, Medicare, and ABLE accounts." url="/funding/federal" 
        breadcrumbs={[
          { name: "Funding & Grants Resource Hub", url: "https://abilityvillage.com/funding" },
          { name: "Federal Disability Benefits", url: "https://abilityvillage.com/funding/federal" },
        ]}
      />
<HubLayout
      hubTitle="Federal Disability Benefits (USA)"
      hubTagline="SSI, SSDI, Medicaid, Medicare, CHIP, and every federal program explained"
      hubColor={HUB_COLOR}
      hubBg={HUB_BG}
      hubIcon={Shield}
      navItems={FUNDING_NAV}
      rootLabel="Funding Hub"
      rootHref="/funding"
    >
      <div className="rounded-2xl border-2 border-green-200 bg-green-50 p-5 mb-8">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-green-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-green-900 mb-1">An estimated $20 billion in benefits go unclaimed each year.</p>
            <p className="text-sm text-green-800">Many families don't apply because they assume they won't qualify. This guide covers every federal program — read each section to find what applies to your situation.</p>
          </div>
        </div>
      </div>

      {/* SSI */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Supplemental Security Income (SSI)
        </h2>
        <p className="text-gray-700 mb-4">SSI is a federal program that provides monthly cash payments to people with disabilities who have limited income and resources. Unlike SSDI, SSI does not require work history — it is available to children, adults who have never worked, and elderly people with disabilities.</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>$943/mo</div>
            <div className="text-xs text-gray-500">Individual maximum (2024)</div>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>$1,415/mo</div>
            <div className="text-xs text-gray-500">Couple maximum (2024)</div>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>$2,000</div>
            <div className="text-xs text-gray-500">Individual resource limit</div>
          </div>
        </div>

        <h3 className="font-bold text-gray-900 mb-3">Who Qualifies for SSI?</h3>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Children Under 18</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              {["Have a physical or mental condition that causes marked and severe functional limitations", "The condition has lasted or is expected to last at least 12 months or result in death", "Family income and resources must be below SSA limits", "Disability is determined using the Listing of Impairments (Blue Book)", "Childhood Disability Redetermination at age 18"].map(i => (
                <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Adults 18–64</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              {["Unable to engage in substantial gainful activity (SGA) due to disability", "Condition expected to last 12+ months or result in death", "Limited income (under ~$1,971/mo gross wages in 2024)", "Limited resources ($2,000 individual / $3,000 couple)", "US citizen or qualifying non-citizen", "No work history required — unlike SSDI"].map(i => (
                <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="font-bold text-gray-900 mb-3">How to Apply for SSI</h3>
        <div className="space-y-2 mb-6">
          {[
            { step: "1", title: "Gather documents", desc: "Birth certificate, Social Security card, proof of income, bank statements, medical records, doctor contact information, and school records (for children)." },
            { step: "2", title: "Apply online or by phone", desc: "Adults can apply online at SSA.gov. For children or if you need help, call 1-800-772-1213 (TTY: 1-800-325-0778) or visit your local Social Security office." },
            { step: "3", title: "Complete the disability determination", desc: "SSA sends your case to your state's Disability Determination Services (DDS). They review medical records and may request an exam. This takes 3–6 months." },
            { step: "4", title: "If denied, appeal immediately", desc: "About 60% of initial applications are denied. File an appeal within 60 days. Consider working with a disability attorney (no upfront cost — they take a percentage of back pay only if you win)." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 mb-4">
          <h4 className="font-semibold text-blue-900 mb-2">SSI + Medicaid: Automatic Enrollment</h4>
          <p className="text-sm text-blue-800">In most states, receiving SSI automatically qualifies you for Medicaid. This means free or very low-cost healthcare coverage in addition to the monthly cash payment. Some states have separate Medicaid eligibility rules — check your state's page for details.</p>
        </div>
      </section>

      {/* SSDI */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Social Security Disability Insurance (SSDI)
        </h2>
        <p className="text-gray-700 mb-4">SSDI provides monthly benefits to people with disabilities who have worked and paid Social Security taxes. Unlike SSI, SSDI has no income or resource limits — eligibility is based on your work history and disability status.</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">SSDI Eligibility Requirements</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              {["Have a qualifying disability expected to last 12+ months", "Have enough work credits (generally 40 credits, 20 earned in last 10 years)", "Under full retirement age (SSDI converts to retirement benefits at FRA)", "Not currently working above SGA level ($1,550/mo in 2024; $2,590 for blind)", "Disability must prevent substantial gainful activity"].map(i => (
                <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">SSDI Benefits</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              {["Average SSDI payment: $1,537/month (2024)", "Maximum SSDI payment: $3,822/month (2024)", "Medicare coverage after 24 months of SSDI payments", "Dependents (spouse, children) may also receive benefits", "Back pay from application date (5-month waiting period)", "Ticket to Work program for returning to work"].map(i => (
                <li key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 mb-4">
          <h4 className="font-semibold text-amber-900 mb-2">SSDI for Children of Disabled/Retired/Deceased Workers</h4>
          <p className="text-sm text-amber-800">Children of workers who receive SSDI, retirement benefits, or who have died may qualify for Auxiliary Benefits — up to 50% of the parent's benefit amount. Children with disabilities who were disabled before age 22 can receive these benefits for life as an adult (Disabled Adult Child / DAC benefits).</p>
        </div>
      </section>

      {/* MEDICAID */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Medicaid
        </h2>
        <p className="text-gray-700 mb-4">Medicaid is the nation's largest public health insurance program, covering over 90 million Americans. For people with disabilities, Medicaid provides not just healthcare but also long-term services and supports (LTSS) — home care, personal assistance, day programs, and more.</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr style={{ backgroundColor: HUB_BG }}>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Medicaid Category</th>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Who It Covers</th>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Key Benefits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                ["Mandatory Medicaid", "SSI recipients, low-income families, pregnant women, children", "Doctor visits, hospital, prescriptions, mental health"],
                ["HCBS Waivers", "People with disabilities who would otherwise need institutional care", "Home care, personal assistance, respite, day programs, supported employment"],
                ["Medicaid Buy-In (Working Disabled)", "Working adults with disabilities who earn too much for regular Medicaid", "Full Medicaid coverage while working — income limits vary by state"],
                ["Katie Beckett / TEFRA", "Children with disabilities living at home (parents' income not counted)", "Full Medicaid for children with significant disabilities regardless of family income"],
                ["Managed Long-Term Care", "Adults needing ongoing personal care and support services", "Coordinated care plans, personal care attendants, transportation"],
              ].map(([cat, who, benefits]) => (
                <tr key={cat} className="bg-white even:bg-gray-50">
                  <td className="px-4 py-2 font-semibold text-sm">{cat}</td>
                  <td className="px-4 py-2 text-xs text-gray-600">{who}</td>
                  <td className="px-4 py-2 text-xs text-gray-600">{benefits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-green-100 bg-green-50 p-4 mb-4">
          <h4 className="font-semibold text-green-900 mb-2">Katie Beckett / TEFRA Waiver — Critical for Families</h4>
          <p className="text-sm text-green-800">The Katie Beckett option allows children with significant disabilities to qualify for Medicaid based only on the child's income and resources — not the parents'. This means a child from a middle-income or even high-income family can qualify for full Medicaid coverage if their disability is severe enough. <strong>Many families don't know this exists.</strong> Check your state's page to see if they have a Katie Beckett program.</p>
          <Link href="/funding/states" className="inline-flex items-center gap-1 text-sm font-semibold text-green-700 mt-2 hover:text-green-900">Find my state's Katie Beckett program <ChevronRight className="h-3.5 w-3.5" /></Link>
        </div>
      </section>

      {/* MEDICARE */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Medicare for People with Disabilities
        </h2>
        <p className="text-gray-700 mb-4">People under 65 who receive SSDI for 24 months automatically become eligible for Medicare. Medicare has four parts:</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { part: "Part A", name: "Hospital Insurance", desc: "Inpatient hospital care, skilled nursing facility, hospice, and some home health care. Most people pay no premium for Part A.", cost: "No premium for most" },
            { part: "Part B", name: "Medical Insurance", desc: "Doctor visits, outpatient care, preventive services, durable medical equipment, and mental health services.", cost: "$174.70/month (2024)" },
            { part: "Part C", name: "Medicare Advantage", desc: "Private insurance plans that bundle Parts A and B, often including Part D and extra benefits like dental and vision.", cost: "Varies by plan" },
            { part: "Part D", name: "Prescription Drug Coverage", desc: "Prescription drug coverage through private plans. Low-Income Subsidy (Extra Help) available for people with limited income.", cost: "Varies; Extra Help available" },
          ].map(p => (
            <div key={p.part} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{p.part}</span>
                <h4 className="font-semibold text-gray-900 text-sm">{p.name}</h4>
              </div>
              <p className="text-xs text-gray-600 mb-1">{p.desc}</p>
              <p className="text-xs text-gray-400">Cost: {p.cost}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OTHER PROGRAMS */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Other Federal Programs
        </h2>
        <div className="space-y-3">
          {[
            { name: "CHIP (Children's Health Insurance Program)", desc: "Low-cost health coverage for children in families that earn too much for Medicaid but can't afford private insurance. Covers doctor visits, immunizations, hospital care, dental, and vision. Apply at healthcare.gov or your state's Medicaid office." },
            { name: "Section 8 / Housing Choice Voucher", desc: "HUD rental assistance for low-income families, including those with disabilities. Vouchers pay the difference between 30% of income and fair market rent. Apply through your local Public Housing Authority (PHA) — waitlists can be long." },
            { name: "SNAP (Food Stamps)", desc: "Monthly food assistance for low-income households. People receiving SSI are automatically eligible in most states. Apply through your state's SNAP office or benefits.gov." },
            { name: "Low Income Home Energy Assistance Program (LIHEAP)", desc: "Helps low-income households pay heating and cooling bills. People with disabilities and elderly individuals get priority. Apply through your state's LIHEAP office." },
            { name: "Vocational Rehabilitation (VR)", desc: "Free job training, education, assistive technology, and job placement services for people with disabilities who want to work. Available in every state through the state VR agency. Apply before or after SSI/SSDI — it's separate." },
            { name: "Developmental Disabilities (DD) Services", desc: "Each state has a DD agency that provides services for people with intellectual and developmental disabilities. Services include residential support, day programs, supported employment, and respite. Often funded through Medicaid HCBS waivers." },
          ].map(p => (
            <div key={p.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{p.name}</h4>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="funding-federal"
        guideTitle="Federal Disability Benefits (USA)"
        guideHref="/funding/federal"
        hubName="Funding & Grants Resource Hub"
        accentColor={HUB_COLOR}
        relatedProfessionals={[
          { label: "SSI/SSDI Benefits Counselor", searchQuery: "SSI SSDI benefits counselor disability", description: "Counselors who help navigate federal benefits" },
          { label: "Disability Attorney", searchQuery: "disability attorney SSI SSDI", description: "Attorneys specializing in disability benefits claims" },
          { label: "Social Worker (Benefits)", searchQuery: "social worker disability benefits", description: "Social workers who help access disability benefits" },
        ]}
      />
      <RelatedGuides
        accentColor={HUB_COLOR}
        guides={[
          { title: "State-by-State Funding (USA)", description: "Find your state's Medicaid waivers, grants, and disability programs.", href: "/funding/states" },
          { title: "Medicaid Waivers Guide", description: "HCBS waivers, how to apply, and what each waiver covers.", href: "/funding/waivers" },
          { title: "ABLE Accounts & Special Needs Trusts", description: "Tax-advantaged savings and trusts that protect benefits eligibility.", href: "/funding/able-trusts" },
          { title: "Grants Database", description: "Disability-specific grants, scholarships, and emergency funds.", href: "/funding/grants" },
          { title: "Veterans Benefits", description: "VA disability compensation, pension, and healthcare for veterans.", href: "/veterans/benefits" },
          { title: "Financial Benefits Overview", description: "Comprehensive overview of all disability financial benefits.", href: "/financial-benefits" },
        ]}
      />
    </HubLayout>
    </>
  );
}
