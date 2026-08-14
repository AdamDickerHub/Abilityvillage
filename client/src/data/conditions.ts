// Ability Village — All 120+ Conditions Data
// Each condition has: slug, name, category, overview, symptoms, diagnosis, treatments, resources, relatedConditions

export interface Condition {
  slug: string;
  name: string;
  category: "neurological" | "developmental" | "physical" | "sensory" | "mental-health" | "genetic" | "learning";
  prevalence: string;
  overview: string;
  symptoms: string[];
  diagnosis: string[];
  treatments: string[];
  resources: { name: string; url: string; region: string }[];
  relatedConditions: string[];
  icdCode?: string;
  alsoKnownAs?: string[];
}
export interface ConditionExtended extends Condition {
  // Hub-quality extended fields (optional — progressively added to top conditions)
  financialBenefits?: {
    title: string;
    description: string;
    region: string;
    link?: string;
  }[];
  schoolRights?: {
    title: string;
    description: string;
  }[];
  therapyGuide?: {
    name: string;
    credential: string;
    description: string;
    whoNeeds: string;
  }[];
  faq?: {
    question: string;
    answer: string;
  }[];
  dailyLiving?: string[];
  earlyIntervention?: string[];
  adultLife?: string[];
}

const conditionCatalog: Condition[] = [
  {
    slug: "autism-spectrum-disorder",
    name: "Autism Spectrum Disorder (ASD)",
    category: "developmental",
    prevalence: "1 in 36 children (CDC, 2023)",
    icdCode: "F84.0",
    alsoKnownAs: ["Autism", "ASD", "Autistic Disorder"],
    overview: "Autism Spectrum Disorder is a complex neurodevelopmental condition characterized by differences in social communication, sensory processing, and behavior. The 'spectrum' reflects the wide range of strengths and challenges experienced by autistic individuals. Autism is not a disease — it is a different way of experiencing the world.",
    symptoms: [
      "Differences in social communication and interaction",
      "Repetitive behaviors or restricted interests",
      "Sensory sensitivities (over- or under-responsive to stimuli)",
      "Preference for routines and predictability",
      "Differences in eye contact and nonverbal communication",
      "Delayed or atypical language development",
      "Intense focus on specific topics or activities",
      "Challenges with transitions and change"
    ],
    diagnosis: [
      "Developmental screening at 18 and 24 months (AAP guidelines)",
      "Comprehensive developmental evaluation by a multidisciplinary team",
      "ADOS-2 (Autism Diagnostic Observation Schedule)",
      "ADI-R (Autism Diagnostic Interview-Revised)",
      "Cognitive and language assessments",
      "Occupational therapy evaluation for sensory processing"
    ],
    treatments: [
      "Applied Behavior Analysis (ABA) therapy",
      "Speech-language therapy",
      "Occupational therapy",
      "Social skills training",
      "Augmentative and Alternative Communication (AAC)",
      "Sensory integration therapy",
      "Special education services (IEP/504 plans)",
      "Family support and parent training"
    ],
    resources: [
      { name: "Autism Speaks", url: "https://www.autismspeaks.org", region: "USA" },
      { name: "Autism Society of America", url: "https://www.autism-society.org", region: "USA" },
      { name: "Autism Ontario", url: "https://www.autismontario.com", region: "Canada" },
      { name: "National Autistic Society", url: "https://www.autism.org.uk", region: "UK" },
      { name: "Autism Europe", url: "https://www.autismeurope.org", region: "Europe" }
    ],
    relatedConditions: ["adhd", "intellectual-disability", "anxiety-disorders", "sensory-processing-disorder"]
  },
  {
    slug: "adhd",
    name: "ADHD / ADD",
    category: "neurological",
    prevalence: "1 in 10 children; 4.4% of adults worldwide",
    icdCode: "F90",
    alsoKnownAs: ["Attention Deficit Hyperactivity Disorder", "ADD", "Attention Deficit Disorder"],
    overview: "ADHD is a neurodevelopmental condition affecting attention, impulse control, and activity levels. It presents in three types: predominantly inattentive, predominantly hyperactive-impulsive, and combined. ADHD is one of the most common neurodevelopmental conditions and affects people across all ages, genders, and backgrounds.",
    symptoms: [
      "Difficulty sustaining attention on tasks",
      "Easily distracted by external stimuli",
      "Forgetfulness in daily activities",
      "Hyperactivity and restlessness",
      "Impulsive decision-making",
      "Difficulty organizing tasks and activities",
      "Frequently losing items",
      "Talking excessively or interrupting others"
    ],
    diagnosis: [
      "Clinical interview with DSM-5 criteria",
      "Behavior rating scales (Conners, Vanderbilt, BASC)",
      "Neuropsychological testing",
      "Rule out other conditions (anxiety, learning disabilities)",
      "Teacher and parent questionnaires",
      "Continuous Performance Tests (CPT)"
    ],
    treatments: [
      "Behavioral therapy and parent training",
      "Stimulant medications (methylphenidate, amphetamines)",
      "Non-stimulant medications (atomoxetine, guanfacine)",
      "Cognitive Behavioral Therapy (CBT)",
      "Educational accommodations (IEP/504 plans)",
      "Executive function coaching",
      "Mindfulness and self-regulation strategies",
      "Organizational skills training"
    ],
    resources: [
      { name: "CHADD", url: "https://www.chadd.org", region: "USA" },
      { name: "CADDAC", url: "https://www.caddac.ca", region: "Canada" },
      { name: "ADHD Foundation UK", url: "https://www.adhdfoundation.org.uk", region: "UK" },
      { name: "ADHD Europe", url: "https://www.adhdeurope.eu", region: "Europe" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "learning-disabilities", "anxiety-disorders", "dyslexia"]
  },
  {
    slug: "down-syndrome",
    name: "Down Syndrome",
    category: "genetic",
    prevalence: "1 in 700 live births",
    icdCode: "Q90",
    alsoKnownAs: ["Trisomy 21", "Down's Syndrome"],
    overview: "Down syndrome is a chromosomal condition caused by the presence of an extra copy of chromosome 21. It is associated with intellectual disability, characteristic physical features, and increased risk of certain health conditions. People with Down syndrome lead full, meaningful lives and contribute richly to their communities.",
    symptoms: [
      "Intellectual disability (mild to moderate)",
      "Characteristic facial features",
      "Low muscle tone (hypotonia)",
      "Short stature",
      "Congenital heart defects (in ~50% of cases)",
      "Hearing and vision differences",
      "Thyroid conditions",
      "Increased risk of Alzheimer's disease in adulthood"
    ],
    diagnosis: [
      "Prenatal screening (nuchal translucency, cell-free DNA)",
      "Amniocentesis or chorionic villus sampling (CVS)",
      "Karyotype analysis at birth",
      "Clinical examination of physical features"
    ],
    treatments: [
      "Early intervention (speech, OT, PT)",
      "Special education and inclusive schooling",
      "Cardiac monitoring and treatment",
      "Thyroid function monitoring",
      "Hearing and vision care",
      "Speech-language therapy",
      "Transition planning for adulthood",
      "Community inclusion programs"
    ],
    resources: [
      { name: "NDSS", url: "https://www.ndss.org", region: "USA" },
      { name: "Down Syndrome Resource Foundation", url: "https://www.dsrf.org", region: "Canada" },
      { name: "Down's Syndrome Association UK", url: "https://www.downs-syndrome.org.uk", region: "UK" },
      { name: "Down Syndrome International", url: "https://www.ds-int.org", region: "Europe" }
    ],
    relatedConditions: ["intellectual-disability", "congenital-heart-defects", "hearing-loss", "hypothyroidism"]
  },
  {
    slug: "cerebral-palsy",
    name: "Cerebral Palsy",
    category: "neurological",
    prevalence: "1 in 345 children",
    icdCode: "G80",
    alsoKnownAs: ["CP"],
    overview: "Cerebral palsy is a group of permanent movement disorders caused by damage to the developing brain, usually before or during birth. It affects muscle tone, movement, and motor skills. CP is the most common motor disability in childhood. The condition varies widely — some people have mild difficulties while others require significant support.",
    symptoms: [
      "Muscle stiffness (spasticity) or floppiness",
      "Involuntary movements",
      "Difficulty with balance and coordination",
      "Delays in motor milestones",
      "Difficulty walking or abnormal gait",
      "Difficulty with fine motor tasks",
      "Speech and swallowing difficulties",
      "Associated conditions: epilepsy, intellectual disability, vision/hearing impairment"
    ],
    diagnosis: [
      "Clinical examination of motor development",
      "MRI brain scan",
      "Cranial ultrasound (in newborns)",
      "Developmental history and milestone review",
      "Genetic testing to rule out other conditions"
    ],
    treatments: [
      "Physical therapy",
      "Occupational therapy",
      "Speech-language therapy",
      "Orthotic devices (braces, splints)",
      "Medications for spasticity (baclofen, botulinum toxin)",
      "Selective dorsal rhizotomy (SDR) surgery",
      "Assistive technology and AAC",
      "Hippotherapy and aquatic therapy"
    ],
    resources: [
      { name: "United Cerebral Palsy", url: "https://www.ucp.org", region: "USA" },
      { name: "Cerebral Palsy Canada", url: "https://www.cerebralpalsycanada.com", region: "Canada" },
      { name: "Scope UK", url: "https://www.scope.org.uk", region: "UK" },
      { name: "Cerebral Palsy Alliance", url: "https://www.cerebralpalsy.org.au", region: "Europe" }
    ],
    relatedConditions: ["epilepsy", "intellectual-disability", "visual-impairment", "hearing-loss"]
  },
  {
    slug: "intellectual-disability",
    name: "Intellectual Disability",
    category: "developmental",
    prevalence: "1–3% of the global population",
    icdCode: "F70-F79",
    alsoKnownAs: ["Cognitive Disability", "Mental Retardation (outdated)", "Learning Disability (UK)"],
    overview: "Intellectual disability is characterized by significant limitations in both intellectual functioning and adaptive behavior, originating before age 18. It affects reasoning, learning, problem-solving, and daily living skills. Intellectual disability can be caused by genetic conditions, brain injury, or environmental factors, and ranges from mild to profound.",
    symptoms: [
      "Delayed developmental milestones",
      "Difficulty learning new information",
      "Challenges with reasoning and problem-solving",
      "Difficulty with adaptive behaviors (self-care, communication)",
      "Social and communication challenges",
      "Slower processing speed",
      "Difficulty with abstract concepts",
      "Need for support in daily living activities"
    ],
    diagnosis: [
      "IQ testing (score below 70)",
      "Adaptive behavior assessment (Vineland, ABAS)",
      "Developmental history review",
      "Medical evaluation to identify underlying causes",
      "Genetic testing when indicated"
    ],
    treatments: [
      "Special education and individualized learning plans",
      "Speech-language therapy",
      "Occupational therapy",
      "Behavioral support",
      "Life skills training",
      "Supported employment programs",
      "Community inclusion and day programs",
      "Family support and respite care"
    ],
    resources: [
      { name: "The Arc", url: "https://www.thearc.org", region: "USA" },
      { name: "Canadian Association for Community Living", url: "https://www.cacl.ca", region: "Canada" },
      { name: "Mencap", url: "https://www.mencap.org.uk", region: "UK" },
      { name: "Inclusion Europe", url: "https://www.inclusion-europe.eu", region: "Europe" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "down-syndrome", "fragile-x-syndrome", "cerebral-palsy"]
  },
  {
    slug: "dyslexia",
    name: "Dyslexia",
    category: "learning",
    prevalence: "15–20% of the population",
    icdCode: "F81.0",
    alsoKnownAs: ["Reading Disorder", "Specific Reading Disability"],
    overview: "Dyslexia is a learning difference that primarily affects reading and spelling. It is characterized by difficulties with accurate and fluent word recognition and by poor spelling and decoding abilities. Dyslexia is neurobiological in origin and is not related to intelligence. Many people with dyslexia have exceptional strengths in creativity, problem-solving, and big-picture thinking.",
    symptoms: [
      "Difficulty reading accurately and fluently",
      "Poor spelling",
      "Difficulty decoding unfamiliar words",
      "Slow reading speed",
      "Difficulty with phonological awareness",
      "Challenges with written expression",
      "Difficulty remembering sequences",
      "Confusion with similar-looking letters (b/d, p/q)"
    ],
    diagnosis: [
      "Psychoeducational assessment",
      "Reading and phonological processing tests",
      "IQ testing to establish discrepancy",
      "Review of academic history",
      "Screening tools (DAST, WRAT, Woodcock-Johnson)"
    ],
    treatments: [
      "Structured literacy instruction (Orton-Gillingham, Wilson)",
      "Phonics-based reading programs",
      "Educational accommodations (extended time, text-to-speech)",
      "Assistive technology (audiobooks, speech-to-text)",
      "Multisensory learning approaches",
      "One-on-one tutoring",
      "IEP/504 plan support"
    ],
    resources: [
      { name: "International Dyslexia Association", url: "https://dyslexiaida.org", region: "USA" },
      { name: "Learning Disabilities Association of Canada", url: "https://www.ldac-acta.ca", region: "Canada" },
      { name: "British Dyslexia Association", url: "https://www.bdadyslexia.org.uk", region: "UK" },
      { name: "European Dyslexia Association", url: "https://www.eda-info.eu", region: "Europe" }
    ],
    relatedConditions: ["adhd", "dyscalculia", "dysgraphia", "auditory-processing-disorder"]
  },
  {
    slug: "anxiety-disorders",
    name: "Anxiety Disorders",
    category: "mental-health",
    prevalence: "284 million people worldwide",
    icdCode: "F40-F41",
    alsoKnownAs: ["Generalized Anxiety Disorder", "GAD", "Social Anxiety", "Panic Disorder"],
    overview: "Anxiety disorders are the most common mental health conditions, characterized by excessive fear, worry, and related behavioral disturbances. They include generalized anxiety disorder, social anxiety disorder, panic disorder, specific phobias, and separation anxiety. Anxiety disorders are highly treatable, yet only a fraction of those affected receive treatment.",
    symptoms: [
      "Excessive worry about everyday situations",
      "Restlessness or feeling on edge",
      "Fatigue and difficulty concentrating",
      "Muscle tension",
      "Sleep disturbances",
      "Panic attacks (racing heart, shortness of breath)",
      "Avoidance of feared situations",
      "Physical symptoms (headaches, stomach aches)"
    ],
    diagnosis: [
      "Clinical interview using DSM-5 criteria",
      "Anxiety screening tools (GAD-7, SCARED, MASC)",
      "Rule out medical causes (thyroid, cardiac)",
      "Psychological assessment",
      "Functional impairment assessment"
    ],
    treatments: [
      "Cognitive Behavioral Therapy (CBT)",
      "Exposure and Response Prevention (ERP)",
      "Acceptance and Commitment Therapy (ACT)",
      "SSRI/SNRI medications",
      "Mindfulness-based stress reduction",
      "Relaxation techniques",
      "School-based support",
      "Family therapy"
    ],
    resources: [
      { name: "NAMI", url: "https://www.nami.org", region: "USA" },
      { name: "Anxiety Canada", url: "https://www.anxietycanada.com", region: "Canada" },
      { name: "Anxiety UK", url: "https://www.anxietyuk.org.uk", region: "UK" },
      { name: "Mental Health Europe", url: "https://www.mhe-sme.org", region: "Europe" }
    ],
    relatedConditions: ["depression", "ocd", "ptsd", "adhd"]
  },
  {
    slug: "hearing-loss",
    name: "Hearing Loss",
    category: "sensory",
    prevalence: "466 million people worldwide (WHO)",
    icdCode: "H90-H91",
    alsoKnownAs: ["Hearing Impairment", "Deafness", "Hard of Hearing"],
    overview: "Hearing loss refers to a partial or total inability to hear. It can be congenital or acquired, and ranges from mild to profound. Hearing loss affects communication, language development, education, and social participation. Early identification and intervention are critical for optimal outcomes in children.",
    symptoms: [
      "Difficulty understanding speech, especially in noise",
      "Frequently asking others to repeat themselves",
      "Turning up TV or radio volume",
      "Tinnitus (ringing in the ears)",
      "Delayed speech and language development in children",
      "Difficulty hearing high-pitched sounds",
      "Social withdrawal due to communication difficulties",
      "Missing environmental sounds (alarms, doorbells)"
    ],
    diagnosis: [
      "Newborn hearing screening (OAE, ABR)",
      "Pure-tone audiometry",
      "Speech audiometry",
      "Tympanometry",
      "Otoacoustic emissions (OAE) testing",
      "Auditory brainstem response (ABR)"
    ],
    treatments: [
      "Hearing aids",
      "Cochlear implants",
      "Bone-anchored hearing systems",
      "Sign language (ASL, BSL, LSF)",
      "Speech-language therapy",
      "Auditory-verbal therapy",
      "FM systems and assistive listening devices",
      "Captioning and visual communication supports"
    ],
    resources: [
      { name: "National Association of the Deaf", url: "https://www.nad.org", region: "USA" },
      { name: "Canadian Hearing Services", url: "https://www.chs.ca", region: "Canada" },
      { name: "RNID (Action on Hearing Loss)", url: "https://www.rnid.org.uk", region: "UK" },
      { name: "EFHOH", url: "https://www.efhoh.org", region: "Europe" }
    ],
    relatedConditions: ["visual-impairment", "deafblindness", "auditory-processing-disorder", "tinnitus"]
  },
  {
    slug: "visual-impairment",
    name: "Visual Impairment",
    category: "sensory",
    prevalence: "2.2 billion people with vision impairment worldwide (WHO)",
    icdCode: "H54",
    alsoKnownAs: ["Vision Loss", "Blindness", "Low Vision"],
    overview: "Visual impairment refers to a decreased ability to see that cannot be corrected with glasses or contact lenses. It ranges from low vision to total blindness. Visual impairment can be present from birth or acquired later in life. Early intervention and appropriate supports enable people with visual impairment to lead full, independent lives.",
    symptoms: [
      "Blurred or reduced vision",
      "Difficulty reading or recognizing faces",
      "Sensitivity to light",
      "Poor depth perception",
      "Loss of peripheral or central vision",
      "Difficulty with color discrimination",
      "Eye pain or discomfort",
      "Frequent squinting or eye rubbing"
    ],
    diagnosis: [
      "Visual acuity testing (Snellen chart)",
      "Visual field testing",
      "Ophthalmological examination",
      "Retinal imaging",
      "Electroretinography (ERG)",
      "Genetic testing for hereditary conditions"
    ],
    treatments: [
      "Optical aids (magnifiers, telescopes)",
      "Braille literacy instruction",
      "Orientation and mobility training",
      "Assistive technology (screen readers, JAWS, NVDA)",
      "Low vision rehabilitation",
      "Guide dog training",
      "Tactile learning materials",
      "Surgical interventions (cataracts, glaucoma)"
    ],
    resources: [
      { name: "American Foundation for the Blind", url: "https://www.afb.org", region: "USA" },
      { name: "CNIB Foundation", url: "https://www.cnib.ca", region: "Canada" },
      { name: "RNIB", url: "https://www.rnib.org.uk", region: "UK" },
      { name: "European Blind Union", url: "https://www.euroblind.org", region: "Europe" }
    ],
    relatedConditions: ["deafblindness", "hearing-loss", "cerebral-palsy", "retinitis-pigmentosa"]
  },
  {
    slug: "epilepsy",
    name: "Epilepsy",
    category: "neurological",
    prevalence: "50 million people worldwide (WHO)",
    icdCode: "G40",
    alsoKnownAs: ["Seizure Disorder"],
    overview: "Epilepsy is a neurological disorder characterized by recurrent, unprovoked seizures. Seizures result from abnormal electrical activity in the brain and can take many forms — from brief lapses in attention to severe convulsions. Epilepsy affects people of all ages and can often be well-controlled with medication.",
    symptoms: [
      "Recurrent seizures (convulsive or non-convulsive)",
      "Temporary confusion or staring spells",
      "Uncontrollable jerking movements",
      "Loss of consciousness",
      "Aura (warning sensations before seizure)",
      "Temporary fear, anxiety, or déjà vu",
      "Stiffening of the body",
      "Post-ictal confusion or fatigue"
    ],
    diagnosis: [
      "EEG (electroencephalogram)",
      "MRI brain scan",
      "CT scan",
      "Blood tests",
      "Neurological examination",
      "Video-EEG monitoring"
    ],
    treatments: [
      "Anti-seizure medications (ASMs)",
      "Ketogenic diet",
      "Vagus nerve stimulation (VNS)",
      "Responsive neurostimulation (RNS)",
      "Epilepsy surgery",
      "Seizure alert devices",
      "Rescue medications (diazepam, midazolam)",
      "Lifestyle modifications (sleep, stress management)"
    ],
    resources: [
      { name: "Epilepsy Foundation", url: "https://www.epilepsy.com", region: "USA" },
      { name: "Epilepsy Canada", url: "https://www.epilepsy.ca", region: "Canada" },
      { name: "Epilepsy Society UK", url: "https://www.epilepsysociety.org.uk", region: "UK" },
      { name: "Epilepsy Alliance Europe", url: "https://www.epilepsyallianceeurope.org", region: "Europe" }
    ],
    relatedConditions: ["cerebral-palsy", "autism-spectrum-disorder", "intellectual-disability", "tuberous-sclerosis"]
  },
  {
    slug: "multiple-sclerosis",
    name: "Multiple Sclerosis",
    category: "neurological",
    prevalence: "2.8 million people worldwide",
    icdCode: "G35",
    alsoKnownAs: ["MS"],
    overview: "Multiple sclerosis is a chronic autoimmune disease of the central nervous system in which the immune system attacks the protective myelin sheath covering nerve fibers. MS causes a wide range of symptoms depending on which nerves are affected and can lead to significant disability over time. There are four types: relapsing-remitting, secondary progressive, primary progressive, and progressive relapsing.",
    symptoms: [
      "Fatigue (most common symptom)",
      "Numbness or tingling",
      "Muscle weakness or spasms",
      "Vision problems (optic neuritis)",
      "Balance and coordination difficulties",
      "Bladder and bowel dysfunction",
      "Cognitive difficulties (memory, concentration)",
      "Pain and heat sensitivity"
    ],
    diagnosis: [
      "MRI brain and spinal cord",
      "Lumbar puncture (cerebrospinal fluid analysis)",
      "Visual evoked potentials",
      "Neurological examination",
      "McDonald criteria for diagnosis"
    ],
    treatments: [
      "Disease-modifying therapies (interferons, glatiramer, natalizumab)",
      "Corticosteroids for relapses",
      "Physical therapy",
      "Occupational therapy",
      "Fatigue management strategies",
      "Bladder management",
      "Cognitive rehabilitation",
      "Symptom management medications"
    ],
    resources: [
      { name: "National MS Society", url: "https://www.nationalmssociety.org", region: "USA" },
      { name: "MS Society of Canada", url: "https://www.mscanada.ca", region: "Canada" },
      { name: "MS Society UK", url: "https://www.mssociety.org.uk", region: "UK" },
      { name: "EFNA", url: "https://www.efna.net", region: "Europe" }
    ],
    relatedConditions: ["neuromyelitis-optica", "lupus", "fibromyalgia"]
  },
  {
    slug: "muscular-dystrophy",
    name: "Muscular Dystrophy",
    category: "genetic",
    prevalence: "1 in 3,500–5,000 males (Duchenne); varies by type",
    icdCode: "G71.0",
    alsoKnownAs: ["MD", "Duchenne Muscular Dystrophy", "Becker Muscular Dystrophy"],
    overview: "Muscular dystrophy is a group of genetic diseases characterized by progressive weakness and degeneration of the skeletal muscles. The most common and severe form is Duchenne muscular dystrophy (DMD), which primarily affects boys. There are over 30 types of muscular dystrophy, each with different ages of onset, severity, and patterns of muscle involvement.",
    symptoms: [
      "Progressive muscle weakness",
      "Difficulty walking, running, or climbing stairs",
      "Frequent falls",
      "Muscle pain and stiffness",
      "Enlarged calf muscles (pseudohypertrophy)",
      "Difficulty swallowing",
      "Respiratory difficulties",
      "Cardiomyopathy"
    ],
    diagnosis: [
      "Genetic testing (mutation analysis)",
      "Creatine kinase (CK) blood test",
      "Muscle biopsy",
      "EMG (electromyography)",
      "Cardiac evaluation (ECG, echocardiogram)"
    ],
    treatments: [
      "Corticosteroids (prednisone, deflazacort)",
      "Gene therapy (exon skipping, eteplirsen)",
      "Physical therapy",
      "Respiratory support (ventilators)",
      "Cardiac medications",
      "Orthopedic interventions",
      "Assistive devices (wheelchairs, braces)",
      "Occupational therapy"
    ],
    resources: [
      { name: "Muscular Dystrophy Association", url: "https://www.mda.org", region: "USA" },
      { name: "Muscular Dystrophy Canada", url: "https://www.muscle.ca", region: "Canada" },
      { name: "Muscular Dystrophy UK", url: "https://www.musculardystrophyuk.org", region: "UK" }
    ],
    relatedConditions: ["spinal-muscular-atrophy", "myotonic-dystrophy", "limb-girdle-muscular-dystrophy"]
  },
  {
    slug: "spina-bifida",
    name: "Spina Bifida",
    category: "physical",
    prevalence: "1,500–2,000 babies born with SB annually in the USA",
    icdCode: "Q05",
    alsoKnownAs: ["Myelomeningocele", "Neural Tube Defect"],
    overview: "Spina bifida is a neural tube defect that occurs when the spine and spinal cord don't form properly during fetal development. It is the most common permanently disabling birth defect in the USA. Spina bifida can affect bladder and bowel function, mobility, and cognition depending on the level and severity of the defect.",
    symptoms: [
      "Visible sac on the back (myelomeningocele)",
      "Partial or complete paralysis of legs",
      "Bladder and bowel dysfunction",
      "Hydrocephalus (fluid on the brain)",
      "Tethered spinal cord",
      "Orthopedic problems (scoliosis, clubfoot)",
      "Learning differences",
      "Latex allergy (common in SB)"
    ],
    diagnosis: [
      "Prenatal ultrasound",
      "Maternal serum AFP (alpha-fetoprotein) test",
      "Amniocentesis",
      "MRI after birth"
    ],
    treatments: [
      "Fetal surgery (prenatal repair)",
      "Postnatal surgical closure",
      "Shunt placement for hydrocephalus",
      "Physical therapy",
      "Occupational therapy",
      "Bladder and bowel management",
      "Orthotic devices",
      "Special education support"
    ],
    resources: [
      { name: "Spina Bifida Association", url: "https://www.spinabifidaassociation.org", region: "USA" },
      { name: "Spina Bifida and Hydrocephalus Association of Canada", url: "https://www.sbhac.ca", region: "Canada" },
      { name: "Shine (Spina Bifida UK)", url: "https://www.shinecharity.org.uk", region: "UK" }
    ],
    relatedConditions: ["hydrocephalus", "tethered-spinal-cord", "scoliosis"]
  },
  {
    slug: "tourette-syndrome",
    name: "Tourette Syndrome",
    category: "neurological",
    prevalence: "1 in 160 school-age children",
    icdCode: "F95.2",
    alsoKnownAs: ["TS", "Tourette's Disorder", "Gilles de la Tourette Syndrome"],
    overview: "Tourette syndrome is a neurological disorder characterized by repetitive, involuntary movements and vocalizations called tics. Tics typically emerge in childhood and often improve in adulthood. TS frequently co-occurs with ADHD and OCD. Contrary to popular belief, only a small minority of people with TS have coprolalia (involuntary swearing).",
    symptoms: [
      "Motor tics (eye blinking, head jerking, shoulder shrugging)",
      "Vocal tics (throat clearing, sniffing, repeating words)",
      "Tics that wax and wane in frequency and severity",
      "Premonitory urge before tics",
      "Tics that worsen with stress or excitement",
      "Co-occurring ADHD (in ~50% of cases)",
      "Co-occurring OCD (in ~40% of cases)",
      "Anxiety and mood difficulties"
    ],
    diagnosis: [
      "Clinical diagnosis based on DSM-5 criteria",
      "History of multiple motor tics and at least one vocal tic",
      "Tics present for more than 1 year",
      "Rule out other medical causes",
      "Neurological examination"
    ],
    treatments: [
      "Comprehensive Behavioral Intervention for Tics (CBIT)",
      "Habit reversal training",
      "Medications (fluphenazine, aripiprazole, clonidine)",
      "Deep brain stimulation (severe cases)",
      "School accommodations",
      "CBT for co-occurring anxiety/OCD",
      "ADHD treatment if co-occurring",
      "Psychoeducation for family and school"
    ],
    resources: [
      { name: "Tourette Association of America", url: "https://www.tourette.org", region: "USA" },
      { name: "Tourette Canada", url: "https://www.tourette.ca", region: "Canada" },
      { name: "Tourettes Action UK", url: "https://www.tourettes-action.org.uk", region: "UK" }
    ],
    relatedConditions: ["adhd", "ocd", "anxiety-disorders", "tic-disorders"]
  },
  {
    slug: "fragile-x-syndrome",
    name: "Fragile X Syndrome",
    category: "genetic",
    prevalence: "1 in 4,000 males; 1 in 8,000 females",
    icdCode: "Q99.2",
    alsoKnownAs: ["FXS", "Martin-Bell Syndrome"],
    overview: "Fragile X syndrome is the most common inherited cause of intellectual disability and the most common known single-gene cause of autism. It is caused by a mutation in the FMR1 gene on the X chromosome. Fragile X affects males more severely than females and is associated with intellectual disability, behavioral challenges, and characteristic physical features.",
    symptoms: [
      "Intellectual disability (mild to severe)",
      "Delayed speech and language",
      "Social anxiety and shyness",
      "Hyperactivity and attention difficulties",
      "Sensory sensitivities",
      "Repetitive behaviors",
      "Characteristic physical features (large ears, long face)",
      "Macroorchidism in post-pubertal males"
    ],
    diagnosis: [
      "DNA test for FMR1 gene mutation (definitive)",
      "Developmental assessment",
      "Genetic counseling for families",
      "Prenatal testing (amniocentesis, CVS)"
    ],
    treatments: [
      "Special education and early intervention",
      "Speech-language therapy",
      "Occupational therapy",
      "Behavioral therapy",
      "Medications for ADHD, anxiety, aggression",
      "Sensory integration therapy",
      "Social skills training",
      "Family support and genetic counseling"
    ],
    resources: [
      { name: "FRAXA Research Foundation", url: "https://www.fraxa.org", region: "USA" },
      { name: "National Fragile X Foundation", url: "https://fragilex.org", region: "USA" },
      { name: "Fragile X Society UK", url: "https://www.fragilex.org.uk", region: "UK" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "intellectual-disability", "adhd", "anxiety-disorders"]
  },
  {
    slug: "rett-syndrome",
    name: "Rett Syndrome",
    category: "genetic",
    prevalence: "1 in 10,000–15,000 females",
    icdCode: "F84.2",
    alsoKnownAs: ["RTT"],
    overview: "Rett syndrome is a rare genetic neurological disorder that occurs almost exclusively in females. It is caused by mutations in the MECP2 gene and leads to severe impairments affecting nearly every aspect of the child's life. After a period of apparently normal development, children with Rett syndrome begin to lose communication and motor skills.",
    symptoms: [
      "Loss of purposeful hand use",
      "Characteristic hand-wringing movements",
      "Loss of speech",
      "Breathing irregularities",
      "Seizures",
      "Scoliosis",
      "Sleep disturbances",
      "Intellectual disability"
    ],
    diagnosis: [
      "Clinical criteria (Hagberg criteria)",
      "MECP2 genetic testing",
      "EEG for seizure evaluation",
      "Developmental history"
    ],
    treatments: [
      "Anticonvulsants for seizures",
      "Physical therapy",
      "Occupational therapy",
      "Speech-language therapy (AAC)",
      "Nutritional support",
      "Scoliosis monitoring and treatment",
      "Cardiac monitoring",
      "Emerging: Trofinetide (FDA-approved 2023)"
    ],
    resources: [
      { name: "Rett Syndrome Research Trust", url: "https://www.rsrt.org", region: "USA" },
      { name: "International Rett Syndrome Foundation", url: "https://www.rettsyndrome.org", region: "USA" },
      { name: "Rett UK", url: "https://www.rettuk.org", region: "UK" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "cerebral-palsy", "epilepsy", "intellectual-disability"]
  },
  {
    slug: "angelman-syndrome",
    name: "Angelman Syndrome",
    category: "genetic",
    prevalence: "1 in 12,000–20,000 people",
    icdCode: "Q93.5",
    alsoKnownAs: ["AS", "Happy Puppet Syndrome (outdated)"],
    overview: "Angelman syndrome is a rare genetic disorder caused by the absence or malfunction of the UBE3A gene on chromosome 15. It is characterized by intellectual disability, speech impairment, movement and balance disorder, and a happy, excitable demeanor. Most children with AS have seizures and many have sleep difficulties.",
    symptoms: [
      "Severe intellectual disability",
      "Little or no speech",
      "Happy, excitable demeanor with frequent smiling/laughing",
      "Seizures (in ~80% of cases)",
      "Movement and balance difficulties (ataxia)",
      "Microcephaly",
      "Sleep disturbances",
      "Fascination with water"
    ],
    diagnosis: [
      "Chromosomal microarray",
      "Methylation analysis of chromosome 15",
      "UBE3A sequencing",
      "Clinical criteria"
    ],
    treatments: [
      "Anticonvulsants for seizures",
      "Physical therapy",
      "Occupational therapy",
      "Speech-language therapy (AAC)",
      "Behavioral therapy",
      "Sleep management",
      "Special education",
      "Emerging: Gene therapy trials"
    ],
    resources: [
      { name: "Angelman Syndrome Foundation", url: "https://www.angelman.org", region: "USA" },
      { name: "FAST (Foundation for Angelman Syndrome Therapeutics)", url: "https://www.cureangelman.org", region: "USA" },
      { name: "Angelman Syndrome Support Education and Research Trust (ASSERT)", url: "https://www.angelmanuk.org", region: "UK" }
    ],
    relatedConditions: ["prader-willi-syndrome", "epilepsy", "autism-spectrum-disorder", "intellectual-disability"]
  },
  {
    slug: "williams-syndrome",
    name: "Williams Syndrome",
    category: "genetic",
    prevalence: "1 in 7,500–10,000 people",
    icdCode: "Q93.82",
    alsoKnownAs: ["Williams-Beuren Syndrome", "WS"],
    overview: "Williams syndrome is a rare genetic condition caused by a deletion of about 26 genes from chromosome 7. It is characterized by intellectual disability, distinctive facial features, cardiovascular disease, and a unique personality profile — people with WS are typically highly social, empathetic, and have a strong affinity for music.",
    symptoms: [
      "Intellectual disability (mild to moderate)",
      "Distinctive facial features (broad forehead, wide mouth)",
      "Cardiovascular disease (supravalvular aortic stenosis)",
      "Hypercalcemia in infancy",
      "Highly social and empathetic personality",
      "Strong musical ability",
      "Anxiety and phobias",
      "Hypersensitivity to sound"
    ],
    diagnosis: [
      "FISH (fluorescence in situ hybridization) for 7q11.23 deletion",
      "Chromosomal microarray",
      "Clinical features assessment",
      "Cardiac evaluation"
    ],
    treatments: [
      "Cardiac monitoring and surgery if needed",
      "Calcium restriction in infancy",
      "Early intervention",
      "Speech-language therapy",
      "Occupational therapy",
      "Behavioral therapy for anxiety",
      "Special education",
      "Music therapy"
    ],
    resources: [
      { name: "Williams Syndrome Association", url: "https://www.williams-syndrome.org", region: "USA" },
      { name: "Williams Syndrome Foundation UK", url: "https://www.williams-syndrome.org.uk", region: "UK" }
    ],
    relatedConditions: ["intellectual-disability", "anxiety-disorders", "adhd", "congenital-heart-defects"]
  },
  {
    slug: "prader-willi-syndrome",
    name: "Prader-Willi Syndrome",
    category: "genetic",
    prevalence: "1 in 10,000–30,000 people",
    icdCode: "Q87.1",
    alsoKnownAs: ["PWS"],
    overview: "Prader-Willi syndrome is a complex genetic disorder caused by the loss of function of genes in chromosome 15q11-q13. It is characterized by hypotonia in infancy, hyperphagia (insatiable hunger) beginning in early childhood, intellectual disability, behavioral problems, and short stature. PWS is the most common genetic cause of life-threatening obesity.",
    symptoms: [
      "Severe hypotonia (low muscle tone) in infancy",
      "Feeding difficulties in infancy",
      "Hyperphagia (insatiable hunger) from early childhood",
      "Obesity if food not controlled",
      "Intellectual disability (mild to moderate)",
      "Short stature",
      "Hypogonadism",
      "Behavioral problems (temper tantrums, stubbornness)"
    ],
    diagnosis: [
      "DNA methylation analysis (most sensitive)",
      "FISH for chromosome 15 deletion",
      "Chromosomal microarray",
      "Clinical criteria"
    ],
    treatments: [
      "Strict food environment management",
      "Growth hormone therapy",
      "Physical therapy",
      "Occupational therapy",
      "Speech-language therapy",
      "Behavioral therapy",
      "Special education",
      "Hormone replacement therapy"
    ],
    resources: [
      { name: "Prader-Willi Syndrome Association USA", url: "https://www.pwsausa.org", region: "USA" },
      { name: "Prader-Willi Syndrome Association UK", url: "https://www.pwsa.co.uk", region: "UK" }
    ],
    relatedConditions: ["angelman-syndrome", "intellectual-disability", "obesity", "hypogonadism"]
  },
  {
    slug: "depression",
    name: "Depression",
    category: "mental-health",
    prevalence: "280 million people worldwide (WHO)",
    icdCode: "F32-F33",
    alsoKnownAs: ["Major Depressive Disorder", "MDD", "Clinical Depression"],
    overview: "Depression is a common and serious mental health condition characterized by persistent sadness, loss of interest, and a range of emotional and physical symptoms. It is different from normal mood fluctuations and is one of the leading causes of disability worldwide. Depression is highly treatable with a combination of therapy and medication.",
    symptoms: [
      "Persistent sadness or empty mood",
      "Loss of interest in previously enjoyed activities",
      "Fatigue and decreased energy",
      "Changes in appetite and weight",
      "Sleep disturbances (insomnia or hypersomnia)",
      "Difficulty concentrating",
      "Feelings of worthlessness or guilt",
      "Thoughts of death or suicide"
    ],
    diagnosis: [
      "Clinical interview using DSM-5 criteria",
      "PHQ-9 screening tool",
      "Rule out medical causes (thyroid, anemia)",
      "Psychological assessment",
      "Functional impairment assessment"
    ],
    treatments: [
      "Cognitive Behavioral Therapy (CBT)",
      "Interpersonal Therapy (IPT)",
      "Antidepressant medications (SSRIs, SNRIs)",
      "Electroconvulsive therapy (ECT) for severe cases",
      "Transcranial magnetic stimulation (TMS)",
      "Mindfulness-based cognitive therapy",
      "Exercise and lifestyle interventions",
      "Support groups"
    ],
    resources: [
      { name: "NAMI", url: "https://www.nami.org", region: "USA" },
      { name: "Canadian Mental Health Association", url: "https://www.cmha.ca", region: "Canada" },
      { name: "Mind UK", url: "https://www.mind.org.uk", region: "UK" },
      { name: "Mental Health Europe", url: "https://www.mhe-sme.org", region: "Europe" }
    ],
    relatedConditions: ["anxiety-disorders", "bipolar-disorder", "ptsd", "adhd"]
  },
  {
    slug: "bipolar-disorder",
    name: "Bipolar Disorder",
    category: "mental-health",
    prevalence: "45 million people worldwide (WHO)",
    icdCode: "F31",
    alsoKnownAs: ["Manic-Depressive Illness", "Bipolar Affective Disorder"],
    overview: "Bipolar disorder is a mental health condition characterized by extreme mood swings that include emotional highs (mania or hypomania) and lows (depression). These mood episodes can affect sleep, energy, activity, judgment, and behavior. Bipolar disorder is a lifelong condition but can be effectively managed with treatment.",
    symptoms: [
      "Manic episodes (elevated mood, decreased need for sleep, grandiosity)",
      "Depressive episodes (sadness, fatigue, hopelessness)",
      "Rapid cycling between mood states",
      "Impulsive behavior during mania",
      "Difficulty at work, school, or in relationships",
      "Psychotic features in severe episodes",
      "Mixed episodes (simultaneous mania and depression)",
      "Irritability and agitation"
    ],
    diagnosis: [
      "Clinical interview using DSM-5 criteria",
      "Mood disorder questionnaire (MDQ)",
      "Rule out medical causes",
      "Longitudinal assessment of mood patterns",
      "Family history evaluation"
    ],
    treatments: [
      "Mood stabilizers (lithium, valproate, lamotrigine)",
      "Atypical antipsychotics",
      "Psychotherapy (CBT, IPSRT)",
      "Psychoeducation",
      "Regular sleep and routine",
      "Substance use treatment if needed",
      "Crisis planning",
      "Support groups"
    ],
    resources: [
      { name: "NAMI", url: "https://www.nami.org", region: "USA" },
      { name: "CAMH", url: "https://www.camh.ca", region: "Canada" },
      { name: "Mind UK", url: "https://www.mind.org.uk", region: "UK" }
    ],
    relatedConditions: ["depression", "anxiety-disorders", "adhd", "schizophrenia"]
  },
  {
    slug: "schizophrenia",
    name: "Schizophrenia",
    category: "mental-health",
    prevalence: "24 million people worldwide (WHO)",
    icdCode: "F20",
    alsoKnownAs: ["Schizophrenic Disorder"],
    overview: "Schizophrenia is a serious mental disorder in which people interpret reality abnormally. It may result in hallucinations, delusions, and extremely disordered thinking and behavior that impairs daily functioning. Schizophrenia requires lifelong treatment, but early intervention and medication can help manage symptoms effectively.",
    symptoms: [
      "Hallucinations (hearing voices, seeing things)",
      "Delusions (false beliefs)",
      "Disorganized thinking and speech",
      "Negative symptoms (flat affect, alogia, avolition)",
      "Cognitive difficulties",
      "Social withdrawal",
      "Difficulty with daily functioning",
      "Lack of insight into illness"
    ],
    diagnosis: [
      "Clinical interview using DSM-5 criteria",
      "Psychiatric evaluation",
      "Rule out medical and substance causes",
      "Neuropsychological testing",
      "Brain imaging (to rule out organic causes)"
    ],
    treatments: [
      "Antipsychotic medications",
      "Cognitive Behavioral Therapy for psychosis (CBTp)",
      "Family therapy and psychoeducation",
      "Supported employment (IPS)",
      "Assertive Community Treatment (ACT)",
      "Social skills training",
      "Substance use treatment",
      "Early intervention programs (FEP)"
    ],
    resources: [
      { name: "NAMI", url: "https://www.nami.org", region: "USA" },
      { name: "Schizophrenia Society of Canada", url: "https://www.schizophrenia.ca", region: "Canada" },
      { name: "Rethink Mental Illness UK", url: "https://www.rethink.org", region: "UK" }
    ],
    relatedConditions: ["bipolar-disorder", "schizoaffective-disorder", "depression", "anxiety-disorders"]
  },
  {
    slug: "ocd",
    name: "OCD (Obsessive-Compulsive Disorder)",
    category: "mental-health",
    prevalence: "1–2% of the population",
    icdCode: "F42",
    alsoKnownAs: ["Obsessive-Compulsive Disorder"],
    overview: "OCD is a mental health disorder characterized by recurring, unwanted thoughts (obsessions) and repetitive behaviors (compulsions) that the person feels driven to perform. OCD can be debilitating and significantly impair quality of life. However, with proper treatment — particularly ERP therapy — most people with OCD can achieve significant symptom reduction.",
    symptoms: [
      "Intrusive, unwanted obsessive thoughts",
      "Compulsive rituals to reduce anxiety",
      "Fear of contamination or germs",
      "Need for symmetry or exactness",
      "Intrusive thoughts about harm",
      "Checking behaviors",
      "Hoarding",
      "Significant time spent on obsessions/compulsions"
    ],
    diagnosis: [
      "Clinical interview using DSM-5 criteria",
      "Y-BOCS (Yale-Brown Obsessive Compulsive Scale)",
      "Differentiate from anxiety disorders, tics",
      "Assessment of functional impairment"
    ],
    treatments: [
      "Exposure and Response Prevention (ERP) — gold standard",
      "Cognitive Behavioral Therapy (CBT)",
      "SSRI medications (fluvoxamine, sertraline, fluoxetine)",
      "Clomipramine",
      "Deep brain stimulation (severe, treatment-resistant)",
      "Acceptance and Commitment Therapy (ACT)",
      "Support groups",
      "Family therapy"
    ],
    resources: [
      { name: "IOCDF (International OCD Foundation)", url: "https://www.iocdf.org", region: "USA" },
      { name: "OCD Canada", url: "https://www.ocdcanada.ca", region: "Canada" },
      { name: "OCD-UK", url: "https://www.ocduk.org", region: "UK" }
    ],
    relatedConditions: ["anxiety-disorders", "tourette-syndrome", "adhd", "body-dysmorphic-disorder"]
  },
  {
    slug: "ptsd",
    name: "PTSD (Post-Traumatic Stress Disorder)",
    category: "mental-health",
    prevalence: "~20% of veterans from recent conflicts; 3.9% lifetime prevalence globally",
    icdCode: "F43.1",
    alsoKnownAs: ["Post-Traumatic Stress Disorder", "Shell Shock (historical)", "Combat Stress", "Combat PTSD", "Military PTSD"],
    overview: "PTSD is a mental health condition triggered by experiencing or witnessing a traumatic event. It is especially prevalent among military veterans — approximately 20% of veterans who served in Operations Iraqi Freedom and Enduring Freedom develop PTSD. It can also develop after natural disasters, accidents, assault, or other traumatic experiences. PTSD is characterized by four clusters of symptoms: intrusive memories, avoidance, negative changes in thinking and mood, and heightened reactivity (hyperarousal). With proper treatment, many people with PTSD experience significant improvement. Veterans with PTSD can receive specialized care through the VA's National Center for PTSD and Vet Centers nationwide. If you are a veteran in crisis, call or text 988 and press 1 to reach the Veterans Crisis Line.",
    symptoms: [
      "Flashbacks — reliving the traumatic event as if it is happening again",
      "Nightmares and disturbing dreams related to the trauma",
      "Severe emotional distress or physical reactions to reminders of the trauma",
      "Intrusive, unwanted memories of the traumatic event",
      "Avoidance of places, people, activities, or thoughts that trigger memories",
      "Negative beliefs about oneself, others, or the world ('I am bad', 'The world is dangerous')",
      "Persistent negative emotions — fear, horror, anger, guilt, or shame",
      "Emotional numbness or feeling detached from others",
      "Loss of interest in activities once enjoyed",
      "Hypervigilance — constantly feeling on guard or 'on edge'",
      "Exaggerated startle response to loud sounds or sudden movements",
      "Difficulty concentrating or sleeping",
      "Irritability, angry outbursts, or aggressive behavior",
      "Self-destructive behavior (reckless driving, substance use)",
      "Dissociation — feeling detached from one's own mind or body"
    ],
    diagnosis: [
      "Clinical interview using DSM-5 criteria (4+ weeks of symptoms causing significant distress)",
      "PCL-5 (PTSD Checklist for DSM-5) — 20-item self-report measure",
      "CAPS-5 (Clinician-Administered PTSD Scale) — gold standard structured interview",
      "Trauma history assessment and timeline",
      "Rule out TBI, depression, substance use disorder, and other conditions",
      "Functional impairment assessment (work, relationships, daily life)",
      "VA Compensation and Pension (C&P) exam for disability rating"
    ],
    treatments: [
      "Cognitive Processing Therapy (CPT) — VA's primary recommended treatment",
      "Prolonged Exposure (PE) therapy — confronting trauma memories in a safe setting",
      "EMDR (Eye Movement Desensitization and Reprocessing)",
      "Trauma-Focused CBT (TF-CBT)",
      "SSRI medications — sertraline (Zoloft) and paroxetine (Paxil) are FDA-approved for PTSD",
      "SNRI medications — venlafaxine (Effexor) is also effective",
      "Prazosin — reduces trauma-related nightmares",
      "VA residential PTSD treatment programs (2–16 weeks)",
      "Vet Center counseling — free, community-based readjustment counseling",
      "Group therapy with fellow veterans",
      "Animal-assisted therapy and service dogs",
      "Mindfulness-Based Stress Reduction (MBSR)",
      "Stellate ganglion block (SGB) — emerging treatment for hyperarousal symptoms"
    ],
    resources: [
      { name: "National Center for PTSD (VA)", url: "https://www.ptsd.va.gov", region: "USA" },
      { name: "Veterans Crisis Line — Call 988, Press 1", url: "https://www.veteranscrisisline.net", region: "USA" },
      { name: "Vet Centers (VA readjustment counseling)", url: "https://www.va.gov/find-locations/?facilityType=vet_center", region: "USA" },
      { name: "Wounded Warrior Project — Warrior Care Network", url: "https://www.woundedwarriorproject.org/programs/warrior-care-network", region: "USA" },
      { name: "PTSD Coach App (free VA app)", url: "https://www.ptsd.va.gov/appvid/mobile/ptsdcoach_app.asp", region: "USA" },
      { name: "CAMH — PTSD Resources", url: "https://www.camh.ca", region: "Canada" },
      { name: "Veterans Affairs Canada — PTSD", url: "https://www.veterans.gc.ca/en/health-and-wellness/mental-health/post-traumatic-stress-disorder", region: "Canada" },
      { name: "PTSD UK", url: "https://www.ptsduk.org", region: "UK" },
      { name: "Open Arms (Australian veterans mental health)", url: "https://www.openarms.gov.au", region: "Australia" }
    ],
    relatedConditions: ["anxiety-disorders", "depression", "substance-use-disorder", "traumatic-brain-injury", "separation-anxiety"]
  },
  {
    slug: "sensory-processing-disorder",
    name: "Sensory Processing Disorder",
    category: "neurological",
    prevalence: "5–16% of school-age children",
    icdCode: "F88",
    alsoKnownAs: ["SPD", "Sensory Integration Dysfunction"],
    overview: "Sensory Processing Disorder is a condition in which the brain has trouble receiving and responding to information that comes in through the senses. People with SPD may be over-sensitive (hypersensitive) or under-sensitive (hyposensitive) to sensory input. SPD frequently co-occurs with autism, ADHD, and other developmental conditions.",
    symptoms: [
      "Over-sensitivity to touch, sound, light, or smell",
      "Under-sensitivity to pain or temperature",
      "Difficulty with clothing textures or tags",
      "Covering ears in noisy environments",
      "Seeking intense sensory input (spinning, crashing)",
      "Poor balance and coordination",
      "Difficulty with transitions",
      "Emotional dysregulation"
    ],
    diagnosis: [
      "Occupational therapy sensory evaluation",
      "Sensory Profile assessment (Dunn)",
      "Developmental history",
      "Observation in natural settings"
    ],
    treatments: [
      "Sensory integration therapy (OT)",
      "Sensory diet (individualized sensory activities)",
      "Environmental modifications",
      "Deep pressure techniques",
      "Weighted blankets and compression garments",
      "Therapeutic listening programs",
      "Parent and teacher education",
      "Collaboration with school team"
    ],
    resources: [
      { name: "STAR Institute for Sensory Processing", url: "https://www.spdstar.org", region: "USA" },
      { name: "Sensory Processing Disorder Foundation", url: "https://www.spdfoundation.net", region: "USA" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "adhd", "dyspraxia", "anxiety-disorders"]
  },
  {
    slug: "dyspraxia",
    name: "Dyspraxia (DCD)",
    category: "neurological",
    prevalence: "5–6% of school-age children",
    icdCode: "F82",
    alsoKnownAs: ["Developmental Coordination Disorder", "DCD", "Motor Learning Difficulty"],
    overview: "Dyspraxia, also known as Developmental Coordination Disorder (DCD), is a condition affecting physical coordination. It causes a child to perform less well than expected in daily activities for their age and affects their ability to plan and process motor tasks. Dyspraxia can also affect speech and language, memory, and perception.",
    symptoms: [
      "Poor balance and coordination",
      "Difficulty with fine motor tasks (writing, buttons)",
      "Clumsiness and frequent falls",
      "Difficulty learning new motor skills",
      "Poor spatial awareness",
      "Difficulty with sports and physical activities",
      "Speech and language difficulties",
      "Challenges with organization and planning"
    ],
    diagnosis: [
      "Movement ABC (Movement Assessment Battery for Children)",
      "DCDQ (Developmental Coordination Disorder Questionnaire)",
      "Occupational therapy assessment",
      "Developmental history"
    ],
    treatments: [
      "Occupational therapy",
      "Physical therapy",
      "Speech-language therapy",
      "Task-specific practice",
      "Cognitive orientation to daily occupational performance (CO-OP)",
      "Assistive technology",
      "Educational accommodations",
      "Motor learning strategies"
    ],
    resources: [
      { name: "Dyspraxia Foundation UK", url: "https://www.dyspraxiafoundation.org.uk", region: "UK" },
      { name: "Dyspraxia/DCD Ireland", url: "https://www.dyspraxia.ie", region: "Europe" }
    ],
    relatedConditions: ["adhd", "dyslexia", "sensory-processing-disorder", "autism-spectrum-disorder"]
  },
  {
    slug: "dyscalculia",
    name: "Dyscalculia",
    category: "learning",
    prevalence: "3–7% of the population",
    icdCode: "F81.2",
    alsoKnownAs: ["Mathematics Disorder", "Number Blindness"],
    overview: "Dyscalculia is a specific learning disability that affects a person's ability to understand numbers and learn math facts. People with dyscalculia have difficulty with number sense, memorizing math facts, and performing math calculations. Like dyslexia, dyscalculia is not related to intelligence.",
    symptoms: [
      "Difficulty understanding number concepts",
      "Trouble memorizing math facts",
      "Difficulty with mental math",
      "Challenges with time and money",
      "Poor number sense",
      "Difficulty with sequencing",
      "Trouble reading maps or following directions",
      "Anxiety around math tasks"
    ],
    diagnosis: [
      "Psychoeducational assessment",
      "Math achievement tests",
      "Number sense assessments",
      "Cognitive processing evaluation"
    ],
    treatments: [
      "Multisensory math instruction",
      "Concrete manipulatives",
      "Visual-spatial strategies",
      "Calculator and assistive technology accommodations",
      "Extended time on tests",
      "Math anxiety interventions",
      "IEP/504 accommodations",
      "Specialized tutoring"
    ],
    resources: [
      { name: "Understood.org", url: "https://www.understood.org", region: "USA" },
      { name: "British Dyslexia Association (covers dyscalculia)", url: "https://www.bdadyslexia.org.uk", region: "UK" }
    ],
    relatedConditions: ["dyslexia", "adhd", "dyspraxia", "learning-disabilities"]
  },
  {
    slug: "dysgraphia",
    name: "Dysgraphia",
    category: "learning",
    prevalence: "5–20% of school-age children",
    icdCode: "F81.8",
    alsoKnownAs: ["Writing Disorder", "Specific Learning Disorder in Written Expression"],
    overview: "Dysgraphia is a learning disability that affects writing abilities. It can manifest as difficulties with spelling, poor handwriting, and trouble putting thoughts on paper. Dysgraphia is a neurological disorder that is often associated with other learning disabilities such as dyslexia and ADHD.",
    symptoms: [
      "Poor or illegible handwriting",
      "Inconsistent spacing between words and letters",
      "Difficulty writing in a straight line",
      "Slow and labored writing",
      "Poor spelling",
      "Difficulty organizing thoughts in writing",
      "Avoiding writing tasks",
      "Fatigue when writing"
    ],
    diagnosis: [
      "Psychoeducational assessment",
      "Writing samples analysis",
      "Fine motor assessment",
      "Occupational therapy evaluation"
    ],
    treatments: [
      "Occupational therapy for fine motor skills",
      "Keyboarding and typing instruction",
      "Speech-to-text technology",
      "Graphic organizers",
      "Modified writing assignments",
      "IEP/504 accommodations",
      "Multisensory writing instruction",
      "Handwriting programs (Handwriting Without Tears)"
    ],
    resources: [
      { name: "Understood.org", url: "https://www.understood.org", region: "USA" },
      { name: "Learning Disabilities Association of America", url: "https://ldaamerica.org", region: "USA" }
    ],
    relatedConditions: ["dyslexia", "adhd", "dyspraxia", "dyscalculia"]
  },
  {
    slug: "auditory-processing-disorder",
    name: "Auditory Processing Disorder",
    category: "sensory",
    prevalence: "2–7% of children",
    icdCode: "H93.25",
    alsoKnownAs: ["APD", "Central Auditory Processing Disorder", "CAPD"],
    overview: "Auditory Processing Disorder is a hearing problem that affects about 5% of school-aged children. Kids with this condition can't process what they hear in the same way other kids do because their ears and brain don't fully coordinate. APD is different from hearing loss — the ears work fine, but the brain has difficulty processing the sounds.",
    symptoms: [
      "Difficulty understanding speech in noisy environments",
      "Asking for repetition frequently",
      "Difficulty following multi-step directions",
      "Poor listening skills",
      "Difficulty with reading and spelling",
      "Difficulty distinguishing similar sounds",
      "Easily distracted by background noise",
      "Delayed language development"
    ],
    diagnosis: [
      "Audiological evaluation (normal hearing thresholds)",
      "Central auditory processing tests (SCAN, MAPA)",
      "Speech-in-noise testing",
      "Dichotic listening tests"
    ],
    treatments: [
      "Auditory training programs",
      "FM systems and sound-field systems",
      "Environmental modifications (preferential seating)",
      "Speech-language therapy",
      "Compensatory strategies",
      "Educational accommodations",
      "Phonological awareness training",
      "Metacognitive strategies"
    ],
    resources: [
      { name: "American Academy of Audiology", url: "https://www.audiology.org", region: "USA" },
      { name: "APD Support UK", url: "https://www.apduk.org", region: "UK" }
    ],
    relatedConditions: ["hearing-loss", "dyslexia", "adhd", "sensory-processing-disorder"]
  },
  {
    slug: "traumatic-brain-injury",
    name: "Traumatic Brain Injury",
    category: "neurological",
    prevalence: "69 million TBI cases annually worldwide",
    icdCode: "S09.9",
    alsoKnownAs: ["TBI", "Head Injury", "Brain Injury", "Concussion (mild TBI)"],
    overview: "Traumatic brain injury occurs when an external force causes brain dysfunction. TBI can range from a mild concussion to a severe injury that results in permanent disability or death. TBI is a major cause of disability and death worldwide, with falls and motor vehicle accidents being the leading causes.",
    symptoms: [
      "Headache and dizziness",
      "Confusion and disorientation",
      "Memory and concentration difficulties",
      "Fatigue",
      "Mood changes and irritability",
      "Sleep disturbances",
      "Sensory sensitivities (light, sound)",
      "Seizures (in moderate-severe TBI)"
    ],
    diagnosis: [
      "CT scan (acute phase)",
      "MRI (subacute and chronic phases)",
      "Neuropsychological assessment",
      "Glasgow Coma Scale (GCS)",
      "Post-Concussion Symptom Scale"
    ],
    treatments: [
      "Rest and gradual return to activity (concussion)",
      "Cognitive rehabilitation",
      "Physical therapy",
      "Occupational therapy",
      "Speech-language therapy",
      "Neuropsychological support",
      "Medications for symptoms",
      "Vocational rehabilitation"
    ],
    resources: [
      { name: "Brain Injury Association of America", url: "https://www.biausa.org", region: "USA" },
      { name: "Brain Injury Canada", url: "https://www.braininjurycanada.ca", region: "Canada" },
      { name: "Headway UK", url: "https://www.headway.org.uk", region: "UK" }
    ],
    relatedConditions: ["ptsd", "depression", "epilepsy", "cognitive-impairment"]
  },
  {
    slug: "spinal-muscular-atrophy",
    name: "Spinal Muscular Atrophy",
    category: "genetic",
    prevalence: "1 in 6,000–10,000 live births",
    icdCode: "G12.0",
    alsoKnownAs: ["SMA", "Werdnig-Hoffmann Disease (Type 1)"],
    overview: "Spinal muscular atrophy is a genetic disease affecting the motor nerve cells in the spinal cord, causing progressive muscle weakness and atrophy. SMA is caused by a mutation in the SMN1 gene. There are four types (I–IV) based on age of onset and severity. Recent gene therapies have dramatically changed outcomes for children with SMA.",
    symptoms: [
      "Progressive muscle weakness",
      "Difficulty breathing and swallowing",
      "Floppy infant syndrome (Type 1)",
      "Difficulty walking (Types 2–3)",
      "Scoliosis",
      "Respiratory complications",
      "Feeding difficulties",
      "Loss of motor milestones"
    ],
    diagnosis: [
      "SMN1 gene deletion testing",
      "Newborn screening (in many countries)",
      "EMG and nerve conduction studies",
      "Muscle biopsy (rarely needed)"
    ],
    treatments: [
      "Nusinersen (Spinraza) — intrathecal injection",
      "Onasemnogene abeparvovec (Zolgensma) — gene therapy",
      "Risdiplam (Evrysdi) — oral medication",
      "Respiratory support (BiPAP, ventilators)",
      "Physical therapy",
      "Occupational therapy",
      "Nutritional support",
      "Orthopedic management"
    ],
    resources: [
      { name: "Cure SMA", url: "https://www.curesma.org", region: "USA" },
      { name: "SMA Canada", url: "https://www.smacanada.ca", region: "Canada" },
      { name: "SMA UK", url: "https://www.smauk.org.uk", region: "UK" }
    ],
    relatedConditions: ["muscular-dystrophy", "cerebral-palsy", "respiratory-conditions"]
  },
  {
    slug: "hydrocephalus",
    name: "Hydrocephalus",
    category: "neurological",
    prevalence: "1 in 500–1,000 births; also acquired",
    icdCode: "G91",
    alsoKnownAs: ["Water on the Brain"],
    overview: "Hydrocephalus is a condition in which excess cerebrospinal fluid (CSF) accumulates in the brain's ventricles, causing increased pressure inside the skull. It can be congenital or acquired. Hydrocephalus is most commonly treated with a shunt that drains excess fluid from the brain.",
    symptoms: [
      "Enlarged head in infants",
      "Bulging fontanelle (soft spot)",
      "Headache",
      "Nausea and vomiting",
      "Vision problems",
      "Cognitive difficulties",
      "Balance and coordination problems",
      "Urinary incontinence (normal pressure hydrocephalus)"
    ],
    diagnosis: [
      "Ultrasound (prenatal and infant)",
      "MRI brain",
      "CT scan",
      "Clinical examination",
      "Intracranial pressure monitoring"
    ],
    treatments: [
      "Ventriculoperitoneal (VP) shunt",
      "Endoscopic third ventriculostomy (ETV)",
      "Shunt revision surgery",
      "Monitoring for shunt complications",
      "Rehabilitation services",
      "Educational support"
    ],
    resources: [
      { name: "Hydrocephalus Association", url: "https://www.hydroassoc.org", region: "USA" },
      { name: "Shine (Spina Bifida & Hydrocephalus UK)", url: "https://www.shinecharity.org.uk", region: "UK" }
    ],
    relatedConditions: ["spina-bifida", "cerebral-palsy", "traumatic-brain-injury"]
  },
  {
    slug: "deafblindness",
    name: "Deafblindness",
    category: "sensory",
    prevalence: "0.2–2% of the population (varies by definition)",
    icdCode: "H91.3",
    alsoKnownAs: ["Dual Sensory Impairment", "Combined Vision and Hearing Loss"],
    overview: "Deafblindness is a combination of sight and hearing impairment that creates unique communication and information access challenges. It is not simply the sum of deafness and blindness — the combination creates a distinct disability that requires specialized support. Usher syndrome is the most common cause of deafblindness.",
    symptoms: [
      "Combined vision and hearing loss",
      "Communication difficulties",
      "Isolation and social challenges",
      "Mobility and orientation difficulties",
      "Dependency on tactile communication",
      "Difficulty accessing information",
      "Behavioral challenges due to sensory deprivation",
      "Varying degrees of each sensory loss"
    ],
    diagnosis: [
      "Audiological evaluation",
      "Ophthalmological evaluation",
      "Functional vision and hearing assessment",
      "Communication assessment"
    ],
    treatments: [
      "Tactile communication (Braille, hand-over-hand signing)",
      "Intervener services",
      "Orientation and mobility training",
      "Assistive technology",
      "Cochlear implants (if appropriate)",
      "Low vision aids",
      "Specialized education",
      "Social and emotional support"
    ],
    resources: [
      { name: "Helen Keller National Center", url: "https://www.helenkeller.org/hknc", region: "USA" },
      { name: "Sense UK", url: "https://www.sense.org.uk", region: "UK" }
    ],
    relatedConditions: ["hearing-loss", "visual-impairment", "usher-syndrome"]
  },
  {
    slug: "learning-disabilities",
    name: "Learning Disabilities",
    category: "learning",
    prevalence: "1 in 5 people have a learning or attention issue",
    icdCode: "F81",
    alsoKnownAs: ["Learning Differences", "Specific Learning Disorders"],
    overview: "Learning disabilities are neurologically-based processing problems that can interfere with learning basic skills such as reading, writing, and math. They can also interfere with higher level skills such as organization, time planning, and abstract reasoning. Learning disabilities are not related to intelligence — many people with LDs are highly intelligent.",
    symptoms: [
      "Difficulty with reading, writing, or math",
      "Poor memory for academic content",
      "Difficulty following directions",
      "Trouble with time management and organization",
      "Inconsistent academic performance",
      "Difficulty with abstract concepts",
      "Frustration and avoidance of academic tasks",
      "Low self-esteem related to school performance"
    ],
    diagnosis: [
      "Psychoeducational assessment",
      "Academic achievement testing",
      "Cognitive processing evaluation",
      "Review of academic history",
      "Exclusion of other causes"
    ],
    treatments: [
      "Specialized instruction (multisensory approaches)",
      "Educational accommodations (IEP/504)",
      "Assistive technology",
      "Tutoring and academic support",
      "Metacognitive strategy instruction",
      "Self-advocacy training",
      "Counseling for emotional impact",
      "Family education and support"
    ],
    resources: [
      { name: "National Center for Learning Disabilities", url: "https://www.ncld.org", region: "USA" },
      { name: "Learning Disabilities Association of Canada", url: "https://www.ldac-acta.ca", region: "Canada" },
      { name: "British Dyslexia Association", url: "https://www.bdadyslexia.org.uk", region: "UK" }
    ],
    relatedConditions: ["dyslexia", "adhd", "dyscalculia", "dysgraphia"]
  },
  {
    slug: "fetal-alcohol-spectrum-disorder",
    name: "Fetal Alcohol Spectrum Disorder",
    category: "developmental",
    prevalence: "1–5% of the population in the USA and Western Europe",
    icdCode: "Q86.0",
    alsoKnownAs: ["FASD", "Fetal Alcohol Syndrome", "FAS"],
    overview: "Fetal Alcohol Spectrum Disorder is a group of conditions that can occur in a person whose mother drank alcohol during pregnancy. FASD is the leading preventable cause of intellectual disability. Effects can include physical, mental, behavioral, and learning disabilities with lifelong implications.",
    symptoms: [
      "Intellectual disability",
      "Learning and memory difficulties",
      "Attention and hyperactivity problems",
      "Poor impulse control",
      "Difficulty with abstract concepts",
      "Characteristic facial features (FAS)",
      "Growth deficiencies",
      "Social and behavioral challenges"
    ],
    diagnosis: [
      "Diagnostic criteria (4-Digit Code, Canadian Guidelines)",
      "Developmental and behavioral assessment",
      "Physical examination",
      "Prenatal alcohol exposure history",
      "Neuropsychological testing"
    ],
    treatments: [
      "Early intervention services",
      "Special education",
      "Behavioral therapy",
      "Parent training and support",
      "Social skills training",
      "Medications for ADHD/behavioral symptoms",
      "Stable, nurturing home environment",
      "Transition planning for adulthood"
    ],
    resources: [
      { name: "FASD United", url: "https://www.fasdunited.org", region: "USA" },
      { name: "Canada FASD Research Network", url: "https://canfasd.ca", region: "Canada" },
      { name: "NOFAS UK", url: "https://www.nofas-uk.org", region: "UK" }
    ],
    relatedConditions: ["adhd", "intellectual-disability", "learning-disabilities", "anxiety-disorders"]
  },
  {
    slug: "selective-mutism",
    name: "Selective Mutism",
    category: "mental-health",
    prevalence: "0.5–1% of children",
    icdCode: "F94.0",
    alsoKnownAs: ["SM", "Elective Mutism (outdated)"],
    overview: "Selective mutism is an anxiety disorder in which a person who is normally capable of speech cannot speak in specific situations or to specific people. It most commonly affects children and is often first noticed when they start school. Selective mutism is not a choice — children with SM are not being defiant or shy; they are experiencing anxiety.",
    symptoms: [
      "Inability to speak in certain social situations",
      "Speaks normally at home but not at school",
      "Appears frozen or expressionless in triggering situations",
      "Uses gestures or nods instead of speaking",
      "Anxiety symptoms in speaking situations",
      "Normal language development",
      "Social withdrawal",
      "Co-occurring anxiety disorders"
    ],
    diagnosis: [
      "Clinical interview (child and parents)",
      "DSM-5 criteria",
      "School and home observations",
      "Rule out communication disorders",
      "Anxiety assessment"
    ],
    treatments: [
      "Behavioral therapy (stimulus fading, shaping)",
      "Cognitive Behavioral Therapy (CBT)",
      "SSRI medications (in some cases)",
      "School-based interventions",
      "Parent and teacher training",
      "Social skills training",
      "Gradual exposure",
      "Play therapy"
    ],
    resources: [
      { name: "Selective Mutism Association", url: "https://www.selectivemutism.org", region: "USA" },
      { name: "SMIRA (Selective Mutism Information & Research Association)", url: "https://www.selectivemutism.org.uk", region: "UK" }
    ],
    relatedConditions: ["anxiety-disorders", "social-anxiety", "adhd", "autism-spectrum-disorder"]
  },
  {
    slug: "nonverbal-learning-disability",
    name: "Nonverbal Learning Disability",
    category: "learning",
    prevalence: "1–3% of the population",
    icdCode: "F81.9",
    alsoKnownAs: ["NLD", "NVLD"],
    overview: "Nonverbal Learning Disability is a neurological syndrome consisting of specific assets and deficits. The assets include early speech and vocabulary development, strong rote memory, and verbal expression. The deficits include visual-spatial organization, motor coordination, and social skills. NLD is often misdiagnosed or confused with Asperger syndrome.",
    symptoms: [
      "Strong verbal skills but weak visual-spatial skills",
      "Difficulty with math (especially geometry)",
      "Poor handwriting",
      "Difficulty reading nonverbal social cues",
      "Challenges with transitions and novel situations",
      "Poor coordination",
      "Literal interpretation of language",
      "Difficulty with abstract concepts"
    ],
    diagnosis: [
      "Neuropsychological assessment",
      "Profile of verbal vs. nonverbal abilities",
      "Academic achievement testing",
      "Social skills assessment"
    ],
    treatments: [
      "Explicit social skills instruction",
      "Occupational therapy",
      "Organizational skills training",
      "Visual-spatial skill building",
      "Educational accommodations",
      "Counseling",
      "Social stories and scripts",
      "Structured routines"
    ],
    resources: [
      { name: "NVLD Project", url: "https://www.nvld.org", region: "USA" },
      { name: "Understood.org", url: "https://www.understood.org", region: "USA" }
    ],
    relatedConditions: ["dyspraxia", "adhd", "autism-spectrum-disorder", "dyscalculia"]
  },
  {
    slug: "reactive-attachment-disorder",
    name: "Reactive Attachment Disorder",
    category: "mental-health",
    prevalence: "Less than 1% of children; higher in foster/institutional care",
    icdCode: "F94.1",
    alsoKnownAs: ["RAD"],
    overview: "Reactive Attachment Disorder is a rare but serious condition in which an infant or young child doesn't establish healthy attachments with parents or caregivers. RAD can develop when a child's basic needs for comfort, affection, and nurturing aren't met, and loving, caring attachments with others are never established.",
    symptoms: [
      "Withdrawn behavior and failure to seek comfort",
      "Difficulty being comforted",
      "Emotional dysregulation",
      "Unexplained sadness or fearfulness",
      "Difficulty with peer relationships",
      "Indiscriminate affection with strangers",
      "Control battles",
      "Lack of remorse or empathy"
    ],
    diagnosis: [
      "Clinical interview with caregivers",
      "DSM-5 criteria",
      "Observation of attachment behaviors",
      "Developmental history",
      "Rule out autism and other conditions"
    ],
    treatments: [
      "Attachment-focused therapy",
      "Trauma-focused CBT",
      "Dyadic developmental psychotherapy",
      "Parent-child interaction therapy (PCIT)",
      "Therapeutic foster care",
      "Family therapy",
      "Trauma-informed parenting training",
      "Stability and predictable routines"
    ],
    resources: [
      { name: "Attachment & Trauma Network", url: "https://www.attachmenttraumanetwork.org", region: "USA" },
      { name: "The Attachment Network UK", url: "https://www.the-attachment-network.org.uk", region: "UK" }
    ],
    relatedConditions: ["ptsd", "anxiety-disorders", "depression", "disinhibited-social-engagement-disorder"]
  },
  {
    slug: "oppositional-defiant-disorder",
    name: "Oppositional Defiant Disorder",
    category: "mental-health",
    prevalence: "1–11% of children",
    icdCode: "F91.3",
    alsoKnownAs: ["ODD"],
    overview: "Oppositional Defiant Disorder is a childhood behavioral disorder characterized by a persistent pattern of angry/irritable mood, argumentative/defiant behavior, or vindictiveness. ODD is one of the most common behavioral disorders in children and frequently co-occurs with ADHD.",
    symptoms: [
      "Frequent temper tantrums",
      "Arguing with adults",
      "Actively defying rules",
      "Deliberately annoying others",
      "Blaming others for mistakes",
      "Easily annoyed or touchy",
      "Angry and resentful",
      "Spiteful or vindictive behavior"
    ],
    diagnosis: [
      "Clinical interview (child and parents)",
      "DSM-5 criteria",
      "Behavior rating scales (CBCL, Conners)",
      "Rule out other conditions (ADHD, mood disorders)",
      "School and home observations"
    ],
    treatments: [
      "Parent management training",
      "Collaborative Problem Solving (CPS)",
      "CBT for child",
      "Family therapy",
      "Social skills training",
      "School-based behavioral interventions",
      "Medications for co-occurring ADHD",
      "Anger management"
    ],
    resources: [
      { name: "CHADD", url: "https://www.chadd.org", region: "USA" },
      { name: "YoungMinds UK", url: "https://www.youngminds.org.uk", region: "UK" }
    ],
    relatedConditions: ["adhd", "conduct-disorder", "anxiety-disorders", "depression"]
  },
  {
    slug: "conduct-disorder",
    name: "Conduct Disorder",
    category: "mental-health",
    prevalence: "2–10% of children",
    icdCode: "F91",
    alsoKnownAs: ["CD"],
    overview: "Conduct Disorder is a serious behavioral and emotional disorder that can occur in children and teens. A child with this disorder may display a pattern of disruptive and violent behavior and have problems following rules. It is important to get treatment early, as conduct disorder can lead to more serious problems in adulthood.",
    symptoms: [
      "Aggressive behavior toward people and animals",
      "Destruction of property",
      "Deceitfulness and theft",
      "Serious rule violations",
      "Lack of empathy",
      "Early sexual behavior",
      "Substance use",
      "School truancy"
    ],
    diagnosis: [
      "Clinical interview",
      "DSM-5 criteria",
      "Behavior rating scales",
      "School and home observations",
      "Rule out other conditions"
    ],
    treatments: [
      "Multisystemic Therapy (MST)",
      "Functional Family Therapy (FFT)",
      "Parent management training",
      "CBT",
      "School-based interventions",
      "Medications for co-occurring conditions",
      "Mentoring programs",
      "Therapeutic foster care"
    ],
    resources: [
      { name: "NAMI", url: "https://www.nami.org", region: "USA" },
      { name: "YoungMinds UK", url: "https://www.youngminds.org.uk", region: "UK" }
    ],
    relatedConditions: ["adhd", "oppositional-defiant-disorder", "substance-use-disorder", "ptsd"]
  },
  {
    slug: "speech-language-disorders",
    name: "Speech and Language Disorders",
    category: "developmental",
    prevalence: "1 in 12 children have a speech or language disorder",
    icdCode: "F80",
    alsoKnownAs: ["Communication Disorders", "Language Delay", "Articulation Disorder"],
    overview: "Speech and language disorders affect the ability to communicate effectively. They include speech sound disorders (articulation, phonology), language disorders (receptive and expressive), fluency disorders (stuttering), and voice disorders. Early intervention is critical for optimal outcomes.",
    symptoms: [
      "Difficulty pronouncing sounds or words",
      "Limited vocabulary for age",
      "Difficulty forming sentences",
      "Problems understanding language",
      "Stuttering or cluttering",
      "Voice problems (hoarseness, nasality)",
      "Difficulty with reading and writing",
      "Social communication difficulties"
    ],
    diagnosis: [
      "Speech-language pathology evaluation",
      "Standardized language tests",
      "Hearing evaluation",
      "Oral motor examination",
      "Developmental history"
    ],
    treatments: [
      "Speech-language therapy",
      "Augmentative and Alternative Communication (AAC)",
      "Fluency therapy (stuttering)",
      "Voice therapy",
      "Parent coaching",
      "School-based speech services",
      "Social communication therapy",
      "Oral motor therapy"
    ],
    resources: [
      { name: "ASHA (American Speech-Language-Hearing Association)", url: "https://www.asha.org", region: "USA" },
      { name: "RCSLT (Royal College of Speech and Language Therapists)", url: "https://www.rcslt.org", region: "UK" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "hearing-loss", "intellectual-disability", "dyslexia"]
  },
  {
    slug: "stuttering",
    name: "Stuttering",
    category: "developmental",
    prevalence: "1% of adults; 5–10% of children",
    icdCode: "F98.5",
    alsoKnownAs: ["Stammering", "Fluency Disorder"],
    overview: "Stuttering is a speech disorder characterized by repetitions, prolongations, or blocks that disrupt the normal flow of speech. It typically begins in childhood and can persist into adulthood. Stuttering can have significant social and emotional impacts. Most children who stutter will recover naturally, but those who persist into adulthood benefit from therapy.",
    symptoms: [
      "Repetitions of sounds, syllables, or words",
      "Prolongations of sounds",
      "Blocks (inability to produce sounds)",
      "Secondary behaviors (eye blinking, head jerking)",
      "Avoidance of words or situations",
      "Anxiety about speaking",
      "Rapid speech rate",
      "Physical tension during speech"
    ],
    diagnosis: [
      "Speech-language pathology evaluation",
      "Stuttering severity instrument (SSI)",
      "Observation of speech in various contexts",
      "Assessment of impact on quality of life"
    ],
    treatments: [
      "Fluency shaping therapy",
      "Stuttering modification therapy",
      "Cognitive Behavioral Therapy (CBT)",
      "Acceptance and Commitment Therapy (ACT)",
      "Electronic fluency devices",
      "Support groups",
      "School accommodations",
      "Parent guidance for young children"
    ],
    resources: [
      { name: "Stuttering Foundation", url: "https://www.stutteringhelp.org", region: "USA" },
      { name: "British Stammering Association", url: "https://www.stamma.org", region: "UK" }
    ],
    relatedConditions: ["speech-language-disorders", "anxiety-disorders", "adhd"]
  },
  {
    slug: "apraxia-of-speech",
    name: "Apraxia of Speech",
    category: "neurological",
    prevalence: "1–2 per 1,000 children (CAS); acquired apraxia varies",
    icdCode: "R47.01",
    alsoKnownAs: ["CAS (Childhood Apraxia of Speech)", "Verbal Dyspraxia", "Acquired Apraxia"],
    overview: "Apraxia of speech is a motor speech disorder in which the messages from the brain to the mouth are disrupted, and the person cannot move their lips or tongue to the right place to say sounds correctly, even though the muscles are not weak. Childhood Apraxia of Speech (CAS) is a neurological childhood speech sound disorder.",
    symptoms: [
      "Inconsistent speech errors",
      "Difficulty sequencing sounds and syllables",
      "Groping movements of the mouth",
      "Better performance on automatic speech than voluntary",
      "Difficulty imitating words",
      "Prosody (rhythm/stress) difficulties",
      "Limited babbling in infants",
      "Frustration with communication"
    ],
    diagnosis: [
      "Speech-language pathology evaluation",
      "Dynamic assessment",
      "Differential diagnosis from dysarthria and phonological disorders",
      "Neurological evaluation if acquired"
    ],
    treatments: [
      "Intensive speech therapy (3–5x/week)",
      "Dynamic Temporal and Tactile Cueing (DTTC)",
      "Nuffield Dyspraxia Programme (NDP3)",
      "Rapid Syllable Transition Treatment (ReST)",
      "AAC as bridge to speech",
      "Parent coaching",
      "School-based speech services"
    ],
    resources: [
      { name: "Apraxia Kids", url: "https://www.apraxia-kids.org", region: "USA" },
      { name: "Nuffield Hearing and Speech Centre", url: "https://www.royalfree.nhs.uk", region: "UK" }
    ],
    relatedConditions: ["speech-language-disorders", "autism-spectrum-disorder", "dyspraxia"]
  },
  {
    slug: "hyperlexia",
    name: "Hyperlexia",
    category: "developmental",
    prevalence: "Estimated 5–10% of autistic children",
    icdCode: "F84.8",
    alsoKnownAs: ["Precocious Reading"],
    overview: "Hyperlexia is characterized by an intense fascination with letters and numbers, an above-average ability to read, and significant difficulty understanding verbal language. It often co-occurs with autism spectrum disorder. Children with hyperlexia may teach themselves to read at a very young age but struggle to comprehend what they read.",
    symptoms: [
      "Precocious ability to read words (often before age 5)",
      "Strong visual memory for letters and numbers",
      "Difficulty understanding spoken language",
      "Echolalia (repeating words/phrases)",
      "Difficulty with social interaction",
      "Intense interest in letters and numbers",
      "Reading comprehension difficulties",
      "Sensory sensitivities"
    ],
    diagnosis: [
      "Speech-language evaluation",
      "Cognitive assessment",
      "Reading and language testing",
      "Autism evaluation if indicated"
    ],
    treatments: [
      "Language-based therapy",
      "Visual supports and written language",
      "Social communication therapy",
      "Reading comprehension strategies",
      "ABA therapy if autism co-occurs",
      "Structured learning environments",
      "Parent education"
    ],
    resources: [
      { name: "Hyperlexia Network", url: "https://www.hyperlexia.net", region: "USA" },
      { name: "Autism Speaks", url: "https://www.autismspeaks.org", region: "USA" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "speech-language-disorders", "intellectual-disability"]
  },
  {
    slug: "pica",
    name: "Pica",
    category: "mental-health",
    prevalence: "10–32% of children ages 1–6; higher in developmental disabilities",
    icdCode: "F50.8",
    alsoKnownAs: ["Pica Disorder"],
    overview: "Pica is an eating disorder characterized by persistent eating of non-food substances that have no nutritional value, such as dirt, clay, chalk, paint, or paper. It is more common in children with developmental disabilities, autism, and intellectual disability. Pica can cause serious medical complications.",
    symptoms: [
      "Eating non-food substances for at least 1 month",
      "Behavior not appropriate for developmental level",
      "Not part of cultural practice",
      "Can cause lead poisoning, intestinal blockages, infections",
      "Often co-occurs with autism or intellectual disability",
      "May be related to nutritional deficiencies (iron, zinc)",
      "Oral motor seeking behavior",
      "Anxiety or stress-related eating"
    ],
    diagnosis: [
      "Clinical interview",
      "DSM-5 criteria",
      "Blood tests (lead, iron, zinc)",
      "Nutritional assessment",
      "Behavioral assessment"
    ],
    treatments: [
      "Behavioral therapy (differential reinforcement)",
      "Nutritional supplementation",
      "Environmental modifications",
      "Sensory integration therapy",
      "Medical treatment for complications",
      "Parent training",
      "Oral motor therapy"
    ],
    resources: [
      { name: "NEDA (National Eating Disorders Association)", url: "https://www.nationaleatingdisorders.org", region: "USA" },
      { name: "Beat Eating Disorders UK", url: "https://www.beateatingdisorders.org.uk", region: "UK" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "intellectual-disability", "adhd", "obsessive-compulsive-disorder"]
  },
  {
    slug: "sleep-disorders",
    name: "Sleep Disorders in Disabilities",
    category: "neurological",
    prevalence: "50–80% of children with developmental disabilities have sleep problems",
    icdCode: "G47",
    alsoKnownAs: ["Insomnia", "Sleep Apnea", "Circadian Rhythm Disorder"],
    overview: "Sleep disorders are significantly more prevalent in individuals with disabilities and special needs. Children with autism, ADHD, Down syndrome, and other conditions frequently experience sleep difficulties that impact daytime functioning, behavior, and quality of life for the whole family.",
    symptoms: [
      "Difficulty falling asleep",
      "Frequent night waking",
      "Early morning waking",
      "Irregular sleep-wake cycles",
      "Snoring and sleep apnea",
      "Daytime sleepiness",
      "Behavioral problems related to sleep deprivation",
      "Bedtime resistance"
    ],
    diagnosis: [
      "Sleep history and diary",
      "Polysomnography (sleep study)",
      "Actigraphy",
      "Behavioral assessment",
      "Medical evaluation"
    ],
    treatments: [
      "Sleep hygiene education",
      "Behavioral sleep interventions",
      "Melatonin supplementation",
      "CPAP for sleep apnea",
      "Weighted blankets",
      "Sensory modifications to sleep environment",
      "Medications (when indicated)",
      "Parent training"
    ],
    resources: [
      { name: "National Sleep Foundation", url: "https://www.sleepfoundation.org", region: "USA" },
      { name: "Sleep Scotland", url: "https://www.sleepscotland.org", region: "UK" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "adhd", "anxiety-disorders", "down-syndrome"]
  },
  {
    slug: "feeding-disorders",
    name: "Feeding and Eating Disorders",
    category: "developmental",
    prevalence: "25–45% of children with developmental disabilities have feeding issues",
    icdCode: "F98.2",
    alsoKnownAs: ["ARFID", "Avoidant/Restrictive Food Intake Disorder", "Pediatric Feeding Disorder"],
    overview: "Feeding disorders in children with disabilities include a range of difficulties with eating and drinking. ARFID (Avoidant/Restrictive Food Intake Disorder) is characterized by limited food variety, texture aversions, and fear of choking or vomiting. Feeding disorders are common in autism, cerebral palsy, and other developmental conditions.",
    symptoms: [
      "Extreme food selectivity (limited variety)",
      "Texture aversions",
      "Gagging or vomiting at mealtimes",
      "Refusal of entire food groups",
      "Nutritional deficiencies",
      "Slow eating or meal refusal",
      "Anxiety around mealtimes",
      "Difficulty with oral motor skills"
    ],
    diagnosis: [
      "Feeding evaluation by SLP and OT",
      "Nutritional assessment",
      "Medical evaluation (GI, allergy)",
      "Behavioral assessment",
      "Oral motor evaluation"
    ],
    treatments: [
      "Sequential Oral Sensory (SOS) approach",
      "Food chaining",
      "Sensory integration therapy",
      "Behavioral feeding therapy",
      "Nutritional counseling",
      "Oral motor therapy",
      "Family mealtime coaching",
      "Medical management of GI issues"
    ],
    resources: [
      { name: "ASHA (feeding resources)", url: "https://www.asha.org", region: "USA" },
      { name: "NOFAS UK (feeding support)", url: "https://www.nofas-uk.org", region: "UK" }
    ],
    relatedConditions: ["autism-spectrum-disorder", "cerebral-palsy", "sensory-processing-disorder", "pica"]
  },
  {
    slug: "enuresis",
    name: "Enuresis (Bedwetting)",
    category: "developmental",
    prevalence: "5–10% of 7-year-olds; higher in developmental disabilities",
    icdCode: "F98.0",
    alsoKnownAs: ["Bedwetting", "Nocturnal Enuresis", "Urinary Incontinence"],
    overview: "Enuresis is the repeated involuntary urination in bed or clothes in children who are at an age when bladder control is expected. It is more common in boys and in children with ADHD, autism, and other developmental conditions. Most children outgrow enuresis, but treatment can help.",
    symptoms: [
      "Repeated bedwetting after age 5",
      "Daytime wetting (diurnal enuresis)",
      "Urgency and frequency",
      "Associated constipation",
      "Family history of enuresis",
      "Emotional distress",
      "Social impact (sleepover avoidance)",
      "Co-occurring ADHD or developmental delay"
    ],
    diagnosis: [
      "Clinical history",
      "Voiding diary",
      "Physical examination",
      "Urinalysis",
      "Ultrasound (if indicated)"
    ],
    treatments: [
      "Enuresis alarm (most effective)",
      "Desmopressin (DDAVP)",
      "Bladder training",
      "Fluid management",
      "Constipation treatment",
      "Motivational strategies",
      "Behavioral interventions",
      "Psychological support if needed"
    ],
    resources: [
      { name: "NAFC (National Association for Continence)", url: "https://www.nafc.org", region: "USA" },
      { name: "ERIC (Education and Resources for Improving Childhood Continence)", url: "https://www.eric.org.uk", region: "UK" }
    ],
    relatedConditions: ["adhd", "autism-spectrum-disorder", "intellectual-disability", "constipation"]
  },
  {
    slug: "encopresis",
    name: "Encopresis",
    category: "developmental",
    prevalence: "1–3% of children",
    icdCode: "F98.1",
    alsoKnownAs: ["Fecal Soiling", "Stool Incontinence"],
    overview: "Encopresis is the repeated passage of feces in inappropriate places by a child who is at least 4 years old. It is usually associated with constipation and overflow soiling. Encopresis can cause significant distress and social difficulties for children and families.",
    symptoms: [
      "Soiling underwear or inappropriate places",
      "Constipation and hard stools",
      "Abdominal pain",
      "Avoidance of toileting",
      "Hiding soiled underwear",
      "Social withdrawal and embarrassment",
      "Associated UTIs in girls",
      "Behavioral problems"
    ],
    diagnosis: [
      "Clinical history",
      "Physical examination",
      "Abdominal X-ray",
      "Behavioral assessment"
    ],
    treatments: [
      "Medical disimpaction",
      "Maintenance laxative therapy",
      "Dietary changes (fiber, fluids)",
      "Scheduled toileting",
      "Behavioral therapy",
      "Biofeedback",
      "Family education",
      "Psychological support"
    ],
    resources: [
      { name: "NASPGHAN", url: "https://www.naspghan.org", region: "USA" },
      { name: "ERIC UK", url: "https://www.eric.org.uk", region: "UK" }
    ],
    relatedConditions: ["adhd", "autism-spectrum-disorder", "enuresis", "anxiety-disorders"]
  },
  {
    slug: "tic-disorders",
    name: "Tic Disorders",
    category: "neurological",
    prevalence: "3–8% of school-age children",
    icdCode: "F95",
    alsoKnownAs: ["Provisional Tic Disorder", "Chronic Motor Tic Disorder", "Chronic Vocal Tic Disorder"],
    overview: "Tic disorders are characterized by sudden, repetitive, nonrhythmic movements or vocalizations. They range from provisional tic disorder (lasting less than 1 year) to chronic tic disorder (lasting more than 1 year) to Tourette syndrome (multiple motor and vocal tics). Tics are common in childhood and often improve with age.",
    symptoms: [
      "Motor tics (blinking, grimacing, head jerking)",
      "Vocal tics (throat clearing, sniffing, grunting)",
      "Tics that wax and wane",
      "Premonitory urge before tics",
      "Tics that worsen with stress",
      "Temporary suppression possible",
      "Co-occurring ADHD or OCD",
      "Social difficulties related to tics"
    ],
    diagnosis: [
      "Clinical diagnosis",
      "DSM-5 criteria",
      "Rule out secondary causes (medications, medical conditions)",
      "Assessment for co-occurring conditions"
    ],
    treatments: [
      "CBIT (Comprehensive Behavioral Intervention for Tics)",
      "Habit reversal training",
      "Medications (alpha-2 agonists, antipsychotics)",
      "School accommodations",
      "Psychoeducation",
      "Support groups",
      "Treatment of co-occurring ADHD/OCD"
    ],
    resources: [
      { name: "Tourette Association of America", url: "https://www.tourette.org", region: "USA" },
      { name: "Tourettes Action UK", url: "https://www.tourettes-action.org.uk", region: "UK" }
    ],
    relatedConditions: ["tourette-syndrome", "adhd", "ocd", "anxiety-disorders"]
  },
  {
    slug: "intellectual-giftedness",
    name: "Twice-Exceptional (2e)",
    category: "learning",
    prevalence: "Estimated 6% of gifted students are twice-exceptional",
    icdCode: "F81.9",
    alsoKnownAs: ["2e", "Twice Exceptional", "Gifted with Learning Disabilities"],
    overview: "Twice-exceptional (2e) refers to students who are intellectually gifted and also have a learning disability, ADHD, autism, or other special need. These students have unique needs that require both gifted education and special education supports. Their gifts can mask their disabilities and vice versa, making identification challenging.",
    symptoms: [
      "High intellectual ability in some areas",
      "Significant challenges in other areas",
      "Uneven academic performance",
      "Frustration and underachievement",
      "Perfectionism and anxiety",
      "Difficulty with organization and executive function",
      "Social and emotional challenges",
      "Intense interests and passions"
    ],
    diagnosis: [
      "Comprehensive psychoeducational assessment",
      "IQ testing (identifying both strengths and weaknesses)",
      "Academic achievement testing",
      "Assessment for specific disabilities (ADHD, LD, autism)"
    ],
    treatments: [
      "Differentiated instruction",
      "Dual exceptionality programming",
      "Strength-based approaches",
      "Accommodations for disabilities",
      "Gifted programming",
      "Social-emotional support",
      "Executive function coaching",
      "Counseling"
    ],
    resources: [
      { name: "2e Newsletter", url: "https://www.2enewsletter.com", region: "USA" },
      { name: "SENG (Supporting Emotional Needs of the Gifted)", url: "https://www.sengifted.org", region: "USA" }
    ],
    relatedConditions: ["adhd", "autism-spectrum-disorder", "dyslexia", "anxiety-disorders"]
  },
  {
    slug: "albinism",
    name: "Albinism",
    category: "genetic",
    prevalence: "1 in 17,000–20,000 people",
    icdCode: "E70.3",
    alsoKnownAs: ["Oculocutaneous Albinism", "OCA"],
    overview: "Albinism is a group of inherited disorders characterized by little or no production of melanin pigment in the skin, hair, and eyes. People with albinism have visual impairment and are at increased risk of skin cancer. Albinism occurs in all racial and ethnic groups throughout the world.",
    symptoms: [
      "Absence or reduction of pigment in skin, hair, eyes",
      "Visual impairment (nystagmus, photophobia)",
      "Strabismus (crossed eyes)",
      "Reduced visual acuity",
      "Increased risk of sunburn and skin cancer",
      "Light-colored or white hair",
      "Light-colored or pale eyes",
      "Sensitivity to bright light"
    ],
    diagnosis: [
      "Clinical examination",
      "Genetic testing",
      "Ophthalmological evaluation",
      "Visual evoked potentials"
    ],
    treatments: [
      "Low vision aids",
      "Sun protection (sunscreen, protective clothing)",
      "Tinted lenses",
      "Regular skin cancer screening",
      "Educational accommodations for visual impairment",
      "Orientation and mobility training",
      "Psychological support for social challenges"
    ],
    resources: [
      { name: "NOAH (National Organization for Albinism and Hypopigmentation)", url: "https://www.albinism.org", region: "USA" },
      { name: "Albinism Fellowship UK", url: "https://www.albinism.org.uk", region: "UK" }
    ],
    relatedConditions: ["visual-impairment", "skin-conditions", "nystagmus"]
  },
  {
    slug: "tuberous-sclerosis",
    name: "Tuberous Sclerosis",
    category: "genetic",
    prevalence: "1 in 6,000 people",
    icdCode: "Q85.1",
    alsoKnownAs: ["TSC", "Tuberous Sclerosis Complex", "Bourneville Disease"],
    overview: "Tuberous sclerosis complex (TSC) is a rare genetic disorder that causes benign tumors to grow in many parts of the body including the brain, eyes, heart, kidney, skin, and lungs. TSC is caused by mutations in the TSC1 or TSC2 genes. Symptoms vary widely from mild to severe.",
    symptoms: [
      "Benign tumors in multiple organs",
      "Seizures (in ~85% of cases)",
      "Intellectual disability (in ~50% of cases)",
      "Autism spectrum features (in ~50% of cases)",
      "Skin lesions (ash-leaf spots, angiofibromas)",
      "Kidney angiomyolipomas",
      "Cardiac rhabdomyomas",
      "Behavioral challenges"
    ],
    diagnosis: [
      "Clinical criteria (major and minor features)",
      "Genetic testing (TSC1/TSC2 mutations)",
      "MRI brain",
      "Renal ultrasound",
      "Cardiac echocardiogram",
      "Ophthalmological evaluation"
    ],
    treatments: [
      "mTOR inhibitors (everolimus, sirolimus)",
      "Anticonvulsants for seizures",
      "Vigabatrin (infantile spasms)",
      "Surgical removal of tumors",
      "Behavioral therapy",
      "Special education",
      "Regular surveillance imaging",
      "Multidisciplinary management"
    ],
    resources: [
      { name: "Tuberous Sclerosis Alliance", url: "https://www.tsalliance.org", region: "USA" },
      { name: "Tuberous Sclerosis Association UK", url: "https://www.tuberous-sclerosis.org", region: "UK" }
    ],
    relatedConditions: ["epilepsy", "autism-spectrum-disorder", "intellectual-disability", "kidney-disease"]
  },
  {
    slug: "neurofibromatosis",
    name: "Neurofibromatosis",
    category: "genetic",
    prevalence: "NF1: 1 in 3,000; NF2: 1 in 25,000",
    icdCode: "Q85.0",
    alsoKnownAs: ["NF1", "NF2", "Von Recklinghausen Disease"],
    overview: "Neurofibromatosis is a genetic disorder that causes tumors to form on nerve tissue. These tumors can develop anywhere in the nervous system, including the brain, spinal cord, and nerves. NF1 is the most common form and is characterized by café-au-lait spots, neurofibromas, and learning disabilities.",
    symptoms: [
      "Café-au-lait spots (flat, light brown skin patches)",
      "Neurofibromas (benign nerve tumors)",
      "Lisch nodules (iris hamartomas)",
      "Learning disabilities and ADHD",
      "Scoliosis",
      "Optic gliomas (vision problems)",
      "Hearing loss (NF2)",
      "Macrocephaly"
    ],
    diagnosis: [
      "Clinical criteria (NIH diagnostic criteria)",
      "Genetic testing",
      "MRI brain and spine",
      "Ophthalmological evaluation",
      "Audiological evaluation (NF2)"
    ],
    treatments: [
      "MEK inhibitors (selumetinib for NF1)",
      "Surgical removal of tumors",
      "Radiation therapy",
      "Monitoring for complications",
      "Educational support for learning disabilities",
      "Physical therapy",
      "Psychological support",
      "Regular surveillance"
    ],
    resources: [
      { name: "Children's Tumor Foundation", url: "https://www.ctf.org", region: "USA" },
      { name: "Nerve Tumours UK", url: "https://www.nervetumours.org.uk", region: "UK" }
    ],
    relatedConditions: ["learning-disabilities", "adhd", "epilepsy", "scoliosis"]
  },
  {
    slug: "phenylketonuria",
    name: "Phenylketonuria (PKU)",
    category: "genetic",
    prevalence: "1 in 10,000–15,000 newborns",
    icdCode: "E70.0",
    alsoKnownAs: ["PKU", "Phenylalanine Hydroxylase Deficiency"],
    overview: "Phenylketonuria (PKU) is an inherited metabolic disorder in which the body cannot properly process phenylalanine, an amino acid found in protein. Without treatment, phenylalanine builds up in the body and causes intellectual disability and other serious health problems. PKU is detected through newborn screening.",
    symptoms: [
      "Intellectual disability (if untreated)",
      "Behavioral problems",
      "Seizures (if untreated)",
      "Musty odor (phenylalanine in urine)",
      "Lighter skin and hair than family members",
      "Eczema",
      "Neurological problems",
      "Psychiatric symptoms in adults"
    ],
    diagnosis: [
      "Newborn screening (heel prick test)",
      "Blood phenylalanine levels",
      "Genetic testing for PAH mutations"
    ],
    treatments: [
      "Phenylalanine-restricted diet (lifelong)",
      "Sapropterin (Kuvan) — for some patients",
      "Pegvaliase (Palynziq) — for adults",
      "Phenylalanine-free medical formula",
      "Regular monitoring of blood levels",
      "Nutritional counseling",
      "Psychological support",
      "Emerging: Gene therapy"
    ],
    resources: [
      { name: "National PKU Alliance", url: "https://www.npkua.org", region: "USA" },
      { name: "National PKU News", url: "https://www.pkunews.org", region: "USA" },
      { name: "NSPKU (National Society for Phenylketonuria)", url: "https://www.nspku.org", region: "UK" }
    ],
    relatedConditions: ["intellectual-disability", "metabolic-disorders", "epilepsy"]
  },
  {
    slug: "galactosemia",
    name: "Galactosemia",
    category: "genetic",
    prevalence: "1 in 30,000–60,000 newborns",
    icdCode: "E74.2",
    alsoKnownAs: ["Classic Galactosemia", "GALT Deficiency"],
    overview: "Galactosemia is a rare inherited metabolic disorder that affects the body's ability to metabolize galactose, a sugar found in milk. Without treatment, galactose accumulates and causes serious health problems. Galactosemia is detected through newborn screening.",
    symptoms: [
      "Jaundice in newborns",
      "Feeding difficulties",
      "Liver disease",
      "Intellectual disability",
      "Speech and language difficulties",
      "Ovarian insufficiency in females",
      "Cataracts",
      "Increased infection risk"
    ],
    diagnosis: [
      "Newborn screening",
      "Red blood cell GALT enzyme activity",
      "Genetic testing",
      "Urine galactose testing"
    ],
    treatments: [
      "Galactose-restricted diet (lifelong)",
      "Calcium and vitamin D supplementation",
      "Hormone replacement therapy (females)",
      "Speech-language therapy",
      "Special education",
      "Regular monitoring",
      "Psychological support"
    ],
    resources: [
      { name: "Galactosemia Foundation", url: "https://www.galactosemia.org", region: "USA" },
      { name: "Climb (Metabolic Diseases UK)", url: "https://www.climb.org.uk", region: "UK" }
    ],
    relatedConditions: ["metabolic-disorders", "intellectual-disability", "liver-disease"]
  },
  {
    slug: "congenital-heart-defects",
    name: "Congenital Heart Defects",
    category: "physical",
    prevalence: "1 in 100 live births",
    icdCode: "Q20-Q26",
    alsoKnownAs: ["CHD", "Congenital Heart Disease", "Heart Defect"],
    overview: "Congenital heart defects are structural problems with the heart present at birth. They are the most common type of birth defect. CHDs range from simple conditions that cause no symptoms to complex problems that cause life-threatening symptoms. Many CHDs require surgery or other procedures.",
    symptoms: [
      "Rapid breathing or shortness of breath",
      "Cyanosis (bluish tint to skin, lips, fingernails)",
      "Fatigue and poor feeding in infants",
      "Poor weight gain",
      "Heart murmur",
      "Swelling in legs, abdomen, or around eyes",
      "Exercise intolerance",
      "Developmental delays (associated conditions)"
    ],
    diagnosis: [
      "Prenatal echocardiogram",
      "Newborn pulse oximetry screening",
      "Echocardiogram",
      "Chest X-ray",
      "ECG",
      "Cardiac catheterization"
    ],
    treatments: [
      "Cardiac surgery",
      "Catheter-based procedures",
      "Medications (diuretics, ACE inhibitors)",
      "Heart transplant (severe cases)",
      "Regular cardiac monitoring",
      "Activity restrictions",
      "Developmental support",
      "Transition to adult cardiology"
    ],
    resources: [
      { name: "American Heart Association (CHD)", url: "https://www.heart.org", region: "USA" },
      { name: "CHD UK", url: "https://www.chd-uk.co.uk", region: "UK" }
    ],
    relatedConditions: ["down-syndrome", "turner-syndrome", "digeorge-syndrome", "williams-syndrome"]
  },
  {
    slug: "scoliosis",
    name: "Scoliosis",
    category: "physical",
    prevalence: "2–3% of the population",
    icdCode: "M41",
    alsoKnownAs: ["Idiopathic Scoliosis", "Spinal Curvature"],
    overview: "Scoliosis is an abnormal lateral curvature of the spine. Most cases are idiopathic (unknown cause), but scoliosis can also be associated with cerebral palsy, muscular dystrophy, spina bifida, and other conditions. Scoliosis is more common in girls and typically develops during the growth spurt before puberty.",
    symptoms: [
      "Uneven shoulders",
      "One shoulder blade more prominent",
      "Uneven waist",
      "One hip higher than the other",
      "Back pain (in adults)",
      "Breathing difficulties (severe curves)",
      "Visible spinal curve",
      "Uneven leg length"
    ],
    diagnosis: [
      "Physical examination (Adam's forward bend test)",
      "X-ray (Cobb angle measurement)",
      "MRI (for atypical curves or neurological symptoms)"
    ],
    treatments: [
      "Observation (mild curves)",
      "Bracing (Cobb angle 25–40°)",
      "Spinal fusion surgery (severe curves)",
      "Physical therapy",
      "Schroth method",
      "SEAS (Scientific Exercise Approach to Scoliosis)",
      "Pain management",
      "Regular monitoring"
    ],
    resources: [
      { name: "Scoliosis Research Society", url: "https://www.srs.org", region: "USA" },
      { name: "Scoliosis Association UK", url: "https://www.sauk.org.uk", region: "UK" }
    ],
    relatedConditions: ["cerebral-palsy", "muscular-dystrophy", "spina-bifida", "marfan-syndrome"]
  },
  {
    slug: "cleft-palate",
    name: "Cleft Lip and Palate",
    category: "physical",
    prevalence: "1 in 700 live births",
    icdCode: "Q35-Q37",
    alsoKnownAs: ["Cleft Lip", "Cleft Palate", "Orofacial Cleft"],
    overview: "Cleft lip and palate are birth defects that occur when a baby's lip or mouth doesn't form properly during pregnancy. They can occur separately or together. Cleft lip and palate can affect eating, speech, hearing, and social development. With proper treatment, most children with cleft lip and palate do very well.",
    symptoms: [
      "Opening in the lip (cleft lip)",
      "Opening in the roof of the mouth (cleft palate)",
      "Feeding difficulties in infancy",
      "Speech problems",
      "Hearing difficulties",
      "Dental problems",
      "Ear infections",
      "Social and emotional challenges"
    ],
    diagnosis: [
      "Prenatal ultrasound",
      "Clinical examination at birth",
      "Associated syndrome evaluation"
    ],
    treatments: [
      "Surgical repair (lip at 3 months, palate at 12 months)",
      "Speech-language therapy",
      "Orthodontic treatment",
      "Ear tubes for hearing",
      "Dental and oral surgery",
      "Psychological support",
      "Multidisciplinary cleft team care",
      "Bone grafting (for cleft palate)"
    ],
    resources: [
      { name: "Cleft Palate Foundation", url: "https://www.cleftline.org", region: "USA" },
      { name: "CLAPA (Cleft Lip and Palate Association)", url: "https://www.clapa.com", region: "UK" }
    ],
    relatedConditions: ["speech-language-disorders", "hearing-loss", "pierre-robin-sequence"]
  },
  {
    slug: "cerebral-visual-impairment",
    name: "Cerebral Visual Impairment",
    category: "neurological",
    prevalence: "Leading cause of visual impairment in children in developed countries",
    icdCode: "H47.6",
    alsoKnownAs: ["CVI", "Cortical Visual Impairment", "Cortical Blindness"],
    overview: "Cerebral Visual Impairment (CVI) is a visual impairment caused by damage to the visual processing areas of the brain rather than the eyes themselves. CVI is the most common cause of visual impairment in children in developed countries and is often associated with cerebral palsy, premature birth, and other neurological conditions.",
    symptoms: [
      "Reduced visual acuity",
      "Difficulty recognizing faces and objects",
      "Visual field deficits",
      "Light gazing",
      "Preference for moving targets",
      "Color preference (often yellow or red)",
      "Visual fatigue",
      "Difficulty with visual complexity"
    ],
    diagnosis: [
      "Ophthalmological evaluation (normal eye exam)",
      "Neurological evaluation",
      "MRI brain",
      "Functional vision assessment",
      "CVI Range assessment (Roman-Lantzy)"
    ],
    treatments: [
      "CVI-specific visual interventions",
      "Environmental modifications",
      "Preferential color use",
      "Reduced visual complexity",
      "Movement to attract attention",
      "Low vision aids",
      "Educational accommodations",
      "Orientation and mobility training"
    ],
    resources: [
      { name: "Perkins School for the Blind (CVI resources)", url: "https://www.perkins.org", region: "USA" },
      { name: "CVI Scotland", url: "https://www.cviscotland.org", region: "UK" }
    ],
    relatedConditions: ["cerebral-palsy", "visual-impairment", "traumatic-brain-injury", "hydrocephalus"]
  },
  {
    slug: "nystagmus",
    name: "Nystagmus",
    category: "sensory",
    prevalence: "1 in 1,000 people",
    icdCode: "H55",
    alsoKnownAs: ["Involuntary Eye Movement"],
    overview: "Nystagmus is a condition characterized by involuntary, repetitive eye movements that can impair vision and depth perception. It can be congenital or acquired. Nystagmus is associated with albinism, visual impairment, and neurological conditions.",
    symptoms: [
      "Involuntary eye movements (horizontal, vertical, or rotary)",
      "Reduced visual acuity",
      "Difficulty with depth perception",
      "Head nodding or tilting",
      "Null point (position where movements are minimal)",
      "Light sensitivity",
      "Dizziness",
      "Balance difficulties"
    ],
    diagnosis: [
      "Ophthalmological examination",
      "Electrooculography",
      "MRI (if acquired)",
      "Genetic testing (if congenital)"
    ],
    treatments: [
      "Corrective lenses",
      "Contact lenses",
      "Surgery (to move null point)",
      "Medications (gabapentin, memantine) for acquired nystagmus",
      "Low vision aids",
      "Educational accommodations",
      "Orientation and mobility training"
    ],
    resources: [
      { name: "American Nystagmus Network", url: "https://www.nystagmus.org", region: "USA" },
      { name: "Nystagmus Network UK", url: "https://www.nystagmusnet.org", region: "UK" }
    ],
    relatedConditions: ["visual-impairment", "albinism", "cerebral-visual-impairment"]
  },
  {
    slug: "tinnitus",
    name: "Tinnitus",
    category: "sensory",
    prevalence: "15% of adults; 10–15% of children",
    icdCode: "H93.1",
    alsoKnownAs: ["Ringing in the Ears"],
    overview: "Tinnitus is the perception of noise or ringing in the ears when no external sound is present. It is a symptom of an underlying condition, such as hearing loss, ear injury, or circulatory system disorder. Tinnitus can be a major source of distress and affect quality of life.",
    symptoms: [
      "Ringing, buzzing, hissing, or roaring in the ears",
      "Phantom sounds that only the person can hear",
      "Sounds that may be constant or intermittent",
      "Sounds in one or both ears",
      "Sleep difficulties",
      "Concentration problems",
      "Anxiety and depression",
      "Hyperacusis (sound sensitivity)"
    ],
    diagnosis: [
      "Audiological evaluation",
      "Medical history",
      "Physical examination",
      "Imaging (MRI, CT) if indicated",
      "Tinnitus Handicap Inventory"
    ],
    treatments: [
      "Sound therapy",
      "Tinnitus Retraining Therapy (TRT)",
      "Cognitive Behavioral Therapy (CBT)",
      "Hearing aids (if hearing loss present)",
      "Masking devices",
      "Medications for associated anxiety/depression",
      "Lifestyle modifications",
      "Support groups"
    ],
    resources: [
      { name: "American Tinnitus Association", url: "https://www.ata.org", region: "USA" },
      { name: "British Tinnitus Association", url: "https://www.tinnitus.org.uk", region: "UK" }
    ],
    relatedConditions: ["hearing-loss", "anxiety-disorders", "depression"]
  }
  ,{
    slug: "chronic-fatigue-syndrome",
    name: "Chronic Fatigue Syndrome (ME/CFS)",
    category: "physical",
    prevalence: "836,000–2.5 million Americans",
    icdCode: "G93.3",
    alsoKnownAs: ["ME/CFS", "Myalgic Encephalomyelitis", "SEID"],
    overview: "ME/CFS is a serious, long-term illness affecting many body systems. Post-exertional malaise (PEM) — worsening of symptoms after physical or mental exertion — is a hallmark feature. It is not caused by psychological factors and requires careful energy management.",
    symptoms: ["Severe fatigue not improved by rest", "Post-exertional malaise (PEM)", "Sleep problems", "Cognitive difficulties ('brain fog')", "Orthostatic intolerance", "Muscle and joint pain", "Headaches", "Sore throat and tender lymph nodes"],
    diagnosis: ["Clinical criteria (IOM 2015)", "Exclusion of other conditions", "Tilt table test (for POTS)", "Neuropsychological assessment", "Sleep study"],
    treatments: ["Pacing and energy management", "Symptom management", "Low-dose naltrexone (emerging)", "Orthostatic intolerance treatment", "Sleep management", "Pain management", "Cognitive support", "Psychological support"],
    resources: [{ name: "Solve ME/CFS Initiative", url: "https://www.solvecfs.org", region: "USA" }, { name: "ME Association UK", url: "https://www.meassociation.org.uk", region: "UK" }],
    relatedConditions: ["fibromyalgia", "ptsd", "depression", "sleep-disorders"]
  },
  {
    slug: "fibromyalgia",
    name: "Fibromyalgia",
    category: "physical",
    prevalence: "2–4% of the population",
    icdCode: "M79.3",
    alsoKnownAs: ["FMS", "Fibromyalgia Syndrome"],
    overview: "Fibromyalgia is a disorder characterized by widespread musculoskeletal pain accompanied by fatigue, sleep, memory, and mood issues. It amplifies painful sensations by affecting how the brain and spinal cord process pain signals.",
    symptoms: ["Widespread musculoskeletal pain", "Fatigue", "Sleep disturbances", "Cognitive difficulties ('fibro fog')", "Headaches", "Irritable bowel syndrome", "Anxiety and depression", "Sensitivity to touch, light, and sound"],
    diagnosis: ["ACR 2010/2016 diagnostic criteria", "Widespread Pain Index (WPI)", "Symptom Severity Scale", "Exclusion of other conditions"],
    treatments: ["Medications (duloxetine, milnacipran, pregabalin)", "Aerobic exercise", "Cognitive Behavioral Therapy (CBT)", "Sleep management", "Stress reduction", "Physical therapy", "Occupational therapy", "Support groups"],
    resources: [{ name: "National Fibromyalgia Association", url: "https://www.fmaware.org", region: "USA" }, { name: "Fibromyalgia Action UK", url: "https://www.fmauk.org", region: "UK" }],
    relatedConditions: ["chronic-fatigue-syndrome", "depression", "anxiety-disorders", "sleep-disorders"]
  },
  {
    slug: "ehlers-danlos-syndrome",
    name: "Ehlers-Danlos Syndrome",
    category: "genetic",
    prevalence: "1 in 5,000 people",
    icdCode: "Q79.6",
    alsoKnownAs: ["EDS", "Hypermobile EDS", "hEDS"],
    overview: "EDS is a group of inherited connective tissue disorders caused by defects in collagen. The most common type is hypermobile EDS, characterized by joint hypermobility, chronic pain, and fatigue. EDS affects multiple body systems and requires multidisciplinary management.",
    symptoms: ["Joint hypermobility and instability", "Chronic pain", "Skin that is soft, stretchy, or fragile", "Easy bruising", "Fatigue", "Orthostatic intolerance (POTS)", "Gastrointestinal problems", "Anxiety and depression"],
    diagnosis: ["Clinical criteria (2017 International Classification)", "Beighton score for hypermobility", "Genetic testing (for specific types)", "Skin biopsy (for classical EDS)"],
    treatments: ["Physical therapy (joint stabilization)", "Occupational therapy", "Pain management", "Orthotic devices", "POTS management", "Psychological support", "Mast cell activation treatment", "Surgical stabilization (severe cases)"],
    resources: [{ name: "Ehlers-Danlos Society", url: "https://www.ehlers-danlos.com", region: "USA" }, { name: "EDS UK", url: "https://www.ehlers-danlos.org", region: "UK" }],
    relatedConditions: ["chronic-fatigue-syndrome", "fibromyalgia", "scoliosis"]
  },
  {
    slug: "marfan-syndrome",
    name: "Marfan Syndrome",
    category: "genetic",
    prevalence: "1 in 5,000 people",
    icdCode: "Q87.4",
    alsoKnownAs: ["MFS"],
    overview: "Marfan syndrome is a genetic disorder affecting connective tissue, caused by FBN1 gene mutations. It affects the heart, blood vessels, bones, joints, and eyes. The most serious complications involve the aorta.",
    symptoms: ["Tall, slender build", "Long arms, legs, fingers, and toes", "Flexible joints", "Curved spine (scoliosis or kyphosis)", "Aortic dilation or dissection", "Mitral valve prolapse", "Lens dislocation (ectopia lentis)", "Flat feet"],
    diagnosis: ["Ghent nosology (clinical criteria)", "FBN1 genetic testing", "Echocardiogram", "Ophthalmological evaluation", "Skeletal assessment"],
    treatments: ["Beta-blockers or losartan (aortic protection)", "Regular cardiac monitoring", "Aortic surgery (when indicated)", "Ophthalmological treatment", "Scoliosis management", "Activity restrictions", "Genetic counseling", "Physical therapy"],
    resources: [{ name: "Marfan Foundation", url: "https://www.marfan.org", region: "USA" }, { name: "Marfan Trust UK", url: "https://www.marfantrust.org", region: "UK" }],
    relatedConditions: ["ehlers-danlos-syndrome", "scoliosis", "congenital-heart-defects", "visual-impairment"]
  },
  {
    slug: "turner-syndrome",
    name: "Turner Syndrome",
    category: "genetic",
    prevalence: "1 in 2,000–2,500 females",
    icdCode: "Q96",
    alsoKnownAs: ["45,X", "Monosomy X"],
    overview: "Turner syndrome is a chromosomal condition in females caused by the complete or partial absence of one X chromosome. It is characterized by short stature, ovarian insufficiency, and various physical features, requiring lifelong medical management.",
    symptoms: ["Short stature", "Ovarian insufficiency and infertility", "Delayed puberty", "Congenital heart defects", "Kidney abnormalities", "Hearing loss", "Learning differences (nonverbal learning disability)", "Lymphedema in newborns"],
    diagnosis: ["Chromosomal karyotype analysis", "Prenatal diagnosis (amniocentesis, CVS)", "Clinical features", "Hormone testing"],
    treatments: ["Growth hormone therapy", "Estrogen replacement therapy", "Cardiac monitoring and surgery if needed", "Fertility treatment (egg donation)", "Educational support", "Psychological support", "Hearing aids if needed", "Regular medical monitoring"],
    resources: [{ name: "Turner Syndrome Society of the US", url: "https://www.turnersyndrome.org", region: "USA" }, { name: "Turner Syndrome Support Society UK", url: "https://www.tss.org.uk", region: "UK" }],
    relatedConditions: ["congenital-heart-defects", "hearing-loss", "learning-disabilities"]
  },
  {
    slug: "klinefelter-syndrome",
    name: "Klinefelter Syndrome",
    category: "genetic",
    prevalence: "1 in 500–1,000 males",
    icdCode: "Q98.0",
    alsoKnownAs: ["47,XXY", "XXY Syndrome"],
    overview: "Klinefelter syndrome is a chromosomal condition in males caused by an extra X chromosome (47,XXY). It affects testicular development and can cause infertility, learning differences, and other features.",
    symptoms: ["Small testes and infertility", "Reduced testosterone", "Tall stature", "Gynecomastia", "Learning and language difficulties", "Social and emotional challenges", "Low muscle tone", "Delayed puberty"],
    diagnosis: ["Chromosomal karyotype", "Hormone testing (testosterone, FSH, LH)", "Prenatal diagnosis", "Clinical features"],
    treatments: ["Testosterone replacement therapy", "Fertility treatment (TESE/ICSI)", "Speech-language therapy", "Educational support", "Occupational therapy", "Psychological support", "Gynecomastia surgery if needed", "Regular monitoring"],
    resources: [{ name: "Klinefelter Syndrome & Associates", url: "https://www.genetic.org", region: "USA" }, { name: "Klinefelter's Syndrome Association UK", url: "https://www.ksa-uk.net", region: "UK" }],
    relatedConditions: ["learning-disabilities", "adhd", "autism-spectrum-disorder"]
  },
  {
    slug: "22q11-deletion-syndrome",
    name: "22q11.2 Deletion Syndrome",
    category: "genetic",
    prevalence: "1 in 4,000 live births",
    icdCode: "Q93.81",
    alsoKnownAs: ["DiGeorge Syndrome", "Velocardiofacial Syndrome", "VCFS"],
    overview: "22q11.2 deletion syndrome is caused by a small deletion of chromosome 22. It affects many body systems and is associated with congenital heart defects, palate abnormalities, immune deficiency, learning disabilities, and psychiatric conditions.",
    symptoms: ["Congenital heart defects", "Cleft palate or velopharyngeal insufficiency", "Immune deficiency (T-cell deficiency)", "Hypocalcemia", "Learning disabilities", "Speech and language difficulties", "Psychiatric conditions (schizophrenia, anxiety, ADHD)", "Characteristic facial features"],
    diagnosis: ["FISH or chromosomal microarray (22q11.2 deletion)", "Prenatal diagnosis", "Clinical features", "Cardiac evaluation", "Immune evaluation"],
    treatments: ["Cardiac surgery", "Calcium supplementation", "Immunoglobulin therapy", "Speech-language therapy", "Special education", "Psychiatric treatment", "Thymus transplant (severe immune deficiency)", "Multidisciplinary management"],
    resources: [{ name: "22q11.2 Society", url: "https://www.22q.org", region: "USA" }, { name: "Max Appeal UK", url: "https://www.maxappeal.org.uk", region: "UK" }],
    relatedConditions: ["congenital-heart-defects", "cleft-palate", "schizophrenia", "intellectual-disability"]
  },
  {
    slug: "noonan-syndrome",
    name: "Noonan Syndrome",
    category: "genetic",
    prevalence: "1 in 1,000–2,500 live births",
    icdCode: "Q87.1",
    alsoKnownAs: ["NS"],
    overview: "Noonan syndrome is a genetic disorder caused by mutations in the RAS/MAPK signaling pathway. It is characterized by distinctive facial features, short stature, congenital heart defects, and learning difficulties.",
    symptoms: ["Distinctive facial features", "Short stature", "Congenital heart defects (pulmonary stenosis most common)", "Bleeding disorders", "Learning difficulties", "Delayed puberty", "Lymphedema", "Cryptorchidism in males"],
    diagnosis: ["Clinical features", "PTPN11 and other RAS/MAPK gene testing", "Cardiac evaluation"],
    treatments: ["Growth hormone therapy", "Cardiac surgery or intervention", "Treatment of bleeding disorders", "Educational support", "Physical therapy", "Psychological support", "Regular monitoring"],
    resources: [{ name: "Noonan Syndrome Association", url: "https://www.noonansyndrome.org", region: "USA" }, { name: "Noonan Syndrome Association UK", url: "https://www.noonansyndrome.org.uk", region: "UK" }],
    relatedConditions: ["congenital-heart-defects", "learning-disabilities"]
  },
  {
    slug: "smith-magenis-syndrome",
    name: "Smith-Magenis Syndrome",
    category: "genetic",
    prevalence: "1 in 15,000–25,000 people",
    icdCode: "Q93.5",
    alsoKnownAs: ["SMS", "17p11.2 Deletion Syndrome"],
    overview: "Smith-Magenis syndrome is caused by a deletion of chromosome 17p11.2 or RAI1 mutations. It is characterized by intellectual disability, sleep disturbances (inverted melatonin rhythm), and behavioral challenges including self-injurious behavior.",
    symptoms: ["Intellectual disability", "Distinctive facial features", "Sleep disturbances (inverted melatonin cycle)", "Self-injurious behaviors", "Behavioral challenges", "Short stature", "Hearing loss", "Reduced sensitivity to pain"],
    diagnosis: ["Chromosomal microarray (17p11.2 deletion)", "RAI1 gene sequencing", "Clinical features"],
    treatments: ["Melatonin (morning) and beta-blockers (evening) for sleep", "Behavioral therapy", "Special education", "Speech-language therapy", "Occupational therapy", "Hearing aids", "Family support and training", "Psychiatric medications if needed"],
    resources: [{ name: "PRISMS (Parents and Researchers Interested in SMS)", url: "https://www.prisms.org", region: "USA" }, { name: "SMS Foundation UK", url: "https://www.smith-magenis.co.uk", region: "UK" }],
    relatedConditions: ["intellectual-disability", "sleep-disorders", "autism-spectrum-disorder", "hearing-loss"]
  },
  {
    slug: "cri-du-chat-syndrome",
    name: "Cri du Chat Syndrome",
    category: "genetic",
    prevalence: "1 in 15,000–50,000 live births",
    icdCode: "Q93.4",
    alsoKnownAs: ["5p- Syndrome", "Cat Cry Syndrome"],
    overview: "Cri du chat syndrome is caused by a deletion of chromosome 5p15. The name comes from the distinctive high-pitched cry of affected infants. It is characterized by intellectual disability, developmental delays, and behavioral challenges.",
    symptoms: ["High-pitched cat-like cry in infancy", "Intellectual disability", "Developmental delays", "Small head (microcephaly)", "Low birth weight", "Behavioral challenges", "Feeding difficulties", "Distinctive facial features"],
    diagnosis: ["Chromosomal microarray (5p deletion)", "FISH", "Clinical features (cat cry)"],
    treatments: ["Early intervention", "Speech-language therapy", "Occupational therapy", "Physical therapy", "Behavioral therapy", "Special education", "Feeding support", "Family support"],
    resources: [{ name: "5p- Society", url: "https://www.fivepminus.org", region: "USA" }, { name: "Cri du Chat Syndrome Support Group UK", url: "https://www.criduchat.org.uk", region: "UK" }],
    relatedConditions: ["intellectual-disability", "speech-language-disorders", "autism-spectrum-disorder"]
  },
  {
    slug: "charge-syndrome",
    name: "CHARGE Syndrome",
    category: "genetic",
    prevalence: "1 in 8,500–10,000 live births",
    icdCode: "Q87.8",
    alsoKnownAs: ["CHARGE Association", "CHD7 Mutation"],
    overview: "CHARGE syndrome is a complex genetic condition caused by CHD7 gene mutations. The acronym stands for Coloboma, Heart defects, Atresia choanae, Retardation of growth, Genital abnormalities, and Ear abnormalities. It is highly variable and affects multiple organ systems.",
    symptoms: ["Coloboma (eye defect)", "Heart defects", "Choanal atresia (blocked nasal passages)", "Growth retardation", "Genital abnormalities", "Ear abnormalities and hearing loss", "Deafblindness", "Feeding difficulties"],
    diagnosis: ["Clinical features (Blake criteria)", "CHD7 genetic testing", "Audiological evaluation", "Ophthalmological evaluation", "Cardiac evaluation"],
    treatments: ["Surgical repair of choanal atresia", "Cardiac surgery", "Hearing aids or cochlear implants", "Vision supports", "Feeding support", "Early intervention", "AAC and communication support", "Multidisciplinary management"],
    resources: [{ name: "CHARGE Syndrome Foundation", url: "https://www.chargesyndrome.org", region: "USA" }, { name: "CHARGE Family Support Group UK", url: "https://www.chargesyndrome.org.uk", region: "UK" }],
    relatedConditions: ["deafblindness", "congenital-heart-defects", "hearing-loss", "visual-impairment"]
  },
  {
    slug: "cornelia-de-lange-syndrome",
    name: "Cornelia de Lange Syndrome",
    category: "genetic",
    prevalence: "1 in 10,000–30,000 live births",
    icdCode: "Q87.1",
    alsoKnownAs: ["CdLS", "Brachmann-de Lange Syndrome"],
    overview: "Cornelia de Lange syndrome is caused by mutations in cohesin complex genes (NIPBL most common). It is characterized by distinctive facial features, intellectual disability, growth retardation, and limb abnormalities.",
    symptoms: ["Distinctive facial features (synophrys, thin lips)", "Intellectual disability", "Growth retardation", "Upper limb abnormalities", "Behavioral challenges (self-injury, aggression)", "Gastrointestinal problems", "Hearing loss", "Congenital heart defects"],
    diagnosis: ["Clinical features", "NIPBL and other cohesin gene testing", "Chromosomal microarray"],
    treatments: ["Early intervention", "Speech-language therapy", "Occupational therapy", "Behavioral therapy", "GI management", "Hearing aids", "Special education", "Family support"],
    resources: [{ name: "CdLS Foundation", url: "https://www.cdlsusa.org", region: "USA" }, { name: "CdLS Foundation UK & Ireland", url: "https://www.cdls.org.uk", region: "UK" }],
    relatedConditions: ["intellectual-disability", "hearing-loss", "congenital-heart-defects", "autism-spectrum-disorder"]
  },
  {
    slug: "kabuki-syndrome",
    name: "Kabuki Syndrome",
    category: "genetic",
    prevalence: "1 in 32,000 live births",
    icdCode: "Q87.0",
    alsoKnownAs: ["Kabuki Make-Up Syndrome", "Niikawa-Kuroki Syndrome"],
    overview: "Kabuki syndrome is a rare genetic disorder caused by mutations in the KMT2D or KDM6A genes. It is characterized by distinctive facial features, intellectual disability, short stature, and various organ abnormalities.",
    symptoms: ["Distinctive facial features", "Intellectual disability (mild to moderate)", "Short stature", "Skeletal abnormalities", "Congenital heart defects", "Hearing loss", "Feeding difficulties in infancy", "Behavioral challenges"],
    diagnosis: ["Clinical features", "KMT2D or KDM6A genetic testing", "Chromosomal microarray"],
    treatments: ["Early intervention", "Speech-language therapy", "Occupational therapy", "Physical therapy", "Special education", "Cardiac management", "Hearing aids", "Growth hormone therapy (some cases)"],
    resources: [{ name: "Kabuki Syndrome Network", url: "https://www.kabukisyndrome.com", region: "USA" }, { name: "Kabuki Support Group UK", url: "https://www.kabukisyndrome.org.uk", region: "UK" }],
    relatedConditions: ["intellectual-disability", "congenital-heart-defects", "hearing-loss"]
  },
  {
    slug: "phelan-mcdermid-syndrome",
    name: "Phelan-McDermid Syndrome",
    category: "genetic",
    prevalence: "1 in 15,000 (estimated)",
    icdCode: "Q93.89",
    alsoKnownAs: ["22q13.3 Deletion Syndrome", "PMS"],
    overview: "Phelan-McDermid syndrome is caused by deletion or mutation of the SHANK3 gene on chromosome 22q13.3. It is characterized by global developmental delay, absent or delayed speech, hypotonia, and autism spectrum features.",
    symptoms: ["Global developmental delay", "Absent or severely delayed speech", "Hypotonia (low muscle tone)", "Autism spectrum features", "Intellectual disability", "Seizures", "Feeding difficulties", "Minor dysmorphic features"],
    diagnosis: ["Chromosomal microarray (22q13.3 deletion)", "SHANK3 sequencing", "Clinical features", "Developmental assessment"],
    treatments: ["Speech-language therapy (AAC)", "Occupational therapy", "Physical therapy", "ABA therapy", "Special education", "Seizure management", "Emerging: IGF-1 trials", "Family support"],
    resources: [{ name: "Phelan-McDermid Syndrome Foundation", url: "https://www.pmsf.org", region: "USA" }, { name: "PMS Foundation UK", url: "https://www.pmsfoundation.org.uk", region: "UK" }],
    relatedConditions: ["autism-spectrum-disorder", "intellectual-disability", "epilepsy", "speech-language-disorders"]
  },
  {
    slug: "retinitis-pigmentosa",
    name: "Retinitis Pigmentosa",
    category: "sensory",
    prevalence: "1 in 4,000 people",
    icdCode: "H35.5",
    alsoKnownAs: ["RP", "Rod-Cone Dystrophy"],
    overview: "Retinitis pigmentosa is a group of rare genetic disorders involving a breakdown and loss of cells in the retina. It is a leading cause of inherited blindness, characterized by night blindness and progressive loss of peripheral vision.",
    symptoms: ["Night blindness (nyctalopia)", "Loss of peripheral vision (tunnel vision)", "Difficulty adapting to changes in light", "Photopsia (flashes of light)", "Loss of central vision (late stage)", "Color vision difficulties", "Photophobia", "Progressive vision loss"],
    diagnosis: ["Electroretinogram (ERG)", "Visual field testing", "Fundus examination", "Optical coherence tomography (OCT)", "Genetic testing"],
    treatments: ["Vitamin A palmitate supplementation", "Voretigene neparvovec (Luxturna) gene therapy (RPE65 mutations)", "Low vision aids", "Orientation and mobility training", "Retinal prosthesis (Argus II)", "UV-blocking sunglasses", "Genetic counseling", "Emerging: Gene and stem cell therapies"],
    resources: [{ name: "Foundation Fighting Blindness", url: "https://www.fightingblindness.org", region: "USA" }, { name: "Retina UK", url: "https://www.retina-uk.org.uk", region: "UK" }],
    relatedConditions: ["visual-impairment", "usher-syndrome", "deafblindness", "nystagmus"]
  },
  {
    slug: "usher-syndrome",
    name: "Usher Syndrome",
    category: "genetic",
    prevalence: "1 in 6,000–10,000 people",
    icdCode: "H35.52",
    alsoKnownAs: ["Usher's Syndrome"],
    overview: "Usher syndrome is the most common condition involving both hearing and vision loss. It is caused by mutations in several genes and is characterized by congenital hearing loss and progressive vision loss due to retinitis pigmentosa.",
    symptoms: ["Congenital hearing loss (Types I and II)", "Progressive vision loss (retinitis pigmentosa)", "Balance problems (Type I)", "Night blindness", "Tunnel vision", "Tinnitus", "Deafblindness in adulthood", "Communication challenges"],
    diagnosis: ["Audiological evaluation", "Electroretinogram (ERG)", "Genetic testing", "Balance assessment"],
    treatments: ["Hearing aids or cochlear implants", "Low vision aids", "Orientation and mobility training", "Communication training", "Vitamin A supplementation", "Genetic counseling", "Emerging: Gene therapies", "Deafblind support services"],
    resources: [{ name: "Usher Syndrome Coalition", url: "https://www.usher-syndrome.org", region: "USA" }, { name: "Sense UK", url: "https://www.sense.org.uk", region: "UK" }],
    relatedConditions: ["hearing-loss", "visual-impairment", "deafblindness", "retinitis-pigmentosa"]
  },
  {
    slug: "hypotonia",
    name: "Hypotonia",
    category: "neurological",
    prevalence: "Common finding in many developmental conditions",
    icdCode: "P94.2",
    alsoKnownAs: ["Low Muscle Tone", "Floppy Infant Syndrome"],
    overview: "Hypotonia is decreased muscle tone. It is a symptom rather than a diagnosis and can be caused by many conditions. Hypotonia affects posture, movement, and development. Early intervention is important for optimal outcomes.",
    symptoms: ["Decreased muscle tone", "Floppy appearance in infants", "Delayed motor milestones", "Poor head control", "Difficulty with feeding", "Joint hypermobility", "Poor posture", "Fatigue with physical activity"],
    diagnosis: ["Clinical examination", "Neurological evaluation", "Genetic testing", "Metabolic testing", "EMG and nerve conduction studies", "Muscle biopsy (if indicated)"],
    treatments: ["Physical therapy", "Occupational therapy", "Speech-language therapy (feeding)", "Orthotic devices", "Treatment of underlying cause", "Strengthening exercises", "Adaptive equipment", "Early intervention"],
    resources: [{ name: "Hypotonia Hope", url: "https://www.hypotoniahope.com", region: "USA" }, { name: "Contact (UK families with disabled children)", url: "https://www.contact.org.uk", region: "UK" }],
    relatedConditions: ["down-syndrome", "cerebral-palsy", "prader-willi-syndrome", "spinal-muscular-atrophy"]
  },
  {
    slug: "substance-use-disorder",
    name: "Substance Use Disorder",
    category: "mental-health",
    prevalence: "35 million people worldwide have drug use disorders",
    icdCode: "F10-F19",
    alsoKnownAs: ["Addiction", "Drug Dependence", "Alcohol Use Disorder"],
    overview: "Substance use disorder is a condition in which there is uncontrolled use of a substance despite harmful consequences. It is a complex brain disorder and mental illness that affects people of all ages and backgrounds.",
    symptoms: ["Inability to control substance use", "Cravings and urges", "Tolerance (needing more to achieve the same effect)", "Withdrawal symptoms", "Neglecting responsibilities", "Continuing use despite negative consequences", "Spending excessive time obtaining or using substances", "Giving up activities to use substances"],
    diagnosis: ["Clinical interview using DSM-5 criteria", "CAGE questionnaire", "AUDIT (Alcohol Use Disorders Identification Test)", "DAST (Drug Abuse Screening Test)", "Urine drug screen"],
    treatments: ["Medication-Assisted Treatment (MAT) — methadone, buprenorphine, naltrexone", "Cognitive Behavioral Therapy (CBT)", "Motivational Interviewing (MI)", "12-step programs (AA, NA)", "Residential treatment", "Harm reduction", "Peer support", "Dual diagnosis treatment"],
    resources: [{ name: "SAMHSA", url: "https://www.samhsa.gov", region: "USA" }, { name: "CAMH", url: "https://www.camh.ca", region: "Canada" }, { name: "We Are With You UK", url: "https://www.wearewithyou.org.uk", region: "UK" }],
    relatedConditions: ["depression", "anxiety-disorders", "ptsd", "adhd"]
  },
  {
    slug: "eating-disorders",
    name: "Eating Disorders",
    category: "mental-health",
    prevalence: "9% of the global population will have an eating disorder in their lifetime",
    icdCode: "F50",
    alsoKnownAs: ["Anorexia Nervosa", "Bulimia Nervosa", "Binge Eating Disorder", "ARFID"],
    overview: "Eating disorders are serious mental health conditions characterized by persistent disturbances in eating behaviors and related thoughts and emotions. They have the highest mortality rate of any mental health condition.",
    symptoms: ["Restriction of food intake", "Binge eating episodes", "Purging behaviors", "Distorted body image", "Intense fear of weight gain", "Food rituals and preoccupation", "Physical complications (electrolyte imbalances, malnutrition)", "Social withdrawal around food"],
    diagnosis: ["Clinical interview using DSM-5 criteria", "EDE-Q (Eating Disorder Examination Questionnaire)", "Medical evaluation (labs, ECG)", "Nutritional assessment", "Psychological assessment"],
    treatments: ["Family-Based Treatment (FBT) — gold standard for adolescents", "Cognitive Behavioral Therapy (CBT-E)", "Dialectical Behavior Therapy (DBT)", "Nutritional rehabilitation", "Medical monitoring", "Inpatient/residential treatment (severe cases)", "Medications (fluoxetine for bulimia)", "Support groups"],
    resources: [{ name: "NEDA (National Eating Disorders Association)", url: "https://www.nationaleatingdisorders.org", region: "USA" }, { name: "NEDIC (National Eating Disorder Information Centre)", url: "https://www.nedic.ca", region: "Canada" }, { name: "Beat Eating Disorders UK", url: "https://www.beateatingdisorders.org.uk", region: "UK" }],
    relatedConditions: ["anxiety-disorders", "depression", "ocd", "adhd"]
  },
  {
    slug: "pans-pandas",
    name: "PANS/PANDAS",
    category: "neurological",
    prevalence: "Estimated 1 in 200 children",
    icdCode: "F99",
    alsoKnownAs: ["PANS", "PANDAS", "Pediatric Acute-onset Neuropsychiatric Syndrome"],
    overview: "PANS and PANDAS are conditions characterized by the sudden, dramatic onset of OCD, tics, or other neuropsychiatric symptoms in children, triggered by an infection or immune response.",
    symptoms: ["Sudden onset of OCD or tics", "Severe separation anxiety", "Emotional lability", "Behavioral regression", "Deterioration in school performance", "Sensory sensitivities", "Sleep disturbances", "Urinary frequency"],
    diagnosis: ["Clinical criteria (NIMH criteria)", "Strep culture and titers (PANDAS)", "Immune evaluation", "Neuropsychological assessment", "Rule out other conditions"],
    treatments: ["Antibiotics (for strep-triggered PANDAS)", "IVIG or plasmapheresis (severe cases)", "Anti-inflammatory medications", "CBT/ERP for OCD symptoms", "Medications for OCD/anxiety", "School accommodations", "Family support", "Monitoring for recurrence"],
    resources: [{ name: "PANDAS Network", url: "https://www.pandasnetwork.org", region: "USA" }, { name: "PANS/PANDAS UK", url: "https://www.panspandasuk.org", region: "UK" }],
    relatedConditions: ["ocd", "tourette-syndrome", "anxiety-disorders", "adhd"]
  },
  {
    slug: "landau-kleffner-syndrome",
    name: "Landau-Kleffner Syndrome",
    category: "neurological",
    prevalence: "Rare — fewer than 200 cases per year in the USA",
    icdCode: "F80.3",
    alsoKnownAs: ["LKS", "Acquired Epileptic Aphasia"],
    overview: "Landau-Kleffner syndrome is a rare childhood neurological disorder characterized by the sudden or gradual development of aphasia and an abnormal EEG. It typically affects children between ages 3 and 7.",
    symptoms: ["Sudden or gradual loss of language", "Seizures (in ~70% of cases)", "Abnormal EEG (especially during sleep)", "Auditory agnosia (inability to recognize sounds)", "Behavioral problems", "Hyperactivity", "Attention difficulties", "Social withdrawal"],
    diagnosis: ["EEG (especially sleep EEG)", "MRI brain", "Language assessment", "Hearing evaluation", "Neurological examination"],
    treatments: ["Anticonvulsants", "Corticosteroids", "IVIG (intravenous immunoglobulin)", "Multiple subpial transection (surgery)", "Speech-language therapy (AAC)", "Special education", "Behavioral therapy"],
    resources: [{ name: "Epilepsy Foundation (LKS resources)", url: "https://www.epilepsy.com", region: "USA" }, { name: "Epilepsy Society UK", url: "https://www.epilepsy.org.uk", region: "UK" }],
    relatedConditions: ["epilepsy", "autism-spectrum-disorder", "speech-language-disorders", "adhd"]
  },
  {
    slug: "agenesis-of-corpus-callosum",
    name: "Agenesis of the Corpus Callosum",
    category: "neurological",
    prevalence: "1 in 4,000 people",
    icdCode: "Q04.0",
    alsoKnownAs: ["ACC", "Corpus Callosum Disorders"],
    overview: "Agenesis of the corpus callosum (ACC) is a birth defect in which the corpus callosum — the band of white matter connecting the two brain hemispheres — is partially or completely absent. Effects range from mild to severe.",
    symptoms: ["Developmental delays", "Intellectual disability (variable)", "Seizures", "Vision problems", "Feeding difficulties in infancy", "Social communication challenges", "Difficulty with complex reasoning", "Sensory processing differences"],
    diagnosis: ["Prenatal MRI or ultrasound", "Brain MRI", "Chromosomal microarray", "Metabolic testing", "Developmental assessment"],
    treatments: ["Early intervention", "Speech-language therapy", "Occupational therapy", "Physical therapy", "Special education", "Seizure management", "Vision therapy", "Family support"],
    resources: [{ name: "NODCC (National Organization for Disorders of the Corpus Callosum)", url: "https://www.nodcc.org", region: "USA" }],
    relatedConditions: ["epilepsy", "intellectual-disability", "autism-spectrum-disorder", "cerebral-palsy"]
  },
  {
    slug: "sotos-syndrome",
    name: "Sotos Syndrome",
    category: "genetic",
    prevalence: "1 in 10,000–14,000 live births",
    icdCode: "Q87.3",
    alsoKnownAs: ["Cerebral Gigantism"],
    overview: "Sotos syndrome is caused by NSD1 gene mutations. It is characterized by overgrowth (tall stature, large head), intellectual disability, and distinctive facial features. Behavioral and social difficulties are common.",
    symptoms: ["Tall stature and large head (macrocephaly)", "Distinctive facial features", "Intellectual disability (mild to moderate)", "Developmental delays", "Behavioral challenges", "Autism spectrum features", "Seizures (in some cases)", "Scoliosis"],
    diagnosis: ["Clinical features", "NSD1 genetic testing", "Chromosomal microarray"],
    treatments: ["Early intervention", "Speech-language therapy", "Occupational therapy", "Behavioral therapy", "Special education", "Seizure management", "Psychological support", "Family support"],
    resources: [{ name: "Sotos Syndrome Support Association", url: "https://www.sotossyndrome.org", region: "USA" }, { name: "Sotos Syndrome Support Group UK", url: "https://www.sotos.org.uk", region: "UK" }],
    relatedConditions: ["intellectual-disability", "autism-spectrum-disorder", "epilepsy", "adhd"]
  },
  {
    slug: "rubinstein-taybi-syndrome",
    name: "Rubinstein-Taybi Syndrome",
    category: "genetic",
    prevalence: "1 in 100,000–125,000 live births",
    icdCode: "Q87.2",
    alsoKnownAs: ["RTS", "Broad Thumb-Hallux Syndrome"],
    overview: "Rubinstein-Taybi syndrome is caused by mutations in the CREBBP or EP300 genes. It is characterized by intellectual disability, broad thumbs and toes, short stature, and distinctive facial features.",
    symptoms: ["Intellectual disability (mild to moderate)", "Broad thumbs and first toes", "Short stature", "Distinctive facial features", "Behavioral challenges", "Autism spectrum features", "Feeding difficulties in infancy", "Constipation"],
    diagnosis: ["CREBBP or EP300 gene testing", "Chromosomal microarray", "Clinical features"],
    treatments: ["Early intervention", "Speech-language therapy", "Occupational therapy", "Physical therapy", "Behavioral therapy", "Special education", "Orthopedic management", "Family support"],
    resources: [{ name: "RTS Europe", url: "https://www.rtseurope.eu", region: "Europe" }, { name: "Unique (Rare Chromosome Disorder Support Group)", url: "https://www.rarechromo.org", region: "UK" }],
    relatedConditions: ["intellectual-disability", "autism-spectrum-disorder"]
  },
  {
    slug: "mowat-wilson-syndrome",
    name: "Mowat-Wilson Syndrome",
    category: "genetic",
    prevalence: "1 in 50,000–70,000 people",
    icdCode: "Q87.8",
    alsoKnownAs: ["MWS", "ZEB2 Mutation"],
    overview: "Mowat-Wilson syndrome is caused by ZEB2 gene mutations. It is characterized by intellectual disability, distinctive facial features, epilepsy, and Hirschsprung disease (in some cases). Autism spectrum features are common.",
    symptoms: ["Intellectual disability (moderate to severe)", "Distinctive facial features", "Epilepsy", "Absent or severely limited speech", "Autism spectrum features", "Hirschsprung disease (in ~50%)", "Short stature", "Behavioral challenges"],
    diagnosis: ["ZEB2 gene sequencing", "Chromosomal microarray", "Clinical features"],
    treatments: ["Anticonvulsants", "Speech-language therapy (AAC)", "Occupational therapy", "Physical therapy", "ABA therapy", "Hirschsprung disease surgery", "Special education", "Family support"],
    resources: [{ name: "Mowat-Wilson Syndrome Foundation", url: "https://www.mowat-wilson.org", region: "USA" }, { name: "Unique (Rare Chromosome Disorder Support Group)", url: "https://www.rarechromo.org", region: "UK" }],
    relatedConditions: ["intellectual-disability", "epilepsy", "autism-spectrum-disorder"]
  },
  {
    slug: "pallister-killian-syndrome",
    name: "Pallister-Killian Syndrome",
    category: "genetic",
    prevalence: "Rare — fewer than 500 cases reported worldwide",
    icdCode: "Q92.8",
    alsoKnownAs: ["PKS", "Tetrasomy 12p"],
    overview: "Pallister-Killian syndrome is caused by the presence of an extra isochromosome 12p in some cells (tetrasomy 12p). It is characterized by intellectual disability, distinctive facial features, hypotonia, and seizures.",
    symptoms: ["Intellectual disability (moderate to severe)", "Hypotonia", "Distinctive facial features", "Seizures", "Sparse hair in infancy", "Pigmentation abnormalities", "Hearing loss", "Behavioral challenges"],
    diagnosis: ["Skin biopsy (FISH for isochromosome 12p)", "Chromosomal microarray", "Prenatal diagnosis"],
    treatments: ["Anticonvulsants", "Early intervention", "Speech-language therapy", "Occupational therapy", "Physical therapy", "Special education", "Hearing aids", "Family support"],
    resources: [{ name: "PKS Kids", url: "https://www.pkskids.net", region: "USA" }, { name: "Unique (Rare Chromosome Disorder Support Group)", url: "https://www.rarechromo.org", region: "UK" }],
    relatedConditions: ["intellectual-disability", "epilepsy", "hearing-loss", "hypotonia"]
  },
  {
    slug: "wolf-hirschhorn-syndrome",
    name: "Wolf-Hirschhorn Syndrome",
    category: "genetic",
    prevalence: "1 in 50,000 live births",
    icdCode: "Q93.3",
    alsoKnownAs: ["WHS", "4p- Syndrome"],
    overview: "Wolf-Hirschhorn syndrome is caused by a deletion of chromosome 4p16.3. It is characterized by intellectual disability, seizures, growth retardation, and distinctive facial features. Severity varies with the size of the deletion.",
    symptoms: ["Intellectual disability", "Seizures", "Growth retardation", "Distinctive facial features", "Feeding difficulties", "Hypotonia", "Hearing loss", "Congenital heart defects"],
    diagnosis: ["Chromosomal microarray (4p deletion)", "FISH", "Clinical features"],
    treatments: ["Anticonvulsants", "Early intervention", "Speech-language therapy", "Occupational therapy", "Physical therapy", "Feeding support", "Hearing aids", "Special education"],
    resources: [{ name: "4p- Support Group", url: "https://www.4p-supportgroup.org", region: "USA" }, { name: "Wolf-Hirschhorn Syndrome Support Group UK", url: "https://www.whs.org.uk", region: "UK" }],
    relatedConditions: ["intellectual-disability", "epilepsy", "hearing-loss", "congenital-heart-defects"]
  },
  {
    slug: "rare-chromosome-disorders",
    name: "Rare Chromosome Disorders",
    category: "genetic",
    prevalence: "1 in 200 people have a rare chromosome disorder",
    icdCode: "Q99.9",
    alsoKnownAs: ["Chromosomal Anomaly", "Chromosomal Disorder"],
    overview: "Rare chromosome disorders are conditions caused by changes in the structure or number of chromosomes. They can affect any chromosome and cause a wide range of symptoms. Many are unique and do not have a specific name.",
    symptoms: ["Intellectual disability (variable)", "Developmental delays", "Physical abnormalities (variable)", "Behavioral challenges", "Seizures (in some cases)", "Feeding difficulties", "Growth problems", "Unique combination of features"],
    diagnosis: ["Chromosomal microarray", "Karyotype", "Whole exome or genome sequencing", "Clinical features"],
    treatments: ["Individualized based on specific features", "Early intervention", "Multidisciplinary management", "Special education", "Therapy services", "Medical management of specific features", "Family support", "Genetic counseling"],
    resources: [{ name: "NORD (National Organization for Rare Disorders)", url: "https://www.rarediseases.org", region: "USA" }, { name: "Unique (Rare Chromosome Disorder Support Group)", url: "https://www.rarechromo.org", region: "UK" }, { name: "EURORDIS (Rare Diseases Europe)", url: "https://www.eurordis.org", region: "Europe" }],
    relatedConditions: ["intellectual-disability", "epilepsy", "autism-spectrum-disorder"]
  },
  {
    slug: "spastic-paraplegia",
    name: "Hereditary Spastic Paraplegia",
    category: "neurological",
    prevalence: "1–9 in 100,000 people",
    icdCode: "G11.4",
    alsoKnownAs: ["HSP", "Familial Spastic Paraparesis", "Strümpell-Lorrain Syndrome"],
    overview: "Hereditary spastic paraplegia is a group of inherited neurological disorders characterized by progressive weakness and spasticity of the legs. There are over 80 genetic subtypes. Symptoms typically begin in adulthood, though childhood onset occurs in some types.",
    symptoms: ["Progressive leg weakness and spasticity", "Difficulty walking", "Hyperreflexia", "Urinary urgency and incontinence", "Foot deformities", "Balance difficulties", "Fatigue", "Pain in legs"],
    diagnosis: ["Neurological examination", "MRI brain and spine", "Genetic testing (SPG gene panel)", "Nerve conduction studies", "Family history"],
    treatments: ["Physical therapy", "Antispasticity medications (baclofen, tizanidine)", "Botulinum toxin injections", "Orthotic devices", "Assistive devices (walking aids, wheelchair)", "Occupational therapy", "Bladder management", "Genetic counseling"],
    resources: [{ name: "Spastic Paraplegia Foundation", url: "https://www.sp-foundation.org", region: "USA" }, { name: "Spastic Paraplegia UK", url: "https://www.spasticparaplegia.org", region: "UK" }],
    relatedConditions: ["cerebral-palsy", "multiple-sclerosis", "muscular-dystrophy"]
  },
  {
    slug: "huntington-disease",
    name: "Huntington's Disease",
    category: "neurological",
    prevalence: "5–10 in 100,000 people",
    icdCode: "G10",
    alsoKnownAs: ["HD", "Huntington's Chorea"],
    overview: "Huntington's disease is a fatal genetic neurological disorder caused by a CAG repeat expansion in the HTT gene. It causes progressive degeneration of nerve cells in the brain, affecting movement, cognition, and behavior. Symptoms typically begin between ages 30 and 50.",
    symptoms: ["Involuntary movements (chorea)", "Balance and coordination problems", "Cognitive decline", "Behavioral changes (irritability, depression, anxiety)", "Difficulty swallowing", "Weight loss", "Sleep disturbances", "Dementia in late stages"],
    diagnosis: ["Genetic testing (CAG repeat analysis)", "Neurological examination", "Brain MRI", "Neuropsychological assessment", "Predictive testing (for at-risk individuals)"],
    treatments: ["Tetrabenazine or deutetrabenazine (for chorea)", "Antidepressants and antipsychotics", "Physical therapy", "Occupational therapy", "Speech-language therapy", "Nutritional support", "Psychological support", "Palliative care"],
    resources: [{ name: "Huntington's Disease Society of America", url: "https://www.hdsa.org", region: "USA" }, { name: "Huntington's Disease Association UK", url: "https://www.hda.org.uk", region: "UK" }, { name: "European Huntington's Disease Network", url: "https://www.ehdn.org", region: "Europe" }],
    relatedConditions: ["depression", "anxiety-disorders", "dementia", "parkinsons-disease"]
  },
  {
    slug: "parkinsons-disease",
    name: "Parkinson's Disease",
    category: "neurological",
    prevalence: "10 million people worldwide",
    icdCode: "G20",
    alsoKnownAs: ["PD", "Parkinson Disease"],
    overview: "Parkinson's disease is a progressive neurological disorder caused by the loss of dopamine-producing neurons in the brain. It primarily affects movement but also causes non-motor symptoms. It is the second most common neurodegenerative disease after Alzheimer's.",
    symptoms: ["Tremor (resting tremor)", "Bradykinesia (slowness of movement)", "Muscle rigidity", "Postural instability", "Freezing of gait", "Micrographia (small handwriting)", "Reduced facial expression (masked face)", "Non-motor symptoms (depression, sleep disorders, cognitive changes)"],
    diagnosis: ["Clinical diagnosis based on motor symptoms", "DaTscan (dopamine transporter imaging)", "MRI brain (to rule out other conditions)", "Response to levodopa", "Neurological examination"],
    treatments: ["Levodopa/carbidopa (gold standard)", "Dopamine agonists", "MAO-B inhibitors", "Deep Brain Stimulation (DBS)", "Physical therapy", "Occupational therapy", "Speech-language therapy (LSVT LOUD)", "Exercise programs (boxing, dance, tai chi)"],
    resources: [{ name: "Parkinson's Foundation", url: "https://www.parkinson.org", region: "USA" }, { name: "Parkinson's Canada", url: "https://www.parkinson.ca", region: "Canada" }, { name: "Parkinson's UK", url: "https://www.parkinsons.org.uk", region: "UK" }, { name: "European Parkinson's Disease Association", url: "https://www.epda.eu.com", region: "Europe" }],
    relatedConditions: ["dementia", "depression", "anxiety-disorders", "sleep-disorders"]
  },
  {
    slug: "dementia",
    name: "Dementia / Alzheimer's Disease",
    category: "neurological",
    prevalence: "55 million people worldwide",
    icdCode: "F00-F03",
    alsoKnownAs: ["Alzheimer's Disease", "Vascular Dementia", "Lewy Body Dementia", "Frontotemporal Dementia"],
    overview: "Dementia is a syndrome characterized by a decline in memory, language, problem-solving, and other cognitive functions severe enough to interfere with daily life. Alzheimer's disease is the most common cause. Dementia is not a normal part of aging.",
    symptoms: ["Memory loss that disrupts daily life", "Difficulty planning or solving problems", "Confusion with time or place", "Trouble understanding visual images", "New problems with words in speaking or writing", "Misplacing things", "Decreased or poor judgment", "Withdrawal from work or social activities"],
    diagnosis: ["Clinical assessment (history, cognitive testing)", "MMSE, MoCA, ADAS-Cog", "Brain MRI or CT", "PET scan (amyloid, FDG)", "Cerebrospinal fluid biomarkers", "Genetic testing (APOE, familial AD genes)"],
    treatments: ["Cholinesterase inhibitors (donepezil, rivastigmine, galantamine)", "Memantine", "Cognitive stimulation therapy", "Occupational therapy", "Caregiver support and education", "Behavioral management strategies", "Safety planning", "Palliative and end-of-life care"],
    resources: [{ name: "Alzheimer's Association", url: "https://www.alz.org", region: "USA" }, { name: "Alzheimer Society of Canada", url: "https://www.alzheimer.ca", region: "Canada" }, { name: "Alzheimer's Society UK", url: "https://www.alzheimers.org.uk", region: "UK" }, { name: "Alzheimer Europe", url: "https://www.alzheimer-europe.org", region: "Europe" }],
    relatedConditions: ["depression", "anxiety-disorders", "parkinsons-disease", "sleep-disorders"]
  },
  {
    slug: "amyotrophic-lateral-sclerosis",
    name: "ALS (Amyotrophic Lateral Sclerosis)",
    category: "neurological",
    prevalence: "5 in 100,000 people",
    icdCode: "G12.21",
    alsoKnownAs: ["Lou Gehrig's Disease", "Motor Neurone Disease (MND)", "ALS"],
    overview: "ALS is a progressive neurodegenerative disease that affects nerve cells in the brain and spinal cord. It causes the loss of voluntary muscle control, leading to paralysis and eventually respiratory failure. Most people with ALS die within 2–5 years of diagnosis, though some live much longer.",
    symptoms: ["Muscle weakness (arms, legs, or speech)", "Fasciculations (muscle twitching)", "Difficulty speaking or swallowing", "Shortness of breath", "Muscle cramps and stiffness", "Progressive paralysis", "Cognitive changes (in some cases)", "Emotional lability"],
    diagnosis: ["El Escorial criteria", "EMG and nerve conduction studies", "MRI brain and spine", "Genetic testing (SOD1, C9orf72, FUS, TDP-43)", "Pulmonary function tests"],
    treatments: ["Riluzole (slows progression)", "Edaravone (slows progression)", "Tofersen (for SOD1-ALS)", "Non-invasive ventilation", "PEG feeding tube", "AAC devices", "Physical and occupational therapy", "Multidisciplinary ALS clinic care"],
    resources: [{ name: "ALS Association", url: "https://www.als.org", region: "USA" }, { name: "ALS Society of Canada", url: "https://www.als.ca", region: "Canada" }, { name: "MND Association UK", url: "https://www.mndassociation.org", region: "UK" }, { name: "ALS Europe", url: "https://www.als-europe.org", region: "Europe" }],
    relatedConditions: ["muscular-dystrophy", "spinal-muscular-atrophy", "multiple-sclerosis"]
  },
  {
    slug: "stroke",
    name: "Stroke / Acquired Brain Injury",
    category: "neurological",
    prevalence: "15 million strokes per year worldwide",
    icdCode: "I63-I64",
    alsoKnownAs: ["CVA", "Cerebrovascular Accident", "Brain Attack", "TIA"],
    overview: "A stroke occurs when blood supply to part of the brain is cut off, causing brain cells to die. It is a leading cause of disability worldwide. Stroke can cause lasting brain damage, long-term disability, or death. Early treatment is critical.",
    symptoms: ["Sudden numbness or weakness (face, arm, leg — especially one side)", "Sudden confusion or trouble speaking", "Sudden vision problems", "Sudden severe headache", "Sudden trouble walking or loss of balance", "Aphasia (language difficulties)", "Cognitive changes", "Emotional changes (depression, anxiety)"],
    diagnosis: ["CT scan (to rule out hemorrhage)", "MRI brain (diffusion-weighted imaging)", "CT or MR angiography", "Echocardiogram", "Carotid ultrasound", "Blood tests"],
    treatments: ["tPA (clot-busting drug, within 4.5 hours)", "Mechanical thrombectomy (large vessel occlusion)", "Blood pressure management", "Anticoagulation (for AF-related stroke)", "Physical therapy", "Occupational therapy", "Speech-language therapy", "Psychological support and stroke rehabilitation"],
    resources: [{ name: "American Stroke Association", url: "https://www.stroke.org", region: "USA" }, { name: "Heart & Stroke Canada", url: "https://www.heartandstroke.ca", region: "Canada" }, { name: "Stroke Association UK", url: "https://www.stroke.org.uk", region: "UK" }, { name: "Stroke Alliance for Europe", url: "https://www.safe.stroke.org", region: "Europe" }],
    relatedConditions: ["traumatic-brain-injury", "aphasia", "depression", "dementia"]
  },
  {
    slug: "chronic-pain",
    name: "Chronic Pain",
    category: "physical",
    prevalence: "1 in 5 adults worldwide",
    icdCode: "G89",
    alsoKnownAs: ["Persistent Pain", "Complex Regional Pain Syndrome (CRPS)", "Chronic Pain Syndrome"],
    overview: "Chronic pain is pain that lasts more than 3 months, beyond normal healing time. It is a complex condition involving biological, psychological, and social factors. Chronic pain is a leading cause of disability and significantly impacts quality of life.",
    symptoms: ["Persistent pain lasting more than 3 months", "Pain that interferes with daily activities", "Fatigue", "Sleep disturbances", "Depression and anxiety", "Reduced mobility", "Cognitive difficulties", "Social withdrawal"],
    diagnosis: ["Clinical assessment", "Pain scales (NRS, VAS)", "Functional assessment", "Psychological assessment", "Imaging (MRI, X-ray) to identify causes", "Rule out underlying conditions"],
    treatments: ["Multimodal pain management", "Medications (analgesics, antidepressants, anticonvulsants)", "Physical therapy and exercise", "Cognitive Behavioral Therapy (CBT)", "Mindfulness-based stress reduction (MBSR)", "Interventional procedures (nerve blocks, spinal cord stimulation)", "Occupational therapy", "Pain rehabilitation programs"],
    resources: [{ name: "American Chronic Pain Association", url: "https://www.theacpa.org", region: "USA" }, { name: "Pain BC", url: "https://www.painbc.ca", region: "Canada" }, { name: "Pain UK", url: "https://www.painuk.org", region: "UK" }, { name: "European Pain Federation", url: "https://www.efic.org", region: "Europe" }],
    relatedConditions: ["fibromyalgia", "chronic-fatigue-syndrome", "depression", "anxiety-disorders"]
  },
  {
    slug: "cerebrovascular-disease",
    name: "Cerebrovascular Disease",
    category: "neurological",
    prevalence: "Affects millions worldwide",
    icdCode: "I60-I69",
    alsoKnownAs: ["Vascular Cognitive Impairment", "Small Vessel Disease", "White Matter Disease"],
    overview: "Cerebrovascular disease refers to conditions affecting the blood vessels of the brain. It includes stroke, TIA, and chronic small vessel disease. It is a major cause of disability and dementia worldwide.",
    symptoms: ["Cognitive decline", "Memory problems", "Slowed thinking", "Balance and gait problems", "Mood changes", "Urinary incontinence", "Focal neurological deficits", "Headaches"],
    diagnosis: ["MRI brain (white matter changes)", "CT scan", "Vascular imaging (MRA, CTA)", "Cognitive testing", "Blood pressure monitoring", "Cardiac evaluation"],
    treatments: ["Blood pressure control", "Antiplatelet therapy", "Statins", "Lifestyle modifications", "Cognitive rehabilitation", "Physical therapy", "Occupational therapy", "Management of vascular risk factors"],
    resources: [{ name: "American Heart Association", url: "https://www.heart.org", region: "USA" }, { name: "Heart & Stroke Canada", url: "https://www.heartandstroke.ca", region: "Canada" }, { name: "Stroke Association UK", url: "https://www.stroke.org.uk", region: "UK" }],
    relatedConditions: ["stroke", "dementia", "hypertension", "diabetes"]
  },
  {
    slug: "acquired-brain-injury",
    name: "Acquired Brain Injury",
    category: "neurological",
    prevalence: "69 million people sustain TBI annually worldwide",
    icdCode: "S09",
    alsoKnownAs: ["ABI", "Traumatic Brain Injury", "Non-Traumatic Brain Injury"],
    overview: "Acquired brain injury (ABI) refers to brain damage that occurs after birth, from traumatic causes (falls, accidents) or non-traumatic causes (stroke, infection, tumor). ABI can cause a wide range of physical, cognitive, emotional, and behavioral changes.",
    symptoms: ["Cognitive difficulties (memory, attention, executive function)", "Physical difficulties (weakness, coordination, fatigue)", "Communication difficulties", "Behavioral and emotional changes", "Sensory changes", "Headaches", "Sleep disturbances", "Seizures (in some cases)"],
    diagnosis: ["CT scan (acute phase)", "MRI brain", "Neuropsychological assessment", "Functional assessment", "Glasgow Coma Scale (acute)", "Rancho Los Amigos Scale"],
    treatments: ["Acute medical management", "Inpatient rehabilitation", "Cognitive rehabilitation", "Physical therapy", "Occupational therapy", "Speech-language therapy", "Behavioral management", "Community reintegration support"],
    resources: [{ name: "Brain Injury Association of America", url: "https://www.biausa.org", region: "USA" }, { name: "Brain Injury Canada", url: "https://www.braininjurycanada.ca", region: "Canada" }, { name: "Headway UK", url: "https://www.headway.org.uk", region: "UK" }, { name: "European Brain Injury Society", url: "https://www.ebissociety.org", region: "Europe" }],
    relatedConditions: ["traumatic-brain-injury", "stroke", "epilepsy", "depression"]
  },
  {
    slug: "spinal-cord-injury",
    name: "Spinal Cord Injury",
    category: "physical",
    prevalence: "250,000–500,000 new cases per year worldwide",
    icdCode: "S14",
    alsoKnownAs: ["SCI", "Paraplegia", "Quadriplegia", "Tetraplegia"],
    overview: "Spinal cord injury (SCI) is damage to the spinal cord that results in a loss of function, such as mobility or feeling. SCI can be complete (total loss of function below the injury level) or incomplete (some function preserved). It requires lifelong management and support.",
    symptoms: ["Paralysis (partial or complete)", "Loss of sensation", "Loss of bladder and bowel control", "Spasticity", "Chronic pain", "Respiratory difficulties (high cervical injuries)", "Sexual dysfunction", "Pressure sores"],
    diagnosis: ["ASIA Impairment Scale (neurological classification)", "MRI spine", "CT spine", "X-ray spine", "Neurological examination"],
    treatments: ["Acute stabilization and surgery", "Rehabilitation (inpatient and outpatient)", "Physical therapy", "Occupational therapy", "Assistive technology (power wheelchairs, FES)", "Bladder and bowel management", "Pain management", "Psychological support"],
    resources: [{ name: "Christopher & Dana Reeve Foundation", url: "https://www.christopherreeve.org", region: "USA" }, { name: "Spinal Cord Injury Canada", url: "https://www.sci-can.ca", region: "Canada" }, { name: "Spinal Injuries Association UK", url: "https://www.spinal.co.uk", region: "UK" }, { name: "European Spinal Cord Injury Federation", url: "https://www.escif.org", region: "Europe" }],
    relatedConditions: ["chronic-pain", "depression", "traumatic-brain-injury", "spasticity"]
  },
  {
    slug: "limb-difference",
    name: "Limb Difference / Amputation",
    category: "physical",
    prevalence: "2 million people living with limb loss in the USA alone",
    icdCode: "Q71-Q73",
    alsoKnownAs: ["Limb Loss", "Amputee", "Congenital Limb Difference", "Limb Deficiency"],
    overview: "Limb difference refers to the absence or significant difference in a limb, either from birth (congenital) or due to amputation (acquired). Causes of acquired limb loss include vascular disease, diabetes, trauma, and cancer. Prosthetics and rehabilitation can significantly improve function and quality of life.",
    symptoms: ["Absence or partial absence of a limb", "Phantom limb pain (post-amputation)", "Reduced mobility and function", "Skin and residual limb issues", "Balance and gait challenges", "Psychological adjustment difficulties", "Social participation challenges", "Fatigue from compensatory movements"],
    diagnosis: ["Clinical examination", "Imaging (X-ray, MRI) for underlying conditions", "Vascular assessment (for vascular disease)", "Psychological assessment"],
    treatments: ["Prosthetic fitting and training", "Physical therapy", "Occupational therapy", "Phantom limb pain management", "Psychological support", "Peer support programs", "Adaptive sports and recreation", "Vocational rehabilitation"],
    resources: [{ name: "Amputee Coalition", url: "https://www.amputee-coalition.org", region: "USA" }, { name: "Limbless Association UK", url: "https://www.limbless-association.org", region: "UK" }, { name: "Lucky Fin Project", url: "https://www.luckyfin.org", region: "USA" }],
    relatedConditions: ["chronic-pain", "depression", "diabetes", "traumatic-brain-injury"]
  },
  {
    slug: "dwarfism",
    name: "Dwarfism / Short Stature",
    category: "genetic",
    prevalence: "1 in 15,000–40,000 people (achondroplasia, most common form)",
    icdCode: "Q77.4",
    alsoKnownAs: ["Achondroplasia", "Little Person", "LP", "Short Stature"],
    overview: "Dwarfism refers to short stature resulting from a genetic or medical condition. The most common cause is achondroplasia, a genetic disorder affecting bone growth. People with dwarfism lead full, independent lives and face social and medical challenges related to their stature.",
    symptoms: ["Short stature (adult height typically under 4 ft 10 in)", "Disproportionate body proportions (achondroplasia)", "Spinal stenosis", "Hydrocephalus (in some cases)", "Ear infections and hearing loss", "Joint problems", "Sleep apnea", "Social and psychological challenges"],
    diagnosis: ["Clinical features and growth measurements", "X-ray (skeletal survey)", "Genetic testing (FGFR3 for achondroplasia)", "Prenatal diagnosis"],
    treatments: ["Growth hormone therapy (some types)", "Vosoritide (for achondroplasia)", "Limb lengthening surgery (optional)", "Spinal surgery (for stenosis)", "Hearing aids", "Sleep apnea treatment", "Physical therapy", "Psychological support"],
    resources: [{ name: "Little People of America", url: "https://www.lpaonline.org", region: "USA" }, { name: "Restricted Growth Association UK", url: "https://www.restrictedgrowth.co.uk", region: "UK" }, { name: "European Skeletal Dysplasia Network", url: "https://www.esdn.org", region: "Europe" }],
    relatedConditions: ["scoliosis", "sleep-disorders", "hearing-loss"]
  },
  {
    slug: "osteogenesis-imperfecta",
    name: "Osteogenesis Imperfecta",
    category: "genetic",
    prevalence: "1 in 10,000–20,000 people",
    icdCode: "Q78.0",
    alsoKnownAs: ["OI", "Brittle Bone Disease"],
    overview: "Osteogenesis imperfecta is a genetic disorder characterized by fragile bones that break easily. It is caused by mutations affecting collagen production. There are multiple types ranging from mild to lethal. People with OI can lead full lives with appropriate management.",
    symptoms: ["Fragile bones that fracture easily", "Blue sclerae (whites of eyes)", "Short stature", "Hearing loss", "Dental problems (dentinogenesis imperfecta)", "Scoliosis", "Muscle weakness", "Joint hypermobility"],
    diagnosis: ["Clinical features and fracture history", "Genetic testing (COL1A1, COL1A2)", "Bone density scan (DXA)", "Skin biopsy (collagen analysis)"],
    treatments: ["Bisphosphonates (pamidronate, zoledronate)", "Surgical rodding (intramedullary rods)", "Physical therapy", "Occupational therapy", "Hearing aids", "Dental treatment", "Assistive devices", "Fracture prevention and management"],
    resources: [{ name: "Osteogenesis Imperfecta Foundation", url: "https://www.oif.org", region: "USA" }, { name: "Brittle Bone Society UK", url: "https://www.brittlebone.org", region: "UK" }],
    relatedConditions: ["ehlers-danlos-syndrome", "hearing-loss", "scoliosis"]
  },
  {
    slug: "lupus",
    name: "Lupus (SLE)",
    category: "physical",
    prevalence: "5 million people worldwide",
    icdCode: "M32",
    alsoKnownAs: ["Systemic Lupus Erythematosus", "SLE", "Lupus"],
    overview: "Systemic lupus erythematosus (SLE) is a chronic autoimmune disease in which the immune system attacks healthy tissue. It can affect many body systems including the joints, skin, kidneys, blood cells, brain, heart, and lungs. Lupus is characterized by flares and remissions.",
    symptoms: ["Butterfly-shaped rash on face", "Fatigue", "Joint pain and swelling", "Photosensitivity", "Kidney problems (lupus nephritis)", "Chest pain (pleuritis, pericarditis)", "Hair loss", "Cognitive difficulties ('lupus fog')"],
    diagnosis: ["ACR/EULAR classification criteria", "ANA (antinuclear antibody) test", "Anti-dsDNA antibodies", "Complement levels (C3, C4)", "Complete blood count", "Urinalysis and kidney function", "Skin or kidney biopsy"],
    treatments: ["Hydroxychloroquine (Plaquenil)", "NSAIDs for joint pain", "Corticosteroids", "Immunosuppressants (azathioprine, mycophenolate)", "Belimumab (Benlysta)", "Anifrolumab (Saphnelo)", "Sun protection", "Lifestyle modifications"],
    resources: [{ name: "Lupus Foundation of America", url: "https://www.lupus.org", region: "USA" }, { name: "Lupus Canada", url: "https://www.lupuscanada.org", region: "Canada" }, { name: "Lupus UK", url: "https://www.lupusuk.org.uk", region: "UK" }, { name: "Lupus Europe", url: "https://www.lupus-europe.org", region: "Europe" }],
    relatedConditions: ["chronic-fatigue-syndrome", "fibromyalgia", "depression", "anxiety-disorders"]
  },
  {
    slug: "type-1-diabetes",
    name: "Type 1 Diabetes",
    category: "physical",
    prevalence: "8.4 million people worldwide",
    icdCode: "E10",
    alsoKnownAs: ["T1D", "Juvenile Diabetes", "Insulin-Dependent Diabetes"],
    overview: "Type 1 diabetes is an autoimmune condition in which the immune system destroys insulin-producing beta cells in the pancreas. It requires lifelong insulin therapy. T1D can develop at any age but is most commonly diagnosed in children and young adults.",
    symptoms: ["Excessive thirst (polydipsia)", "Frequent urination (polyuria)", "Unexplained weight loss", "Extreme hunger", "Fatigue", "Blurred vision", "Mood changes", "Diabetic ketoacidosis (DKA) — medical emergency"],
    diagnosis: ["Fasting blood glucose", "HbA1c", "Random blood glucose", "C-peptide (low in T1D)", "Autoantibody testing (GAD, IA-2, ZnT8)", "Continuous glucose monitoring"],
    treatments: ["Insulin therapy (multiple daily injections or insulin pump)", "Continuous glucose monitoring (CGM)", "Carbohydrate counting", "Closed-loop insulin delivery (artificial pancreas)", "Dietary management", "Exercise management", "Psychological support", "Diabetes education"],
    resources: [{ name: "JDRF", url: "https://www.jdrf.org", region: "USA" }, { name: "Diabetes Canada", url: "https://www.diabetes.ca", region: "Canada" }, { name: "Diabetes UK", url: "https://www.diabetes.org.uk", region: "UK" }, { name: "Diabetes Europe", url: "https://www.eda-online.eu", region: "Europe" }],
    relatedConditions: ["celiac-disease", "thyroid-disorders", "depression", "anxiety-disorders"]
  },
  {
    slug: "celiac-disease",
    name: "Celiac Disease",
    category: "physical",
    prevalence: "1 in 100 people worldwide",
    icdCode: "K90.0",
    alsoKnownAs: ["Coeliac Disease", "Gluten-Sensitive Enteropathy"],
    overview: "Celiac disease is an autoimmune disorder in which ingestion of gluten leads to damage in the small intestine. It is triggered by gluten — a protein found in wheat, barley, and rye. The only treatment is a strict lifelong gluten-free diet.",
    symptoms: ["Diarrhea and abdominal pain", "Bloating and gas", "Fatigue", "Weight loss", "Anemia (iron deficiency)", "Bone or joint pain", "Skin rash (dermatitis herpetiformis)", "Neurological symptoms (ataxia, peripheral neuropathy)"],
    diagnosis: ["Tissue transglutaminase antibody (tTG-IgA)", "Endomysial antibody (EMA)", "Total serum IgA", "HLA-DQ2/DQ8 genetic testing", "Small intestinal biopsy (gold standard)"],
    treatments: ["Strict lifelong gluten-free diet", "Nutritional supplementation (iron, folate, B12, calcium, vitamin D)", "Monitoring for complications", "Dietary counseling", "Regular follow-up", "Management of associated conditions"],
    resources: [{ name: "Celiac Disease Foundation", url: "https://www.celiac.org", region: "USA" }, { name: "Canadian Celiac Association", url: "https://www.celiac.ca", region: "Canada" }, { name: "Coeliac UK", url: "https://www.coeliac.org.uk", region: "UK" }, { name: "Association of European Coeliac Societies", url: "https://www.aoecs.org", region: "Europe" }],
    relatedConditions: ["type-1-diabetes", "thyroid-disorders", "down-syndrome", "turner-syndrome"]
  },
  {
    slug: "crohns-disease",
    name: "Crohn's Disease",
    category: "physical",
    prevalence: "3 million people in the USA",
    icdCode: "K50",
    alsoKnownAs: ["Crohn Disease", "Regional Enteritis", "IBD"],
    overview: "Crohn's disease is a type of inflammatory bowel disease (IBD) that causes chronic inflammation of the gastrointestinal tract. It can affect any part of the GI tract from mouth to anus. Crohn's disease is characterized by flares and remissions and can cause serious complications.",
    symptoms: ["Abdominal pain and cramping", "Diarrhea (often bloody)", "Fatigue", "Weight loss and malnutrition", "Fever", "Mouth sores", "Perianal disease (fistulas, abscesses)", "Extra-intestinal manifestations (joints, skin, eyes)"],
    diagnosis: ["Colonoscopy with biopsy", "MRI enterography", "CT enterography", "Capsule endoscopy", "Blood tests (CRP, ESR, CBC)", "Fecal calprotectin"],
    treatments: ["Aminosalicylates (mild disease)", "Corticosteroids (flares)", "Immunomodulators (azathioprine, methotrexate)", "Biologics (infliximab, adalimumab, vedolizumab, ustekinumab)", "Surgery (bowel resection, strictureplasty)", "Nutritional support", "Smoking cessation", "Psychological support"],
    resources: [{ name: "Crohn's & Colitis Foundation", url: "https://www.crohnscolitisfoundation.org", region: "USA" }, { name: "Crohn's and Colitis Canada", url: "https://www.crohnsandcolitis.ca", region: "Canada" }, { name: "Crohn's & Colitis UK", url: "https://www.crohnsandcolitis.org.uk", region: "UK" }, { name: "EFCCA (European Federation of Crohn's & Ulcerative Colitis Associations)", url: "https://www.efcca.org", region: "Europe" }],
    relatedConditions: ["ulcerative-colitis", "celiac-disease", "depression", "anxiety-disorders"]
  },
  {
    slug: "ulcerative-colitis",
    name: "Ulcerative Colitis",
    category: "physical",
    prevalence: "3 million people in the USA",
    icdCode: "K51",
    alsoKnownAs: ["UC", "IBD", "Inflammatory Bowel Disease"],
    overview: "Ulcerative colitis is a type of inflammatory bowel disease (IBD) that causes long-lasting inflammation and ulcers in the digestive tract. It affects the innermost lining of the large intestine and rectum. UC is characterized by flares and remissions.",
    symptoms: ["Diarrhea (often with blood or pus)", "Abdominal pain and cramping", "Rectal pain and urgency", "Inability to defecate despite urgency", "Weight loss", "Fatigue", "Fever (during flares)", "Failure to grow (in children)"],
    diagnosis: ["Colonoscopy with biopsy", "Flexible sigmoidoscopy", "Blood tests (CRP, ESR, CBC)", "Fecal calprotectin", "Stool culture (to rule out infection)"],
    treatments: ["Aminosalicylates (5-ASA) — mainstay of treatment", "Corticosteroids (flares)", "Immunomodulators (azathioprine, 6-MP)", "Biologics (infliximab, adalimumab, vedolizumab)", "Small molecule drugs (tofacitinib, ozanimod)", "Colectomy (surgery for refractory disease)", "Nutritional support", "Psychological support"],
    resources: [{ name: "Crohn's & Colitis Foundation", url: "https://www.crohnscolitisfoundation.org", region: "USA" }, { name: "Crohn's and Colitis Canada", url: "https://www.crohnsandcolitis.ca", region: "Canada" }, { name: "Crohn's & Colitis UK", url: "https://www.crohnsandcolitis.org.uk", region: "UK" }],
    relatedConditions: ["crohns-disease", "celiac-disease", "depression", "anxiety-disorders"]
  },
  {
    slug: "congenital-rubella-syndrome",
    name: "Congenital Rubella Syndrome",
    category: "developmental",
    prevalence: "100,000 children born with CRS annually worldwide",
    icdCode: "P35.0",
    alsoKnownAs: ["CRS", "Rubella Embryopathy"],
    overview: "Congenital rubella syndrome occurs when a pregnant woman contracts rubella (German measles) and the virus passes to the developing fetus. It can cause a range of birth defects including deafness, heart defects, and intellectual disability. Vaccination has dramatically reduced CRS in developed countries.",
    symptoms: ["Deafness (most common)", "Congenital heart defects (PDA, pulmonary artery stenosis)", "Eye abnormalities (cataracts, glaucoma)", "Intellectual disability", "Microcephaly", "Autism spectrum features", "Diabetes mellitus", "Thyroid disorders"],
    diagnosis: ["Rubella-specific IgM antibody in newborn", "Rubella IgG in infant persisting beyond 6 months", "Viral culture or PCR", "Clinical features"],
    treatments: ["No specific antiviral treatment", "Management of individual defects", "Hearing aids or cochlear implants", "Cardiac surgery", "Eye surgery (cataracts)", "Special education", "Early intervention", "Prevention: MMR vaccination"],
    resources: [{ name: "CDC (Rubella resources)", url: "https://www.cdc.gov/rubella", region: "USA" }, { name: "WHO (CRS resources)", url: "https://www.who.int/rubella", region: "Europe" }],
    relatedConditions: ["hearing-loss", "congenital-heart-defects", "visual-impairment", "intellectual-disability"]
  },
  {
    slug: "fetal-alcohol-spectrum-disorder-fasd",
    name: "Fetal Alcohol Spectrum Disorder",
    category: "developmental",
    prevalence: "1–5% of school-age children in the USA and Western Europe",
    icdCode: "Q86.0",
    alsoKnownAs: ["FASD", "FAS", "Fetal Alcohol Syndrome"],
    overview: "FASD refers to a range of conditions caused by prenatal alcohol exposure. It is the leading preventable cause of intellectual disability. Effects include physical, behavioral, and learning problems. FASD is a lifelong condition with no cure, but early intervention improves outcomes.",
    symptoms: ["Intellectual disability or learning difficulties", "Behavioral problems (impulsivity, poor judgment)", "Attention and memory problems", "Difficulty with abstract concepts", "Distinctive facial features (FAS)", "Growth deficiency", "Social communication challenges", "Sensory processing differences"],
    diagnosis: ["Clinical assessment using FASD diagnostic guidelines", "Confirmation of prenatal alcohol exposure", "Neurodevelopmental assessment", "Physical examination for facial features and growth"],
    treatments: ["Early intervention", "Special education (IEP)", "Behavioral therapy", "Parent training and support", "Medication for co-occurring ADHD, anxiety", "Life skills training", "Supported living", "Advocacy and legal support"],
    resources: [{ name: "FASD United", url: "https://www.fasdunited.org", region: "USA" }, { name: "Canada FASD Research Network", url: "https://www.canfasd.ca", region: "Canada" }, { name: "NOFAS UK", url: "https://www.nofas-uk.org", region: "UK" }, { name: "FASD Europe", url: "https://www.fasdeurope.eu", region: "Europe" }],
    relatedConditions: ["adhd", "intellectual-disability", "anxiety-disorders", "learning-disabilities"]
  },
  {
    slug: "childhood-disintegrative-disorder",
    name: "Childhood Disintegrative Disorder",
    category: "developmental",
    prevalence: "Rare — 1–2 in 100,000 children",
    icdCode: "F84.3",
    alsoKnownAs: ["CDD", "Heller's Syndrome", "Disintegrative Psychosis"],
    overview: "Childhood disintegrative disorder is a rare condition in which children develop normally for at least 2 years and then lose previously acquired skills in multiple areas. It is now classified within the autism spectrum in DSM-5. The cause is unknown in most cases.",
    symptoms: ["Loss of previously acquired language skills", "Loss of social skills", "Loss of bowel or bladder control", "Loss of play skills", "Loss of motor skills", "Seizures (in many cases)", "Behavioral changes", "Regression to earlier developmental level"],
    diagnosis: ["Developmental history (regression after normal development)", "Autism diagnostic tools (ADOS-2, ADI-R)", "EEG (to rule out Landau-Kleffner)", "MRI brain", "Metabolic and genetic testing"],
    treatments: ["ABA therapy", "Speech-language therapy", "Occupational therapy", "Seizure management", "Behavioral support", "Special education", "Family support", "Psychiatric medications if needed"],
    resources: [{ name: "Autism Speaks (CDD resources)", url: "https://www.autismspeaks.org", region: "USA" }, { name: "National Autistic Society UK", url: "https://www.autism.org.uk", region: "UK" }],
    relatedConditions: ["autism-spectrum-disorder", "epilepsy", "rett-syndrome", "intellectual-disability"]
  },
  {
    slug: "social-communication-disorder",
    name: "Social (Pragmatic) Communication Disorder",
    category: "developmental",
    prevalence: "Estimated 7% of children",
    icdCode: "F80.89",
    alsoKnownAs: ["SCD", "Pragmatic Language Impairment", "Social Communication Disorder"],
    overview: "Social communication disorder is characterized by persistent difficulties in the social use of verbal and nonverbal communication. Unlike autism, there are no restricted or repetitive behaviors. SCD affects social participation, academic achievement, and occupational performance.",
    symptoms: ["Difficulty using language for social purposes", "Problems following social rules of communication", "Difficulty understanding implied meanings", "Trouble with conversational turn-taking", "Challenges with narrative and storytelling", "Difficulty adjusting communication style", "Social difficulties", "Academic challenges"],
    diagnosis: ["Speech-language pathology assessment", "Social communication measures (ADOS-2, CELF-5 Pragmatics)", "Rule out autism spectrum disorder", "Cognitive assessment", "Parent and teacher questionnaires"],
    treatments: ["Speech-language therapy (pragmatic language)", "Social skills groups", "School-based support", "Peer-mediated interventions", "Family education", "Environmental modifications", "Counseling for social anxiety"],
    resources: [{ name: "ASHA (American Speech-Language-Hearing Association)", url: "https://www.asha.org", region: "USA" }, { name: "RCSLT (Royal College of Speech and Language Therapists)", url: "https://www.rcslt.org", region: "UK" }],
    relatedConditions: ["autism-spectrum-disorder", "adhd", "speech-language-disorders", "learning-disabilities"]
  },
  {
    slug: "sensory-integration-dysfunction",
    name: "Sensory Integration Dysfunction",
    category: "neurological",
    prevalence: "5–16% of school-age children",
    icdCode: "F88",
    alsoKnownAs: ["Sensory Processing Disorder", "SPD", "Sensory Integration Disorder"],
    overview: "Sensory integration dysfunction (also called sensory processing disorder) occurs when the brain has trouble receiving and responding to information from the senses. It can cause over-sensitivity, under-sensitivity, or sensory-seeking behaviors. It often co-occurs with autism, ADHD, and developmental coordination disorder.",
    symptoms: ["Over-sensitivity to touch, sound, light, or movement", "Under-sensitivity (seeking intense sensory input)", "Poor motor coordination", "Difficulty with self-regulation", "Emotional meltdowns in response to sensory input", "Avoidance of certain textures, sounds, or environments", "Difficulty with transitions", "Feeding difficulties (texture aversions)"],
    diagnosis: ["Occupational therapy evaluation (Sensory Integration and Praxis Tests)", "Sensory Profile questionnaire", "Clinical observation", "Developmental history"],
    treatments: ["Sensory integration therapy (OT)", "Sensory diet (individualized sensory activities)", "Environmental modifications", "Deep pressure techniques", "Weighted vests or blankets", "School accommodations", "Parent education", "Collaboration with teachers"],
    resources: [{ name: "STAR Institute for Sensory Processing", url: "https://www.spdstar.org", region: "USA" }, { name: "Sensory Integration Network UK", url: "https://www.sensoryintegration.org.uk", region: "UK" }],
    relatedConditions: ["autism-spectrum-disorder", "adhd", "dyspraxia", "sensory-processing-disorder"]
  },
  {
    slug: "developmental-coordination-disorder",
    name: "Developmental Coordination Disorder",
    category: "developmental",
    prevalence: "5–6% of school-age children",
    icdCode: "F82",
    alsoKnownAs: ["DCD", "Dyspraxia", "Motor Learning Difficulty"],
    overview: "Developmental coordination disorder (DCD) is a neurodevelopmental condition characterized by significant difficulties in learning and performing coordinated motor skills. It affects daily activities, academic achievement, and social participation. DCD is not caused by intellectual disability or neurological conditions.",
    symptoms: ["Difficulty with fine motor tasks (writing, cutting, buttoning)", "Poor gross motor coordination (running, catching, throwing)", "Slow learning of new motor skills", "Difficulty with sports and physical activities", "Poor handwriting", "Organizational difficulties", "Low self-esteem", "Fatigue"],
    diagnosis: ["Movement Assessment Battery for Children (MABC-2)", "Developmental Coordination Disorder Questionnaire (DCDQ)", "Clinical observation", "Exclusion of other conditions"],
    treatments: ["Occupational therapy (task-oriented approach)", "Physical therapy", "Cognitive Orientation to daily Occupational Performance (CO-OP)", "Neuromotor Task Training (NTT)", "School accommodations", "Assistive technology", "Self-esteem building", "Parent and teacher education"],
    resources: [{ name: "DCD/Dyspraxia Consortium", url: "https://www.dcduk.org", region: "UK" }, { name: "Dyspraxia Foundation UK", url: "https://www.dyspraxiafoundation.org.uk", region: "UK" }, { name: "CanChild (DCD resources)", url: "https://www.canchild.ca", region: "Canada" }],
    relatedConditions: ["adhd", "dyslexia", "autism-spectrum-disorder", "sensory-processing-disorder"]
  },
  {
    slug: "childhood-apraxia-of-speech",
    name: "Childhood Apraxia of Speech",
    category: "developmental",
    prevalence: "1–2 per 1,000 children",
    icdCode: "R48.2",
    alsoKnownAs: ["CAS", "Verbal Dyspraxia", "Developmental Apraxia of Speech"],
    overview: "Childhood apraxia of speech is a motor speech disorder in which children have difficulty making accurate movements when speaking. The brain has difficulty planning and coordinating the movements needed for speech. CAS is not caused by muscle weakness.",
    symptoms: ["Inconsistent speech errors", "Difficulty with longer or more complex words", "Groping movements when trying to speak", "Limited speech sound inventory", "Prosody differences (unusual rhythm, stress, intonation)", "Difficulty imitating speech sounds", "Regression in speech under stress", "May have history of limited babbling"],
    diagnosis: ["Speech-language pathology evaluation", "Dynamic Motor Speech Evaluation", "Differential diagnosis from phonological disorders and dysarthria", "Developmental history"],
    treatments: ["Intensive speech-language therapy (frequent sessions)", "Motor learning principles (practice, feedback)", "Nuffield Dyspraxia Programme", "Rapid Syllable Transition Treatment (ReST)", "AAC (Augmentative and Alternative Communication)", "PROMPT therapy", "Parent coaching", "School speech therapy"],
    resources: [{ name: "Apraxia Kids", url: "https://www.apraxia-kids.org", region: "USA" }, { name: "CAS UK", url: "https://www.casuk.org.uk", region: "UK" }],
    relatedConditions: ["autism-spectrum-disorder", "down-syndrome", "speech-language-disorders", "dyspraxia"]
  },
  {
    slug: "selective-serotonin-reuptake-inhibitor-discontinuation",
    name: "Medication-Related Disability",
    category: "mental-health",
    prevalence: "Varies widely by medication type",
    icdCode: "T36-T50",
    alsoKnownAs: ["Medication Side Effects", "Iatrogenic Disability", "Drug-Induced Disability"],
    overview: "Medication-related disability refers to significant functional impairment caused by the side effects of prescribed or over-the-counter medications. This is particularly relevant in the disability community, where polypharmacy is common and medication side effects can significantly impact quality of life.",
    symptoms: ["Cognitive impairment ('medication fog')", "Fatigue and sedation", "Movement disorders (tardive dyskinesia)", "Weight gain", "Sexual dysfunction", "Emotional blunting", "Physical dependence and withdrawal", "Falls and balance problems"],
    diagnosis: ["Medication review", "Clinical assessment of side effects", "Functional assessment", "Review of medication interactions"],
    treatments: ["Medication review and optimization", "Dose reduction", "Medication switching", "Gradual tapering protocols", "Non-pharmacological alternatives", "Monitoring and follow-up", "Patient education", "Shared decision-making"],
    resources: [{ name: "Institute for Safe Medication Practices", url: "https://www.ismp.org", region: "USA" }, { name: "MIND UK (medication and mental health)", url: "https://www.mind.org.uk", region: "UK" }],
    relatedConditions: ["depression", "anxiety-disorders", "bipolar-disorder", "schizophrenia"]
  }
,
  {
    slug: "separation-anxiety",
    name: "Separation Anxiety Disorder",
    category: "mental-health",
    prevalence: "4–5% of children; 0.9–1.9% of adults; elevated in veterans transitioning from service",
    icdCode: "F93.0",
    alsoKnownAs: ["SAD", "Separation Anxiety", "Attachment Anxiety", "Transition Anxiety"],
    overview: "Separation Anxiety Disorder (SAD) is a mental health condition characterized by excessive fear or anxiety about separation from attachment figures or home. While commonly associated with children, it affects adults too — and is particularly relevant to veterans and military families. Service members and veterans may experience separation anxiety during deployment, homecoming transitions, or after leaving the structured military environment. The loss of unit cohesion, battle buddies, and military identity upon discharge can trigger profound separation distress. For military families, repeated separations during deployments can cause significant anxiety in both children and spouses. SAD is highly treatable with therapy and, when appropriate, medication.",
    symptoms: [
      "Excessive distress when separated from home or attachment figures",
      "Persistent worry about losing or harm coming to loved ones",
      "Reluctance or refusal to go out or be alone due to fear of separation",
      "Nightmares involving themes of separation",
      "Physical complaints (headaches, stomachaches, nausea) when separation is anticipated",
      "Difficulty sleeping away from home or without attachment figure nearby",
      "Clinging behavior or constant need for reassurance",
      "Panic attacks when separated or anticipating separation",
      "In veterans: difficulty adjusting to civilian life without military unit structure",
      "In veterans: grief over loss of military identity and camaraderie",
      "In military children: school refusal, regression, sleep problems during parental deployment",
      "In military spouses: chronic anxiety, hypervigilance, and isolation during deployment"
    ],
    diagnosis: [
      "Clinical interview using DSM-5 criteria (symptoms present for 4+ weeks in adults)",
      "Separation Anxiety Symptom Inventory (SASI)",
      "Child Separation Anxiety Scale (CSAS) for children",
      "Adult Separation Anxiety Questionnaire (ASA-27)",
      "Rule out generalized anxiety disorder, PTSD, agoraphobia, and adjustment disorder",
      "Assessment of military service history and transition stressors in veterans",
      "Functional impairment assessment across work, school, and relationships"
    ],
    treatments: [
      "Cognitive Behavioral Therapy (CBT) — primary evidence-based treatment",
      "Exposure and Response Prevention (ERP) — gradual exposure to separation",
      "Acceptance and Commitment Therapy (ACT)",
      "Family therapy — especially important for military families",
      "SSRI medications (sertraline, fluoxetine) — effective for adults with SAD",
      "Vet Center counseling for veterans adjusting to civilian life",
      "Military OneSource — free counseling for service members and families",
      "VA Caregiver Support Program for families of veterans",
      "Military Family Life Counselors (MFLCs) — free, confidential counseling on installations",
      "Peer support groups with other veterans navigating transition",
      "School-based support for military children during deployments",
      "Mindfulness and relaxation techniques"
    ],
    resources: [
      { name: "Veterans Crisis Line — Call 988, Press 1", url: "https://www.veteranscrisisline.net", region: "USA" },
      { name: "Military OneSource — Free Counseling", url: "https://www.militaryonesource.mil", region: "USA" },
      { name: "VA Caregiver Support Program", url: "https://www.caregiver.va.gov", region: "USA" },
      { name: "Vet Centers (VA readjustment counseling)", url: "https://www.va.gov/find-locations/?facilityType=vet_center", region: "USA" },
      { name: "Military Family Advisory Network", url: "https://militaryfamilyadvisorynetwork.org", region: "USA" },
      { name: "CAMH — Anxiety Disorders", url: "https://www.camh.ca/en/health-info/mental-illness-and-addiction-index/anxiety-disorders", region: "Canada" },
      { name: "Veterans Affairs Canada — Mental Health", url: "https://www.veterans.gc.ca/en/health-and-wellness/mental-health", region: "Canada" },
      { name: "PTSD UK (covers all trauma-related anxiety)", url: "https://www.ptsduk.org", region: "UK" },
      { name: "Open Arms — Australian Veterans & Families", url: "https://www.openarms.gov.au", region: "Australia" }
    ],
    relatedConditions: ["ptsd", "anxiety-disorders", "depression", "adjustment-disorder", "reactive-attachment-disorder"]
  },
  {
    slug: "postpartum-depression",
    name: "Postpartum Depression & Anxiety",
    category: "mental-health",
    icdCode: "F53.0",
    prevalence: "Affects 1 in 7 new mothers (approx. 15%); up to 1 in 10 new fathers",
    overview: "Postpartum depression (PPD) and postpartum anxiety (PPA) are mood disorders that occur after childbirth. PPD involves persistent sadness, exhaustion, and difficulty bonding with the baby. PPA involves excessive worry, racing thoughts, and physical symptoms like heart palpitations. Both are treatable medical conditions — not personal failures — and can affect any parent regardless of age, income, or previous mental health history.",
    symptoms: [
      "Persistent sadness, emptiness, or hopelessness",
      "Extreme fatigue beyond normal new-parent tiredness",
      "Difficulty bonding with the baby",
      "Withdrawing from family and friends",
      "Loss of appetite or overeating",
      "Inability to sleep even when baby sleeps",
      "Intense irritability or anger",
      "Fear of being a bad parent",
      "Intrusive thoughts about harming yourself or the baby",
      "Excessive worry and anxiety (postpartum anxiety)",
      "Racing thoughts, inability to relax",
      "Physical symptoms: dizziness, hot flashes, nausea (PPA)",
      "Postpartum psychosis (rare): hallucinations, delusions — requires immediate emergency care"
    ],
    diagnosis: [
      "Edinburgh Postnatal Depression Scale (EPDS) — standard screening tool",
      "PHQ-9 (Patient Health Questionnaire)",
      "Clinical interview with OB, midwife, or mental health provider",
      "Screening at 1-week, 1-month, and 2-month postpartum visits",
      "Self-screening available at postpartum.net"
    ],
    treatments: [
      "Therapy: Cognitive Behavioral Therapy (CBT) and Interpersonal Therapy (IPT) are first-line treatments",
      "Antidepressants: SSRIs (many safe during breastfeeding) — discuss with OB or psychiatrist",
      "Zuranolone (Zurzuvae): FDA-approved specifically for PPD (2023)",
      "Brexanolone (Zulresso): IV infusion for severe PPD",
      "Peer support groups: Postpartum Support International (PSI) warmline and groups",
      "Partner and family education and involvement",
      "Sleep support: accepting help, sleep scheduling",
      "Telehealth therapy for new parents who can't leave home easily",
      "Hormone therapy in some cases",
      "Inpatient psychiatric care for severe cases or postpartum psychosis"
    ],
    resources: [
      { name: "Postpartum Support International (PSI)", url: "https://www.postpartum.net", region: "USA/International" },
      { name: "PSI HelpLine: 1-800-944-4773", url: "tel:18009444773", region: "USA" },
      { name: "National Maternal Mental Health Hotline: 1-833-943-5746", url: "tel:18339435746", region: "USA" },
      { name: "SAMHSA National Helpline: 1-800-662-4357", url: "tel:18006624357", region: "USA" },
      { name: "PANDAS Foundation UK", url: "https://www.pandasfoundation.org.uk", region: "UK" },
      { name: "PANDA Australia: 1300 726 306", url: "https://www.panda.org.au", region: "Australia" },
      { name: "Pacific Post Partum Support Society", url: "https://postpartum.org", region: "Canada" },
      { name: "Postpartum Depression Alliance of Illinois", url: "https://ppdil.org", region: "USA" }
    ],
    relatedConditions: ["anxiety-disorders", "depression", "ptsd", "bipolar-disorder", "separation-anxiety"]
  },
  {
    slug: "fetal-alcohol-spectrum-disorder",
    name: "Fetal Alcohol Spectrum Disorder (FASD)",
    category: "developmental",
    icdCode: "Q86.0",
    prevalence: "Estimated 1–5% of the US population; leading preventable cause of intellectual disability",
    overview: "Fetal Alcohol Spectrum Disorder (FASD) is an umbrella term for a range of conditions caused by prenatal alcohol exposure. It includes Fetal Alcohol Syndrome (FAS), Partial FAS, Alcohol-Related Neurodevelopmental Disorder (ARND), and Alcohol-Related Birth Defects (ARBD). FASD causes lifelong physical, behavioral, and learning disabilities. There is no cure, but early diagnosis and appropriate support can significantly improve outcomes. FASD is 100% preventable — no amount of alcohol is safe during pregnancy.",
    symptoms: [
      "Distinctive facial features: smooth philtrum, thin upper lip, small eye openings",
      "Small head circumference (microcephaly)",
      "Below-average height and weight",
      "Intellectual disability (ranges from mild to severe)",
      "Learning disabilities: math, memory, and cause-and-effect reasoning",
      "Poor impulse control and difficulty with consequences",
      "Attention deficits and hyperactivity (often co-occurring ADHD)",
      "Difficulty understanding social cues and abstract concepts",
      "Sensory processing issues",
      "Sleep disturbances",
      "Poor adaptive functioning (daily living skills)",
      "Executive function deficits: planning, organization, time management",
      "Increased vulnerability to secondary disabilities: mental health disorders, legal issues, substance use",
      "Heart, kidney, or bone defects (ARBD)"
    ],
    diagnosis: [
      "Prenatal exposure to alcohol at any point during pregnancy",
      "No safe amount or type of alcohol during pregnancy",
      "First trimester exposure most critical for facial features",
      "Second and third trimester exposure affects brain development",
      "Genetic factors may influence severity of effects",
      "Maternal nutrition, stress, and other substances can compound effects"
    ],
    treatments: [
      "Early intervention services (birth to 3): speech, OT, PT",
      "Special education services with IEP accommodations",
      "Behavioral therapy: ABA, CBT adapted for FASD",
      "Medication for co-occurring ADHD, anxiety, or mood disorders",
      "Sensory integration therapy",
      "Social skills training",
      "Supported employment and vocational training",
      "Stable, nurturing home environment (protective factor)",
      "Parent and caregiver training in FASD-informed strategies",
      "Transition planning for adulthood: supported living, guardianship",
      "FASD-informed mental health services"
    ],
    resources: [
      { name: "FASD United (formerly NOFAS)", url: "https://fasdunited.org", region: "USA" },
      { name: "National Organization on Fetal Alcohol Syndrome (NOFAS)", url: "https://www.nofas.org", region: "USA" },
      { name: "CanFASD Research Network", url: "https://canfasd.ca", region: "Canada" },
      { name: "FASD Network of Southern Africa", url: "https://fasdnetwork.org", region: "International" },
      { name: "FASD Hub Australia", url: "https://www.fasdhub.org.au", region: "Australia" },
      { name: "FASD Trust UK", url: "https://www.fasdtrust.co.uk", region: "UK" },
      { name: "CDC FASD Resources", url: "https://www.cdc.gov/ncbddd/fasd", region: "USA" },
      { name: "FASD Informed Network (Canada)", url: "https://fasd.com", region: "Canada" }
    ],
    relatedConditions: ["adhd", "intellectual-disability", "autism-spectrum-disorder", "anxiety-disorders", "sensory-processing-disorder"]
  },
  {
    slug: "postural-orthostatic-tachycardia-syndrome",
    name: "Postural Orthostatic Tachycardia Syndrome (POTS)",
    category: "physical",
    prevalence: "Estimated 1–3 million people in the USA before the COVID-19 pandemic",
    icdCode: "G90.A",
    alsoKnownAs: ["POTS", "Postural Tachycardia Syndrome", "Orthostatic Intolerance"],
    overview: "Postural orthostatic tachycardia syndrome (POTS) is an autonomic nervous system disorder in which standing can trigger an unusually rapid heart rate along with lightheadedness, fatigue, palpitations, and difficulty tolerating upright activity. Symptoms and causes vary, so individual assessment is important.",
    symptoms: ["Lightheadedness or dizziness when standing", "Rapid heartbeat or palpitations", "Fatigue", "Exercise intolerance", "Headaches", "Nausea or digestive symptoms", "Brain fog or difficulty concentrating", "Fainting or near-fainting in some people"],
    diagnosis: ["Clinical history of symptoms when upright", "Heart rate and blood pressure measurements while lying down and standing", "Active stand test or tilt-table testing when appropriate", "Evaluation for other contributors to similar symptoms", "Referral to a clinician experienced in autonomic disorders when available"],
    treatments: ["Individualized care plan with an appropriate clinician", "Symptom-management and activity-pacing strategies", "Compression, hydration, sodium, exercise, or medication plans only when advised for the individual", "Treatment of identified contributing conditions", "School, workplace, and daily-living accommodations when symptoms limit function"],
    resources: [{ name: "Dysautonomia International — POTS", url: "https://www.dysautonomiainternational.org/page.php?ID=30", region: "International" }],
    relatedConditions: ["ehlers-danlos-syndrome", "chronic-fatigue-syndrome", "long-covid", "mast-cell-activation-syndrome"]
  },
  {
    slug: "mast-cell-activation-syndrome",
    name: "Mast Cell Activation Syndrome (MCAS)",
    category: "physical",
    prevalence: "Not well established; diagnosis requires specialist clinical evaluation",
    icdCode: "D89.4",
    alsoKnownAs: ["MCAS", "Mast Cell Activation Disorder"],
    overview: "Mast Cell Activation Syndrome (MCAS) describes recurrent episodes of symptoms linked to mast-cell mediator release. Because similar symptoms can have many causes, diagnosis requires a clinician to review the episode pattern, appropriate testing, and response to treatment.",
    symptoms: ["Hives, itching, flushing, or swelling", "Rapid pulse, low blood pressure, or fainting during severe reactions", "Wheezing, shortness of breath, or throat symptoms", "Nausea, vomiting, diarrhea, or abdominal pain", "Episodes that may affect more than one body system", "Symptoms that can resemble allergic or anaphylactic reactions"],
    diagnosis: ["Detailed history of recurrent episodes and possible triggers", "Assessment by an allergist/immunologist or another appropriate clinician", "Mast-cell mediator testing during an episode and at baseline when clinically indicated", "Evaluation for allergic, secondary, or clonal mast-cell conditions", "Emergency plan discussion when a person has severe allergic-type reactions"],
    treatments: ["Emergency care for severe allergic or breathing symptoms", "Individualized treatment and trigger plan from an appropriate clinician", "Medication decisions guided by an allergist/immunologist", "Symptom and episode tracking to support clinical review", "School, workplace, and caregiver planning for documented emergency instructions"],
    resources: [{ name: "American Academy of Allergy, Asthma & Immunology — MCAS", url: "https://www.aaaai.org/conditions-treatments/related-conditions/mcas", region: "USA" }],
    relatedConditions: ["postural-orthostatic-tachycardia-syndrome", "ehlers-danlos-syndrome", "anxiety-disorders", "long-covid"]
  },
  {
    slug: "long-covid",
    name: "Long COVID",
    category: "physical",
    prevalence: "Varies by population and virus exposure; public-health surveillance continues",
    icdCode: "U09.9",
    alsoKnownAs: ["Post-COVID Conditions", "Post-Acute Sequelae of SARS-CoV-2", "PASC"],
    overview: "Long COVID describes symptoms, conditions, or complications that can continue or develop after a COVID-19 infection. Experiences vary widely, and a person may need coordinated care for physical, cognitive, emotional, school, work, and daily-living impacts.",
    symptoms: ["Fatigue or worsening symptoms after exertion", "Difficulty thinking or concentrating", "Shortness of breath or chest symptoms", "Sleep problems", "Pain, headaches, or dizziness", "Changes in taste or smell", "Heart-rate or blood-pressure symptoms", "Mood changes or stress related to prolonged illness"],
    diagnosis: ["Clinical history including prior COVID-19 infection or suspected infection", "Review of new, recurring, or persistent symptoms and functional impact", "Assessment for other conditions that can cause similar symptoms", "Targeted testing or specialist referral based on symptoms", "Documentation for school or workplace accommodations when needed"],
    treatments: ["Individualized symptom management with a healthcare professional", "Activity pacing and rehabilitation plans tailored to the person", "Support for school, work, and daily-living adjustments", "Mental health and peer support when helpful", "Urgent evaluation for severe or new emergency symptoms"],
    resources: [{ name: "CDC — Long COVID", url: "https://www.cdc.gov/long-covid/", region: "USA" }],
    relatedConditions: ["postural-orthostatic-tachycardia-syndrome", "chronic-fatigue-syndrome", "anxiety-disorders", "depression"]
  }
];

// The legacy import contains multiple FASD records. Preserve the most complete
// record while exposing exactly one public card and route for each condition.
const normalizeConditionName = (name: string) => name.toLowerCase().replace(/\s*\([^)]*\)/g, "").trim();
export const conditions: Condition[] = Array.from(
  conditionCatalog.reduce((catalog, condition) => {
    catalog.set(normalizeConditionName(condition.name), condition);
    return catalog;
  }, new Map<string, Condition>()).values()
);
// Helper: get conditions by category
export const getConditionsByCategory = (category: Condition["category"]) =>
  conditions.filter(c => c.category === category);

// Helper: get condition by slug
export const getConditionBySlug = (slug: string) =>
  conditions.find(c => c.slug === slug);

// All unique categories
export const CONDITION_CATEGORIES: Condition["category"][] = [
  "neurological", "developmental", "physical", "sensory", "mental-health", "genetic", "learning"
];

export const CATEGORY_LABELS: Record<Condition["category"], string> = {
  "neurological": "Neurological",
  "developmental": "Developmental",
  "physical": "Physical",
  "sensory": "Sensory",
  "mental-health": "Mental Health",
  "genetic": "Genetic",
  "learning": "Learning"
};
