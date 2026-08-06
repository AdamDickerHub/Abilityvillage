import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import RelatedGuides from "@/components/RelatedGuides";
import { GraduationCap, Baby, School, ClipboardList, Home, Globe, Cpu, CheckCircle, ChevronRight, Phone } from "lucide-react";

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
const HUB_COLOR = "oklch(0.55 0.15 30)";
const HUB_BG = "oklch(0.98 0.02 30)";

export default function EducationEarlyIntervention() {
  return (
    <HubLayout hubTitle="Early Intervention (Ages 0–3)" hubTagline="IFSP, finding services, Part C of IDEA, and advocating for your child from birth" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Baby} navItems={EDUCATION_NAV} rootLabel="Education Hub" rootHref="/education">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 mb-8">
        <p className="text-sm text-amber-800"><strong>Time is critical:</strong> Research consistently shows that early intervention (birth to age 3) produces the greatest developmental gains. Don't wait for a diagnosis — if you have concerns about your child's development, request an evaluation immediately. It's free and you cannot be denied an evaluation.</p>
      </div>
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Early Intervention (EI) is a federally mandated system of services for infants and toddlers (birth to age 3) with developmental delays or disabilities. Under Part C of the Individuals with Disabilities Education Act (IDEA), every state must provide EI services at no cost to families. Services are provided in the child's natural environment — typically the home.</p>
      </div>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>How to Access Early Intervention</h2>
        <div className="space-y-2 mb-6">
          {[
            { step: "1", title: "Make a referral", desc: "Anyone can refer a child — parents, doctors, childcare providers, or neighbors. Call your state's EI program or ask your pediatrician. You can also self-refer by calling the National EI Locator: 1-800-695-0285." },
            { step: "2", title: "Evaluation (within 45 days)", desc: "A multidisciplinary team evaluates your child in all developmental areas: cognitive, communication, physical, social-emotional, and adaptive. Evaluation is free and requires your written consent." },
            { step: "3", title: "Eligibility determination", desc: "If your child has a developmental delay (typically 25% delay in one area or 20% in two areas) or a diagnosed condition, they are eligible. Some states have broader eligibility criteria." },
            { step: "4", title: "IFSP meeting (within 45 days of referral)", desc: "The Individualized Family Service Plan (IFSP) is developed with your family. It identifies your child's strengths and needs, family priorities, and the services to be provided." },
            { step: "5", title: "Services begin", desc: "Services are provided in natural environments — home, childcare, community settings. Common services: speech therapy, occupational therapy, physical therapy, developmental instruction, family training." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The IFSP: Your Child's Early Intervention Plan</h2>
        <p className="text-gray-700 mb-4">The Individualized Family Service Plan (IFSP) is the cornerstone of early intervention. Unlike the school-age IEP, the IFSP focuses on the whole family — not just the child. It must include:</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {["Child's present levels of development in all five areas", "Family's resources, priorities, and concerns", "Measurable outcomes for the child and family", "Specific EI services (type, frequency, intensity, location)", "Natural environments where services will be provided", "Transition plan to preschool services at age 3", "Service coordinator contact information", "Review schedule (at least every 6 months)"].map(i => (
            <div key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />{i}</div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Common EI Services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { service: "Speech-Language Therapy", desc: "For delays in communication, language, feeding, and swallowing. One of the most common EI services." },
            { service: "Occupational Therapy", desc: "For fine motor skills, sensory processing, self-care skills, and play development." },
            { service: "Physical Therapy", desc: "For gross motor skills, movement, balance, and mobility." },
            { service: "Developmental Instruction", desc: "Cognitive development, problem-solving, and learning skills provided by a developmental specialist." },
            { service: "Family Training & Counseling", desc: "Teaching parents and caregivers strategies to support their child's development at home." },
            { service: "Assistive Technology", desc: "AAC devices, adapted toys, positioning equipment, and other technology to support development." },
            { service: "Vision Services", desc: "For children with visual impairments — orientation, mobility, and visual development." },
            { service: "Hearing Services", desc: "Audiology services, hearing aids, and support for children with hearing loss." },
            { service: "Nutrition Services", desc: "For children with feeding difficulties, failure to thrive, or dietary needs related to their disability." },
          ].map(s => (
            <div key={s.service} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">{s.service}</h4>
              <p className="text-xs text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Transition to Preschool (Age 3)</h2>
        <p className="text-gray-700 mb-4">At age 3, children transition from Part C (Early Intervention) to Part B (Special Education) of IDEA. This is a critical transition that requires careful planning. The IFSP must include a transition plan at least 90 days before the child's third birthday.</p>
        <div className="space-y-2">
          {[
            { step: "1", title: "Transition planning meeting (at least 90 days before 3rd birthday)", desc: "Your EI team meets to discuss the transition. They will refer your child to the local education agency (LEA) for a preschool evaluation." },
            { step: "2", title: "Preschool evaluation by the school district", desc: "The school district evaluates your child to determine eligibility for special education services. This is separate from the EI evaluation." },
            { step: "3", title: "IEP meeting (before 3rd birthday)", desc: "If eligible, an IEP is developed before your child turns 3. Services begin on the 3rd birthday." },
            { step: "4", title: "Preschool placement", desc: "Services are provided in the least restrictive environment (LRE) — typically a preschool classroom with typically developing peers, with support." },
          ].map(s => (
            <div key={s.step} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex h-7 w-7 items-center justify-center rounded-full text-white font-bold text-xs shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div><span className="font-semibold text-gray-900 text-sm">{s.title}: </span><span className="text-sm text-gray-600">{s.desc}</span></div>
            </div>
          ))}
        </div>
      </section>
      <GuideActions guideId="education-early-intervention" guideTitle="Early Intervention Guide" guideHref="/education/early-intervention" hubName="Education Hub" accentColor={HUB_COLOR} relatedProfessionals={[{ label: "Early Intervention Specialist", searchQuery: "early intervention specialist", description: "Specialists who provide EI services" }, { label: "Developmental Pediatrician", searchQuery: "developmental pediatrician", description: "Pediatricians specializing in developmental delays" }, { label: "Speech-Language Pathologist (EI)", searchQuery: "speech language pathologist early intervention", description: "SLPs who work with infants and toddlers" }]} />
      <RelatedGuides accentColor={HUB_COLOR} guides={[{ title: "IEP Guide", description: "Transition to school-age special education at age 3.", href: "/education/iep" }, { title: "Parents: Newly Diagnosed", description: "What to do after your child receives a diagnosis.", href: "/parents/newly-diagnosed" }, { title: "Funding: Federal Benefits", description: "SSI for children and Medicaid coverage.", href: "/funding/federal" }, { title: "Speech Progress Tracker", description: "Track your child's communication progress.", href: "/tools/speech-progress-tracker" }]} />
    </HubLayout>
  );
}
