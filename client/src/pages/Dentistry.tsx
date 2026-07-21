/* AbilityHub — Inclusive Dentistry Page
 * Full rich content: sensory-friendly, sedation, condition-specific guides,
 * find-a-dentist linked to directory, funding/insurance, caregiver tips, FAQ
 */
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Search, ChevronDown, ChevronUp, ArrowRight, CheckCircle,
  Heart, Shield, Star, Phone, Globe, BookOpen, AlertCircle,
  Smile, Baby, Brain, Accessibility, Users, Clock,
} from "lucide-react";

// ── Condition-specific dental guides ──────────────────────────────────────────
const conditionGuides = [
  {
    condition: "Autism Spectrum Disorder",
    icon: Brain,
    color: "oklch(0.55 0.15 260)",
    challenges: [
      "Sensory sensitivities to lights, sounds, smells, and textures",
      "Difficulty with unexpected changes in routine",
      "Communication barriers that make it hard to express pain or discomfort",
      "Anxiety triggered by unfamiliar environments and people",
    ],
    tips: [
      "Request a pre-visit tour of the office before the first appointment",
      "Ask for a quiet room away from other patients",
      "Use visual schedules and social stories to prepare at home",
      "Bring comfort items — headphones, sunglasses, a weighted blanket",
      "Ask about desensitization programs (multiple short visits before treatment)",
      "Consider nitrous oxide or oral sedation for longer procedures",
    ],
    resources: [
      { label: "AAPD Guidelines for Autism", href: "https://www.aapd.org" },
      { label: "Autism Speaks Dental Health", href: "https://www.autismspeaks.org/dental-health" },
    ],
  },
  {
    condition: "Down Syndrome",
    icon: Heart,
    color: "oklch(0.65 0.15 10)",
    challenges: [
      "Higher risk of periodontal (gum) disease due to immune differences",
      "Delayed tooth eruption and missing or malformed teeth",
      "Narrow palate leading to crowding and bite issues",
      "Atlantoaxial instability requiring careful head positioning",
      "Mouth breathing and dry mouth increasing decay risk",
    ],
    tips: [
      "Schedule dental visits by age 1 or within 6 months of first tooth",
      "Inform the dentist about atlantoaxial instability before treatment",
      "Use electric toothbrushes with large handles for easier grip",
      "Fluoride varnish every 6 months to reduce decay risk",
      "Ask about orthodontic evaluation for crowding and bite issues",
      "Monitor for gum disease signs: bleeding, swelling, bad breath",
    ],
    resources: [
      { label: "NDSS Dental Health Guide", href: "https://www.ndss.org/resources/dental-health/" },
      { label: "AAPD Down Syndrome Protocol", href: "https://www.aapd.org" },
    ],
  },
  {
    condition: "Cerebral Palsy",
    icon: Accessibility,
    color: "oklch(0.48 0.12 192)",
    challenges: [
      "Involuntary muscle movements making dental procedures difficult",
      "Bruxism (teeth grinding) causing enamel wear",
      "Drooling and dry mouth increasing decay risk",
      "Medications that cause gum overgrowth (gingival hyperplasia)",
      "Difficulty with oral hygiene due to limited hand control",
      "Gastroesophageal reflux causing acid erosion",
    ],
    tips: [
      "Bring a positioning wedge or request a reclining chair with support",
      "Ask about mouth props to help keep the mouth open safely",
      "Use adaptive toothbrushes with built-up handles or electric models",
      "Discuss bruxism guards to protect enamel",
      "Inform the dentist about all medications, especially anti-seizure drugs",
      "Consider a hospital-based dental program for complex cases",
    ],
    resources: [
      { label: "AACPDM Dental Resources", href: "https://www.aacpdm.org" },
      { label: "Special Care Dentistry Association", href: "https://www.scdaonline.org" },
    ],
  },
  {
    condition: "Anxiety & Dental Phobia",
    icon: Shield,
    color: "oklch(0.60 0.15 140)",
    challenges: [
      "Intense fear of dental procedures leading to avoidance",
      "Physical symptoms: racing heart, sweating, nausea before appointments",
      "Difficulty opening the mouth or gagging reflex",
      "Negative past experiences creating lasting trauma",
      "Fear of needles, drills, or loss of control",
    ],
    tips: [
      "Tell your dentist about your anxiety — good dentists will adapt their approach",
      "Establish a stop signal (raise your hand) to feel in control",
      "Ask about nitrous oxide (laughing gas) for mild to moderate anxiety",
      "Consider oral sedation or IV sedation for severe phobia",
      "Use headphones with music or podcasts during treatment",
      "Schedule appointments in the morning when you're less likely to build anxiety all day",
    ],
    resources: [
      { label: "Dental Fear Central", href: "https://www.dentalfearcentral.org" },
      { label: "ADAA Dental Anxiety Resources", href: "https://adaa.org" },
    ],
  },
  {
    condition: "Intellectual Disabilities",
    icon: Users,
    color: "oklch(0.72 0.15 55)",
    challenges: [
      "Difficulty understanding dental procedures and instructions",
      "Limited ability to communicate pain or discomfort",
      "Behavioral challenges during treatment",
      "Higher rates of tooth decay due to diet and oral hygiene barriers",
      "Medication side effects affecting oral health",
    ],
    tips: [
      "Use simple, concrete language and demonstrate procedures on a model first",
      "Break appointments into shorter sessions",
      "Bring a familiar caregiver or support person to every appointment",
      "Use picture communication boards or AAC devices",
      "Ask about behavior management techniques the practice uses",
      "Consider a dentist who specializes in special care dentistry (SCD)",
    ],
    resources: [
      { label: "Special Care Dentistry Association", href: "https://www.scdaonline.org" },
      { label: "AAIDD Oral Health Resources", href: "https://www.aaidd.org" },
    ],
  },
  {
    condition: "Sensory Processing Disorder",
    icon: Baby,
    color: "oklch(0.55 0.15 200)",
    challenges: [
      "Extreme sensitivity to tastes, textures, and smells of dental products",
      "Discomfort from dental chair vibrations and overhead lights",
      "Difficulty tolerating the sensation of dental instruments",
      "Overwhelm from the combination of sensory inputs in a dental office",
    ],
    tips: [
      "Request unscented or flavored products (avoid mint if sensitive)",
      "Ask for sunglasses to reduce overhead light glare",
      "Request slow, predictable movements and verbal warnings before touching",
      "Use a weighted lap pad for proprioceptive input and calming",
      "Ask for a sensory-adapted dental environment (SADE) if available",
      "Practice tooth brushing with different textures at home to desensitize",
    ],
    resources: [
      { label: "STAR Institute Sensory Resources", href: "https://www.spdstar.org" },
      { label: "Sensory-Adapted Dental Environments", href: "https://www.scdaonline.org" },
    ],
  },
];

