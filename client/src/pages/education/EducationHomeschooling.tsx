import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { GraduationCap, Baby, ClipboardList, School, Cpu, Home, Globe, CheckCircle, ExternalLink, ChevronRight, BookOpen, DollarSign } from "lucide-react";
import SEO from "@/components/SEO";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Resource Hub", href: "/education", icon: GraduationCap },
  { label: "Early Intervention (0–3)", href: "/education/early-intervention", icon: Baby },
  { label: "IEP Guide", href: "/education/iep", icon: ClipboardList },
  { label: "504 Plans", href: "/education/504", icon: School },
  { label: "College & Higher Ed", href: "/education/college", icon: GraduationCap },
  { label: "Vocational Training", href: "/education/vocational", icon: Cpu },
  { label: "Homeschooling", href: "/education/homeschooling", icon: Home },
  { label: "International Education", href: "/education/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.48 0.18 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function EducationHomeschooling() {
  return (
    <>
    <SEO title="Homeschooling with a Disability" description="Guide to homeschooling a child with a disability — legal requirements, curriculum, and support resources." url="/education/homeschooling" 
        breadcrumbs={[
          { name: "Education Resource Hub", url: "https://abilityvillage.com/education" },
          { name: "Homeschooling with a Disability", url: "https://abilityvillage.com/education/homeschooling" },
        ]}
      />
<HubLayout hubTitle="Homeschooling Children with Disabilities" hubTagline="Legal considerations, curriculum options, therapies, socialization, and resources for homeschooling families" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Home} navItems={EDUCATION_NAV} rootLabel="Education Resource Hub" rootHref="/education">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Considerations</h2>
        <p className="text-gray-600 mb-5">Understanding your legal rights and responsibilities when homeschooling a child with a disability.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="State Homeschooling Laws" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">State Homeschooling Laws</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Homeschooling laws vary significantly by state. Some states require notification, curriculum approval, or testing. Find your state's requirements at hslda.org.</p>
            </div>
            <div key="IEP Rights When Homeschooling" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">IEP Rights When Homeschooling</h4>
              <p className="text-xs text-gray-500 leading-relaxed">If you homeschool your child, you generally give up the right to an IEP and FAPE. However, your child may still be eligible for some special education services (called 'parentally placed private school students' services).</p>
            </div>
            <div key="Dual Enrollment" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Dual Enrollment</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Some public schools allow homeschooled students to participate in special education services, extracurricular activities, or specific classes. Check with your local school district.</p>
            </div>
            <div key="Evaluations" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Evaluations</h4>
              <p className="text-xs text-gray-500 leading-relaxed">You can request a free evaluation from your local school district even if you homeschool. The district must evaluate your child if you suspect a disability.</p>
            </div>
            <div key="Medicaid and Therapy" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Medicaid and Therapy</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Medicaid-funded therapies (speech, OT, PT) are generally available to homeschooled children regardless of school enrollment.</p>
            </div>
            <div key="HSLDA (Home School Legal Defense Association)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HSLDA (Home School Legal Defense Association)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">hslda.org — Legal defense and advocacy organization for homeschooling families. Provides information on state laws and legal representation.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Curriculum and Teaching Approaches</h2>
        <p className="text-gray-600 mb-5">Educational approaches that work well for children with disabilities.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Structured Literacy Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Structured Literacy Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Orton-Gillingham, Wilson Reading System, and other structured literacy programs are highly effective for children with dyslexia. Many can be taught by parents with training.</p>
            </div>
            <div key="ABA-Based Curriculum" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">ABA-Based Curriculum</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Applied Behavior Analysis principles can be incorporated into homeschool curriculum for children with autism. Many ABA providers offer parent training.</p>
            </div>
            <div key="Charlotte Mason Approach" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Charlotte Mason Approach</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Nature-based, literature-rich approach that works well for many children with learning differences. Emphasizes living books, narration, and hands-on learning.</p>
            </div>
            <div key="Unschooling" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Unschooling</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Child-led learning based on interests. Can work well for children who struggle with traditional school structures.</p>
            </div>
            <div key="Online Programs" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Online Programs</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many online programs are designed for students with disabilities. Time4Learning, Khan Academy, and many others offer flexible, self-paced learning.</p>
            </div>
            <div key="Multisensory Teaching" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Multisensory Teaching</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Teaching through multiple senses (visual, auditory, kinesthetic) is effective for many children with learning disabilities.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Support and Resources</h2>
        <p className="text-gray-600 mb-5">Finding support for homeschooling families.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="HSLDA" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">HSLDA</h4>
              <p className="text-xs text-gray-500 leading-relaxed">hslda.org — Legal support, curriculum resources, and community for homeschooling families.</p>
            </div>
            <div key="National Home Education Research Institute" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">National Home Education Research Institute</h4>
              <p className="text-xs text-gray-500 leading-relaxed">nheri.org — Research on homeschooling outcomes.</p>
            </div>
            <div key="Homeschooling with Disabilities Facebook Groups" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Homeschooling with Disabilities Facebook Groups</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many active Facebook groups for homeschooling parents of children with specific disabilities.</p>
            </div>
            <div key="Local Homeschool Co-ops" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Local Homeschool Co-ops</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many communities have homeschool co-ops providing classes, socialization, and support. Search for co-ops in your area.</p>
            </div>
            <div key="Therapy Services" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Therapy Services</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Continue accessing speech, OT, PT, and other therapies through Medicaid, insurance, or private pay. Therapists can provide home programs to support your teaching.</p>
            </div>
            <div key="NATHHAN (National Challenged Homeschoolers Associated Network)" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">NATHHAN (National Challenged Homeschoolers Associated Network)</h4>
              <p className="text-xs text-gray-500 leading-relaxed">nathhan.com — Support network for homeschooling families of children with special needs.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
