import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, HandHeart, Brain, Stethoscope, Star, Search } from "lucide-react";
import SEO from "@/components/SEO";

const FOSTER_NAV: HubNavItem[] = [
  { label: "Foster Care Resource Hub", href: "/foster-care", icon: Home },
  { label: "Becoming a Foster Parent", href: "/foster-care/parents", icon: Heart },
  { label: "Children with Disabilities", href: "/foster-care/children-disabilities", icon: Baby },
  { label: "Financial Support", href: "/foster-care/financial", icon: DollarSign },
  { label: "Agencies & Choosing", href: "/foster-care/agencies", icon: Building2 },
  { label: "Legal Rights", href: "/foster-care/legal", icon: Scale },
  { label: "Aging Out & Transition", href: "/foster-care/transition", icon: BookOpen },
  { label: "Foster-to-Adopt", href: "/foster-care/adoption", icon: Users },
  { label: "International Systems", href: "/foster-care/international", icon: Globe },
  { label: "Support & Respite Care", href: "/foster-care/support", icon: HandHeart },
  { label: "Trauma-Informed Parenting", href: "/foster-care/trauma", icon: Brain },
  { label: "Child Mental Health", href: "/foster-care/mental-health", icon: Stethoscope },
];
const HUB_COLOR = "oklch(0.55 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

export default function FosterCareAgencies() {
  return (
    <>
    <SEO title="Foster Care Agencies — Foster Care Resource Hub" description="How to find and work with foster care agencies — licensing, training, and support for foster families." url="/foster-care/agencies" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Foster Care Agencies", url: "https://abilityvillage.com/foster-care/agencies" },
        ]}
      />
