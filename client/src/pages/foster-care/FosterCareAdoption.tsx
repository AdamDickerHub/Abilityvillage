import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, AlertTriangle, HandHeart, Brain, Stethoscope, Star, Clock } from "lucide-react";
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

export default function FosterCareAdoption() {
  return (
    <>
    <SEO title="Adopting from Foster Care — Foster Care Resource Hub" description="Guide to adopting a child with disabilities from foster care — the process, financial support, and post-adoption resources." url="/foster-care/adoption" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "Adopting from Foster Care", url: "https://abilityvillage.com/foster-care/adoption" },
        ]}
      />
<HubLayout hubTitle="Foster-to-Adopt" hubTagline="Adopting from foster care — the process, costs, subsidies, legal steps, and what to expect" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Users} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Adopting from foster care is one of the most meaningful ways to build a family. There are over <strong>100,000 children in the U.S. foster care system waiting to be adopted</strong> — children whose parental rights have been legally terminated and who need a permanent, loving family. This guide covers everything you need to know about the foster-to-adopt process.</p>
      </div>

      {/* Critical Distinction */}
      <div className="rounded-2xl p-5 mb-10 border border-amber-100 bg-amber-50">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-amber-800 mb-1">Critical Distinction: Fostering vs. Foster-to-Adopt</h4>
            <p className="text-sm text-amber-700">Foster care and adoption are <strong>fundamentally different</strong>. The goal of foster care is family reunification — most children in foster care will return to their birth families. Foster-to-adopt means fostering a child whose parental rights have already been terminated (or are very likely to be terminated) with the intent to adopt. Going into fostering with adoption as the primary goal can lead to heartbreak and is not in the best interest of children who may be reunified.</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { value: "100,000+", label: "Children waiting to be adopted" },
          { value: "$0", label: "Cost to adopt from foster care" },
          { value: "6–18 mo", label: "Typical adoption timeline after TPR" },
          { value: "$15,950", label: "Federal adoption tax credit (2024)" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4 text-center border border-gray-100 bg-white shadow-sm">
            <div className="text-2xl font-bold mb-1" style={{ color: HUB_COLOR, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div className="text-xs text-gray-500 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Paths to Adoption */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Paths to Adoption from Foster Care</h2>
        <div className="space-y-3">
          {[
            { title: "Foster-to-Adopt (Concurrent Planning)", badge: "Most Common", desc: "You become licensed as a foster parent and are matched with a child whose case plan includes adoption as a concurrent goal. You care for the child while reunification efforts continue. If reunification fails and parental rights are terminated, you have the opportunity to adopt. This is the most common path and the most emotionally complex — you must be prepared for the child to be reunified." },
            { title: "Adopt a Child Already Free for Adoption", badge: "Faster Path", desc: "Some children in foster care have already had parental rights terminated and are legally free for adoption. These children are typically older (8+), sibling groups, or children with special needs. You can adopt without fostering first, though many agencies still require foster care licensing." },
            { title: "Adopt Through AdoptUSKids", badge: "National Registry", desc: "AdoptUSKids is a national photo listing of children waiting to be adopted from foster care. Families can browse profiles and express interest in specific children. The process still involves licensing and a home study." },
            { title: "Kinship Adoption", badge: "Relatives", desc: "Relatives or close family friends who have been caring for a child as foster parents may adopt when the child becomes legally free. Kinship adoptions are often prioritized by courts because they maintain family connections." },
          ].map(p => (
            <div key={p.title} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900">{p.title}</h4>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: HUB_COLOR }}>{p.badge}</span>
                </div>
                <p className="text-sm text-gray-600">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Adoption Process */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>The Adoption Process Step by Step</h2>
        <div className="space-y-3">
          {[
            { step: "1", title: "Become Licensed as a Foster Parent", time: "3–6 months", desc: "The licensing process for foster-to-adopt is the same as for foster care: application, background checks, training, home study, and licensing. This is required even if your intent is adoption." },
            { step: "2", title: "Placement", time: "After licensing", desc: "You are matched with a child whose case plan includes adoption as a concurrent goal. The child is placed in your home as a foster child. The case plan still aims for reunification first." },
            { step: "3", title: "Reunification Efforts", time: "6–18+ months", desc: "The birth family works toward reunification goals. You support the child through visits with birth family and court hearings. This period can be very uncertain and emotionally difficult." },
            { step: "4", title: "Termination of Parental Rights (TPR)", time: "If reunification fails", desc: "If the birth family cannot meet reunification goals, the state files for termination of parental rights. The court hearing determines whether to permanently end the legal parent-child relationship. This is a significant legal event." },
            { step: "5", title: "Post-TPR Placement Confirmation", time: "After TPR", desc: "After TPR, the child's caseworker and the court confirm the adoptive placement. If you have been caring for the child, you will typically be given first consideration as the adoptive family." },
            { step: "6", title: "Adoption Home Study Update", time: "1–3 months", desc: "Your home study is updated to reflect the adoption rather than foster care. This is typically a shorter process than the original home study." },
            { step: "7", title: "Adoption Finalization", time: "6–12 months after TPR", desc: "The court hearing that legally creates the permanent parent-child relationship. This is typically a joyful celebration in the courtroom. The child receives a new birth certificate with your names as parents." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-full text-white font-bold text-sm shrink-0 mt-0.5" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-semibold text-gray-900">{s.title}</h4>
                  <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="h-3 w-3" />{s.time}</span>
                </div>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Financial Benefits */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Financial Benefits of Adopting from Foster Care</h2>
        <p className="text-gray-600 mb-5">Adopting from foster care is <strong>free</strong> — and comes with significant ongoing financial support.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
            <h4 className="font-semibold text-green-800 mb-3">No Cost to Adopt</h4>
            <p className="text-sm text-green-700 mb-3">Unlike private domestic or international adoption (which can cost $20,000–$50,000+), adopting from foster care is completely free. The state covers:</p>
            <ul className="space-y-1.5 text-sm text-green-700">
              {["All court and legal fees", "Home study costs", "Agency fees", "Background check fees", "Training costs"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-3">Ongoing Financial Support</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {[
                "Adoption Assistance (Title IV-E): Monthly payments for children with special needs — often $400–$1,500/month",
                "Medicaid continuation: Many adopted children retain Medicaid coverage after adoption",
                "Federal Adoption Tax Credit: Up to $15,950 per child (2024) for qualifying adoption expenses",
                "One-time adoption expense reimbursement: Up to $2,000 in many states",
                "College tuition waivers: Available in most states for youth adopted from foster care",
              ].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Adoption Assistance */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Adoption Assistance (Title IV-E)</h2>
        <p className="text-gray-600 mb-5">Adoption assistance is ongoing financial support for families who adopt children with special needs from foster care. "Special needs" in this context has a broad legal definition.</p>
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm mb-4">
          <h4 className="font-semibold text-gray-900 mb-3">Who Qualifies as "Special Needs" for Adoption Assistance</h4>
          <p className="text-sm text-gray-600 mb-3">A child is considered "special needs" if they have at least one of these factors that makes adoption more difficult:</p>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1.5">
            {["Age (typically 6+ years old)", "Sibling group (being adopted together)", "Racial or ethnic minority status (in some states)", "Physical, mental, or emotional disability", "Medical condition", "History of abuse or neglect", "Multiple prior placements", "Other factors determined by the state"].map(f => (
              <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0" />{f}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-700"><strong>Negotiate before finalization:</strong> Adoption assistance agreements must be negotiated and signed BEFORE the adoption is finalized. You cannot go back and request adoption assistance after finalization. Always ask about adoption assistance for every child you adopt from foster care.</p>
          </div>
        </div>
      </section>

      {/* Post-Adoption Support */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Post-Adoption Support</h2>
        <p className="text-gray-600 mb-5">Adoption is not the end of the journey — it's the beginning. Post-adoption support is critical for families who have adopted children with trauma histories.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: "Post-Adoption Services", desc: "Many states fund post-adoption services including therapy, respite care, support groups, and case management. Ask your agency about available services before and after finalization." },
            { title: "Adoption-Competent Therapists", desc: "Therapists who specialize in adoption, attachment, and trauma. Critical for children who have experienced early trauma. Look for therapists trained in TBRI, EMDR, or other trauma-focused approaches." },
            { title: "Adoptive Parent Support Groups", desc: "Connecting with other adoptive families provides invaluable peer support, practical advice, and community. Many agencies offer support groups; also check NACAC and local adoption organizations." },
            { title: "Respite Care", desc: "Short-term care by another trained caregiver to give adoptive parents a break. Essential for preventing burnout, especially for families with children with significant needs." },
            { title: "NACAC — North American Council on Adoptable Children", desc: "National organization providing resources, advocacy, and support for adoptive families. Offers a subsidy information service to help families understand their adoption assistance rights." },
            { title: "Dave Thomas Foundation", desc: "The Wendy's Wonderful Kids program places dedicated adoption recruiters to find families for the hardest-to-place children in foster care. Also provides resources for adoptive families." },
          ].map(s => (
            <div key={s.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{s.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Key Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "AdoptUSKids", url: "https://adoptuskids.org", desc: "National photo listing of children waiting to be adopted from foster care. Find an agency, learn about the process, and browse waiting children." },
            { title: "NACAC — North American Council on Adoptable Children", url: "https://nacac.org", desc: "Resources, advocacy, and support for adoptive families. Subsidy information service available." },
            { title: "Dave Thomas Foundation for Adoption", url: "https://davethomasfoundation.org", desc: "Wendy's Wonderful Kids program and resources for foster-to-adopt families." },
            { title: "Child Welfare Information Gateway — Adoption", url: "https://childwelfare.gov/topics/adoption/", desc: "Federal resource on adoption from foster care including state-specific information." },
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
