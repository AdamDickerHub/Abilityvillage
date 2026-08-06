import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { Home, Building2, Users, Heart, Shield, Globe, Medal, Wrench, CheckCircle, ChevronRight, Phone } from "lucide-react";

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
const HUB_COLOR = "oklch(0.65 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

export default function HousingAgingOut() {
  return (
    <HubLayout hubTitle="Housing for Youth Aging Out of Foster Care" hubTagline="Transitional housing, rapid rehousing, rights, and resources for young adults leaving the foster care system" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={HOUSING_NAV} rootLabel="Housing Hub" rootHref="/housing">
      <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-5 mb-8">
        <p className="text-sm text-amber-800"><strong>The housing cliff:</strong> Each year, approximately 20,000 young people age out of foster care in the USA. Within 2–4 years, 36% experience homelessness. Young people with disabilities face even greater challenges. This guide covers every housing option available.</p>
      </div>
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">When young people age out of foster care — typically at 18, or 21 in states with extended care — they often face housing instability without the family safety net that most young adults rely on. Young people with disabilities face additional challenges navigating housing systems. This guide covers your rights, housing options, and resources.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Rights When Aging Out</h2>
        <div className="space-y-2 mb-4">
          {["Extended foster care to age 21 is available in most states — ask your caseworker about staying in care", "Chafee Foster Care Independence Program provides funding for housing, education, and employment for youth aging out", "Education and Training Vouchers (ETV) provide up to $5,000/year for post-secondary education", "Medicaid coverage continues to age 26 for former foster youth in most states", "Priority for Section 8 housing vouchers for youth aging out of foster care in many PHAs", "Former foster youth with disabilities may qualify for SSI and Medicaid — apply before leaving care"].map(r => (
            <div key={r} className="flex items-start gap-2 text-sm text-gray-700 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{r}</div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Housing Options for Youth Aging Out</h2>
        <div className="space-y-3">
          {[
            { name: "Extended Foster Care (Staying in Care)", desc: "Most states allow youth to remain in foster care until age 21. This is the best option if available — it provides housing stability, continued support, and access to services. Ask your caseworker about extended care options in your state.", priority: "First choice" },
            { name: "Transitional Living Programs (TLP)", desc: "Short-term housing (up to 18 months) with life skills training, case management, and support services for youth ages 16–21. Funded through the Runaway and Homeless Youth Act. Find programs through your local homeless youth services.", priority: "Immediate need" },
            { name: "Rapid Rehousing", desc: "Short-term rental assistance and services to help youth quickly exit homelessness and stabilize in permanent housing. Available through local Continuums of Care (CoC). Contact your local homeless services agency.", priority: "If homeless" },
            { name: "Permanent Supportive Housing (PSH)", desc: "Long-term affordable housing with ongoing supportive services for youth with disabilities or complex needs. Limited availability — apply through your local CoC.", priority: "Long-term" },
            { name: "Section 8 Housing Choice Voucher", desc: "Many PHAs give priority to youth aging out of foster care. Apply as early as possible — ideally before leaving care. Some states have set-aside vouchers specifically for former foster youth.", priority: "Long-term" },
            { name: "College Housing", desc: "Many colleges offer priority housing and year-round housing for former foster youth. Ask the college's financial aid office and foster youth support program about housing options.", priority: "If attending college" },
          ].map(p => (
            <div key={p.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{p.name}</h4>
                <span className="text-xs px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: `${HUB_COLOR}15`, color: HUB_COLOR }}>{p.priority}</span>
              </div>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>For Youth with Disabilities</h2>
        <div className="space-y-2">
          {["Apply for SSI before leaving foster care — disability income provides housing stability", "Apply for Medicaid HCBS waivers early — waitlists are long but youth with disabilities get priority in some states", "If you have an IEP, request a transition plan that includes housing planning starting at age 14", "Connect with your state's DD agency before leaving care — they can help with housing and services", "Supported living and group homes are options if you need ongoing support", "Disability-specific transitional housing programs exist in many cities — ask your caseworker"].map(t => (
            <div key={t} className="flex items-start gap-2 text-sm text-gray-700 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{t}</div>
          ))}
        </div>
      </section>
      <div className="rounded-2xl border border-gray-100 bg-white p-5 mb-8 shadow-sm">
        <h3 className="font-bold text-gray-900 mb-3">Crisis Resources for Youth</h3>
        <div className="space-y-2">
          {[{ name: "National Runaway Safeline", number: "1-800-786-2929", desc: "24/7 crisis support for runaway and homeless youth" }, { name: "True Colors United", number: "truecolorsunited.org", desc: "Resources for LGBTQ+ youth experiencing homelessness" }, { name: "211", number: "Dial 211", desc: "Local housing resources and emergency shelter" }].map(c => (
            <div key={c.name} className="flex items-center gap-3 text-sm"><Phone className="h-4 w-4 shrink-0" style={{ color: HUB_COLOR }} /><span className="font-semibold text-gray-900">{c.name}:</span><span className="font-bold" style={{ color: HUB_COLOR }}>{c.number}</span><span className="text-gray-500 text-xs">— {c.desc}</span></div>
          ))}
        </div>
      </div>
      <GuideActions guideId="housing-aging-out" guideTitle="Housing for Youth Aging Out of Foster Care" guideHref="/housing/aging-out" hubName="Housing Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Foster Care Transition Specialist", searchQuery: "foster care transition specialist housing", description: "Specialists who help youth transition out of foster care" }, { label: "Housing Case Manager", searchQuery: "housing case manager youth", description: "Case managers who help youth find housing" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "Foster Care Hub", description: "Comprehensive foster care resources.", href: "/foster-care" }, { title: "Foster Care: Aging Out & Transition", description: "Full guide to transitioning out of foster care.", href: "/foster-care/transition" }, { title: "Section 8 & HUD Housing", description: "Rental assistance programs.", href: "/housing/section-8" }, { title: "Funding: Federal Benefits", description: "SSI and Medicaid for youth with disabilities.", href: "/funding/federal" }, { title: "Playbook: Transition (18–21)", description: "Age-by-age transition planning guide.", href: "/playbooks/transition" }]} />
    </HubLayout>
  );
}
