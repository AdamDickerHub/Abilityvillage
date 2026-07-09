/* AbilityHub Condition Detail Page — SEO-optimized individual condition pages
   Design: Grounded Warmth — Playfair Display + DM Sans, teal/orange palette
   Each condition page includes: overview, symptoms, diagnosis, resources, linked professionals
*/
import PageLayout from "@/components/PageLayout";
import { Link, useParams } from "wouter";
import {
  AlertCircle, BookOpen, Heart, Users, ExternalLink,
  ChevronRight, Brain, Stethoscope, Shield, Globe,
  CheckCircle2, ArrowLeft, Phone
} from "lucide-react";
import { listings } from "@/data/listings";

// Comprehensive condition data for SEO-optimized pages
const CONDITIONS: Record<string, {
  name: string;
  category: string;
  prevalence: string;
  overview: string;
  symptoms: string[];
  causes: string[];
  diagnosis: string[];
  treatments: string[];
  resources: { name: string; url: string; type: string }[];
  relatedConditions: string[];
  icd10: string;
  color: string;
}> = {
  "autism": {
    name: "Autism Spectrum Disorder (ASD)",
    category: "Neurodevelopmental",
    prevalence: "1 in 36 children (CDC, 2023)",
    icd10: "F84.0",
    color: "oklch(0.48 0.12 192)",
    overview: "Autism Spectrum Disorder (ASD) is a complex neurodevelopmental condition characterized by differences in social communication, sensory processing, and patterns of behavior. ASD is a spectrum, meaning it affects individuals in widely varying ways and degrees. Many autistic people have unique strengths and abilities alongside their challenges.",
    symptoms: [
      "Differences in social communication and interaction",
      "Repetitive behaviors or restricted interests",
      "Sensory sensitivities (over- or under-responsive)",
      "Challenges with changes in routine",
      "Delayed or atypical language development",
      "Difficulty understanding social cues and nonverbal communication",
      "Strong focus on specific topics or interests",
      "Stimming (self-stimulatory behaviors)"
    ],
    causes: [
      "Genetic factors (multiple genes involved)",
      "Advanced parental age",
      "Prenatal environmental factors",
      "Neurological differences in brain development",
      "No single cause — complex interaction of genetic and environmental factors"
    ],
    diagnosis: [
      "Developmental screening at 18 and 24 months (AAP recommendation)",
      "Comprehensive evaluation by multidisciplinary team",
      "ADOS-2 (Autism Diagnostic Observation Schedule)",
      "ADI-R (Autism Diagnostic Interview-Revised)",
      "Cognitive and language assessments",
      "Occupational therapy evaluation for sensory processing"
    ],
    treatments: [
      "Applied Behavior Analysis (ABA) therapy",
      "Speech-Language Therapy",
      "Occupational Therapy (OT)",
      "Social Skills Training",
      "Augmentative and Alternative Communication (AAC)",
      "Sensory Integration Therapy",
      "Educational support and IEP/EHCP planning",
      "Medication for co-occurring conditions (anxiety, ADHD)"
    ],
    resources: [
      { name: "Autism Society of America", url: "https://autismsociety.org", type: "USA" },
      { name: "National Autistic Society (UK)", url: "https://www.autism.org.uk", type: "UK" },
      { name: "Autism Canada", url: "https://www.autismcanada.org", type: "Canada" },
      { name: "Autism Europe", url: "https://www.autismeurope.org", type: "Europe" },
      { name: "Autism Speaks Resource Guide", url: "https://www.autismspeaks.org", type: "USA" },
    ],
    relatedConditions: ["ADHD", "Sensory Processing Disorder", "Intellectual Disability", "Anxiety Disorder"]
  },
  "adhd": {
    name: "Attention-Deficit/Hyperactivity Disorder (ADHD)",
    category: "Neurodevelopmental",
    prevalence: "Affects 5–10% of children and 2–5% of adults worldwide",
    icd10: "F90",
    color: "oklch(0.55 0.15 55)",
    overview: "ADHD is a neurodevelopmental disorder characterized by persistent patterns of inattention, hyperactivity, and impulsivity that interfere with daily functioning. ADHD is one of the most common childhood conditions and often continues into adulthood. It exists in three presentations: predominantly inattentive, predominantly hyperactive-impulsive, and combined.",
    symptoms: [
      "Difficulty sustaining attention on tasks",
      "Easily distracted by external stimuli",
      "Forgetfulness in daily activities",
      "Hyperactivity — fidgeting, restlessness",
      "Impulsivity — acting without thinking",
      "Difficulty organizing tasks and activities",
      "Talking excessively or interrupting others",
      "Difficulty waiting for one's turn"
    ],
    causes: [
      "Strong genetic component (heritability ~75%)",
      "Differences in brain structure and dopamine regulation",
      "Premature birth or low birth weight",
      "Prenatal exposure to alcohol or tobacco",
      "Environmental factors"
    ],
    diagnosis: [
      "Clinical interview with DSM-5 criteria",
      "Behavioral rating scales (Conners, Vanderbilt)",
      "Parent and teacher questionnaires",
      "Neuropsychological testing",
      "Rule out other conditions (anxiety, learning disabilities)",
      "Evaluation by pediatrician, psychiatrist, or psychologist"
    ],
    treatments: [
      "Stimulant medications (methylphenidate, amphetamines)",
      "Non-stimulant medications (atomoxetine, guanfacine)",
      "Behavioral therapy and parent training",
      "Cognitive Behavioral Therapy (CBT)",
      "Educational accommodations (IEP, 504 Plan)",
      "Executive function coaching",
      "Mindfulness and organizational skills training"
    ],
    resources: [
      { name: "CHADD (Children and Adults with ADHD)", url: "https://chadd.org", type: "USA" },
      { name: "ADHD Foundation (UK)", url: "https://www.adhdfoundation.org.uk", type: "UK" },
      { name: "CADDAC (Canada)", url: "https://www.caddac.ca", type: "Canada" },
      { name: "ADHD Europe", url: "https://www.adhdeurope.eu", type: "Europe" },
    ],
    relatedConditions: ["Autism Spectrum Disorder", "Dyslexia", "Anxiety Disorder", "Learning Disability"]
  },
  "down-syndrome": {
    name: "Down Syndrome (Trisomy 21)",
    category: "Genetic & Chromosomal",
    prevalence: "1 in 700 births worldwide",
    icd10: "Q90",
    color: "oklch(0.55 0.15 10)",
    overview: "Down syndrome is a chromosomal condition caused by the presence of an extra copy of chromosome 21 (trisomy 21). It is the most common chromosomal disorder, associated with intellectual disability, characteristic physical features, and increased risk of certain health conditions. People with Down syndrome have a wide range of abilities and lead fulfilling lives with appropriate support.",
    symptoms: [
      "Intellectual disability (mild to moderate)",
      "Characteristic facial features",
      "Low muscle tone (hypotonia)",
      "Short stature",
      "Congenital heart defects (in ~50%)",
      "Hearing and vision differences",
      "Thyroid conditions",
      "Increased risk of early-onset Alzheimer's"
    ],
    causes: [
      "Extra copy of chromosome 21 (Trisomy 21) — 95% of cases",
      "Translocation Down syndrome — 4% of cases",
      "Mosaic Down syndrome — 1% of cases",
      "Advanced maternal age increases risk",
      "Not caused by anything parents did or did not do"
    ],
    diagnosis: [
      "Prenatal screening (NIPT, nuchal translucency ultrasound)",
      "Diagnostic testing (amniocentesis, CVS)",
      "Postnatal karyotype chromosome analysis",
      "Clinical diagnosis based on physical features",
      "Genetic counseling"
    ],
    treatments: [
      "Early intervention programs (birth to age 3)",
      "Speech-Language Therapy",
      "Physical Therapy",
      "Occupational Therapy",
      "Special education and inclusive schooling",
      "Cardiac care for heart conditions",
      "Regular health monitoring (thyroid, hearing, vision)",
      "Supported employment and independent living programs"
    ],
    resources: [
      { name: "National Down Syndrome Society (NDSS)", url: "https://www.ndss.org", type: "USA" },
      { name: "Down's Syndrome Association (UK)", url: "https://www.downs-syndrome.org.uk", type: "UK" },
      { name: "Canadian Down Syndrome Society", url: "https://cdss.ca", type: "Canada" },
      { name: "Down Syndrome International", url: "https://www.ds-int.org", type: "Europe" },
    ],
    relatedConditions: ["Intellectual Disability", "Congenital Heart Disease", "Hearing Loss", "Visual Impairment"]
  },
  "cerebral-palsy": {
    name: "Cerebral Palsy (CP)",
    category: "Neurological & Physical",
    prevalence: "Affects 1 in 345 children (CDC)",
    icd10: "G80",
    color: "oklch(0.45 0.12 260)",
    overview: "Cerebral palsy is a group of permanent movement disorders caused by damage to the developing brain, typically before or during birth, or in early childhood. It is the most common childhood physical disability. CP affects movement, muscle tone, and posture, and can range from mild to severe. Many people with CP live independent lives with appropriate support.",
    symptoms: [
      "Spasticity (stiff or tight muscles)",
      "Poor coordination and balance",
      "Tremors or involuntary movements",
      "Difficulty walking or abnormal gait",
      "Fine motor skill challenges",
      "Speech and communication difficulties",
      "Intellectual disability (in some cases)",
      "Seizures (in ~50% of cases)"
    ],
    causes: [
      "Brain damage before, during, or after birth",
      "Premature birth (major risk factor)",
      "Infections during pregnancy",
      "Lack of oxygen during birth (asphyxia)",
      "Brain injury in early childhood",
      "Genetic mutations (in some cases)"
    ],
    diagnosis: [
      "Clinical observation of motor development",
      "MRI or CT scan of the brain",
      "Developmental assessment",
      "Genetic testing (to rule out other conditions)",
      "Hearing and vision evaluation",
      "General Movement Assessment (GMA) in infants"
    ],
    treatments: [
      "Physical Therapy",
      "Occupational Therapy",
      "Speech-Language Therapy",
      "Botulinum toxin (Botox) injections for spasticity",
      "Orthopedic surgery",
      "Assistive technology (wheelchairs, communication devices)",
      "Selective Dorsal Rhizotomy (SDR) surgery",
      "Baclofen pump for severe spasticity"
    ],
    resources: [
      { name: "United Cerebral Palsy (UCP)", url: "https://ucp.org", type: "USA" },
      { name: "Scope (UK)", url: "https://www.scope.org.uk", type: "UK" },
      { name: "Cerebral Palsy Canada Network", url: "https://cpcanada.org", type: "Canada" },
      { name: "Cerebral Palsy Europe", url: "https://www.cpeurope.eu", type: "Europe" },
    ],
    relatedConditions: ["Epilepsy", "Intellectual Disability", "Visual Impairment", "Communication Disorder"]
  },
  "hearing-loss": {
    name: "Hearing Loss & Deafness",
    category: "Sensory Impairments",
    prevalence: "466 million people worldwide (WHO)",
    icd10: "H90",
    color: "oklch(0.48 0.12 192)",
    overview: "Hearing loss refers to a partial or total inability to hear. It can range from mild to profound and may affect one or both ears. Deafness typically refers to profound hearing loss. Hearing loss can be congenital (present at birth) or acquired. Many deaf and hard-of-hearing individuals are part of a rich Deaf culture with its own language (sign language) and community.",
    symptoms: [
      "Difficulty understanding speech, especially in noise",
      "Asking people to repeat themselves frequently",
      "Turning up the volume on TV or devices",
      "Ringing in the ears (tinnitus)",
      "Delayed speech development in children",
      "Not responding to sounds",
      "Social withdrawal due to communication difficulties"
    ],
    causes: [
      "Congenital — genetic or prenatal infections",
      "Noise-induced hearing loss",
      "Age-related hearing loss (presbycusis)",
      "Otitis media (middle ear infections)",
      "Ototoxic medications",
      "Head trauma",
      "Meningitis"
    ],
    diagnosis: [
      "Newborn hearing screening",
      "Pure-tone audiometry",
      "Speech audiometry",
      "Tympanometry",
      "Auditory Brainstem Response (ABR) test",
      "Otoacoustic Emissions (OAE) test"
    ],
    treatments: [
      "Hearing aids",
      "Cochlear implants",
      "Bone-anchored hearing aids (BAHA)",
      "Sign language (ASL, BSL, LSF, etc.)",
      "Speech-Language Therapy",
      "Auditory training",
      "Assistive listening devices",
      "Communication strategies and lip reading"
    ],
    resources: [
      { name: "National Association of the Deaf (NAD)", url: "https://www.nad.org", type: "USA" },
      { name: "RNID (UK)", url: "https://rnid.org.uk", type: "UK" },
      { name: "Canadian Hearing Services", url: "https://www.chs.ca", type: "Canada" },
      { name: "European Union of the Deaf", url: "https://www.eud.eu", type: "Europe" },
    ],
    relatedConditions: ["Tinnitus", "Auditory Processing Disorder", "Deafblindness", "Speech Disorder"]
  },
  "visual-impairment": {
    name: "Visual Impairment & Blindness",
    category: "Sensory Impairments",
    prevalence: "2.2 billion people with vision impairment worldwide (WHO)",
    icd10: "H54",
    color: "oklch(0.55 0.15 140)",
    overview: "Visual impairment refers to a loss of vision that cannot be fully corrected with glasses or contact lenses. Blindness is the most severe form. Visual impairment ranges from low vision to total blindness and can be congenital or acquired. With appropriate support, assistive technology, and adaptations, people with visual impairments can lead fully independent and productive lives.",
    symptoms: [
      "Blurred or reduced central vision",
      "Loss of peripheral (side) vision",
      "Difficulty seeing in low light",
      "Sensitivity to light and glare",
      "Double vision",
      "Difficulty reading or recognizing faces",
      "Bumping into objects"
    ],
    causes: [
      "Refractive errors (uncorrected)",
      "Cataracts",
      "Glaucoma",
      "Age-related macular degeneration",
      "Diabetic retinopathy",
      "Congenital conditions (retinopathy of prematurity)",
      "Traumatic eye injury",
      "Retinitis pigmentosa"
    ],
    diagnosis: [
      "Visual acuity testing (Snellen chart)",
      "Visual field testing",
      "Slit-lamp examination",
      "Tonometry (eye pressure)",
      "Optical coherence tomography (OCT)",
      "Electroretinography (ERG)"
    ],
    treatments: [
      "Corrective lenses (glasses, contacts)",
      "Magnification devices",
      "Screen readers and assistive technology",
      "Braille literacy training",
      "Orientation and mobility training",
      "Low vision rehabilitation",
      "Guide dogs",
      "Surgical interventions (cataracts, glaucoma)"
    ],
    resources: [
      { name: "National Federation of the Blind", url: "https://www.nfb.org", type: "USA" },
      { name: "RNIB (UK)", url: "https://www.rnib.org.uk", type: "UK" },
      { name: "CNIB Foundation (Canada)", url: "https://www.cnib.ca", type: "Canada" },
      { name: "European Blind Union", url: "https://www.euroblind.org", type: "Europe" },
    ],
    relatedConditions: ["Deafblindness", "Glaucoma", "Diabetic Retinopathy", "Retinitis Pigmentosa"]
  },
  "intellectual-disability": {
    name: "Intellectual Disability (ID)",
    category: "Neurodevelopmental",
    prevalence: "Affects approximately 1–3% of the global population",
    icd10: "F70–F79",
    color: "oklch(0.48 0.12 192)",
    overview: "Intellectual disability is characterized by significant limitations in both intellectual functioning (reasoning, learning, problem solving) and adaptive behavior (everyday social and practical skills), originating before age 18. ID ranges from mild to profound. People with intellectual disabilities can live meaningful, fulfilling lives with appropriate support and inclusion.",
    symptoms: [
      "Below-average intellectual functioning (IQ typically below 70)",
      "Delays in reaching developmental milestones",
      "Difficulty with reasoning and problem-solving",
      "Challenges with communication",
      "Difficulty with self-care and daily living skills",
      "Social skill challenges",
      "Memory difficulties",
      "Difficulty understanding consequences"
    ],
    causes: [
      "Genetic conditions (Down syndrome, Fragile X)",
      "Prenatal infections or substance exposure",
      "Birth complications (oxygen deprivation)",
      "Traumatic brain injury",
      "Severe malnutrition",
      "Environmental toxins (lead exposure)",
      "Unknown in many cases"
    ],
    diagnosis: [
      "Comprehensive psychological evaluation",
      "IQ testing (Wechsler scales, Stanford-Binet)",
      "Adaptive behavior assessment (Vineland, ABAS)",
      "Medical evaluation to identify underlying causes",
      "Developmental history review",
      "Genetic testing when indicated"
    ],
    treatments: [
      "Early intervention services",
      "Special education and individualized learning plans",
      "Speech-Language Therapy",
      "Occupational Therapy",
      "Behavioral support",
      "Life skills training",
      "Supported employment",
      "Community inclusion programs"
    ],
    resources: [
      { name: "The Arc of the United States", url: "https://www.thearc.org", type: "USA" },
      { name: "Mencap (UK)", url: "https://www.mencap.org.uk", type: "UK" },
      { name: "Inclusion Canada", url: "https://inclusioncanada.ca", type: "Canada" },
      { name: "Inclusion Europe", url: "https://www.inclusion-europe.eu", type: "Europe" },
    ],
    relatedConditions: ["Down Syndrome", "Fragile X Syndrome", "Autism Spectrum Disorder", "Cerebral Palsy"]
  },
  "anxiety": {
    name: "Anxiety Disorder",
    category: "Mental & Behavioral Health",
    prevalence: "Affects 284 million people worldwide (WHO)",
    icd10: "F40–F41",
    color: "oklch(0.55 0.15 10)",
    overview: "Anxiety disorders are the most common mental health conditions, characterized by excessive fear, worry, or nervousness that interferes with daily life. They include generalized anxiety disorder (GAD), social anxiety, panic disorder, specific phobias, and separation anxiety. Anxiety is highly treatable, and most people see significant improvement with appropriate care.",
    symptoms: [
      "Excessive worry or fear",
      "Restlessness or feeling on edge",
      "Fatigue and difficulty concentrating",
      "Muscle tension",
      "Sleep disturbances",
      "Panic attacks (racing heart, shortness of breath)",
      "Avoidance of anxiety-provoking situations",
      "Physical symptoms (headaches, stomach aches)"
    ],
    causes: [
      "Genetic predisposition",
      "Brain chemistry imbalances",
      "Traumatic or stressful life events",
      "Chronic medical conditions",
      "Substance use",
      "Personality factors",
      "Other mental health conditions"
    ],
    diagnosis: [
      "Clinical interview with DSM-5 criteria",
      "Anxiety screening tools (GAD-7, SCARED)",
      "Physical examination to rule out medical causes",
      "Psychological assessment",
      "Evaluation by psychiatrist or psychologist"
    ],
    treatments: [
      "Cognitive Behavioral Therapy (CBT)",
      "Exposure therapy",
      "Acceptance and Commitment Therapy (ACT)",
      "SSRI/SNRI medications",
      "Benzodiazepines (short-term)",
      "Mindfulness and relaxation techniques",
      "Exercise and lifestyle modifications",
      "Support groups"
    ],
    resources: [
      { name: "Anxiety and Depression Association of America", url: "https://adaa.org", type: "USA" },
      { name: "Anxiety UK", url: "https://www.anxietyuk.org.uk", type: "UK" },
      { name: "Anxiety Canada", url: "https://www.anxietycanada.com", type: "Canada" },
      { name: "CAMH (Canada)", url: "https://www.camh.ca", type: "Canada" },
    ],
    relatedConditions: ["Depression", "PTSD", "OCD", "Panic Disorder", "ADHD"]
  },
};

