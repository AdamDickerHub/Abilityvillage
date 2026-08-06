// Caregivers: Respite Care Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Brain, Leaf, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregivers", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Users },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Leaf },
  { label: "Respite Care", href: "/caregivers/respite", icon: Brain },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function CaregiversRespite() {
  return (
    <HubLayout hubTitle="Respite Care" hubTagline="In-home respite, adult day programs, overnight respite, funding sources, and how to find providers" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Brain} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Respite care provides temporary relief for primary caregivers. It is not a luxury — it is a medical necessity. Research consistently shows that caregivers who use respite care have better health outcomes, provide better care, and are able to continue caregiving longer. Yet many caregivers don't use respite because they don't know it exists, feel guilty taking breaks, or can't afford it. This guide addresses all three barriers.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Respite Care</h2>
        <div className="space-y-3 mb-4">
          {[
            { type: "In-Home Respite", desc: "A trained caregiver comes to your home to provide care while you take a break. Can range from a few hours to several days. Options include: paid home care aides, trained volunteers, and family/friends.", cost: "Free (through programs) to $20-35/hour (private pay)" },
            { type: "Adult Day Programs", desc: "The person you care for attends a structured program during the day, providing you with daytime respite. Programs include health monitoring, activities, meals, and socialization. Particularly valuable for people with dementia.", cost: "$70-100/day; often covered by Medicaid or VA" },
            { type: "Overnight/Weekend Respite", desc: "The person you care for stays at a respite home, group home, or facility for one or more nights. Allows caregivers to take extended breaks, travel, or address their own health needs.", cost: "Varies widely; often covered by Medicaid waivers" },
            { type: "Emergency Respite", desc: "Short-notice respite for caregiver emergencies (illness, hospitalization, family crisis). Many programs maintain a list of trained caregivers available on short notice.", cost: "Often free through crisis programs" },
            { type: "Residential Respite", desc: "Short-term stays at nursing homes, assisted living facilities, or VA domiciliaries. Provides comprehensive care for medically complex individuals while caregivers take extended breaks.", cost: "Covered by Medicare (limited), Medicaid, or VA in some cases" },
          ].map(t => (
            <div key={t.type} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{t.type}</h4>
                <span className="text-xs text-gray-500 shrink-0">{t.cost}</span>
              </div>
              <p className="text-sm text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Fund Respite Care</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { source: "Medicaid HCBS Waivers", desc: "Most states' Medicaid waiver programs include respite care as a covered service. Apply through your state's Medicaid agency or developmental disabilities agency. Waiting lists exist — apply early." },
            { source: "VA Caregiver Support (PCAFC)", desc: "Provides up to 30 days of respite care per year for caregivers of eligible veterans. Contact the VA Caregiver Support Line: 1-855-260-3274." },
            { source: "Lifespan Respite Programs", desc: "Federally funded state programs that provide respite care to caregivers who don't qualify for Medicaid waivers. Contact your state's respite coalition." },
            { source: "National Family Caregiver Support Program", desc: "Federally funded program administered by Area Agencies on Aging. Provides respite care and other support for caregivers of older adults. Call 1-800-677-1116." },
            { source: "Nonprofit Respite Programs", desc: "Many disability-specific organizations offer free or subsidized respite. Contact your condition-specific organization (Autism Society, Alzheimer's Association, etc.)." },
            { source: "Faith Community Programs", desc: "Many faith communities offer volunteer respite care. Ask your local church, synagogue, mosque, or other faith community." },
          ].map(s => (
            <div key={s.source} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{s.source}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Respite Care</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "ARCH National Respite Network", url: "archrespite.org", desc: "The national respite network. Includes a respite locator tool to find programs in your area." },
            { name: "Lifespan Respite Coalition", url: "archrespite.org/lifespan-respite", desc: "Find your state's Lifespan Respite program for caregivers who don't qualify for Medicaid waivers." },
            { name: "Eldercare Locator", url: "eldercare.acl.gov", desc: "1-800-677-1116 — find respite care for older adults and their caregivers through Area Agencies on Aging." },
            { name: "NARF (National Alliance for Respite)", url: "archrespite.org", desc: "Advocates for respite care policy and connects caregivers to respite resources." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="caregivers-respite-care"
        guideTitle="Respite Care Guide"
        guideHref="/caregivers/respite"
        hubName="Caregivers Hub"
        accentColor="oklch(0.55 0.15 200)"
    relatedProfessionals={[
      { label: "Respite Care Provider", searchQuery: "respite care provider", description: "Providers offering temporary relief care for caregivers" },
      { label: "Adult Day Program", searchQuery: "adult day program", description: "Day programs that provide daytime care and activities" },
      { label: "Home Health Aide", searchQuery: "home health aide respite", description: "Aides who provide in-home respite care" },
      { label: "Respite Care Coordinator", searchQuery: "respite care coordinator", description: "Coordinators who help caregivers find and fund respite" },
    ]}
      />
    </HubLayout>
  );
}