// ── Sedation options ───────────────────────────────────────────────────────────
const sedationOptions = [
  {
    name: "Nitrous Oxide",
    aka: "Laughing Gas",
    icon: "😌",
    level: "Mild",
    levelColor: "oklch(0.60 0.15 140)",
    description: "Inhaled through a small mask placed over the nose. Creates a relaxed, slightly euphoric feeling while you remain awake and responsive. Wears off within minutes after the mask is removed.",
    bestFor: ["Mild to moderate anxiety", "Short procedures", "Children", "Needle phobia"],
    notes: "You can drive yourself home after. Safe for most patients including those with disabilities.",
  },
  {
    name: "Oral Sedation",
    aka: "Sedation Pill",
    icon: "💊",
    level: "Moderate",
    levelColor: "oklch(0.72 0.15 55)",
    description: "A prescription pill (usually triazolam or diazepam) taken 1 hour before the appointment. Produces drowsiness and reduced anxiety. You remain conscious but may not remember much of the procedure.",
    bestFor: ["Moderate to severe anxiety", "Longer procedures", "Gag reflex issues", "Autism, ADHD"],
    notes: "You must have someone drive you home. Avoid food for several hours beforehand.",
  },
  {
    name: "IV Sedation",
    aka: "Twilight Sedation",
    icon: "💉",
    level: "Deep",
    levelColor: "oklch(0.65 0.15 10)",
    description: "Administered directly into the bloodstream for rapid effect. You are in a deeply relaxed, sleep-like state but can still respond to verbal cues. Amnesia of the procedure is common.",
    bestFor: ["Severe dental phobia", "Complex procedures", "Intellectual disabilities", "Cerebral palsy"],
    notes: "Requires an anesthesiologist or specially trained dentist. Must have a driver. Recovery takes several hours.",
  },
  {
    name: "General Anesthesia",
    aka: "Full Sleep Dentistry",
    icon: "🏥",
    level: "Full",
    levelColor: "oklch(0.48 0.12 192)",
    description: "Performed in a hospital or surgical center. You are completely unconscious throughout the procedure. Multiple procedures can be completed in a single visit, minimizing trauma.",
    bestFor: ["Severe behavioral challenges", "Multiple complex procedures", "Young children", "Medically complex patients"],
    notes: "Requires pre-operative medical clearance. Hospital-based dental programs often specialize in this approach.",
  },
];

