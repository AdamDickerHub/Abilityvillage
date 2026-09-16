import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Building2, Car, Briefcase, Scale, Heart, Users, Globe, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, GraduationCap, Star } from "lucide-react";
import SEO from "@/components/SEO";

const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Resource Hub", href: "/veterans", icon: Home },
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
    <>
    <SEO title="Veteran Employment — Veterans Resource Hub" description="Employment resources for veterans with disabilities — VR&E, USERRA, Schedule A, and hiring programs." url="/veterans/employment" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Veteran Employment", url: "https://abilityvillage.com/veterans/employment" },
        ]}
      />
<HubLayout hubTitle="Veteran Employment & Career Resources" hubTagline="Vocational rehabilitation, hiring preferences, job training, entrepreneurship, and workplace accommodations for veterans with disabilities" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Briefcase} navItems={VETERANS_NAV} rootLabel="Veterans Resource Hub" rootHref="/veterans">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Veterans with service-connected disabilities face unique challenges in the civilian workforce — but also have access to powerful programs that can fund education, provide job training, offer hiring preferences, and support entrepreneurship. This guide covers every employment resource available to disabled veterans.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "3.9M", label: "Veterans with service-connected disabilities" },
          { value: "6.5%", label: "Veteran unemployment rate" },
          { value: "$1.3B", label: "Annual VR&E program funding" },
          { value: "30%", label: "Federal hiring goal for veterans" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      {/* VR&E */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>VA Vocational Rehabilitation & Employment (VR&E) — Chapter 31</h2>
        <p className="text-gray-600 mb-5">VR&E is the VA's most comprehensive employment program for veterans with service-connected disabilities. It can pay for education, training, and job placement — often more generously than the GI Bill.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">What VR&E Covers</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["College tuition, fees, books, and supplies", "Vocational or technical training", "On-the-job training and apprenticeships", "Business startup assistance (self-employment track)", "Subsistence allowance (monthly living stipend during training)", "Job placement and career counseling services", "Assistive technology and workplace accommodations", "Independent living services if employment is not feasible"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">VR&E Eligibility</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Service-connected disability rating of 10% or higher (20% for some tracks)", "Discharged or released from active duty under other than dishonorable conditions", "Employment handicap resulting from the service-connected disability", "Must apply within 12 years of discharge (exceptions available)", "No minimum time in service required"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { track: "Reemployment Track", desc: "Return to your previous employer or occupation with accommodations. VR&E helps negotiate accommodations and provides assistive technology." },
            { track: "Rapid Access to Employment", desc: "For veterans who are ready to work now. Focuses on job search skills, resume writing, interview preparation, and job placement." },
            { track: "Self-Employment Track", desc: "For veterans who want to start a business. Provides business plan development, training, and startup assistance." },
          ].map(t => (
            <div key={t.track} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{t.track}</h4>
              <p className="text-xs text-gray-500">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Federal Hiring Preferences */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Federal Hiring Preferences for Disabled Veterans</h2>
        <p className="text-gray-600 mb-5">Veterans with service-connected disabilities have significant advantages when applying for federal government jobs.</p>
        <div className="space-y-3">
          {[
            { pref: "10-Point Preference (CP)", desc: "Veterans with a service-connected disability rating of 10% or more receive 10 points added to their civil service examination scores. This is the most common preference.", badge: "10+ Points" },
            { pref: "10-Point Preference (CPS)", desc: "Veterans with a service-connected disability rating of 30% or more receive 10 points AND are placed at the top of the certificate of eligibles, ahead of other candidates.", badge: "30%+ Rating" },
            { pref: "Schedule A Hiring Authority", desc: "Allows federal agencies to hire people with disabilities — including veterans with disabilities — without going through the competitive hiring process. A significant advantage for getting federal jobs.", badge: "Non-Competitive" },
            { pref: "Veterans' Recruitment Appointment (VRA)", desc: "Allows federal agencies to appoint eligible veterans without competition to positions up to GS-11. After 2 years of satisfactory service, the appointment can be converted to career status.", badge: "Direct Hire" },
            { pref: "30% or More Disabled Veteran Authority", desc: "Allows federal agencies to non-competitively appoint veterans with a 30% or more service-connected disability to any position for which they are qualified.", badge: "30%+ Direct Hire" },
          ].map(p => (
            <div key={p.pref} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{p.pref}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{p.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Private Sector Programs */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Private Sector Employment Programs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Hire Heroes USA", desc: "Free career coaching, resume writing, interview preparation, and job placement for veterans and military spouses. Has placed over 100,000 veterans in jobs.", url: "https://hireheroesusa.org" },
            { title: "American Corporate Partners (ACP)", desc: "Free one-year mentoring program connecting veterans with business professionals from major corporations. Helps veterans translate military skills to civilian careers.", url: "https://acp-usa.org" },
            { title: "Wounded Warrior Project — Career & Benefits", desc: "Career counseling, resume assistance, and connections to employer partners for wounded warriors and veterans with disabilities.", url: "https://woundedwarriorproject.org/programs/career-employment-services" },
            { title: "USAA Military Hiring", desc: "USAA actively recruits veterans and military spouses. Strong culture of veteran support and understanding of military experience.", url: "https://usaa.com/careers" },
            { title: "Work Opportunity Tax Credit (WOTC)", desc: "Employers receive a federal tax credit of up to $9,600 for hiring veterans with service-connected disabilities. This incentivizes employers to hire disabled veterans.", url: "https://dol.gov/agencies/eta/wotc" },
            { title: "Ticket to Work Program", desc: "Social Security's Ticket to Work program helps veterans receiving SSDI or SSI return to work without immediately losing benefits. Provides free employment services.", url: "https://choosework.ssa.gov" },
          ].map(p => (
            <a key={p.title} href={p.url} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <h4 className="font-semibold text-sm text-gray-900 mb-1 group-hover:underline">{p.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
              <div className="flex items-center gap-1 text-xs mt-2" style={{ color: HUB_COLOR }}><ExternalLink className="h-3 w-3" />Visit</div>
            </a>
          ))}
        </div>
      </section>

      {/* Workplace Accommodations */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Workplace Accommodations Under the ADA</h2>
        <p className="text-gray-600 mb-5">Veterans with service-connected disabilities are protected by the Americans with Disabilities Act (ADA). Employers must provide reasonable accommodations.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Common Accommodations</h4>
            <ul className="space-y-1.5 text-sm text-gray-600">
              {["Modified work schedules (for medical appointments)", "Remote work or telework options", "Ergonomic equipment (standing desks, specialized chairs)", "Screen readers or voice recognition software", "Quiet workspaces (for PTSD or TBI)", "Modified job duties or reassignment", "Leave for medical treatment", "Service animal accommodation"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">How to Request Accommodations</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Submit a written request to HR or your supervisor", "Describe the functional limitation, not necessarily the diagnosis", "Suggest specific accommodations that would help", "Provide medical documentation if requested", "Engage in the 'interactive process' with your employer", "Contact the Job Accommodation Network (JAN) for free guidance: askjan.org", "File an EEOC complaint if accommodations are denied unreasonably"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "VA VR&E Program", url: "https://va.gov/careers-employment/vocational-rehabilitation/", desc: "Apply for Vocational Rehabilitation and Employment benefits." },
            { title: "USAJOBS — Veterans", url: "https://usajobs.gov/Help/working-in-government/unique-hiring-paths/veterans/", desc: "Federal government jobs with veteran hiring preferences." },
            { title: "Hire Heroes USA", url: "https://hireheroesusa.org", desc: "Free career coaching and job placement for veterans." },
            { title: "Job Accommodation Network (JAN)", url: "https://askjan.org", desc: "Free guidance on workplace accommodations for employees with disabilities." },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <ExternalLink className="h-4 w-4 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
              <div><div className="font-semibold text-sm text-gray-900 group-hover:underline">{r.title}</div><div className="text-xs text-gray-500 mt-0.5">{r.desc}</div></div>
            </a>
          ))}
        </div>
      </section>
    </HubLayout>
    </>
  );
}
