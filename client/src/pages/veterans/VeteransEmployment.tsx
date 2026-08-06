// Veterans Employment Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Car, Briefcase, Scale, Heart, Users, Globe, Building2, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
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

export default function VeteransEmployment() {
  return (
    <HubLayout hubTitle="Veterans Employment" hubTagline="Vocational rehab, job placement, federal hiring, and veteran-owned business resources" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Briefcase} navItems={VETERANS_NAV} rootLabel="Veterans Hub" rootHref="/veterans">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Veterans with service-connected disabilities face unique employment challenges — translating military experience to civilian roles, managing disability-related limitations, and navigating disclosure decisions. The good news: there are more employment resources for veterans with disabilities than for almost any other group. This guide covers every program available.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>VA Vocational Rehabilitation & Employment (VR&E / Chapter 31)</h2>
        <p className="text-gray-700 mb-4">VR&E is the VA's flagship employment program for veterans with service-connected disabilities. It provides comprehensive services to help veterans prepare for, find, and maintain suitable employment — or achieve independent living if employment isn't currently feasible.</p>
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm mb-4">
          <h4 className="font-semibold text-gray-900 mb-2">Eligibility</h4>
          <ul className="space-y-1 text-sm text-gray-600">{["Service-connected disability rating of 20%+ (or 10% with serious employment handicap)", "Discharged or released from active duty under other than dishonorable conditions", "Apply within 12 years of discharge or notification of service-connected disability (exceptions possible)"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}</ul>
        </div>
        <h4 className="font-semibold text-gray-900 mb-3">The 5 VR&E Service Tracks</h4>
        <div className="space-y-2 mb-4">
          {[
            { track: "1. Reemployment", desc: "Return to your previous employer with accommodations and support. Fastest track to employment." },
            { track: "2. Rapid Access to Employment", desc: "Quick job placement for veterans who are job-ready with minimal additional training." },
            { track: "3. Self-Employment", desc: "Business plan development, training, and startup support for veterans who want to own a business." },
            { track: "4. Employment Through Long-Term Services", desc: "Education and training (college, trade school, OJT) when significant retraining is needed. Covers tuition, fees, books, supplies, and living expenses." },
            { track: "5. Independent Living", desc: "For veterans who cannot currently work due to the severity of their disability. Focuses on maximizing independence in daily living." },
          ].map(t => (
            <div key={t.track} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="shrink-0 font-bold text-sm" style={{ color: HUB_COLOR }}>{t.track.split(".")[0]}.</div>
              <div><span className="font-semibold text-gray-900 text-sm">{t.track.split(". ")[1]}: </span><span className="text-sm text-gray-600">{t.desc}</span></div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600"><strong>To apply:</strong> Visit VA.gov/careers-employment/vocational-rehabilitation or call 1-800-827-1000. You'll be assigned a Vocational Rehabilitation Counselor (VRC) who will work with you to develop an individualized rehabilitation plan.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Free Job Placement Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Hire Heroes USA", url: "hireheroesusa.org", desc: "Free career coaching, resume writing, job search assistance, and interview preparation for veterans and military spouses. Completely free, no catch." },
            { name: "American Job Centers (AJC)", url: "careeronestop.org", desc: "Over 2,400 locations nationwide. Each AJC has a Disabled Veterans Outreach Program (DVOP) specialist and Local Veterans Employment Representative (LVER) to provide intensive employment services." },
            { name: "American Corporate Partners (ACP)", url: "acp-usa.org", desc: "Free one-year mentoring program pairing veterans with business professionals from major corporations. Helps with career transition, job search strategy, and professional development." },
            { name: "Veterati", url: "veterati.com", desc: "On-demand mentoring platform connecting veterans with volunteer mentors from top companies. Schedule a call with a mentor in your target industry." },
            { name: "RecruitMilitary", url: "recruitmilitary.com", desc: "Job board and career fairs specifically for veterans and military spouses. Employers actively seeking to hire veterans." },
            { name: "USAA Career Center", url: "usaa.com/careers", desc: "Career resources specifically for military members, veterans, and spouses. Job board with veteran-friendly employers." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Federal Employment Advantages for Veterans</h2>
        <div className="space-y-3">
          {[
            { title: "Veterans' Preference", desc: "Veterans receive preference in federal hiring. 5-point preference for veterans with honorable discharge; 10-point preference for veterans with 30%+ service-connected disability. Preference applies to most competitive service positions." },
            { title: "Schedule A Hiring Authority", desc: "A non-competitive hiring authority that allows federal agencies to hire people with disabilities — including veterans with service-connected disabilities — without going through the standard competitive process. Requires documentation of disability." },
            { title: "Veteran Recruitment Appointment (VRA)", desc: "Allows agencies to appoint eligible veterans without competition to positions up to GS-11. After 2 years of satisfactory service, the appointment converts to career-conditional." },
            { title: "30% or More Disabled Veteran Program", desc: "Veterans with 30%+ service-connected disability can be non-competitively appointed to any position for which they are qualified, at any grade level." },
          ].map(f => (
            <div key={f.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{f.title}</h4>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Veteran-Owned Business Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "SBA Boots to Business", desc: "Free entrepreneurship education program offered at military installations worldwide. Two-day workshop on business fundamentals." },
            { name: "Veteran Business Outreach Centers (VBOC)", desc: "15 centers nationwide providing business training, counseling, and mentoring for veteran entrepreneurs." },
            { name: "SDVOSB Certification", desc: "Service-Disabled Veteran-Owned Small Business certification gives access to federal contracting set-asides. Apply through SBA.gov." },
            { name: "StreetShares Foundation", desc: "Veteran-focused small business lending and resources. Loans from $2,000-$250,000 for veteran-owned businesses." },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{r.name}</h4>
              <p className="text-xs text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="veterans-employment"
        guideTitle="Veterans Employment Resources"
        guideHref="/veterans/employment"
        hubName="Veterans Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "Vocational Rehabilitation Counselor", searchQuery: "vocational rehabilitation counselor veteran", description: "VR counselors who help veterans return to work" },
      { label: "Employment Specialist", searchQuery: "veteran employment specialist", description: "Specialists in veteran job placement" },
      { label: "Career Coach (Veterans)", searchQuery: "career coach veteran", description: "Career coaches with military transition expertise" },
      { label: "Disability Employment Consultant", searchQuery: "disability employment consultant", description: "Consultants for veterans with service-connected disabilities" },
    ]}
      />
    </HubLayout>
  );
}