// ── Funding & insurance by country ────────────────────────────────────────────
const fundingByCountry = [
  {
    flag: "🇺🇸",
    country: "United States",
    programs: [
      { name: "Medicaid (EPSDT)", desc: "Children under 21 with disabilities receive comprehensive dental coverage including orthodontics under the Early and Periodic Screening, Diagnostic and Treatment benefit." },
      { name: "Medicaid for Adults", desc: "Coverage varies by state. Some states cover emergency dental only; others provide comprehensive care. Check your state's Medicaid dental benefit." },
      { name: "Special Olympics Special Smiles", desc: "Free dental screenings and oral health education for athletes with intellectual disabilities at Special Olympics events nationwide." },
      { name: "Donated Dental Services (DDS)", desc: "Volunteer dentists provide comprehensive care to people with disabilities, elderly, and medically fragile patients who cannot afford treatment." },
      { name: "CHIP (Children's Health Insurance)", desc: "Dental coverage for children in families who earn too much for Medicaid but cannot afford private insurance." },
    ],
  },
  {
    flag: "🇨🇦",
    country: "Canada",
    programs: [
      { name: "Canadian Dental Care Plan (CDCP)", desc: "Federal plan launched 2024 providing dental coverage to uninsured Canadians with household income under $90,000. Includes people with disabilities." },
      { name: "Provincial Dental Programs", desc: "Each province has programs for low-income residents. Ontario's Healthy Smiles, BC's Healthy Kids, and Alberta's Adult Health Benefit include dental." },
      { name: "Assistive Devices Program (Ontario)", desc: "Covers some dental appliances for people with disabilities in Ontario." },
      { name: "First Nations Health Authority", desc: "Non-Insured Health Benefits (NIHB) covers dental services for eligible First Nations and Inuit people." },
    ],
  },
  {
    flag: "🇬🇧",
    country: "United Kingdom",
    programs: [
      { name: "NHS Dental Treatment", desc: "NHS dental treatment is available at three charge bands. People receiving certain disability benefits (PIP, DLA, ESA) may qualify for free NHS dental treatment." },
      { name: "HC1 / HC2 Certificate", desc: "Low-income individuals can apply for an HC1 form to receive an HC2 certificate, which entitles them to free NHS dental treatment." },
      { name: "Community Dental Services", desc: "NHS community dental services provide treatment for people who cannot access mainstream dental services due to disability, medical conditions, or anxiety." },
      { name: "Dental Access Centres", desc: "Provide urgent dental care and access for patients who have difficulty finding an NHS dentist, including those with complex needs." },
    ],
  },
  {
    flag: "🇪🇺",
    country: "Europe",
    programs: [
      { name: "Disability Benefits (varies by country)", desc: "Many EU countries provide dental coverage as part of disability benefit packages. Germany, France, and the Netherlands have strong public dental coverage for people with disabilities." },
      { name: "European Disability Forum", desc: "Advocates for equal access to healthcare including dental care across EU member states. Provides country-specific guidance." },
      { name: "Social Insurance Schemes", desc: "Most EU countries have social insurance schemes that include some dental coverage. The level varies significantly — Scandinavian countries tend to have the most comprehensive coverage." },
    ],
  },
];

