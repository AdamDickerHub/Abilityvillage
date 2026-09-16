import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Baby, Building2, ExternalLink, CheckCircle, ChevronRight, HandHeart, Brain, Stethoscope } from "lucide-react";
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

export default function FosterCareInternational() {
  return (
    <>
    <SEO title="International Foster Care — Foster Care Resource Hub" description="Foster care resources and international adoption information for families worldwide." url="/foster-care/international" 
        breadcrumbs={[
          { name: "Foster Care Resource Hub", url: "https://abilityvillage.com/foster-care" },
          { name: "International Foster Care", url: "https://abilityvillage.com/foster-care/international" },
        ]}
      />
<HubLayout hubTitle="International Foster Care Systems" hubTagline="How foster care works in Canada, UK, Australia, Europe, and around the world" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Globe} navItems={FOSTER_NAV} rootLabel="Foster Care Resource Hub" rootHref="/foster-care">

      <div className="prose prose-gray max-w-none mb-10">
        <p className="text-gray-700 text-lg leading-relaxed">Foster care exists in some form in most countries, but the systems, terminology, financial support, and legal frameworks vary enormously. This guide provides an overview of foster care in major English-speaking countries and key international frameworks.</p>
      </div>

      {/* Canada */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇨🇦 Canada</h2>
        <p className="text-gray-600 mb-5">In Canada, child welfare is a provincial and territorial responsibility. Each province has its own child welfare legislation, agency structure, and foster care system.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          {[
            { province: "Ontario", agency: "Children's Aid Societies (CAS)", details: "Ontario has 47 Children's Aid Societies. Foster care is called 'foster care' or 'family-based care.' Monthly rates range from $800–$2,500+ depending on the child's needs. Extended care available to age 21." },
            { province: "British Columbia", agency: "Ministry of Children and Family Development (MCFD)", details: "BC uses a delegated agency model with Indigenous agencies playing a key role. Foster care rates range from $1,000–$3,000+/month. Strong focus on Indigenous cultural connections." },
            { province: "Alberta", agency: "Alberta Children's Services", details: "Alberta has a mix of government and contracted agency placements. Foster care rates range from $900–$2,500/month. Extended care available to age 24 for youth with disabilities." },
            { province: "Quebec", agency: "Direction de la protection de la jeunesse (DPJ)", details: "Quebec's system is primarily government-run. Foster care is called 'famille d'accueil.' Services are primarily in French. Strong focus on family reunification." },
          ].map(p => (
            <div key={p.province} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{p.province}</h4>
              <p className="text-xs text-gray-500 mb-1"><strong>{p.agency}</strong></p>
              <p className="text-xs text-gray-600">{p.details}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
          <h4 className="font-semibold text-gray-900 mb-2">Key Canadian Resources</h4>
          <div className="space-y-1.5">
            {[
              { label: "Canadian Child Welfare Research Portal", url: "https://cwrp.ca" },
              { label: "Foster Parents Society of Ontario", url: "https://fpso.ca" },
              { label: "BC Foster Parents Association", url: "https://bcfosterparents.ca" },
            ].map(r => <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-700 hover:underline"><ExternalLink className="h-3.5 w-3.5 text-gray-400" />{r.label}</a>)}
          </div>
        </div>
      </section>

      {/* UK */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇬🇧 United Kingdom</h2>
        <p className="text-gray-600 mb-5">The UK has separate child welfare systems in England, Scotland, Wales, and Northern Ireland, though the general framework is similar. Foster care is called "fostering" and is regulated by Ofsted (England), Care Inspectorate (Scotland), and Care Inspectorate Wales.</p>
        <div className="space-y-3 mb-5">
          {[
            { title: "Fostering Allowances", desc: "Foster carers in the UK receive a weekly allowance to cover the costs of caring for a child. The National Minimum Fostering Allowance (England) ranges from £148–£240/week depending on the child's age. Many local authorities and independent agencies pay above this minimum." },
            { title: "Fostering for Adoption", desc: "Similar to the US foster-to-adopt model. Foster carers look after children who are likely to be placed for adoption, with the intention of adopting them. The child is placed before the adoption order is made." },
            { title: "Special Guardianship", desc: "A legal order that gives a carer parental responsibility for a child without fully severing the legal relationship with birth parents. Often used for kinship carers. Comes with financial support in most cases." },
            { title: "Staying Put", desc: "Young people in foster care in England have the right to 'stay put' with their foster family until age 21 if both parties agree. Similar to extended foster care in the US." },
          ].map(i => (
            <div key={i.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{i.title}</h4>
              <p className="text-xs text-gray-600">{i.desc}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { label: "The Fostering Network (UK)", url: "https://thefosteringnetwork.org.uk" },
            { label: "Ofsted — Fostering Services", url: "https://www.gov.uk/guidance/fostering-services-inspections" },
            { label: "Coram BAAF — Adoption & Fostering", url: "https://corambaaf.org.uk" },
          ].map(r => <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-700 hover:underline rounded-xl border border-gray-100 bg-white p-3"><ExternalLink className="h-3.5 w-3.5 text-gray-400 shrink-0" />{r.label}</a>)}
        </div>
      </section>

      {/* Australia */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇦🇺 Australia</h2>
        <p className="text-gray-600 mb-5">In Australia, child protection is a state and territory responsibility. Foster care is called "out-of-home care" (OOHC) or "foster care." Each state has its own legislation and agency structure.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "Carer Allowances", desc: "Foster carers receive a fortnightly allowance to cover the costs of caring for a child. Rates vary by state and the child's age and needs. Additional payments are available for children with disabilities or complex needs." },
            { title: "Permanency Planning", desc: "Australian states have moved toward permanency planning similar to the US model, with a focus on finding stable, long-term placements for children who cannot return to their birth families." },
            { title: "Aboriginal and Torres Strait Islander Children", desc: "The Aboriginal Child Placement Principle requires that Aboriginal and Torres Strait Islander children be placed with family, then community members, before non-Indigenous carers. This is a critical cultural protection." },
            { title: "Therapeutic Care", desc: "Specialized therapeutic foster care programs exist in all states for children with complex trauma and behavioral needs. These programs provide additional training, support, and higher allowances." },
          ].map(i => (
            <div key={i.title} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{i.title}</h4>
              <p className="text-xs text-gray-600">{i.desc}</p>
            </div>
          ))}
        </div>
        <a href="https://aifs.gov.au/resources/resource-sheets/foster-care" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-700 hover:underline rounded-xl border border-gray-100 bg-white p-3 w-fit">
          <ExternalLink className="h-3.5 w-3.5 text-gray-400" />Australian Institute of Family Studies — Foster Care
        </a>
      </section>

      {/* Europe */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>🇪🇺 Europe</h2>
        <p className="text-gray-600 mb-5">Foster care systems across Europe vary widely. Most European countries have been moving away from institutional care toward family-based care, driven by the UN Convention on the Rights of the Child and EU directives.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { country: "Germany", desc: "Called 'Pflegefamilien.' Run by local youth welfare offices (Jugendamt). Foster parents receive monthly payments covering the child's costs plus a carer allowance. Strong emphasis on birth family contact." },
            { country: "France", desc: "Called 'famille d'accueil.' Managed by departmental councils. Foster carers are considered employees of the state and receive a salary plus child allowance. Strong professional training requirements." },
            { country: "Netherlands", desc: "Called 'pleegzorg.' Mix of government and private agency placements. Strong emphasis on family preservation and birth family contact. Extended care available to age 23." },
            { country: "Sweden", desc: "Called 'familjehem.' Highly professionalized system with strong training requirements. Foster carers receive compensation as employees. Very low rates of institutional care." },
            { country: "Ireland", desc: "Called 'foster care.' Managed by Tusla (Child and Family Agency). Foster carers receive a weekly allowance. Strong emphasis on kinship care. Extended care available to age 21." },
            { country: "Spain", desc: "Called 'acogimiento familiar.' Managed by regional governments (Comunidades Autónomas). Significant variation between regions. Growing emphasis on family-based care over institutions." },
          ].map(c => (
            <div key={c.country} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">{c.country}</h4>
              <p className="text-xs text-gray-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* International Resources */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>International Resources</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: "UNICEF — Child Protection", url: "https://unicef.org/child-protection", desc: "Global resources on child protection, alternative care, and foster care internationally." },
            { title: "International Foster Care Organisation (IFCO)", url: "https://ifco.info", desc: "International organization connecting foster care organizations worldwide. Resources on international foster care systems." },
            { title: "Better Care Network", url: "https://bettercarenetwork.org", desc: "Global network focused on improving care for children without adequate family care, including foster care." },
            { title: "UN Guidelines for Alternative Care", url: "https://www.unicef.org/media/48121/file", desc: "The UN Guidelines for the Alternative Care of Children — the international framework for foster care and alternative care." },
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