<HubLayout hubTitle="Choosing a Foster Care Agency" hubTagline="Public vs. private agencies, what to look for, red flags, questions to ask, and how to find the right fit" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Building2} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Choosing the right foster care agency is one of the most important decisions you'll make as a prospective foster parent. The agency you work with will be your primary support system, your licensing authority, and your partner in caring for the children placed with you. This guide helps you understand your options and choose wisely.</p>
      </div>

      {/* Public vs Private */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Public vs. Private Agencies</h2>
        <p className="text-gray-600 mb-5">In the United States, foster care is administered through two types of agencies. Understanding the difference is the first step in choosing your path.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2"><Building2 className="h-4 w-4" />Public / State Agencies</h4>
            <p className="text-sm text-blue-700 mb-3">Run directly by the state or county child welfare department (e.g., DCFS, CPS, DSS). These are the agencies that remove children from unsafe homes and have legal custody of children in foster care.</p>
            <ul className="space-y-1.5 text-sm text-blue-700">
              {[
                "Direct relationship with the state — no middleman",
                "Typically higher stipend rates",
                "Larger caseloads — caseworkers may have 20–30+ families",
                "Less personalized support",
                "More placement options (including emergency placements)",
                "Best for experienced foster parents or those who prefer independence",
              ].map(i => <li key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
            <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2"><Heart className="h-4 w-4" />Private / Licensed Agencies</h4>
            <p className="text-sm text-green-700 mb-3">Non-profit or for-profit organizations contracted by the state to recruit, train, and support foster families. They work with children in the state's custody but provide their own support services.</p>
            <ul className="space-y-1.5 text-sm text-green-700">
              {[
                "Smaller caseloads — more personalized support",
                "Often specialize in specific populations (teens, disabilities, therapeutic care)",
                "May have faith-based or cultural focus",
                "Typically more training and ongoing support",
                "May have lower stipend rates (some of the state payment goes to the agency)",
                "Best for first-time foster parents who want more guidance",
              ].map(i => <li key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Types of Private Agencies */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Types of Private Foster Care Agencies</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "General Foster Care Agencies", desc: "Serve a broad range of children ages 0–18. Good starting point for most prospective foster parents. Offer standard training and support." },
            { title: "Therapeutic Foster Care (TFC) Agencies", desc: "Specialize in children with significant behavioral, emotional, or mental health needs. Provide intensive training, higher stipends, and clinical support." },
            { title: "Infant & Toddler Agencies", desc: "Focus on children ages 0–5, including newborns and infants with prenatal substance exposure. Often have strong connections to NICU programs." },
            { title: "Teen-Focused Agencies", desc: "Specialize in teenagers, including those aging out of the system. Provide training specific to adolescent development and independent living skills." },
            { title: "Faith-Based Agencies", desc: "Operated by religious organizations. May have specific values or requirements for foster families. Often have strong community support networks." },
            { title: "LGBTQ+-Affirming Agencies", desc: "Specifically trained to support LGBTQ+ youth in foster care, who are overrepresented in the system. Actively recruit affirming foster families." },
            { title: "Kinship Support Agencies", desc: "Specialize in supporting relatives who become licensed foster parents. Provide kinship-specific training and navigation of the licensing process." },
            { title: "Medically Complex Agencies", desc: "Serve children with significant medical needs — feeding tubes, oxygen, complex medication schedules. Provide medical training and nursing support." },
            { title: "Foster-to-Adopt Agencies", desc: "Focus on children who are legally free for adoption or whose parental rights are likely to be terminated. Work closely with adoptive families through the process." },
          ].map(a => (
            <div key={a.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{a.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Questions to Ask */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Questions to Ask Before Choosing an Agency</h2>
        <p className="text-gray-600 mb-5">Interview at least 2–3 agencies before committing. These questions will help you evaluate fit.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">About Support & Training</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "What is your caseworker-to-family ratio?",
                "How quickly do caseworkers typically respond to calls?",
                "Do you have 24/7 crisis support?",
                "How many training hours are required annually?",
                "What ongoing training do you provide?",
                "Do you offer respite care? How many days per year?",
                "What support groups do you offer for foster parents?",
                "How do you support foster parents during difficult placements?",
              ].map(q => <li key={q} className="flex items-start gap-2"><Search className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{q}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">About Placements & Process</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "What age range and types of children do you typically place?",
                "How long does the licensing process typically take?",
                "What is your average placement wait time after licensing?",
                "How much information do you share before a placement?",
                "Can we decline a placement? Will it affect future placements?",
                "What is your policy on foster parent input in case decisions?",
                "How do you handle placement disruptions?",
                "What is your foster parent retention rate?",
              ].map(q => <li key={q} className="flex items-start gap-2"><Search className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{q}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Red Flags */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Red Flags to Watch For</h2>
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
          <ul className="space-y-2 text-sm text-red-700">
            {[
              "Pressure to license quickly without adequate training",
              "Vague or evasive answers to your questions",
              "No 24/7 crisis support line",
              "Caseworkers who are hard to reach or don't return calls",
              "No clear process for handling placement disruptions",
              "Unwillingness to provide references from current foster families",
              "Promises of specific types of children or placements before licensing",
              "Any suggestion that you should pay fees to become a foster parent (licensing is always free)",
              "Pressure to accept placements that don't match your approved profile",
              "No clear grievance or complaint process for foster parents",
            ].map(f => <li key={f} className="flex items-start gap-2"><AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{f}</li>)}
          </ul>
        </div>
      </section>

      {/* How to Find Agencies */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>How to Find Licensed Agencies in Your Area</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "Your State Child Welfare Agency", url: "https://childwelfare.gov/organizations/?CWIGFunctionsaction=rols:main.dspROL&rolType=Custom&RS_ID=5", desc: "Every state has a central child welfare agency that maintains a list of all licensed foster care agencies. Search for your state's agency." },
            { title: "AdoptUSKids — Agency Finder", url: "https://adoptuskids.org/adoption-and-foster-care/how-to-adopt-and-foster/find-an-agency", desc: "Search for licensed foster care and adoption agencies by state." },
            { title: "Child Welfare Information Gateway", url: "https://childwelfare.gov/topics/outofhome/foster-care/", desc: "Federal resource with state-by-state information on foster care agencies and programs." },
            { title: "National Foster Parent Association", url: "https://nfpaonline.org", desc: "Can connect you with local foster parent associations who can recommend agencies in your area." },
          ].map(r => (
            <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-all group">
              <ExternalLink className="h-4 w-4 shrink-0 mt-0.5 text-gray-400 group-hover:text-gray-600" />
              <div><div className="font-semibold text-sm text-gray-900 group-hover:underline">{r.title}</div><div className="text-xs text-gray-500 mt-0.5">{r.desc}</div></div>
            </a>
          ))}
        </div>
      </section>

      {/* Switching Agencies */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Can You Switch Agencies?</h2>
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-600 mb-3">Yes. If you're unhappy with your agency, you can transfer your license to another agency. The process varies by state but generally involves:</p>
          <ul className="space-y-2 text-sm text-gray-600">
            {[
              "Notifying your current agency in writing",
              "Completing any required paperwork with the new agency",
              "A home study update (may be abbreviated if your license is current)",
              "Transferring your training records",
              "Waiting for any current placements to be resolved or transferred",
            ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
          </ul>
          <p className="text-sm text-gray-500 mt-3">You do not need to give a reason for switching, and switching agencies should not negatively affect your ability to foster.</p>
        </div>
      </section>
    </HubLayout>
    </>
  );
}