// ── FAQ ────────────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: "What is a special needs dentist?",
    a: "A special needs dentist (also called a special care dentist) is a dental professional with additional training in treating patients with physical, developmental, cognitive, sensory, or behavioral conditions. They understand how to adapt their techniques, environment, and communication to make dental care accessible and comfortable for every patient.",
  },
  {
    q: "At what age should a child with a disability have their first dental visit?",
    a: "The American Academy of Pediatric Dentistry (AAPD) recommends the first dental visit by age 1 or within 6 months of the first tooth appearing — whichever comes first. For children with disabilities, early visits are especially important to establish a dental home, monitor development, and begin desensitization before treatment is needed.",
  },
  {
    q: "How do I find a dentist who accepts Medicaid for patients with disabilities?",
    a: "Use our directory and filter by 'Dentistry' and your state. You can also call your state's Medicaid dental program directly, or use the Medicaid.gov provider search tool. Federally Qualified Health Centers (FQHCs) also provide dental care on a sliding-fee scale and accept Medicaid.",
  },
  {
    q: "Is sedation dentistry safe for people with disabilities?",
    a: "Yes, when performed by a trained professional. The level of sedation should be matched to the patient's medical history, medications, and the complexity of the procedure. Always disclose all medications, medical conditions, and previous reactions to anesthesia. For medically complex patients, hospital-based dental programs with anesthesiologists on staff are the safest option.",
  },
  {
    q: "How can I prepare my autistic child for a dental visit?",
    a: "Start with a pre-visit tour of the office. Use social stories and visual schedules to explain what will happen. Practice 'dental play' at home — counting teeth, opening wide, using a toothbrush. Bring comfort items. Ask the dentist about a desensitization program of short, non-treatment visits before any procedures. Consider scheduling early morning appointments when the office is quieter.",
  },
  {
    q: "What is a sensory-adapted dental environment (SADE)?",
    a: "A SADE is a dental office that has been modified to reduce sensory overload. Adaptations may include dimmed or adjustable lighting, noise-canceling headphones, weighted blankets, scent-free products, slower-paced appointments, and staff trained in sensory-sensitive communication. Research shows SADE significantly reduces anxiety and improves cooperation in children with autism.",
  },
  {
    q: "Can adults with intellectual disabilities receive dental care under general anesthesia?",
    a: "Yes. Hospital-based dental programs provide comprehensive dental care under general anesthesia for adults with intellectual disabilities who cannot cooperate with routine dental treatment. This allows multiple procedures to be completed in a single visit, reducing the number of times the patient must go through the experience. Referrals are typically made through a primary care physician or specialist.",
  },
  {
    q: "What should I bring to a dental appointment for a family member with a disability?",
    a: "Bring a list of all current medications and dosages, a summary of relevant medical history (diagnoses, allergies, previous reactions to anesthesia), any communication tools (AAC device, picture boards), comfort items that help with anxiety, and a trusted support person if the patient benefits from familiar company. Also bring insurance cards and any prior dental X-rays if available.",
  },
];

