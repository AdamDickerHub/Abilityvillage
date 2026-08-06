import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { GraduationCap, Baby, School, ClipboardList, Home, Globe, Cpu, CheckCircle, ChevronRight } from "lucide-react";

const EDUCATION_NAV: HubNavItem[] = [
  { label: "Education Hub", href: "/education", icon: GraduationCap },
  { label: "Early Intervention (0–3)", href: "/education/early-intervention", icon: Baby },
  { label: "IEP Guide", href: "/education/iep", icon: ClipboardList },
  { label: "504 Plans", href: "/education/504", icon: School },
  { label: "College & Higher Ed", href: "/education/college", icon: GraduationCap },
  { label: "Vocational Training", href: "/education/vocational", icon: Cpu },
  { label: "Homeschooling", href: "/education/homeschooling", icon: Home },
  { label: "International Education", href: "/education/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 10)";
const HUB_BG = "oklch(0.98 0.02 10)";

export default function EducationHomeschooling() {
  return (
    <HubLayout hubTitle="Homeschooling Children with Disabilities" hubTagline="Legal rights, curriculum options, therapy integration, and support networks for homeschooling families" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Home} navItems={EDUCATION_NAV} rootLabel="Education Hub" rootHref="/education">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Homeschooling is a growing choice for families of children with disabilities — offering flexibility, individualized pacing, sensory-friendly environments, and the ability to integrate therapy into the school day. This guide covers the legal framework, curriculum options, and how to access services while homeschooling.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Legal Rights When Homeschooling a Child with a Disability</h2>
        <div className="space-y-3 mb-4">
          {[
            { title: "Homeschooling is legal in all 50 US states", desc: "Requirements vary by state — some require notification, others require curriculum approval or testing. Check your state's homeschooling laws at HSLDA.org." },
            { title: "IEP rights change when you homeschool", desc: "When you withdraw your child from public school to homeschool, the school district is no longer required to provide IEP services. However, your child may still be eligible for some services (see below)." },
            { title: "Dual enrollment / partial enrollment", desc: "Some states allow homeschooled children to access public school special education services (speech therapy, OT, etc.) without full enrollment. This varies significantly by state and district." },
            { title: "Parentally-placed private school students", desc: "If you place your child in a private school (including homeschool), the district must provide 'equitable participation' in special education — a proportionate share of federal special education funds. This is less than a full IEP." },
          ].map(r => (
            <div key={r.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.title}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Curriculum Options for Children with Disabilities</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "Structured Literacy Curricula (for dyslexia/reading disabilities)", programs: ["All About Reading / All About Spelling", "Barton Reading and Spelling System", "Logic of English", "Wilson Reading System"] },
            { name: "Math Curricula (for dyscalculia/math disabilities)", programs: ["Math-U-See (hands-on, multi-sensory)", "RightStart Mathematics", "Teaching Textbooks (self-paced)", "Khan Academy (free, adaptive)"] },
            { name: "Autism-Friendly Curricula", programs: ["Sonlight (literature-based, flexible pacing)", "Moving Beyond the Page (project-based)", "Time4Learning (online, self-paced)", "ABA-based home programs"] },
            { name: "ADHD-Friendly Approaches", programs: ["Charlotte Mason method (short lessons, nature study)", "Unit studies (interest-led learning)", "Classical Conversations (community-based)", "Unschooling / interest-led learning"] },
          ].map(c => (
            <div key={c.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2 text-sm">{c.name}</h4>
              <ul className="space-y-1">{c.programs.map(p => <li key={p} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Integrating Therapy into Your Homeschool</h2>
        <div className="space-y-2">
          {["Private speech therapy, OT, and PT can be scheduled during school hours — a major advantage of homeschooling", "Teletherapy services allow therapy from home — check insurance coverage", "Many therapy goals can be embedded into daily homeschool activities", "ABA therapy can be coordinated with homeschool curriculum", "Medicaid may cover therapy services even when homeschooling — check your state's Medicaid rules", "Some states allow homeschooled children to access school-based therapy through partial enrollment"].map(t => (
            <div key={t} className="flex items-start gap-2 text-sm text-gray-700 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{t}</div>
          ))}
        </div>
      </section>
      <GuideActions guideId="education-homeschooling" guideTitle="Homeschooling Children with Disabilities" guideHref="/education/homeschooling" hubName="Education Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Homeschool Consultant", searchQuery: "homeschool consultant special needs", description: "Consultants who help families homeschool children with disabilities" }, { label: "Educational Therapist", searchQuery: "educational therapist learning disabilities", description: "Therapists who provide academic remediation" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "IEP Guide", description: "Understanding your rights before withdrawing from public school.", href: "/education/iep" }, { title: "Parents: School Rights", description: "Know your rights before making the homeschool decision.", href: "/parents/school-rights" }, { title: "Assistive Technology Hub", description: "Technology tools for homeschooling children with disabilities.", href: "/technology" }, { title: "Funding: State-by-State", description: "Some states offer education savings accounts for homeschoolers.", href: "/funding/states" }]} />
    </HubLayout>
  );
}
