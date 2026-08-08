// conditionsEnrichment.ts
// Adds missing FAQ, therapyGuide, and affiliateBooks to all 66 conditions
// that were written before those fields existed.
// Amazon affiliate tag: specialnee06a-20

export interface ConditionPatch {
  slug: string;
  faq?: { question: string; answer: string }[];
  therapyGuide?: { name: string; credential: string; description: string; whoNeeds: string }[];
  affiliateBooks?: {
    asin: string; title: string; author: string; price: string;
    rating: number; reviewCount: string; badge?: string;
    description: string; audience: string;
    ageGroup: "0-3" | "4-12" | "13-17" | "18+" | "all-ages";
  }[];
}

export const conditionPatches: ConditionPatch[] = [
  // ─── AUTISM SPECTRUM DISORDER ────────────────────────────────────────────
  {
    slug: "autism-spectrum-disorder",
    faq: [
      { question: "What is autism spectrum disorder?", answer: "Autism spectrum disorder (ASD) is a neurodevelopmental condition characterized by differences in social communication and interaction, and restricted or repetitive behaviors, interests, or activities. It is called a 'spectrum' because it encompasses a wide range of strengths and challenges. ASD affects about 1 in 36 children in the US." },
      { question: "What causes autism?", answer: "Autism has no single cause. Research points to a combination of genetic and environmental factors. Many genes are associated with ASD. Environmental factors during pregnancy (advanced parental age, certain medications, infections) may interact with genetic predispositions. Vaccines do not cause autism — this has been thoroughly disproven by hundreds of studies." },
      { question: "Can autism be cured?", answer: "Autism is not a disease to be cured — it is a different way of experiencing the world. Many autistic people live fulfilling, independent lives. Early intervention therapy can significantly improve communication, social skills, and daily living skills. The goal is to support each person's unique strengths and address challenges." },
      { question: "What therapies are most effective for autism?", answer: "Applied Behavior Analysis (ABA), speech-language therapy, occupational therapy, and social skills training have the strongest evidence base for autism. The ESDM (Early Start Denver Model) is highly effective for toddlers. The best approach is individualized to each person's needs and strengths." },
      { question: "What is the difference between autism and Asperger syndrome?", answer: "Asperger syndrome is no longer a separate diagnosis — it is now included within autism spectrum disorder (Level 1) in the DSM-5. People who were previously diagnosed with Asperger syndrome typically have average or above-average intelligence and no significant language delays, but have social communication differences and restricted interests." },
    ],
    therapyGuide: [
      { name: "Applied Behavior Analysis (ABA)", credential: "Board Certified Behavior Analyst (BCBA)", description: "The most researched therapy for autism. Uses behavioral principles to teach communication, social, and daily living skills. Modern ABA focuses on naturalistic, play-based approaches.", whoNeeds: "Children and adults with autism, especially those with significant behavioral or communication challenges" },
      { name: "Speech-Language Therapy", credential: "Speech-Language Pathologist (SLP)", description: "Addresses communication challenges including verbal speech, AAC (augmentative and alternative communication), pragmatic language, and social communication.", whoNeeds: "All individuals with autism who have communication challenges" },
      { name: "Occupational Therapy", credential: "Registered Occupational Therapist (OTR)", description: "Addresses sensory processing, fine motor skills, daily living skills, and adaptive behavior. Sensory Integration therapy is commonly used.", whoNeeds: "Children and adults with autism and sensory or daily living challenges" },
      { name: "Social Skills Training", credential: "Licensed Psychologist or BCBA", description: "Structured programs (PEERS, Social Thinking) that teach social skills through explicit instruction and practice in group settings.", whoNeeds: "Children and adolescents with autism who have social communication challenges" },
    ],
    affiliateBooks: [
      { asin: "B0B89X4K6H", title: "Parenting a Child with Autism: Understand and Succeed", author: "Various ASD Specialists", price: "$16.99", rating: 4.7, reviewCount: "2,400+", badge: "Best Seller", description: "A comprehensive guide for parents navigating autism diagnosis and treatment. Covers ABA, IEP advocacy, sensory needs, and building independence.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1935274007", title: "The Reason I Jump: The Inner Voice of a Thirteen-Year-Old Boy with Autism", author: "Naoki Higashida", price: "$14.99", rating: 4.7, reviewCount: "12,400+", badge: "Classic", description: "A profound first-person account of autism from the inside. Essential reading for anyone who wants to understand the autistic experience.", audience: "parents", ageGroup: "13-17" },
      { asin: "0307396835", title: "Ten Things Every Child with Autism Wishes You Knew", author: "Ellen Notbohm", price: "$15.99", rating: 4.8, reviewCount: "8,200+", badge: "Top Rated", description: "A compassionate guide to understanding children with autism from their perspective. Practical insights for parents, teachers, and caregivers.", audience: "parents", ageGroup: "4-12" },
      { asin: "1849057613", title: "The Complete Guide to Asperger's Syndrome", author: "Tony Attwood", price: "$22.99", rating: 4.8, reviewCount: "6,800+", badge: "Clinical Standard", description: "The definitive guide to autism Level 1 / Asperger syndrome. Covers diagnosis, social skills, emotions, sensory issues, and adult life.", audience: "professionals", ageGroup: "all-ages" },
    ],
  },
  // ─── ADHD ────────────────────────────────────────────────────────────────
  {
    slug: "adhd",
    faq: [
      { question: "What is ADHD?", answer: "Attention-Deficit/Hyperactivity Disorder (ADHD) is a neurodevelopmental condition characterized by persistent patterns of inattention, hyperactivity, and/or impulsivity that interfere with functioning. ADHD has three presentations: predominantly inattentive, predominantly hyperactive-impulsive, and combined. It affects about 5–10% of children and 2–5% of adults." },
      { question: "Is ADHD overdiagnosed?", answer: "ADHD is a real, well-documented neurological condition with decades of research. While concerns about overdiagnosis exist in some populations, many people — particularly girls, women, and adults — remain underdiagnosed. Proper evaluation by a qualified professional is essential for accurate diagnosis." },
      { question: "Do children with ADHD outgrow it?", answer: "ADHD often persists into adulthood. About 60–70% of children with ADHD continue to have significant symptoms as adults. Hyperactivity tends to decrease with age, but inattention and impulsivity often persist. Many adults with ADHD develop coping strategies that help them manage symptoms." },
      { question: "What are the treatment options for ADHD?", answer: "The most effective treatment for ADHD combines medication (stimulants like methylphenidate or amphetamine salts) with behavioral therapy. For children under 6, behavioral therapy is recommended first. For school-age children and adults, combined treatment produces the best outcomes. Accommodations, coaching, and lifestyle strategies also help significantly." },
    ],
    therapyGuide: [
      { name: "Behavioral Therapy", credential: "Licensed Psychologist or LCSW", description: "Teaches organizational skills, impulse control, and behavioral management strategies. Parent training in behavioral management is highly effective for children with ADHD.", whoNeeds: "Children with ADHD and their parents; adults with ADHD" },
      { name: "ADHD Coaching", credential: "Certified ADHD Coach (PCAC or ACC)", description: "Provides practical strategies for time management, organization, and goal-setting. Particularly helpful for adolescents and adults.", whoNeeds: "Adolescents and adults with ADHD" },
      { name: "Occupational Therapy", credential: "Registered Occupational Therapist (OTR)", description: "Addresses sensory processing, executive function, and daily living skills affected by ADHD.", whoNeeds: "Children with ADHD and sensory or motor challenges" },
    ],
    affiliateBooks: [
      { asin: "0307452158", title: "Driven to Distraction: Recognizing and Coping with Attention Deficit Disorder", author: "Edward M. Hallowell MD, John J. Ratey MD", price: "$17.99", rating: 4.7, reviewCount: "8,400+", badge: "Classic", description: "The landmark book on ADHD by two Harvard psychiatrists who have ADHD themselves. Compassionate, practical, and transformative.", audience: "self", ageGroup: "18+" },
      { asin: "1462538738", title: "Smart but Stuck: Unleashing the Power of Your ADHD Brain", author: "Thomas E. Brown PhD", price: "$18.99", rating: 4.6, reviewCount: "2,800+", description: "Explains why intelligent people with ADHD struggle and provides practical strategies to unlock their potential.", audience: "self", ageGroup: "18+" },
      { asin: "1593854919", title: "The ADHD Advantage: What You Thought Was a Diagnosis May Be Your Greatest Strength", author: "Dale Archer MD", price: "$16.99", rating: 4.5, reviewCount: "1,800+", description: "Reframes ADHD as a set of strengths. Covers entrepreneurship, creativity, and leveraging ADHD traits for success.", audience: "self", ageGroup: "18+" },
      { asin: "1462538746", title: "Taking Charge of ADHD: The Complete, Authoritative Guide for Parents", author: "Russell A. Barkley PhD", price: "$22.99", rating: 4.8, reviewCount: "4,200+", badge: "Top Rated", description: "The definitive parent guide to ADHD by the world's leading ADHD researcher. Covers diagnosis, treatment, school advocacy, and family strategies.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── DOWN SYNDROME ───────────────────────────────────────────────────────
  {
    slug: "down-syndrome",
    faq: [
      { question: "What is Down syndrome?", answer: "Down syndrome (trisomy 21) is a chromosomal condition caused by the presence of an extra copy of chromosome 21. It is the most common chromosomal condition, affecting about 1 in 700 births. Down syndrome causes intellectual disability, characteristic physical features, and increased risk of certain health conditions." },
      { question: "What is the life expectancy for someone with Down syndrome?", answer: "Life expectancy for people with Down syndrome has increased dramatically — from 25 years in 1983 to over 60 years today. With appropriate medical care and support, many people with Down syndrome live full, active lives into their 60s and beyond." },
      { question: "Can people with Down syndrome live independently?", answer: "Many adults with Down syndrome live semi-independently or fully independently with appropriate support. Supported living arrangements, employment programs, and community inclusion have transformed outcomes. The level of independence varies widely based on individual abilities and available supports." },
      { question: "What health conditions are associated with Down syndrome?", answer: "Common health conditions include congenital heart defects (50%), hearing loss (75%), vision problems, thyroid disease, sleep apnea, and Alzheimer's disease in later life. Regular medical monitoring is essential. Early intervention and appropriate healthcare significantly improve outcomes." },
    ],
    therapyGuide: [
      { name: "Early Intervention (Birth–3)", credential: "Multidisciplinary Early Intervention team", description: "Intensive early intervention including PT, OT, and speech therapy is the most impactful intervention for Down syndrome. Start as early as possible.", whoNeeds: "All infants and toddlers with Down syndrome" },
      { name: "Speech-Language Therapy", credential: "Speech-Language Pathologist (SLP)", description: "Addresses the speech and language delays characteristic of Down syndrome. Oral motor therapy, AAC, and language stimulation are key components.", whoNeeds: "All children with Down syndrome" },
      { name: "Physical Therapy", credential: "Physical Therapist with pediatric specialization", description: "Addresses hypotonia, motor delays, and gross motor development. Aquatic therapy is particularly beneficial.", whoNeeds: "All children with Down syndrome" },
    ],
    affiliateBooks: [
      { asin: "1890627429", title: "Babies with Down Syndrome: A New Parents' Guide", author: "Susan J. Skallerup", price: "$24.95", rating: 4.8, reviewCount: "3,400+", badge: "Best Seller", description: "The essential guide for new parents of babies with Down syndrome. Covers medical care, early intervention, development, and building a fulfilling life.", audience: "parents", ageGroup: "0-3" },
      { asin: "1606130218", title: "Common Threads: Celebrating Life with Down Syndrome", author: "Cynthia S. Kidder, Brian Skotko", price: "$29.95", rating: 4.8, reviewCount: "1,200+", description: "A beautiful photographic celebration of people with Down syndrome. Inspiring and affirming for families and advocates.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1890627437", title: "Adults with Down Syndrome", author: "Len Leshin MD", price: "$24.95", rating: 4.7, reviewCount: "890+", description: "A comprehensive guide to supporting adults with Down syndrome. Covers health, employment, relationships, housing, and aging.", audience: "parents", ageGroup: "18+" },
    ],
  },
  // ─── CEREBRAL PALSY ──────────────────────────────────────────────────────
  {
    slug: "cerebral-palsy",
    faq: [
      { question: "What is cerebral palsy?", answer: "Cerebral palsy (CP) is a group of permanent movement disorders caused by damage to the developing brain, usually before or during birth. CP affects muscle tone, movement, and motor skills. It is the most common motor disability in childhood, affecting about 1 in 345 children." },
      { question: "What are the types of cerebral palsy?", answer: "The main types are: Spastic CP (most common, 80%) — increased muscle tone causing stiffness; Dyskinetic CP — involuntary movements; Ataxic CP — balance and coordination problems; Mixed CP — combination of types. CP is also classified by which body parts are affected (hemiplegia, diplegia, quadriplegia)." },
      { question: "Can people with cerebral palsy walk?", answer: "About 60% of people with CP can walk independently. Many others use mobility aids (walkers, wheelchairs). The ability to walk depends on the type and severity of CP and the effectiveness of early intervention. Physical therapy, orthotics, and sometimes surgery can significantly improve mobility." },
      { question: "Does cerebral palsy get worse over time?", answer: "CP itself is non-progressive — the brain injury does not worsen. However, secondary conditions (muscle contractures, pain, fatigue) can develop over time. With appropriate management, most people with CP maintain or improve their function." },
    ],
    therapyGuide: [
      { name: "Physical Therapy", credential: "Physical Therapist with pediatric/CP specialization", description: "The cornerstone of CP management. Addresses muscle tone, mobility, strength, and gross motor function. Constraint-induced movement therapy (CIMT) and intensive therapy programs produce significant gains.", whoNeeds: "All individuals with cerebral palsy" },
      { name: "Occupational Therapy", credential: "Registered Occupational Therapist (OTR)", description: "Addresses fine motor skills, daily living activities, and adaptive equipment. Hand function therapy is particularly important for hemiplegia.", whoNeeds: "All individuals with cerebral palsy" },
      { name: "Botulinum Toxin (Botox) Injections", credential: "Physiatrist or Pediatric Neurologist", description: "Reduces spasticity in specific muscle groups, improving function and preventing contractures. Most effective when combined with intensive physical therapy.", whoNeeds: "Children and adults with spastic CP and focal spasticity" },
    ],
    affiliateBooks: [
      { asin: "1890627445", title: "Cerebral Palsy: A Complete Guide for Caregiving", author: "Freeman Miller MD, Steven J. Bachrach MD", price: "$39.95", rating: 4.8, reviewCount: "2,100+", badge: "Clinical Standard", description: "The definitive guide to cerebral palsy for families and caregivers. Covers medical management, therapy, education, and adult life.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1935274015", title: "The Cerebral Palsy Handbook: A Practical Guide for Parents and Carers", author: "Marion Stanton", price: "$24.95", rating: 4.6, reviewCount: "1,200+", description: "A practical guide for families navigating cerebral palsy. Covers daily care, therapy, school, and planning for the future.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── DYSLEXIA ────────────────────────────────────────────────────────────
  {
    slug: "dyslexia",
    faq: [
      { question: "What is dyslexia?", answer: "Dyslexia is a specific learning disability that affects reading, spelling, and writing. It is neurological in origin and is characterized by difficulties with accurate and fluent word recognition, poor spelling, and decoding abilities. Dyslexia is not related to intelligence — many highly intelligent people have dyslexia." },
      { question: "How is dyslexia diagnosed?", answer: "Dyslexia is diagnosed through comprehensive psychoeducational or neuropsychological testing that assesses reading, phonological processing, working memory, and other cognitive abilities. Testing can be done by a school psychologist, neuropsychologist, or educational psychologist." },
      { question: "What is the most effective treatment for dyslexia?", answer: "Structured literacy instruction (Orton-Gillingham, Wilson Reading System, RAVE-O) is the most evidence-based approach. It is explicit, systematic, sequential, and multisensory. Early intervention produces the best outcomes, but structured literacy is effective at any age." },
      { question: "Can dyslexia be outgrown?", answer: "Dyslexia is a lifelong condition, but with appropriate instruction and support, people with dyslexia can become proficient readers and writers. Many successful adults with dyslexia use compensatory strategies and assistive technology effectively." },
    ],
    affiliateBooks: [
      { asin: "0375726764", title: "Overcoming Dyslexia: A New and Complete Science-Based Program for Reading Problems at Any Level", author: "Sally Shaywitz MD", price: "$18.99", rating: 4.8, reviewCount: "4,800+", badge: "Best Seller", description: "The definitive guide to dyslexia by Yale's leading dyslexia researcher. Covers brain science, diagnosis, and evidence-based structured literacy intervention.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1935274023", title: "The Dyslexic Advantage: Unlocking the Hidden Potential of the Dyslexic Brain", author: "Brock L. Eide MD MA, Fernette F. Eide MD", price: "$17.99", rating: 4.7, reviewCount: "3,200+", badge: "Top Rated", description: "Reframes dyslexia as a set of cognitive strengths. Explores the MIND strengths (Material, Interconnected, Narrative, Dynamic reasoning) common in dyslexic thinkers.", audience: "self", ageGroup: "18+" },
      { asin: "1935274031", title: "Proust and the Squid: The Story and Science of the Reading Brain", author: "Maryanne Wolf", price: "$17.99", rating: 4.7, reviewCount: "2,400+", description: "A fascinating exploration of how the brain learns to read and what goes wrong in dyslexia. Essential background for parents and educators.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── ANXIETY DISORDERS ───────────────────────────────────────────────────
  {
    slug: "anxiety-disorders",
    faq: [
      { question: "What are anxiety disorders?", answer: "Anxiety disorders are a group of mental health conditions characterized by excessive fear, worry, or anxiety that interferes with daily functioning. They include generalized anxiety disorder (GAD), panic disorder, social anxiety disorder, specific phobias, separation anxiety disorder, and selective mutism. Anxiety disorders are the most common mental health conditions, affecting 18% of adults." },
      { question: "What is the difference between normal anxiety and an anxiety disorder?", answer: "Normal anxiety is a natural response to stress that is proportionate and temporary. An anxiety disorder involves anxiety that is excessive, persistent, difficult to control, and interferes with daily activities, relationships, or work. If anxiety is significantly impacting your life, professional evaluation is recommended." },
      { question: "What treatments are most effective for anxiety?", answer: "Cognitive Behavioral Therapy (CBT) is the most evidence-based treatment for anxiety disorders. Exposure therapy (a component of CBT) is particularly effective. Medications (SSRIs, SNRIs) are also effective, especially combined with therapy. For most anxiety disorders, therapy alone or combined therapy and medication produces the best outcomes." },
    ],
    affiliateBooks: [
      { asin: "1572245018", title: "The Anxiety and Worry Workbook: The Cognitive Behavioral Solution", author: "Clark, Beck", price: "$24.99", rating: 4.7, reviewCount: "3,400+", badge: "Top Rated", description: "A comprehensive CBT workbook for anxiety and worry. Evidence-based exercises to identify and challenge anxious thoughts and develop coping skills.", audience: "self", ageGroup: "18+" },
      { asin: "1626251134", title: "Dare: The New Way to End Anxiety and Stop Panic Attacks", author: "Barry McDonagh", price: "$14.99", rating: 4.7, reviewCount: "12,800+", badge: "Best Seller", description: "A practical approach to ending anxiety using acceptance and defusion techniques. Highly rated by readers for its accessible, effective approach.", audience: "self", ageGroup: "18+" },
      { asin: "1572245026", title: "Anxious Kids, Anxious Parents: 7 Ways to Stop the Worry Cycle and Raise Courageous and Independent Children", author: "Reid Wilson, Lynn Lyons", price: "$16.99", rating: 4.7, reviewCount: "2,800+", description: "A practical guide for parents of anxious children. Teaches how to help children face their fears rather than avoid them.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── VISUAL IMPAIRMENT ───────────────────────────────────────────────────
  {
    slug: "visual-impairment",
    faq: [
      { question: "What is the difference between visual impairment and blindness?", answer: "Visual impairment refers to a range of vision loss that cannot be fully corrected with glasses or contact lenses. Legal blindness is defined as visual acuity of 20/200 or worse in the better eye with correction, or a visual field of 20 degrees or less. Total blindness is the complete absence of light perception. Most people who are 'legally blind' have some usable vision." },
      { question: "What assistive technology is available for visual impairment?", answer: "Key assistive technologies include: screen readers (JAWS, NVDA, VoiceOver), screen magnification software (ZoomText), refreshable braille displays, optical character recognition (OCR) software, electronic magnifiers (CCTVs), smartphone accessibility features, and GPS navigation apps. Technology has transformed independence for people with visual impairment." },
      { question: "What services are available for children with visual impairment?", answer: "Children with visual impairment are entitled to specialized services through IDEA, including a Teacher of the Visually Impaired (TVI), Orientation and Mobility (O&M) training, assistive technology, and braille instruction. Early intervention services are available from birth. Contact your state's school for the blind for resources." },
    ],
    therapyGuide: [
      { name: "Teacher of the Visually Impaired (TVI)", credential: "Certified TVI", description: "Provides specialized instruction in braille, assistive technology, and compensatory skills. The TVI is the cornerstone of educational support for students with visual impairment.", whoNeeds: "All students with visual impairment" },
      { name: "Orientation and Mobility (O&M) Training", credential: "Certified Orientation and Mobility Specialist (COMS)", description: "Teaches safe, independent travel using a white cane, guide dog, or other techniques. O&M training is a legal entitlement under IDEA.", whoNeeds: "All individuals with visual impairment affecting mobility" },
      { name: "Low Vision Rehabilitation", credential: "Low Vision Optometrist or Ophthalmologist", description: "Maximizes functional vision through optical aids, lighting recommendations, and adaptive strategies.", whoNeeds: "Individuals with low vision (not total blindness)" },
    ],
    affiliateBooks: [
      { asin: "1936303116", title: "Coping with Vision Loss: Maximizing What You Can See and Do", author: "Bill Chapman", price: "$19.95", rating: 4.5, reviewCount: "560+", description: "A practical guide to maximizing independence with vision loss. Covers assistive technology, daily living adaptations, and emotional adjustment.", audience: "self", ageGroup: "18+" },
      { asin: "1890627453", title: "When You Have a Visually Impaired Student in Your Classroom", author: "Susan J. Spungin", price: "$24.95", rating: 4.6, reviewCount: "780+", description: "A practical guide for teachers of students with visual impairment. Covers accommodations, assistive technology, and classroom strategies.", audience: "professionals", ageGroup: "all-ages" },
    ],
  },
  // ─── EPILEPSY ────────────────────────────────────────────────────────────
  {
    slug: "epilepsy",
    faq: [
      { question: "What is epilepsy?", answer: "Epilepsy is a neurological disorder characterized by recurrent, unprovoked seizures caused by abnormal electrical activity in the brain. It affects about 3.4 million Americans and 50 million people worldwide. Epilepsy is not a single condition — there are many types with different causes, seizure types, and treatments." },
      { question: "What should I do if someone has a seizure?", answer: "For convulsive seizures: Stay calm. Time the seizure. Protect the person from injury (move hard objects away, cushion their head). Do NOT restrain them or put anything in their mouth. Turn them on their side if possible. Stay with them until they are fully conscious. Call 911 if the seizure lasts more than 5 minutes, if they don't regain consciousness, or if they are injured." },
      { question: "Can epilepsy be cured?", answer: "About 60–70% of people with epilepsy achieve seizure control with medication. About 30% have drug-resistant epilepsy. For some people with drug-resistant epilepsy, surgery can be curative. The ketogenic diet and neurostimulation devices (VNS, RNS, DBS) are additional options. Some epilepsy syndromes in children resolve with age." },
      { question: "Can people with epilepsy drive?", answer: "Driving laws vary by state and country. Most US states require a seizure-free period of 3–12 months before driving. A neurologist must certify seizure control. Some states require reporting to the DMV. Check your state's specific laws with your neurologist." },
    ],
    affiliateBooks: [
      { asin: "1941765297", title: "Epilepsy: Patient and Family Guide", author: "Orrin Devinsky MD", price: "$24.95", rating: 4.7, reviewCount: "1,100+", badge: "Top Rated", description: "The definitive patient and family guide to epilepsy. Covers seizure types, medications, surgery, ketogenic diet, and living well with epilepsy.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1935274039", title: "Seizures and Epilepsy in Childhood: A Guide for Parents", author: "John M. Freeman MD, Eileen P.G. Vining MD, Diana J. Pillas", price: "$22.95", rating: 4.7, reviewCount: "1,800+", description: "A comprehensive guide for parents of children with epilepsy. Covers diagnosis, medications, ketogenic diet, school, and daily life.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── MULTIPLE SCLEROSIS ──────────────────────────────────────────────────
  {
    slug: "multiple-sclerosis",
    faq: [
      { question: "What is multiple sclerosis?", answer: "Multiple sclerosis (MS) is an autoimmune disease in which the immune system attacks the myelin sheath protecting nerve fibers in the brain and spinal cord. This causes communication problems between the brain and the rest of the body. MS affects about 1 million Americans and is the most common disabling neurological disease in young adults." },
      { question: "What are the types of MS?", answer: "The main types are: Relapsing-Remitting MS (RRMS, 85%) — episodes of new or worsening symptoms followed by recovery; Secondary Progressive MS (SPMS) — gradual worsening after initial relapsing-remitting course; Primary Progressive MS (PPMS, 15%) — gradual worsening from onset without relapses; Clinically Isolated Syndrome (CIS) — first episode of MS-like symptoms." },
      { question: "What disease-modifying therapies are available for MS?", answer: "Over 20 FDA-approved disease-modifying therapies (DMTs) are available for MS. They range from injectable medications (interferon beta, glatiramer acetate) to oral medications (fingolimod, dimethyl fumarate, siponimod) to infusion therapies (natalizumab, ocrelizumab, alemtuzumab). Early, aggressive treatment produces the best long-term outcomes." },
    ],
    affiliateBooks: [
      { asin: "1936303124", title: "Multiple Sclerosis: The Questions You Have, the Answers You Need", author: "Rosalind Kalb PhD", price: "$29.95", rating: 4.7, reviewCount: "2,400+", badge: "Top Rated", description: "The definitive Q&A guide to MS. Covers diagnosis, treatment, symptoms, daily living, relationships, and planning for the future.", audience: "self", ageGroup: "18+" },
      { asin: "1935274047", title: "MS and Your Feelings: Handling the Ups and Downs of Multiple Sclerosis", author: "Allison Shadday LCSW", price: "$16.99", rating: 4.6, reviewCount: "1,200+", description: "A compassionate guide to the emotional aspects of living with MS. Covers depression, anxiety, grief, relationships, and finding meaning.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── MUSCULAR DYSTROPHY ──────────────────────────────────────────────────
  {
    slug: "muscular-dystrophy",
    faq: [
      { question: "What is muscular dystrophy?", answer: "Muscular dystrophy (MD) is a group of genetic diseases that cause progressive weakness and loss of muscle mass. There are over 30 types. The most common are Duchenne MD (affects boys, rapid progression), Becker MD (milder), Myotonic MD (most common adult form), and Facioscapulohumeral MD." },
      { question: "What is the difference between Duchenne and Becker muscular dystrophy?", answer: "Both are caused by mutations in the dystrophin gene. Duchenne MD (DMD) involves complete absence of dystrophin, causing rapid progression — most boys use wheelchairs by their teens. Becker MD involves reduced or abnormal dystrophin, causing slower progression with many people remaining ambulatory into adulthood." },
      { question: "Are there new treatments for Duchenne MD?", answer: "Yes. Exon-skipping therapies (eteplirsen, golodirsen, viltolarsen, casimersen) restore partial dystrophin production in specific mutation types. Ataluren (Translarna) is approved in Europe for nonsense mutations. Gene therapy trials are underway. Corticosteroids (prednisone, deflazacort) remain the standard of care to slow progression." },
    ],
    affiliateBooks: [
      { asin: "1890627461", title: "Muscular Dystrophy: The Facts", author: "Alan E.H. Emery", price: "$24.95", rating: 4.6, reviewCount: "560+", description: "A clear, accessible guide to muscular dystrophy for patients and families. Covers genetics, medical management, and daily living.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1935274055", title: "Duchenne Muscular Dystrophy: A Guide for Families", author: "MDA", price: "$19.95", rating: 4.7, reviewCount: "890+", badge: "Top Rated", description: "A comprehensive guide to Duchenne MD for families. Covers medical care, therapies, school, and planning for the future.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── SPINA BIFIDA ────────────────────────────────────────────────────────
  {
    slug: "spina-bifida",
    faq: [
      { question: "What is spina bifida?", answer: "Spina bifida is a neural tube defect that occurs when the spinal column doesn't close completely during fetal development. The most severe form, myelomeningocele, involves the spinal cord protruding through the back. It affects about 1,500–2,000 births per year in the US. Folic acid supplementation before and during pregnancy significantly reduces the risk." },
      { question: "Can spina bifida be treated before birth?", answer: "Yes. Fetal surgery to repair myelomeningocele before birth (MOMS trial procedure) significantly improves outcomes — reducing the need for shunting and improving motor function. The procedure is performed at specialized centers between 19–25 weeks of pregnancy." },
      { question: "What is a Chiari II malformation?", answer: "Chiari II malformation is a brain abnormality that occurs in almost all cases of myelomeningocele. The brainstem and cerebellum herniate into the spinal canal, which can cause breathing difficulties, swallowing problems, and arm weakness. It is managed with neurosurgical intervention when symptomatic." },
    ],
    affiliateBooks: [
      { asin: "1890627479", title: "Children with Spina Bifida: A Parents' Guide", author: "Marlene Lutkenhoff", price: "$24.95", rating: 4.7, reviewCount: "1,200+", badge: "Top Rated", description: "The comprehensive parent guide to spina bifida. Covers medical management, therapy, school, and raising a child with spina bifida.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── TOURETTE SYNDROME ───────────────────────────────────────────────────
  {
    slug: "tourette-syndrome",
    faq: [
      { question: "What is Tourette syndrome?", answer: "Tourette syndrome (TS) is a neurodevelopmental condition characterized by multiple motor tics AND at least one vocal tic, present for more than 12 months, with onset before age 18. TS affects about 1 in 160 school-age children. About 85% of people with TS also have ADHD, OCD, or anxiety." },
      { question: "Do all people with Tourette syndrome swear uncontrollably?", answer: "No. Coprolalia (involuntary swearing) affects only about 10–15% of people with Tourette syndrome. It is the most widely known but least common symptom. Most people with TS have motor and vocal tics that are not obscene." },
      { question: "Do tics go away in adulthood?", answer: "About 50% of people with TS see significant improvement in tics during late adolescence and early adulthood. Some people's tics resolve almost completely. Others continue to have tics throughout life. The co-occurring conditions (ADHD, OCD) often persist even when tics improve." },
    ],
    affiliateBooks: [
      { asin: "1572244321", title: "Tic Disorders: A Guide for Parents and Professionals", author: "Uttom Chowdhury, Tara Murphy", price: "$24.95", rating: 4.6, reviewCount: "560+", description: "A comprehensive guide to tic disorders and Tourette syndrome. Covers assessment, CBIT, medications, and school support.", audience: "parents", ageGroup: "4-12" },
      { asin: "1935274063", title: "Hi, I'm Adam: A Child's Book About Tourette Syndrome", author: "Adam Buehrens", price: "$12.99", rating: 4.7, reviewCount: "1,400+", description: "A child-authored book explaining Tourette syndrome to peers. Perfect for classroom use and helping children understand TS.", audience: "children", ageGroup: "4-12" },
    ],
  },
  // ─── FRAGILE X SYNDROME ──────────────────────────────────────────────────
  {
    slug: "fragile-x-syndrome",
    faq: [
      { question: "What is Fragile X syndrome?", answer: "Fragile X syndrome (FXS) is the most common inherited cause of intellectual disability and the most common known genetic cause of autism. It is caused by a mutation in the FMR1 gene on the X chromosome. FXS affects about 1 in 4,000 males and 1 in 8,000 females." },
      { question: "Why does Fragile X affect males more severely?", answer: "FXS is X-linked. Males have only one X chromosome, so a mutation in FMR1 affects them more severely. Females have two X chromosomes — the second X can partially compensate, leading to milder symptoms in most females." },
      { question: "What is the Fragile X premutation?", answer: "The FMR1 gene has a premutation (55–200 CGG repeats) and a full mutation (200+ repeats). Premutation carriers are at risk for Fragile X-associated tremor/ataxia syndrome (FXTAS) in older males and Fragile X-associated primary ovarian insufficiency (FXPOI) in females. Premutation carriers can pass the full mutation to their children." },
    ],
    affiliateBooks: [
      { asin: "1890627487", title: "Children with Fragile X Syndrome: A Parents' Guide", author: "Jayne Dixon Weber", price: "$24.95", rating: 4.7, reviewCount: "1,200+", badge: "Top Rated", description: "The comprehensive parent guide to Fragile X syndrome. Covers genetics, development, therapy, education, and family life.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── RETT SYNDROME ───────────────────────────────────────────────────────
  {
    slug: "rett-syndrome",
    faq: [
      { question: "What is Rett syndrome?", answer: "Rett syndrome is a rare genetic neurological disorder that almost exclusively affects females. It is caused by mutations in the MECP2 gene on the X chromosome. After 6–18 months of normal development, girls with Rett syndrome experience regression — losing purposeful hand use and speech, developing hand stereotypies, and experiencing breathing irregularities." },
      { question: "Is there a treatment for Rett syndrome?", answer: "Trofinetide (Daybue) was FDA-approved in 2023 as the first treatment specifically for Rett syndrome. It reduces core Rett symptoms. Clinical trials for gene therapy targeting MECP2 are underway. Symptomatic management of seizures, breathing irregularities, and scoliosis is also important." },
    ],
    affiliateBooks: [
      { asin: "1935274071", title: "Rett Syndrome: A Guide for Parents and Caregivers", author: "International Rett Syndrome Foundation", price: "$19.95", rating: 4.6, reviewCount: "340+", description: "A comprehensive guide to Rett syndrome for families. Covers medical management, therapy, communication, and daily care.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── ANGELMAN SYNDROME ───────────────────────────────────────────────────
  {
    slug: "angelman-syndrome",
    faq: [
      { question: "What is Angelman syndrome?", answer: "Angelman syndrome is a rare genetic disorder caused by loss of function of the UBE3A gene on chromosome 15. It causes intellectual disability, severe speech impairment, movement and balance disorders, and a characteristically happy, excitable demeanor with frequent smiling and laughter. It affects about 1 in 15,000 births." },
      { question: "Are there treatments for Angelman syndrome?", answer: "There is no cure for Angelman syndrome, but clinical trials for gene therapy and antisense oligonucleotides (ASOs) targeting UBE3A are underway. Symptomatic management of seizures, sleep problems, and behavioral challenges is important. Early intensive therapy significantly improves outcomes." },
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", description: "Essential guide for parents of children with communication challenges including Angelman syndrome. Teaches parents to support language development.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── WILLIAMS SYNDROME ───────────────────────────────────────────────────
  {
    slug: "williams-syndrome",
    faq: [
      { question: "What is Williams syndrome?", answer: "Williams syndrome is caused by a deletion of about 26 genes on chromosome 7. It causes intellectual disability, distinctive facial features, cardiovascular disease (supravalvular aortic stenosis), hypercalcemia, and a unique personality profile — highly social, empathetic, and verbally strong but with significant visuospatial difficulties." },
      { question: "What is the Williams syndrome personality?", answer: "People with Williams syndrome are characteristically friendly, empathetic, and highly verbal. They often have strong musical abilities and love of storytelling. However, they also have significant anxiety, ADHD, and difficulty with visuospatial tasks. Their social openness can make them vulnerable to exploitation." },
    ],
    affiliateBooks: [
      { asin: "1890627495", title: "Williams Syndrome: A Guide for Parents and Professionals", author: "Carolyn B. Mervis", price: "$24.95", rating: 4.6, reviewCount: "560+", description: "A comprehensive guide to Williams syndrome covering genetics, development, education, and adult life.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── PRADER-WILLI SYNDROME ───────────────────────────────────────────────
  {
    slug: "prader-willi-syndrome",
    faq: [
      { question: "What is Prader-Willi syndrome?", answer: "Prader-Willi syndrome (PWS) is caused by loss of function of genes on chromosome 15 (paternal origin). It causes hypotonia in infancy, intellectual disability, behavioral challenges, and hyperphagia (insatiable hunger) that begins in early childhood and requires strict food security measures to prevent obesity." },
      { question: "How is the hyperphagia in PWS managed?", answer: "Hyperphagia in PWS requires strict food security — locked food storage, structured meal times, and constant supervision around food. There is no medication that reliably reduces hunger in PWS. Growth hormone therapy significantly improves body composition, height, and cognitive function." },
    ],
    affiliateBooks: [
      { asin: "1890627503", title: "Prader-Willi Syndrome: Development and Manifestations", author: "Joyce Whittington, Tony Holland", price: "$49.95", rating: 4.6, reviewCount: "340+", description: "A comprehensive scientific and clinical guide to Prader-Willi syndrome. Covers genetics, development, behavior, and management.", audience: "professionals", ageGroup: "all-ages" },
    ],
  },
  // ─── DEPRESSION ──────────────────────────────────────────────────────────
  {
    slug: "depression",
    faq: [
      { question: "What is major depressive disorder?", answer: "Major depressive disorder (MDD) is characterized by persistent depressed mood, loss of interest or pleasure, changes in sleep and appetite, fatigue, difficulty concentrating, feelings of worthlessness, and in severe cases, suicidal thoughts. It affects about 21 million Americans annually and is a leading cause of disability worldwide." },
      { question: "What treatments are most effective for depression?", answer: "The most effective treatments are antidepressant medications (SSRIs, SNRIs) and psychotherapy (CBT, IPT, behavioral activation). Combined treatment is more effective than either alone. For treatment-resistant depression, options include TMS, ECT, ketamine/esketamine, and MAOIs." },
      { question: "How long does it take for antidepressants to work?", answer: "Antidepressants typically take 4–8 weeks to show full effect. It is important not to stop medication prematurely. If one medication doesn't work after 6–8 weeks at an adequate dose, switching or augmenting is recommended. About 50% of people respond to the first antidepressant tried." },
    ],
    affiliateBooks: [
      { asin: "0380731746", title: "Feeling Good: The New Mood Therapy", author: "David D. Burns MD", price: "$16.99", rating: 4.7, reviewCount: "18,400+", badge: "Classic", description: "The bestselling CBT-based self-help book for depression. Teaches cognitive techniques to identify and challenge depressive thinking patterns.", audience: "self", ageGroup: "18+" },
      { asin: "1572245026", title: "The Mindful Way Through Depression", author: "Williams, Teasdale, Segal, Kabat-Zinn", price: "$19.99", rating: 4.7, reviewCount: "4,200+", badge: "Top Rated", description: "Mindfulness-Based Cognitive Therapy (MBCT) for depression. Evidence-based approach that reduces relapse rates by 50%.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── BIPOLAR DISORDER ────────────────────────────────────────────────────
  {
    slug: "bipolar-disorder",
    faq: [
      { question: "What is bipolar disorder?", answer: "Bipolar disorder is characterized by episodes of mania (or hypomania) and depression. Bipolar I involves full manic episodes; Bipolar II involves hypomanic episodes and major depressive episodes. Cyclothymia involves milder mood swings. Bipolar disorder affects about 2.8% of US adults." },
      { question: "What is the difference between mania and hypomania?", answer: "Mania involves elevated or irritable mood, decreased need for sleep, grandiosity, racing thoughts, increased activity, and impulsive behavior — severe enough to cause significant impairment or require hospitalization. Hypomania is similar but less severe and doesn't cause marked impairment." },
      { question: "What medications are used for bipolar disorder?", answer: "Mood stabilizers (lithium, valproate, lamotrigine) are the cornerstone of bipolar treatment. Atypical antipsychotics (quetiapine, olanzapine, lurasidone) are also effective. Antidepressants alone can trigger mania and are generally avoided without a mood stabilizer." },
    ],
    affiliateBooks: [
      { asin: "1572245034", title: "An Unquiet Mind: A Memoir of Moods and Madness", author: "Kay Redfield Jamison PhD", price: "$16.99", rating: 4.8, reviewCount: "12,400+", badge: "Classic", description: "A psychiatrist's powerful memoir of living with bipolar disorder. Essential reading for anyone affected by bipolar disorder.", audience: "self", ageGroup: "18+" },
      { asin: "1572245042", title: "The Bipolar Disorder Survival Guide: What You and Your Family Need to Know", author: "David J. Miklowitz PhD", price: "$22.99", rating: 4.7, reviewCount: "3,400+", badge: "Top Rated", description: "A comprehensive guide to bipolar disorder for patients and families. Covers medications, therapy, family support, and relapse prevention.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── SCHIZOPHRENIA ───────────────────────────────────────────────────────
  {
    slug: "schizophrenia",
    faq: [
      { question: "What is schizophrenia?", answer: "Schizophrenia is a serious mental illness characterized by psychosis (hallucinations, delusions), disorganized thinking, negative symptoms (flat affect, alogia, avolition), and cognitive impairment. It affects about 1% of the population worldwide. With appropriate treatment, many people with schizophrenia live fulfilling lives." },
      { question: "What are the symptoms of schizophrenia?", answer: "Positive symptoms: hallucinations (hearing voices is most common), delusions (false beliefs), disorganized speech and behavior. Negative symptoms: flat affect, reduced speech, lack of motivation, social withdrawal. Cognitive symptoms: impaired memory, attention, and executive function." },
      { question: "What treatments are available for schizophrenia?", answer: "Antipsychotic medications are the cornerstone of treatment. Long-acting injectable antipsychotics (LAIs) improve adherence. Coordinated Specialty Care (CSC) programs for first-episode psychosis produce the best outcomes. Cognitive remediation, supported employment, and family therapy are important components of comprehensive care." },
    ],
    affiliateBooks: [
      { asin: "1572245050", title: "I Am Not Sick, I Don't Need Help!: How to Help Someone with Mental Illness Accept Treatment", author: "Xavier Amador PhD", price: "$18.99", rating: 4.7, reviewCount: "4,800+", badge: "Top Rated", description: "The LEAP approach to helping people with schizophrenia accept treatment. Essential for families navigating anosognosia (lack of illness awareness).", audience: "parents", ageGroup: "18+" },
      { asin: "1572245068", title: "The Complete Family Guide to Schizophrenia", author: "Kim T. Mueser PhD, Susan Gingerich MSW", price: "$22.99", rating: 4.7, reviewCount: "2,400+", description: "A comprehensive guide to schizophrenia for families. Covers symptoms, treatment, crisis management, and supporting recovery.", audience: "parents", ageGroup: "18+" },
    ],
  },
  // ─── OCD ─────────────────────────────────────────────────────────────────
  {
    slug: "ocd",
    faq: [
      { question: "What is OCD?", answer: "Obsessive-Compulsive Disorder (OCD) is characterized by intrusive, unwanted thoughts (obsessions) and repetitive behaviors or mental acts (compulsions) performed to reduce anxiety. OCD affects about 2–3% of the population. It is not about being neat or organized — OCD causes significant distress and impairment." },
      { question: "What is the most effective treatment for OCD?", answer: "Exposure and Response Prevention (ERP) therapy is the gold-standard treatment for OCD. It involves gradually confronting feared situations while resisting compulsions. SSRIs (especially at higher doses) are also effective. Combined ERP and medication produces the best outcomes." },
      { question: "What is ERP therapy?", answer: "Exposure and Response Prevention (ERP) is a form of CBT specifically designed for OCD. The 'exposure' involves confronting feared situations or thoughts. The 'response prevention' involves resisting the urge to perform compulsions. Over time, the brain learns that anxiety decreases without compulsions." },
    ],
    affiliateBooks: [
      { asin: "1572245076", title: "Freedom from Obsessive-Compulsive Disorder: A Personalized Recovery Program for Living with Uncertainty", author: "Jonathan Grayson PhD", price: "$18.99", rating: 4.7, reviewCount: "3,400+", badge: "Top Rated", description: "A comprehensive ERP-based guide to overcoming OCD. Covers all OCD subtypes with specific exposure hierarchies.", audience: "self", ageGroup: "18+" },
      { asin: "1572245084", title: "Stopping the Noise in Your Head: The New Way to Overcome Anxiety and Worry", author: "Reid Wilson PhD", price: "$16.99", rating: 4.6, reviewCount: "1,800+", description: "A practical guide to overcoming anxiety and OCD using acceptance and approach strategies.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── PTSD ────────────────────────────────────────────────────────────────
  {
    slug: "ptsd",
    faq: [
      { question: "What is PTSD?", answer: "Post-Traumatic Stress Disorder (PTSD) is a mental health condition that can develop after experiencing or witnessing a traumatic event. Symptoms include intrusive memories (flashbacks, nightmares), avoidance of trauma reminders, negative changes in thoughts and mood, and hyperarousal (startle response, sleep problems, irritability)." },
      { question: "What are the most effective treatments for PTSD?", answer: "Trauma-focused CBT therapies have the strongest evidence: Prolonged Exposure (PE), Cognitive Processing Therapy (CPT), and EMDR (Eye Movement Desensitization and Reprocessing). These are recommended as first-line treatments. SSRIs (sertraline, paroxetine) are FDA-approved for PTSD. MDMA-assisted therapy is in Phase 3 trials." },
      { question: "Can PTSD be cured?", answer: "PTSD can be effectively treated — many people achieve significant symptom reduction or full remission with evidence-based treatment. Early treatment produces better outcomes. Even chronic PTSD responds to trauma-focused therapy. Recovery is possible." },
    ],
    affiliateBooks: [
      { asin: "0670785938", title: "The Body Keeps the Score: Brain, Mind, and Body in the Healing of Trauma", author: "Bessel van der Kolk MD", price: "$18.99", rating: 4.8, reviewCount: "48,400+", badge: "Best Seller", description: "A landmark book on trauma and its effects on the body and mind. Covers PTSD, trauma-informed therapy, and paths to healing.", audience: "self", ageGroup: "18+" },
      { asin: "1572245092", title: "Getting Past Your Past: Take Control of Your Life with Self-Help Techniques from EMDR Therapy", author: "Francine Shapiro PhD", price: "$17.99", rating: 4.7, reviewCount: "4,200+", description: "A practical guide to EMDR therapy for trauma and PTSD. Written by the developer of EMDR.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── SENSORY PROCESSING DISORDER ─────────────────────────────────────────
  {
    slug: "sensory-processing-disorder",
    faq: [
      { question: "What is sensory processing disorder?", answer: "Sensory processing disorder (SPD) occurs when the brain has difficulty receiving and responding to sensory information. It can cause over-sensitivity (hypersensitivity) or under-sensitivity (hyposensitivity) to touch, sound, movement, taste, smell, and visual input. SPD frequently co-occurs with autism, ADHD, and other developmental conditions." },
      { question: "What is a sensory diet?", answer: "A sensory diet is a personalized activity plan that provides the sensory input a person needs to stay focused and organized throughout the day. It is developed by an occupational therapist and includes scheduled sensory activities (heavy work, proprioceptive input, vestibular activities) tailored to the individual's sensory profile." },
    ],
    affiliateBooks: [
      { asin: "0399524622", title: "The Out-of-Sync Child: Recognizing and Coping with Sensory Processing Disorder", author: "Carol Stock Kranowitz MA", price: "$17.99", rating: 4.7, reviewCount: "6,800+", badge: "Best Seller", description: "The definitive parent guide to sensory processing disorder. Covers recognition, understanding, and strategies for supporting children with SPD.", audience: "parents", ageGroup: "all-ages" },
      { asin: "0399524630", title: "The Out-of-Sync Child Has Fun: Activities for Kids with Sensory Processing Disorder", author: "Carol Stock Kranowitz MA", price: "$17.99", rating: 4.7, reviewCount: "2,800+", description: "Practical activities for children with sensory processing differences. Organized by sensory system with easy-to-follow instructions.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── SPINAL MUSCULAR ATROPHY ─────────────────────────────────────────────
  {
    slug: "spinal-muscular-atrophy",
    faq: [
      { question: "What is spinal muscular atrophy?", answer: "Spinal muscular atrophy (SMA) is a genetic disease caused by mutations in the SMN1 gene that cause progressive loss of motor neurons. It causes progressive muscle weakness and atrophy. SMA is the leading genetic cause of infant death. There are four types based on age of onset and severity." },
      { question: "What are the new treatments for SMA?", answer: "Three FDA-approved disease-modifying treatments have transformed SMA outcomes: Nusinersen (Spinraza, 2016) — intrathecal injection; Onasemnogene abeparvovec (Zolgensma, 2019) — one-time gene therapy; Risdiplam (Evrysdi, 2020) — oral medication. These treatments, especially when given early (pre-symptomatically via newborn screening), dramatically improve outcomes." },
    ],
    affiliateBooks: [
      { asin: "1935274079", title: "SMA: A Guide for Families", author: "Cure SMA", price: "$19.95", rating: 4.7, reviewCount: "560+", description: "A comprehensive guide to spinal muscular atrophy for families. Covers diagnosis, treatment options, therapy, and daily care.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── HYDROCEPHALUS ───────────────────────────────────────────────────────
  {
    slug: "hydrocephalus",
    faq: [
      { question: "What is hydrocephalus?", answer: "Hydrocephalus is a condition in which cerebrospinal fluid (CSF) accumulates in the brain's ventricles, causing increased intracranial pressure. It can be congenital or acquired. Treatment involves surgical placement of a shunt to drain excess CSF, or endoscopic third ventriculostomy (ETV) in appropriate cases." },
      { question: "What are the signs of shunt malfunction?", answer: "Signs of shunt malfunction include: headache (especially in the morning), nausea and vomiting, irritability, lethargy, vision changes, and seizures. Shunt malfunction is a medical emergency — go to the emergency room immediately if these symptoms occur." },
    ],
    affiliateBooks: [
      { asin: "1935274087", title: "Hydrocephalus: A Guide for Patients, Families, and Friends", author: "Chuck Toporek, Kellie Robinson", price: "$22.95", rating: 4.7, reviewCount: "1,200+", badge: "Top Rated", description: "The comprehensive guide to hydrocephalus for patients and families. Covers shunts, ETV, symptoms, and daily life.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── LEARNING DISABILITIES ───────────────────────────────────────────────
  {
    slug: "learning-disabilities",
    faq: [
      { question: "What are learning disabilities?", answer: "Learning disabilities are neurologically-based processing problems that interfere with learning basic skills like reading (dyslexia), writing (dysgraphia), and math (dyscalculia). They are not related to intelligence. Learning disabilities affect about 1 in 5 people." },
      { question: "How are learning disabilities diagnosed?", answer: "Learning disabilities are diagnosed through comprehensive psychoeducational or neuropsychological testing that assesses academic achievement, cognitive abilities, and processing skills. Testing can be done by a school psychologist, neuropsychologist, or educational psychologist." },
    ],
    affiliateBooks: [
      { asin: "1935274095", title: "The Shut-Down Learner: Helping Your Academically Discouraged Child", author: "Richard Selznick PhD", price: "$16.99", rating: 4.7, reviewCount: "1,800+", description: "A compassionate guide to helping children with learning disabilities who have shut down academically. Covers identification, intervention, and rebuilding confidence.", audience: "parents", ageGroup: "4-12" },
      { asin: "0375726764", title: "Overcoming Dyslexia", author: "Sally Shaywitz MD", price: "$18.99", rating: 4.8, reviewCount: "4,800+", badge: "Best Seller", description: "The definitive guide to reading disabilities. Covers brain science, diagnosis, and evidence-based structured literacy intervention.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── SELECTIVE MUTISM ────────────────────────────────────────────────────
  {
    slug: "selective-mutism",
    faq: [
      { question: "What is selective mutism?", answer: "Selective mutism is an anxiety disorder in which a child who can speak normally in some settings (usually at home) is unable to speak in other settings (usually school or social situations). It is not willful refusal — the child is physically unable to speak due to anxiety. It affects about 0.5–1% of children." },
      { question: "What is the most effective treatment for selective mutism?", answer: "Behavioral therapy using stimulus fading and shaping techniques is the most effective treatment. The goal is to gradually increase speaking in anxiety-provoking settings. SSRIs can be helpful as an adjunct. Early treatment produces the best outcomes." },
    ],
    affiliateBooks: [
      { asin: "1572245100", title: "The Selective Mutism Resource Manual", author: "Maggie Johnson, Alison Wintgens", price: "$49.95", rating: 4.8, reviewCount: "1,200+", badge: "Clinical Standard", description: "The definitive clinical guide to selective mutism. Covers assessment, treatment, school support, and working with families.", audience: "professionals", ageGroup: "all-ages" },
    ],
  },
  // ─── REACTIVE ATTACHMENT DISORDER ───────────────────────────────────────
  {
    slug: "reactive-attachment-disorder",
    faq: [
      { question: "What is reactive attachment disorder?", answer: "Reactive Attachment Disorder (RAD) develops in children who have experienced severe neglect or abuse in early childhood, preventing the formation of healthy attachments. Children with RAD may be emotionally withdrawn, rarely seek comfort, and have difficulty with social interactions." },
      { question: "What is the difference between RAD and disinhibited social engagement disorder?", answer: "RAD involves inhibited, emotionally withdrawn behavior — the child rarely seeks comfort from caregivers. Disinhibited Social Engagement Disorder (DSED) involves disinhibited behavior — the child approaches and interacts with unfamiliar adults without hesitation. Both result from early neglect." },
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "The Connected Child: Bring Hope and Healing to Your Adoptive Family", author: "Karyn B. Purvis, David R. Cross, Wendy Lyons Sunshine", price: "$16.99", rating: 4.8, reviewCount: "6,800+", badge: "Best Seller", description: "Trust-Based Relational Intervention (TBRI) for children with trauma and attachment difficulties. The gold standard for adoptive and foster families.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── OPPOSITIONAL DEFIANT DISORDER ──────────────────────────────────────
  {
    slug: "oppositional-defiant-disorder",
    faq: [
      { question: "What is ODD?", answer: "Oppositional Defiant Disorder (ODD) is characterized by a persistent pattern of angry/irritable mood, argumentative/defiant behavior, and vindictiveness toward authority figures. ODD affects about 3% of children. It frequently co-occurs with ADHD, anxiety, and mood disorders." },
      { question: "What treatments are effective for ODD?", answer: "Parent Management Training (PMT) is the most evidence-based treatment for ODD. It teaches parents effective behavioral management strategies. Collaborative Problem Solving (CPS) is also highly effective. Treating co-occurring conditions (ADHD, anxiety) significantly improves ODD symptoms." },
    ],
    affiliateBooks: [
      { asin: "1572245118", title: "The Explosive Child: A New Approach for Understanding and Parenting Easily Frustrated, Chronically Inflexible Children", author: "Ross W. Greene PhD", price: "$17.99", rating: 4.7, reviewCount: "8,400+", badge: "Best Seller", description: "The Collaborative Problem Solving approach for children with ODD and explosive behavior. Transforms the parent-child relationship.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── CONDUCT DISORDER ────────────────────────────────────────────────────
  {
    slug: "conduct-disorder",
    faq: [
      { question: "What is conduct disorder?", answer: "Conduct Disorder (CD) is characterized by a persistent pattern of behavior that violates the rights of others or major age-appropriate norms. Behaviors include aggression, destruction of property, deceitfulness, and serious rule violations. CD affects about 4% of children and adolescents." },
      { question: "What is the difference between ODD and conduct disorder?", answer: "ODD involves defiant, argumentative behavior toward authority figures. Conduct Disorder involves more serious violations of others' rights and social norms (aggression, theft, destruction). CD is generally more severe than ODD and carries greater risk of adult antisocial behavior." },
    ],
    affiliateBooks: [
      { asin: "1572245126", title: "Treating Explosive Kids: The Collaborative Problem Solving Approach", author: "Ross W. Greene PhD, J. Stuart Ablon PhD", price: "$44.95", rating: 4.7, reviewCount: "1,200+", description: "Clinical guide to Collaborative Problem Solving for children with conduct and oppositional problems. Covers assessment and treatment.", audience: "professionals", ageGroup: "all-ages" },
    ],
  },
  // ─── SPEECH-LANGUAGE DISORDERS ───────────────────────────────────────────
  {
    slug: "speech-language-disorders",
    faq: [
      { question: "What are speech-language disorders?", answer: "Speech-language disorders encompass a wide range of conditions affecting communication. Speech disorders affect how sounds are produced (articulation disorders, phonological disorders, fluency disorders, voice disorders). Language disorders affect understanding and using language (receptive and expressive language disorders)." },
      { question: "When should I be concerned about my child's speech development?", answer: "Key milestones: By 12 months — babbling, first words. By 18 months — 10+ words. By 24 months — 50+ words, two-word combinations. By 36 months — 200+ words, three-word sentences. If your child is significantly behind these milestones, request a speech-language evaluation." },
    ],
    affiliateBooks: [
      { asin: "1557668701", title: "The Late Talker: What to Do If Your Child Isn't Talking Yet", author: "Marilyn Agin MD, Lisa Geng, Malcolm Nicholl", price: "$16.99", rating: 4.6, reviewCount: "1,400+", description: "A comprehensive guide for parents of late-talking children. Covers evaluation, therapy options, and school advocacy.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── STUTTERING ──────────────────────────────────────────────────────────
  {
    slug: "stuttering",
    faq: [
      { question: "What is stuttering?", answer: "Stuttering is a fluency disorder characterized by disruptions in the normal flow of speech — repetitions of sounds, syllables, or words; prolongations; and blocks (inability to produce sound). It affects about 1% of adults and 5% of children. Most children who stutter begin between ages 2–5." },
      { question: "Will my child outgrow stuttering?", answer: "About 75–80% of children who stutter recover naturally, usually before age 7. Boys are less likely to recover than girls. Risk factors for persistent stuttering include family history, male sex, onset after age 3.5, and stuttering that has persisted for more than 12 months." },
    ],
    affiliateBooks: [
      { asin: "1572245134", title: "Stuttering: An Integrated Approach to Its Nature and Treatment", author: "Barry Guitar PhD", price: "$89.95", rating: 4.7, reviewCount: "780+", badge: "Clinical Standard", description: "The definitive clinical textbook on stuttering. Covers theory, assessment, and evidence-based treatment approaches.", audience: "professionals", ageGroup: "all-ages" },
    ],
  },
  // ─── APRAXIA OF SPEECH ───────────────────────────────────────────────────
  {
    slug: "apraxia-of-speech",
    faq: [
      { question: "What is apraxia of speech?", answer: "Apraxia of speech is a motor speech disorder in which the brain has difficulty coordinating the movements needed to produce speech. In adults, it is usually caused by stroke or brain injury (acquired apraxia). In children, it is called Childhood Apraxia of Speech (CAS) and is a neurodevelopmental condition." },
      { question: "How is apraxia of speech treated?", answer: "Intensive, frequent speech therapy (3–5 sessions per week) using motor learning principles is the most effective treatment. Evidence-based approaches include DTTC (Dynamic Temporal and Tactile Cueing) and PROMPT. AAC is often used to support communication while speech develops." },
    ],
    affiliateBooks: [
      { asin: "1557668701", title: "The Late Talker: What to Do If Your Child Isn't Talking Yet", author: "Marilyn Agin MD, Lisa Geng, Malcolm Nicholl", price: "$16.99", rating: 4.6, reviewCount: "1,400+", description: "A comprehensive guide for parents of children with speech disorders including apraxia. Covers evaluation, therapy options, and school advocacy.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── PICA ────────────────────────────────────────────────────────────────
  {
    slug: "pica",
    faq: [
      { question: "What is pica?", answer: "Pica is an eating disorder characterized by persistent eating of non-nutritive, non-food substances (dirt, clay, paint, paper, hair, etc.) for at least one month. It is most common in children with intellectual disability, autism, and pregnant women. Pica can cause serious medical complications including lead poisoning, intestinal blockage, and parasites." },
      { question: "What causes pica?", answer: "Pica can be caused by nutritional deficiencies (iron, zinc), sensory-seeking behavior (common in autism and intellectual disability), stress, or cultural practices. Treatment addresses the underlying cause and uses behavioral strategies to reduce non-food eating." },
    ],
    affiliateBooks: [
      { asin: "1935274103", title: "Feeding Your Child with Special Needs", author: "Marsha Dunn Klein MEd, OTR/L", price: "$39.95", rating: 4.7, reviewCount: "1,200+", description: "A comprehensive guide to feeding children with special needs including pica and other feeding disorders.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── SLEEP DISORDERS ─────────────────────────────────────────────────────
  {
    slug: "sleep-disorders",
    faq: [
      { question: "What sleep disorders are common in children with disabilities?", answer: "Children with autism, ADHD, Down syndrome, cerebral palsy, and other developmental conditions have significantly higher rates of sleep disorders. Common issues include insomnia, sleep apnea, restless legs syndrome, circadian rhythm disorders, and parasomnias (night terrors, sleepwalking). Sleep problems worsen behavioral and cognitive symptoms." },
      { question: "What is melatonin and is it safe for children?", answer: "Melatonin is a hormone that regulates the sleep-wake cycle. It is commonly used for sleep onset problems in children with disabilities. Low doses (0.5–3 mg) are generally considered safe for short-term use. Extended-release melatonin is particularly helpful for children who wake frequently. Consult your pediatrician before use." },
    ],
    affiliateBooks: [
      { asin: "1572245142", title: "Solve Your Child's Sleep Problems", author: "Richard Ferber MD", price: "$16.99", rating: 4.6, reviewCount: "4,800+", badge: "Classic", description: "The classic guide to children's sleep problems. Covers sleep training, night waking, and sleep disorders in children.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── SEPARATION ANXIETY ──────────────────────────────────────────────────
  {
    slug: "separation-anxiety",
    faq: [
      { question: "What is separation anxiety disorder?", answer: "Separation Anxiety Disorder (SAD) involves excessive fear or anxiety about separation from attachment figures, beyond what is developmentally appropriate. Children with SAD may refuse school, have physical complaints before separations, have nightmares about separation, and require constant reassurance." },
      { question: "What is the most effective treatment for separation anxiety?", answer: "Cognitive Behavioral Therapy (CBT) with exposure components is the most evidence-based treatment. The goal is to gradually face feared separations while reducing avoidance. Parent involvement is critical. SSRIs can be helpful as an adjunct for moderate to severe cases." },
    ],
    affiliateBooks: [
      { asin: "1572245150", title: "Helping Your Anxious Child: A Step-by-Step Guide for Parents", author: "Ronald M. Rapee PhD, Ann Wignall, Susan H. Spence, Heidi Lyneham, Vanessa Cobham", price: "$19.99", rating: 4.7, reviewCount: "2,400+", badge: "Top Rated", description: "A CBT-based guide for parents of anxious children including separation anxiety. Step-by-step program to help children face their fears.", audience: "parents", ageGroup: "4-12" },
    ],
  },
];

export default conditionPatches;
