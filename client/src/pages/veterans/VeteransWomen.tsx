import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Brain, DollarSign, Building2, Car, Briefcase, Scale, Heart, Users, Globe, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, Shield } from "lucide-react";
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

export default function VeteransWomen() {
  return (
    <>
    <SEO title="Women Veterans — Veterans Resource Hub" description="Resources for women veterans with disabilities — MST support, women's VA clinics, and advocacy." url="/veterans/women" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Women Veterans", url: "https://abilityvillage.com/veterans/women" },
        ]}
      />
<HubLayout hubTitle="Women Veterans Resources" hubTagline="Healthcare, MST support, benefits, mental health, and community for women who served" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={VETERANS_NAV} rootLabel="Veterans Resource Hub" rootHref="/veterans">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Women are the fastest-growing segment of the veteran population — currently making up about <strong>10% of all veterans</strong> and projected to be 17% by 2040. Despite their service, women veterans are often underserved by systems designed primarily for men. This guide covers the specific resources, healthcare, and benefits available to women veterans.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "2M+", label: "Women veterans in the US" },
          { value: "10%", label: "Of all veterans are women" },
          { value: "1 in 3", label: "Experienced military sexual trauma" },
          { value: "2x", label: "Higher suicide rate than civilian women" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Women's Health at the VA</h2>
        <p className="text-gray-600 mb-5">The VA provides comprehensive women's healthcare services. Every VA medical center has a Women Veterans Program Manager (WVPM) who can help you navigate services.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Primary Care & Preventive Services</h4>
            <ul className="space-y-1.5 text-sm text-gray-600">
              {["Annual well-woman exams", "Pap smears and cervical cancer screening", "Mammograms and breast cancer screening", "Bone density screening (osteoporosis)", "Contraception counseling and services", "Menopause management", "Hormone therapy", "Preventive screenings for heart disease, diabetes, etc."].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Reproductive & Maternity Care</h4>
            <ul className="space-y-1.5 text-sm text-gray-600">
              {["Pregnancy testing and counseling", "Prenatal care (through community care if VA doesn't provide)", "Maternity care coordination", "Newborn care for 7 days after delivery", "Fertility counseling", "Infertility treatment (limited)", "Abortion services (in states where legal)", "Postpartum care including mental health"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Military Sexual Trauma (MST) Support</h2>
        <p className="text-gray-600 mb-5">Military Sexual Trauma (MST) refers to sexual assault or repeated, threatening sexual harassment that occurred during military service. The VA provides free MST-related care regardless of discharge status or service-connected disability rating.</p>
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5 mb-5">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-red-800 mb-1">Important: Free Care for MST Survivors</h4>
              <p className="text-sm text-red-700">Veterans who experienced MST can receive <strong>free mental health treatment</strong> related to MST at any VA facility, regardless of their discharge status, service-connected disability rating, or whether they reported the MST during service. You do not need to prove the MST occurred to receive care.</p>
            </div>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "MST Coordinator", desc: "Every VA medical center has an MST Coordinator who can connect you with appropriate care, help you navigate the system, and ensure you receive trauma-informed treatment." },
            { title: "Individual Therapy", desc: "Evidence-based therapies for MST-related PTSD including Cognitive Processing Therapy (CPT), Prolonged Exposure (PE), and EMDR. Available at all VA facilities." },
            { title: "MST Support Groups", desc: "Group therapy specifically for MST survivors. Provides peer support and evidence-based group treatment. Available at most VA medical centers." },
            { title: "Residential Treatment Programs", desc: "For veterans with severe MST-related PTSD, residential treatment programs provide intensive, immersive treatment in a safe environment." },
          ].map(s => (
            <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{s.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Mental Health Resources for Women Veterans</h2>
        <div className="space-y-3">
          {[
            { title: "Women Veterans Call Center", desc: "1-855-VA-WOMEN (1-855-829-6636). Free, confidential support for women veterans. Available Monday–Friday 8am–10pm ET, Saturday 8am–6:30pm ET. Can help with benefits, healthcare, and crisis support.", badge: "Call Center" },
            { title: "Veterans Crisis Line", desc: "Call 988 and press 1, or text 838255. Available 24/7. Specifically trained to support women veterans and MST survivors.", badge: "Crisis" },
            { title: "Make the Connection", desc: "VA's mental health resource for veterans and families. Includes stories from women veterans and resources specific to women's mental health.", badge: "Resources" },
            { title: "Postpartum Mental Health", desc: "Women veterans have higher rates of postpartum depression and PTSD. The VA provides postpartum mental health screening and treatment. Ask your VA provider about postpartum support.", badge: "Postpartum" },
          ].map(r => (
            <div key={r.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900 text-sm">{r.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{r.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "VA Women Veterans Health Care", url: "https://va.gov/health-care/health-needs-conditions/womens-health-needs/", desc: "Comprehensive guide to VA healthcare for women veterans." },
            { title: "Women Veterans Call Center", url: "tel:18558296636", desc: "1-855-VA-WOMEN — free support for women veterans." },
            { title: "VA MST Support", url: "https://va.gov/health-care/health-needs-conditions/military-sexual-trauma/", desc: "Information on VA support for MST survivors." },
            { title: "National Center for PTSD — Women", url: "https://ptsd.va.gov/understand/related/women_ptsd.asp", desc: "Resources on PTSD in women veterans." },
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