// List of all conditions for the A-Z listing
export const ALL_CONDITIONS = [
  { slug: "autism", name: "Autism Spectrum Disorder", category: "Neurodevelopmental" },
  { slug: "adhd", name: "ADHD", category: "Neurodevelopmental" },
  { slug: "down-syndrome", name: "Down Syndrome", category: "Genetic & Chromosomal" },
  { slug: "cerebral-palsy", name: "Cerebral Palsy", category: "Neurological & Physical" },
  { slug: "hearing-loss", name: "Hearing Loss & Deafness", category: "Sensory Impairments" },
  { slug: "visual-impairment", name: "Visual Impairment & Blindness", category: "Sensory Impairments" },
  { slug: "intellectual-disability", name: "Intellectual Disability", category: "Neurodevelopmental" },
  { slug: "anxiety", name: "Anxiety Disorder", category: "Mental & Behavioral Health" },
];

export default function ConditionDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";
  const condition = CONDITIONS[slug];

  if (!condition) {
    return (
      <PageLayout title="Condition Not Found" subtitle="We couldn't find that condition." heroColor="oklch(0.22 0.06 240)">
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <Brain className="h-16 w-16 text-gray-200 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Condition page coming soon
          </h2>
          <p className="text-gray-600 mb-6">We're building out detailed pages for all 111+ conditions. Check back soon.</p>
          <Link href="/conditions" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
            <ArrowLeft className="h-4 w-4" /> Back to All Conditions
          </Link>
        </div>
      </PageLayout>
    );
  }

  // Find related listings from the directory
  const relatedListings = listings.filter(l =>
    l.conditions.some(c =>
      c.toLowerCase().includes(slug.replace("-", " ")) ||
      condition.name.toLowerCase().includes(c.toLowerCase().split(" ")[0])
    )
  ).slice(0, 6);

  return (
    <PageLayout
      title={condition.name}
      subtitle={`${condition.category} · ICD-10: ${condition.icd10} · ${condition.prevalence}`}
      heroColor={condition.color}
      badge={condition.category}
      breadcrumb={[
        { label: "Conditions", href: "/conditions" },
        { label: condition.name, href: `/conditions/${slug}` }
      ]}
    >
      {/* JSON-LD structured data for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalCondition",
        "name": condition.name,
        "code": { "@type": "MedicalCode", "code": condition.icd10, "codingSystem": "ICD-10" },
        "description": condition.overview,
        "signOrSymptom": condition.symptoms.map(s => ({ "@type": "MedicalSymptom", "name": s })),
        "possibleTreatment": condition.treatments.map(t => ({ "@type": "MedicalTherapy", "name": t })),
      })}} />

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <BookOpen className="h-5 w-5" style={{ color: condition.color }} />
                Overview
              </h2>
              <p className="text-gray-700 leading-relaxed text-base">{condition.overview}</p>
            </section>

            {/* Symptoms */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <AlertCircle className="h-5 w-5" style={{ color: condition.color }} />
                Signs & Symptoms
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {condition.symptoms.map(s => (
                  <div key={s} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: condition.color }} />
                    {s}
                  </div>
                ))}
              </div>
            </section>

            {/* Causes */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <Brain className="h-5 w-5" style={{ color: condition.color }} />
                Causes & Risk Factors
              </h2>
              <ul className="space-y-2">
                {condition.causes.map(c => (
                  <li key={c} className="flex items-start gap-2 text-sm text-gray-700">
                    <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-400" />
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            {/* Diagnosis */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <Stethoscope className="h-5 w-5" style={{ color: condition.color }} />
                Diagnosis
              </h2>
              <ul className="space-y-2">
                {condition.diagnosis.map(d => (
                  <li key={d} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: condition.color }} />
                    {d}
                  </li>
                ))}
              </ul>
            </section>

            {/* Treatments */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <Heart className="h-5 w-5" style={{ color: condition.color }} />
                Treatment & Support
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {condition.treatments.map(t => (
                  <div key={t} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: condition.color }} />
                    {t}
                  </div>
                ))}
              </div>
            </section>

            {/* Related conditions */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Related Conditions
              </h2>
              <div className="flex flex-wrap gap-2">
                {condition.relatedConditions.map(rc => {
                  const relSlug = rc.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                  return (
                    <Link
                      key={rc}
                      href={`/conditions/${relSlug}`}
                      className="px-3 py-1.5 rounded-full text-sm border border-gray-200 text-gray-700 hover:border-teal-300 hover:text-teal-700 transition-colors"
                    >
                      {rc}
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick facts */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Quick Facts</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-500 block">Prevalence</span>
                  <span className="font-semibold text-gray-900">{condition.prevalence}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Category</span>
                  <span className="font-semibold text-gray-900">{condition.category}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">ICD-10 Code</span>
                  <span className="font-mono font-semibold text-gray-900">{condition.icd10}</span>
                </div>
              </div>
            </div>

            {/* Crisis support */}
            <div className="rounded-2xl p-5" style={{ backgroundColor: "oklch(0.97 0.02 10)" }}>
              <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <Phone className="h-4 w-4 text-red-500" />
                Crisis Support
              </h3>
              <p className="text-sm text-gray-600 mb-3">If you or someone you know is in crisis, please reach out immediately.</p>
              <a href="tel:988" className="block w-full text-center py-2.5 rounded-xl text-white font-bold text-sm" style={{ backgroundColor: "oklch(0.55 0.20 25)" }}>
                Call 988 (USA)
              </a>
              <Link href="/crisis" className="block w-full text-center py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold text-sm mt-2 hover:bg-gray-50 transition-colors">
                All Crisis Lines →
              </Link>
            </div>

            {/* International resources */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Globe className="h-4 w-4" style={{ color: condition.color }} />
                Key Resources
              </h3>
              <div className="space-y-3">
                {condition.resources.map(r => (
                  <a
                    key={r.name}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-gray-900 group-hover:text-teal-700 transition-colors">{r.name}</div>
                      <div className="text-xs text-gray-400">{r.type}</div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 text-gray-300 group-hover:text-teal-500 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Find professionals */}
            {relatedListings.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="h-4 w-4" style={{ color: condition.color }} />
                  Organizations That Help
                </h3>
                <div className="space-y-3">
                  {relatedListings.slice(0, 4).map(l => (
                    <div key={l.id} className="text-sm">
                      <div className="font-semibold text-gray-900 flex items-center gap-1">
                        {l.region === "usa" ? "🇺🇸" : l.region === "canada" ? "🇨🇦" : l.region === "uk" ? "🇬🇧" : "🇪🇺"}
                        {l.name}
                        {l.verified && <Shield className="h-3 w-3 text-teal-500" />}
                      </div>
                      <div className="text-xs text-gray-500">{l.city}, {l.country}</div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/directory"
                  className="mt-4 flex items-center gap-1 text-sm font-semibold"
                  style={{ color: condition.color }}
                >
                  View all in directory <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