// ── Caregiver tips ─────────────────────────────────────────────────────────────
const caregiverTips = [
  {
    icon: Clock,
    title: "Establish a Consistent Routine",
    desc: "Brush at the same time every day — ideally after breakfast and before bed. Predictability reduces resistance and builds cooperation over time.",
  },
  {
    icon: Star,
    title: "Make It Positive",
    desc: "Use a reward system, play favourite music, or let them choose their toothbrush. Positive associations with oral hygiene last a lifetime.",
  },
  {
    icon: Shield,
    title: "Use Adaptive Tools",
    desc: "Electric toothbrushes with large handles, floss picks, tongue scrapers, and water flossers can make oral hygiene easier for people with limited dexterity.",
  },
  {
    icon: BookOpen,
    title: "Position for Safety",
    desc: "For individuals who cannot sit upright, try brushing while they lie on a bed with their head in your lap, or use a positioning wedge. Always ensure the airway is clear.",
  },
  {
    icon: Heart,
    title: "Watch for Warning Signs",
    desc: "Non-verbal individuals may show dental pain through increased drooling, refusing food, facial rubbing, sleep disturbances, or behaviour changes. Don't wait for them to complain.",
  },
  {
    icon: Phone,
    title: "Communicate with the Dental Team",
    desc: "Share detailed notes about the person's communication style, triggers, what helps them calm down, and what has worked or not worked in past appointments.",
  },
];

