import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { Home, Building2, Users, Heart, Shield, Globe, DollarSign, Medal, Wrench, MapPin, CheckCircle, ChevronRight, AlertCircle, ExternalLink } from "lucide-react";

const HOUSING_NAV: HubNavItem[] = [
  { label: "Housing Hub", href: "/housing", icon: Home },
  { label: "Section 8 & HUD", href: "/housing/section-8", icon: Building2 },
  { label: "Supported Living", href: "/housing/supported-living", icon: Home },
  { label: "Group Homes", href: "/housing/group-homes", icon: Users },
  { label: "Aging Out of Foster Care", href: "/housing/aging-out", icon: Heart },
  { label: "Veterans Housing", href: "/housing/veterans", icon: Medal },
  { label: "Senior Housing", href: "/housing/senior", icon: Heart },
  { label: "Home Modifications", href: "/housing/modifications", icon: Wrench },
  { label: "International Housing", href: "/housing/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.15 145)";
const HUB_BG = "oklch(0.97 0.02 145)";

export default function HousingSection8() {
  return (
    <HubLayout hubTitle="Section 8 & HUD Housing Programs" hubTagline="Housing Choice Vouchers, public housing, HUD grants, and how to apply for rental assistance" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Building2} navItems={HOUSING_NAV} rootLabel="Housing Hub" rootHref="/housing">
      <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5 mb-8">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-amber-900 mb-1">Apply for Section 8 as soon as possible — waitlists are often 2–10 years long.</p>
            <p className="text-sm text-amber-800">Many Public Housing Authorities (PHAs) only open their waitlists periodically. When a waitlist opens, apply immediately even if you don't need housing right now. Being on the list early is critical.</p>
          </div>
        </div>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Choice Voucher Program (Section 8)</h2>
        <p className="text-gray-700 mb-4">The Housing Choice Voucher (HCV) Program, commonly known as Section 8, is the federal government's largest rental assistance program. It helps low-income families, elderly people, and people with disabilities afford safe, decent housing in the private market. The voucher pays the difference between 30% of the household's income and the fair market rent.</p>
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>30%</div>
            <div className="text-xs text-gray-500">of income you pay toward rent</div>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>5M+</div>
            <div className="text-xs text-gray-500">households currently assisted</div>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR }}>2–10 yrs</div>
            <div className="text-xs text-gray-500">typical waitlist time</div>
          </div>
        </div>
        <h3 className="font-bold text-gray-900 mb-3">Section 8 Eligibility</h3>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Income Requirements</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Income must be at or below 50% of the Area Median Income (AMI)", "Priority given to those at or below 30% of AMI", "Income limits vary by location — check HUD's website for your area", "All household income is counted (wages, SSI, SSDI, child support)"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Other Requirements</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["US citizen or eligible non-citizen", "Pass a background check (criminal history may affect eligibility)", "No history of drug-related or violent criminal activity", "No previous evictions from HUD-assisted housing for drug activity", "Social Security numbers for all household members"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
        </div>
        <h3 className="font-bold text-gray-900 mb-3">How to Apply for Section 8</h3>
        <div className="space-y-2 mb-6">
          {[
            { step: "1", title: "Find your local Public Housing Authority (PHA)", desc: "Go to HUD.gov and use the PHA locator to find the PHA that serves your area. Each PHA administers Section 8 independently." },
            { step: "2", title: "Check if the waitlist is open", desc: "PHAs open and close waitlists based on funding. Check the PHA's website or call them directly. Sign up for notifications when the waitlist opens." },
            { step: "3", title: "Apply when the waitlist opens", desc: "Apply online or in person as soon as the waitlist opens. The application requires income information, household composition, and documentation of disability (if applicable)." },
            { step: "4", title: "Get a preference if you have a disability", desc: "Many PHAs give preference to people with disabilities, elderly individuals, and veterans. Ask about preferences when you apply — they can significantly reduce your wait time." },
            { step: "5", title: "Find housing when your voucher is issued", desc: "When your name reaches the top of the list, you receive a voucher. You have 60–120 days to find a landlord who accepts Section 8 and a unit that passes HUD's Housing Quality Standards inspection." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Other HUD Programs</h2>
        <div className="space-y-3">
          {[
            { name: "Public Housing", desc: "HUD-owned apartment complexes managed by local PHAs. Rent is typically 30% of income. Apply through your local PHA. Separate waitlist from Section 8.", who: "Low-income families, elderly, people with disabilities" },
            { name: "HUD-VASH (Veterans Affairs Supportive Housing)", desc: "Section 8 vouchers combined with VA case management for homeless veterans. Combines rental assistance with supportive services. Apply through your local VA medical center.", who: "Homeless veterans" },
            { name: "Section 811 Supportive Housing for Persons with Disabilities", desc: "HUD program that provides affordable, accessible housing with supportive services for very low-income adults with disabilities. Limited availability — apply through your state housing agency.", who: "Adults with disabilities, very low income" },
            { name: "HOME Investment Partnerships Program", desc: "Federal block grant to states and localities to create affordable housing. Funds rental assistance, homebuyer assistance, and housing rehabilitation. Contact your local housing authority.", who: "Low-income households" },
            { name: "Community Development Block Grant (CDBG)", desc: "Federal grants to local governments for housing rehabilitation, accessibility modifications, and community development. Contact your city or county government.", who: "Low-income households, people with disabilities" },
            { name: "USDA Rural Housing Programs", desc: "For people in rural areas — Section 502 Direct Loans, Section 504 Repair Grants (up to $10,000 for accessibility modifications for elderly/disabled homeowners), and rental assistance.", who: "Rural households, elderly, people with disabilities" },
          ].map(p => (
            <div key={p.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{p.name}</h4>
                <span className="text-xs px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: `${HUB_COLOR}15`, color: HUB_COLOR }}>{p.who}</span>
              </div>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Disability-Specific Housing Rights</h2>
        <div className="space-y-2">
          {["Fair Housing Act prohibits discrimination based on disability in housing — landlords must make reasonable accommodations", "Landlords must allow reasonable modifications (at tenant's expense) for people with disabilities", "Section 8 landlords cannot refuse to rent to voucher holders in many states (source of income protection)", "People with disabilities can request a Section 8 voucher transfer to move to a different PHA's jurisdiction", "Accessible units must be made available to people with mobility impairments in federally funded housing", "HUD's Office of Fair Housing and Equal Opportunity (FHEO) handles discrimination complaints: 1-800-669-9777"].map(r => (
            <div key={r} className="flex items-start gap-2 text-sm text-gray-700 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{r}</div>
          ))}
        </div>
      </section>

      <GuideActions guideId="housing-section-8" guideTitle="Section 8 & HUD Housing" guideHref="/housing/section-8" hubName="Housing Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Housing Counselor (HUD-approved)", searchQuery: "HUD housing counselor", description: "Free HUD-approved housing counselors" }, { label: "Housing Advocate", searchQuery: "housing advocate disability", description: "Advocates who help navigate housing programs" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Veterans Housing", description: "HUD-VASH and VA housing programs for veterans.", href: "/housing/veterans" }, { title: "Funding: State-by-State", description: "State housing programs and rental assistance.", href: "/funding/states" }, { title: "Funding: Medicaid Waivers", description: "HCBS waivers that fund supported living.", href: "/funding/waivers" }, { title: "Home Modifications", description: "Grants for accessibility modifications.", href: "/housing/modifications" }, { title: "Aging Out of Foster Care", description: "Housing for young adults leaving foster care.", href: "/housing/aging-out" }]} />
    </HubLayout>
  );
}
