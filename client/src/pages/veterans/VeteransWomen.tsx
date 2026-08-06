// Women Veterans Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Car, Briefcase, Scale, Heart, Users, Globe, Building2, Phone, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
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

export default function VeteransWomen() {
  return (
    <HubLayout hubTitle="Women Veterans" hubTagline="Healthcare, MST support, housing, employment, and resources for the fastest-growing veteran group" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={VETERANS_NAV} rootLabel="Veterans Hub" rootHref="/veterans">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 mb-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Phone className="h-5 w-5 shrink-0" style={{ color: HUB_COLOR }} />
          <div>
            <span className="font-bold text-gray-900">VA Women Veterans Call Center: </span>
            <a href="tel:18558296636" className="font-bold underline" style={{ color: HUB_COLOR }}>1-855-829-6636</a>
            <span className="text-sm text-gray-500 ml-2">Monday–Friday 8am–10pm ET, Saturday 8am–6:30pm ET</span>
          </div>
        </div>
      </div>

      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Women veterans are the <strong>fastest-growing segment of the veteran population</strong>, with over 2.2 million women veterans in the United States. Yet women veterans are significantly underserved — they are less likely to use VA services, more likely to experience homelessness, and face unique health challenges that the VA has historically been slow to address. This guide is designed to help women veterans access every benefit and service they've earned.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>VA Women's Health Program</h2>
        <p className="text-gray-700 mb-4">The VA has significantly expanded women's health services in recent years. Every VA medical center now has a designated Women's Health Primary Care provider and a Women Veterans Program Manager.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Services Available</h4>
            <ul className="space-y-1 text-sm text-gray-600">{["Annual well-woman exams and Pap smears", "Mammograms and breast cancer screening", "Contraception and reproductive health", "Maternity care (prenatal, delivery, postpartum)", "Newborn care coverage (up to 7 days)", "Menopause management", "Osteoporosis screening and treatment", "Mental health care with gender-specific options"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">How to Access Women's Health Care</h4>
            <ol className="space-y-1 text-sm text-gray-600 list-decimal list-inside">{["Enroll in VA healthcare at VA.gov or call 1-877-222-8387", "Request a Women's Health Primary Care provider", "Ask to speak with the Women Veterans Program Manager at your VA", "You can request a same-gender provider for sensitive care", "Telehealth options available for many services", "Community care available if VA women's health services aren't accessible"].map(i => <li key={i}>{i}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Military Sexual Trauma (MST)</h2>
        <p className="text-gray-700 mb-4">MST is one of the most significant health issues facing women veterans. The VA reports that <strong>1 in 4 women</strong> who use VA healthcare report experiencing MST during their service. MST is associated with PTSD, depression, anxiety, and other serious health conditions.</p>
        <div className="rounded-xl border border-red-50 bg-red-50 p-4 mb-4">
          <h4 className="font-bold text-red-900 mb-2">VA MST Services — Free, No Documentation Required</h4>
          <p className="text-sm text-red-800 mb-2">The VA provides free mental health treatment for conditions related to MST. You do not need to have reported the MST during service, and you do not need a service-connected disability rating. All veterans who experienced MST during service are eligible, regardless of discharge status.</p>
          <ul className="space-y-1 text-sm text-red-800">{["MST Coordinator at every VA medical center — ask for them by name", "Specialized MST outpatient treatment programs", "Residential PTSD programs with MST focus", "Can request a same-gender provider", "Telehealth options available", "Vet Centers provide confidential MST counseling"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />{i}</li>)}</ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Women Veteran Organizations</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Service Women's Action Network (SWAN)", url: "servicewomen.org", desc: "Advocacy organization working to advance the rights and well-being of women in the military and veteran communities." },
            { name: "Final Salute Inc.", url: "finalsaluteinc.org", desc: "Provides safe and stable housing for women veterans and their children. Operates transitional housing programs nationwide." },
            { name: "Women Veterans Interactive", url: "womenvetinteractive.com", desc: "Community and advocacy platform for women veterans. Peer support, resources, and networking." },
            { name: "Hire Heroes USA Women's Program", url: "hireheroesusa.org", desc: "Free career coaching and job placement specifically for women veterans and military spouses." },
            { name: "VA Women Veterans Call Center", url: "va.gov", desc: "1-855-829-6636 — connects women veterans to VA services, benefits information, and community resources." },
            { name: "National Women Veterans United", url: "nwvu.org", desc: "Advocacy and support organization for women veterans. Community events, peer support, and legislative advocacy." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Women Veterans Homelessness</h2>
        <p className="text-gray-700 mb-4">Women veterans are the <strong>fastest-growing segment of the homeless veteran population</strong>. Women veterans are 2-4 times more likely to become homeless than non-veteran women. Unique risk factors include MST, domestic violence, childcare responsibilities, and lack of gender-specific services.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Final Salute Inc.", desc: "Transitional and permanent housing specifically for women veterans and their children. Programs in multiple states." },
            { name: "HUD-VASH", desc: "Housing vouchers available to women veterans who are homeless. Ask for a women-only or women-friendly placement." },
            { name: "Lotus Campaign", desc: "Connects homeless women veterans with landlords willing to rent to them. Provides security deposits and first month's rent." },
            { name: "VA Women's Homeless Programs", desc: "Many VA medical centers have women-specific homeless programs. Call 1-877-4AID-VET for referrals." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{r.name}</h4>
              <p className="text-xs text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="veterans-women"
        guideTitle="Women Veterans Resources"
        guideHref="/veterans/women"
        hubName="Veterans Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "Women Veterans Program Manager", searchQuery: "women veterans program manager", description: "VA staff specializing in women veteran services" },
      { label: "MST Therapist", searchQuery: "military sexual trauma therapist", description: "Therapists specializing in military sexual trauma" },
      { label: "OB/GYN (VA)", searchQuery: "VA gynecologist women veteran", description: "VA gynecologists and women's health specialists" },
      { label: "Women Veteran Peer Support", searchQuery: "women veteran peer support specialist", description: "Female veterans trained to support other women veterans" },
    ]}
      />
    </HubLayout>
  );
}
