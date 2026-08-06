// Veterans Housing & Homelessness Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Car, Briefcase, Scale, Heart, Users, Globe, Building2, Phone, ExternalLink, CheckCircle, ChevronRight, AlertTriangle } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Hub", href: "/veterans", icon: Home },
  { label: "Mental Health", href: "/veterans/mental-health", icon: Brain },
  { label: "Benefits & Compensation", href: "/veterans/benefits", icon: DollarSign },
  { label: "Housing & Homelessness", href: "/veterans/housing", icon: Building2 },
  { label: "Transportation", href: "/veterans/transportation", icon: Car },
  { label: "Employment", href: "/veterans/employment", icon: Briefcase },
  { label: "Legal Rights", href: "/veterans/legal", icon: Scale },
  { label: "Women Veterans", href: "/veterans/women", icon: Heart },
  { label: "Caregiver Support", href: "/veterans/caregivers", icon: Users },
  { label: "International Resources", href: "/veterans/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.45 0.12 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function VeteransHousing() {
  return (
    <HubLayout hubTitle="Veterans Housing & Homelessness" hubTagline="HUD-VASH, adapted housing grants, transitional housing, and emergency resources" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Building2} navItems={VETERANS_NAV} rootLabel="Veterans Hub" rootHref="/veterans">
      <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-4 mb-8">
        <div className="flex items-start gap-3">
          <Phone className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-blue-900">National Call Center for Homeless Veterans: <a href="tel:18774243838" className="underline">1-877-4AID-VET (877-424-3838)</a></p>
            <p className="text-sm text-blue-700">Available 24/7. Connects homeless or at-risk veterans to VA housing resources in their area.</p>
          </div>
        </div>
      </div>

      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">On any given night, approximately <strong>33,000 veterans experience homelessness</strong> in the United States. Veterans are 50% more likely to become homeless than non-veterans. The VA operates the nation's largest homeless assistance program, with multiple pathways from emergency shelter to permanent housing. If you or a veteran you know needs housing help, call <strong>1-877-4AID-VET</strong> immediately.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>HUD-VASH: Housing and Urban Development-VA Supportive Housing</h2>
        <p className="text-gray-700 mb-4">HUD-VASH is the largest VA homeless program, combining HUD Housing Choice Vouchers with VA case management services. Veterans receive a rental voucher that pays the difference between 30% of their income and the fair market rent.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Who Qualifies</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Currently homeless (living on streets, in shelter, or in place not meant for habitation)", "Eligible for VA healthcare", "Income at or below 50% of Area Median Income (AMI)", "Able to live independently with case management support"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">What You Get</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Rental voucher for private market housing", "VA case manager to help find housing and maintain stability", "Ongoing mental health and substance use treatment", "Connection to employment and benefits services", "Can keep voucher as long as you remain eligible"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
        </div>
        <p className="text-sm text-gray-600"><strong>How to apply:</strong> Call 1-877-4AID-VET or contact your local VA medical center's Homeless Veterans Program. Wait lists exist in some areas — apply as early as possible.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Adapted Housing Grants for Disabled Veterans</h2>
        <div className="space-y-3 mb-4">
          {[
            { name: "Specially Adapted Housing (SAH) Grant", amount: "Up to $109,986 (2024)", desc: "For veterans with certain severe service-connected disabilities (loss of limbs, blindness, severe burns). Funds building, buying, or modifying a home for independent living.", eligibility: "Permanent and total service-connected disability affecting mobility" },
            { name: "Special Housing Adaptation (SHA) Grant", amount: "Up to $22,036 (2024)", desc: "For veterans with less severe service-connected disabilities. Funds adaptations to an existing home owned by the veteran or family member.", eligibility: "Service-connected blindness, loss of hands, or certain respiratory conditions" },
            { name: "Temporary Residence Adaptation (TRA)", amount: "Up to $44,299 (SAH) / $7,910 (SHA)", desc: "Allows veterans to adapt a family member's home while waiting for permanent housing. Temporary grant while living with family.", eligibility: "Same as SAH/SHA eligibility" },
          ].map(g => (
            <div key={g.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{g.name}</h4>
                <span className="text-sm font-bold shrink-0" style={{ color: HUB_COLOR }}>{g.amount}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{g.desc}</p>
              <p className="text-xs text-gray-400">Eligibility: {g.eligibility}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600"><strong>Note:</strong> SAH and SHA grants can be used up to 3 times, as long as the total doesn't exceed the maximum. Apply through VA.gov or your regional VA office.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Transitional and Emergency Housing Programs</h2>
        <div className="space-y-3">
          {[
            { name: "Grant and Per Diem (GPD) Program", desc: "Funds community organizations to provide transitional housing (up to 24 months) and supportive services for homeless veterans. Over 600 programs nationwide." },
            { name: "Supportive Services for Veteran Families (SSVF)", desc: "Rapid rehousing and homelessness prevention for very low-income veteran families. Provides temporary financial assistance, housing counseling, and case management." },
            { name: "Healthcare for Homeless Veterans (HCHV)", desc: "Outreach, case management, and residential treatment for homeless veterans with mental health or substance use disorders." },
            { name: "VA Domiciliary Care", desc: "Residential rehabilitation programs at VA medical centers for homeless veterans who need medical or psychiatric care but not hospital-level care." },
            { name: "Stand Down Events", desc: "Community events providing homeless veterans with food, clothing, shelter, health screenings, and referrals to services. Find events at nchv.org." },
          ].map(p => (
            <div key={p.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{p.name}</h4>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>International Housing Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { country: "🇬🇧 United Kingdom", items: ["SPACES (Specialist Accommodation for Ex-Service Personnel) — transitional housing", "Veterans Aid: 020 7828 2468 — emergency accommodation", "Royal British Legion housing support", "SSAFA housing assistance for veterans in crisis", "Local authority priority housing for veterans"] },
            { country: "🇨🇦 Canada", items: ["Veterans Affairs Canada housing benefit", "Homes for Heroes Foundation — transitional housing communities", "Royal Canadian Legion housing assistance", "Canada Mortgage and Housing Corporation veteran programs", "Provincial housing priority for veterans"] },
            { country: "🇦🇺 Australia", items: ["DVA Rehabilitation Appliances Program (RAP) for home modifications", "Soldier On housing support programs", "RSL LifeCare housing services", "VVCS (Veterans and Veterans Families Counselling Service) housing referrals", "State government veteran housing priority programs"] },
            { country: "🇮🇱 Israel", items: ["Ministry of Defense housing assistance for disabled veterans", "Beit Halochem rehabilitation center residential programs", "Akim Israel housing support for veterans with disabilities", "Local municipality veteran housing priority"] },
          ].map(c => (
            <div key={c.country} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{c.country}</h4>
              <ul className="space-y-1">{c.items.map(i => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="veterans-housing"
        guideTitle="Veterans Housing Resources"
        guideHref="/veterans/housing"
        hubName="Veterans Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "HUD-VASH Case Manager", searchQuery: "HUD-VASH case manager", description: "Case managers for veteran housing vouchers" },
      { label: "Homeless Veteran Outreach", searchQuery: "homeless veteran outreach worker", description: "Outreach workers connecting homeless veterans to housing" },
      { label: "VA Social Worker", searchQuery: "VA social worker housing", description: "VA social workers specializing in housing" },
      { label: "Home Modification Specialist", searchQuery: "home modification accessibility veteran", description: "Specialists in accessible home modifications for disabled veterans" },
    ]}
      />
    </HubLayout>
  );
}