// ── FAQ accordion item ─────────────────────────────────────────────────────────
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 pr-4">{q}</span>
        {open ? <ChevronUp className="h-5 w-5 text-gray-400 shrink-0" /> : <ChevronDown className="h-5 w-5 text-gray-400 shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function DentistryPage() {
  const [activeCondition, setActiveCondition] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const guide = conditionGuides[activeCondition];
  const GuideIcon = guide.icon;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-[88px]">

        {/* ── HERO ── */}
        <section className="relative min-h-[480px] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/manus-storage/section-dentistry_f5baa58d.jpg"
              alt="Inclusive dentistry for people with disabilities"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(105deg, oklch(0.22 0.06 240 / 0.90) 0%, oklch(0.22 0.06 240 / 0.65) 60%, oklch(0.22 0.06 240 / 0.25) 100%)" }} />
          </div>
          <div className="relative container py-20">
            <div className="max-w-2xl">
              <div className="flex flex-wrap gap-2 mb-5">
                {["Sensory-Friendly", "Sedation Dentistry", "Pediatric", "Special Care"].map(tag => (
                  <span key={tag} className="text-xs font-semibold px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.75)", backdropFilter: "blur(4px)" }}>{tag}</span>
                ))}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
                Inclusive Dentistry for{" "}
                <span style={{ color: "oklch(0.88 0.12 55)" }}>Every Patient</span>
              </h1>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                Find sensory-friendly dental practices, sedation specialists, and condition-specific oral health guidance for people with disabilities and special needs across the USA, Canada, UK, and Europe.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/directory?region=usa&category=Dentistry"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-lg"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                >
                  <Search className="h-4 w-4" />
                  Find a Special Needs Dentist
                </Link>
                <a
                  href="#condition-guides"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/15 transition-all"
                >
                  <BookOpen className="h-4 w-4" />
                  Condition Guides
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS BAR ── */}
        <div style={{ backgroundColor: "oklch(0.48 0.12 192)" }} className="py-5">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-white">
              {[
                { value: "1 in 4", label: "Adults have a disability" },
                { value: "80%", label: "Have preventable oral disease" },
                { value: "3×", label: "Higher unmet dental needs" },
                { value: "6+", label: "Condition-specific guides below" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{value}</div>
                  <div className="text-sm text-teal-100 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FIND A DENTIST SEARCH ── */}
        <section className="py-16" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Directory Search</span>
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Find a Special Needs Dentist Near You
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Search our directory of dental professionals trained in treating patients with disabilities, sensory sensitivities, and complex medical needs.
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City, state, or zip code..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 text-gray-900 bg-white text-sm focus:outline-none focus:ring-2 shadow-sm"
                    style={{ "--tw-ring-color": "oklch(0.48 0.12 192)" } as React.CSSProperties}
                  />
                </div>
                <Link
                  href={`/directory?region=usa&category=Dentistry${searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : ""}`}
                  className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-md whitespace-nowrap"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  <Search className="h-4 w-4" />
                  Search Dentists
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "🇺🇸 USA Dentists", href: "/directory?region=usa&category=Dentistry" },
                  { label: "🇨🇦 Canada Dentists", href: "/directory?region=canada&category=Dentistry" },
                  { label: "🇬🇧 UK Dentists", href: "/directory?region=uk&category=Dentistry" },
                  { label: "🇪🇺 Europe Dentists", href: "/directory?region=europe&category=Dentistry" },
                ].map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    className="text-center text-sm font-medium px-3 py-2.5 rounded-lg border border-gray-200 bg-white hover:border-teal-400 hover:text-teal-700 transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── WHAT TO LOOK FOR ── */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="max-w-2xl mb-10">
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                What to Look for in a Special Needs Dentist
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Not all dental offices are equally equipped to serve patients with disabilities. Here are the key qualities and credentials to look for when choosing a provider.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Star,
                  title: "Special Care Dentistry Training",
                  desc: "Look for dentists with additional training or board certification in Special Care Dentistry (SCD) or Pediatric Dentistry (for children). The Special Care Dentistry Association (SCDA) maintains a directory of credentialed providers.",
                  color: "oklch(0.72 0.15 55)",
                },
                {
                  icon: Shield,
                  title: "Sedation Certification",
                  desc: "If sedation may be needed, verify the dentist holds the appropriate state/provincial license for the level of sedation offered (nitrous, oral, IV, or general anesthesia). Hospital-based programs have anesthesiologists on staff.",
                  color: "oklch(0.48 0.12 192)",
                },
                {
                  icon: Heart,
                  title: "Sensory-Friendly Environment",
                  desc: "Ask about adjustable lighting, noise levels, scent-free products, and whether they offer weighted blankets, noise-canceling headphones, or other sensory accommodations. A pre-visit tour should be offered.",
                  color: "oklch(0.65 0.15 10)",
                },
                {
                  icon: Clock,
                  title: "Extended Appointment Times",
                  desc: "Patients with disabilities often need longer appointments, more breaks, and multiple shorter visits before treatment begins. A good special needs dentist will not rush and will schedule accordingly.",
                  color: "oklch(0.60 0.15 140)",
                },
                {
                  icon: Users,
                  title: "Communication Flexibility",
                  desc: "The practice should be able to communicate with patients using AAC devices, picture boards, simple language, or through a caregiver. Ask how they handle non-verbal patients.",
                  color: "oklch(0.55 0.15 260)",
                },
                {
                  icon: Globe,
                  title: "Accepts Your Insurance",
                  desc: "Verify that the dentist accepts Medicaid, NHS, provincial plans, or your private insurance. Ask specifically about their experience billing for patients with disabilities, as coverage rules can be complex.",
                  color: "oklch(0.55 0.15 200)",
                },
              ].map(({ icon: Icon, title, desc, color }) => (
                <div key={title} className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${color}20` }}>
                    <Icon className="h-5 w-5" style={{ color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONDITION-SPECIFIC GUIDES ── */}
        <section id="condition-guides" className="py-20" style={{ backgroundColor: "oklch(0.97 0.02 240)" }}>
          <div className="container">
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Condition Guides</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Dental Care by Condition
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Each condition presents unique oral health challenges. Select a condition below for specific guidance on challenges, practical tips, and resources.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
              {conditionGuides.map((g, i) => {
                const Icon = g.icon;
                return (
                  <button
                    key={g.condition}
                    onClick={() => setActiveCondition(i)}
                    className={`p-4 rounded-xl text-center transition-all border-2 ${activeCondition === i ? "shadow-md -translate-y-0.5" : "border-gray-200 bg-white hover:border-gray-300"}`}
                    style={activeCondition === i ? { borderColor: g.color, backgroundColor: `${g.color}12` } : {}}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: `${g.color}20` }}>
                      <Icon className="h-4 w-4" style={{ color: g.color }} />
                    </div>
                    <div className="text-xs font-semibold text-gray-700 leading-tight">{g.condition}</div>
                  </button>
                );
              })}
            </div>

            {/* Active guide panel */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200 bg-white">
              <div className="p-6 text-white" style={{ backgroundColor: guide.color }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <GuideIcon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{guide.condition}</h3>
                    <p className="text-white/80 text-sm">Dental challenges, tips & resources</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="p-6 border-b md:border-b-0 md:border-r border-gray-100">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-orange-500" />
                    Common Challenges
                  </h4>
                  <ul className="space-y-2">
                    {guide.challenges.map(c => (
                      <li key={c} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: guide.color }} />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Practical Tips
                  </h4>
                  <ul className="space-y-2 mb-6">
                    {guide.tips.map(t => (
                      <li key={t} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-green-500" />
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">External Resources</p>
                    <div className="flex flex-wrap gap-2">
                      {guide.resources.map(r => (
                        <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer"
                          className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 hover:border-teal-400 hover:text-teal-700 transition-colors">
                          {r.label} ↗
                        </a>
                      ))}
                      <Link
                        href={`/directory?region=usa&category=Dentistry&q=${encodeURIComponent(guide.condition)}`}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg text-white transition-colors"
                        style={{ backgroundColor: guide.color }}
                      >
                        Find a Dentist for {guide.condition.split(" ")[0]} →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SEDATION OPTIONS ── */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Sedation Dentistry</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Understanding Your Sedation Options
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Sedation dentistry can make dental care accessible for patients who struggle with anxiety, sensory sensitivities, or behavioral challenges. Here is a clear guide to each option.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sedationOptions.map(opt => (
                <div key={opt.name} className="p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{opt.icon}</span>
                      <div>
                        <h3 className="font-bold text-gray-900">{opt.name}</h3>
                        <p className="text-sm text-gray-500">{opt.aka}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: opt.levelColor }}>
                      {opt.level}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{opt.description}</p>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Best For</p>
                    <div className="flex flex-wrap gap-1.5">
                      {opt.bestFor.map(b => (
                        <span key={b} className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-700">{b}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-100">
                    <AlertCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700">{opt.notes}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/directory?region=usa&category=Dentistry&q=sedation"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-md"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                <Search className="h-4 w-4" />
                Find Sedation Dentists in Our Directory
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── CAREGIVER TIPS ── */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
          <div className="container">
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>For Caregivers</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Daily Oral Hygiene for People You Support
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Consistent daily oral hygiene is the most powerful tool for preventing dental disease. Here are practical tips for caregivers assisting with oral care.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {caregiverTips.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.12)" }}>
                    <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FUNDING & INSURANCE ── */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>Funding & Coverage</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Dental Funding for People with Disabilities
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Dental care can be expensive, but there are programs specifically designed to help people with disabilities access the care they need. Here is a country-by-country guide.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {fundingByCountry.map(({ flag, country, programs }) => (
                <div key={country} className="rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                    <span className="text-2xl">{flag}</span>
                    <h3 className="font-bold text-gray-900">{country}</h3>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {programs.map(p => (
                      <div key={p.name} className="px-6 py-4">
                        <p className="font-semibold text-gray-900 text-sm mb-1">{p.name}</p>
                        <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-20" style={{ backgroundColor: "oklch(0.97 0.02 240)" }}>
          <div className="container">
            <div className="max-w-2xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 rounded-full" style={{ backgroundColor: "oklch(0.72 0.15 55)" }} />
                <span className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.72 0.15 55)" }}>FAQ</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                Frequently Asked Questions
              </h2>
            </div>
            <div className="max-w-3xl space-y-3">
              {faqs.map(faq => <FAQItem key={faq.q} {...faq} />)}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 bg-white">
          <div className="container">
            <div className="rounded-2xl p-10 text-center text-white" style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.38 0.12 240) 100%)" }}>
              <Smile className="h-12 w-12 mx-auto mb-4 opacity-90" />
              <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Ready to Find the Right Dentist?
              </h2>
              <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
                Search our directory of 41,000+ professionals including dentists trained in special needs care across 100+ countries worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/directory?region=usa&category=Dentistry"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-lg"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "white" }}
                >
                  <Search className="h-4 w-4" />
                  Search the Directory
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/15 transition-all"
                >
                  <Phone className="h-4 w-4" />
                  Contact Us for Help
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
