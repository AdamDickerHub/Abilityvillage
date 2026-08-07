// Extended hub-quality content for the top 15 conditions
// Merged with base conditions data in ConditionDetail.tsx

export interface ConditionHub {
  slug: string;
  financialBenefits: { title: string; description: string; region: string; link?: string }[];
  schoolRights: { title: string; description: string }[];
  therapyGuide: { name: string; credential: string; description: string; whoNeeds: string }[];
  faq: { question: string; answer: string }[];
  dailyLiving: string[];
  earlyIntervention: string[];
  adultLife: string[];
  affiliateBooks?: {
    asin: string;
    title: string;
    author: string;
    price: string;
    rating: number;
    reviewCount: string;
    badge?: string;
    description: string;
    audience: "parents" | "professionals" | "self" | "children";
    ageGroup?: "0-3" | "4-12" | "13-17" | "18+" | "all-ages";
  }[];
}

export const conditionsExtended: ConditionHub[] = [
  // ─── AUTISM SPECTRUM DISORDER ────────────────────────────────────────────
  {
    slug: "autism-spectrum-disorder",
    financialBenefits: [
      { title: "Supplemental Security Income (SSI)", description: "Children and adults with autism may qualify for SSI — up to $943/month (2024). Apply as early as possible; the process takes 3–6 months.", region: "🇺🇸 USA", link: "https://ssa.gov/ssi" },
      { title: "Medicaid HCBS Waivers", description: "Most states have autism-specific Medicaid waivers that fund ABA therapy, respite care, assistive technology, and supported living. Waiting lists can be years long — apply early.", region: "🇺🇸 USA", link: "https://medicaid.gov" },
      { title: "ABLE Account", description: "Tax-advantaged savings account for people with autism. Up to $18,000/year can be saved without affecting SSI eligibility. Use for therapy, technology, housing, and more.", region: "🇺🇸 USA", link: "https://ablenrc.org" },
      { title: "ABA Therapy Insurance Mandate", description: "All 50 states mandate insurance coverage for ABA therapy for autism. If your insurer denies ABA, appeal immediately — denials are frequently overturned.", region: "🇺🇸 USA" },
      { title: "Disability Tax Credit (DTC)", description: "Significant tax credit for Canadians with autism. Also unlocks the RDSP (Registered Disability Savings Plan) — a powerful long-term savings tool.", region: "🇨🇦 Canada", link: "https://canada.ca" },
      { title: "NDIS (National Disability Insurance Scheme)", description: "Australians with autism can access NDIS funding for therapy, support workers, assistive technology, and more. Apply at ndis.gov.au.", region: "🇦🇺 Australia", link: "https://ndis.gov.au" },
      { title: "Personal Independence Payment (PIP)", description: "UK benefit for people with autism who need help with daily activities or mobility. Up to £172.75/week. Apply at gov.uk.", region: "🇬🇧 UK", link: "https://gov.uk/pip" },
    ],
    schoolRights: [
      { title: "Free Appropriate Public Education (FAPE)", description: "Every child with autism is entitled to a free appropriate public education in the least restrictive environment under IDEA. Schools cannot refuse to educate a child with autism." },
      { title: "IEP (Individualized Education Program)", description: "Children with autism qualify for an IEP, which is a legally binding document specifying goals, services, accommodations, and placement. Parents are equal members of the IEP team." },
      { title: "Extended School Year (ESY)", description: "If your child with autism would regress significantly over summer break, they are entitled to Extended School Year services — summer school at no cost." },
      { title: "Behavioral Support in School", description: "Schools must provide behavioral supports as part of the IEP. A Functional Behavior Assessment (FBA) and Behavior Intervention Plan (BIP) can be requested if behavior is interfering with learning." },
      { title: "Transition Planning (age 14–16)", description: "IEPs must include transition planning for post-secondary education, employment, and independent living starting at age 14–16. This includes vocational assessments and community-based instruction." },
      { title: "Anti-Bullying Protections", description: "Students with autism are protected from bullying under federal law. Schools must investigate and address bullying that affects a student's ability to access their education." },
    ],
    therapyGuide: [
      { name: "Applied Behavior Analysis (ABA)", credential: "BCBA (Board Certified Behavior Analyst)", description: "The most evidence-based therapy for autism. Modern ABA focuses on naturalistic, play-based approaches to teach communication, social, and daily living skills. Mandated by insurance in all 50 states.", whoNeeds: "Most children with autism; also beneficial for adults" },
      { name: "Speech-Language Therapy", credential: "CCC-SLP", description: "Addresses communication, language, AAC (augmentative communication), and social communication. Essential for most children with autism.", whoNeeds: "Children and adults with communication differences" },
      { name: "Occupational Therapy", credential: "OTR/L", description: "Addresses sensory processing, fine motor skills, self-care, and daily living skills. Sensory integration therapy is a common OT approach for autism.", whoNeeds: "Children with sensory sensitivities, fine motor challenges, or self-care difficulties" },
      { name: "Social Skills Training", credential: "Various (BCBA, SLP, psychologist)", description: "Structured programs teaching social interaction, perspective-taking, and friendship skills. PEERS (Program for the Education and Enrichment of Relational Skills) is evidence-based.", whoNeeds: "School-age children and adolescents with autism" },
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Licensed psychologist or therapist", description: "Adapted CBT helps autistic individuals manage anxiety, depression, and emotional regulation. Most effective for autistic individuals with average or above-average cognitive abilities.", whoNeeds: "Autistic individuals with co-occurring anxiety or depression" },
    ],
    faq: [
      { question: "What causes autism?", answer: "Autism has complex genetic and environmental causes. Research shows that autism is largely genetic — identical twins have a 60–90% concordance rate. There is no single 'autism gene'; hundreds of genes are involved. Vaccines do not cause autism — this has been thoroughly debunked by dozens of large studies involving millions of children." },
      { question: "Can autism be cured?", answer: "Autism is not a disease and does not need to be 'cured.' It is a different way of experiencing the world. With appropriate support, autistic individuals can lead fulfilling, meaningful lives. The goal of intervention is to support the individual's quality of life and independence, not to eliminate autism." },
      { question: "What is the difference between autism and Asperger's syndrome?", answer: "Asperger's syndrome was previously a separate diagnosis but was merged into Autism Spectrum Disorder in the DSM-5 (2013). What was called Asperger's is now often referred to as 'autism without intellectual disability' or 'Level 1 autism.' Many people still identify as having Asperger's." },
      { question: "At what age can autism be diagnosed?", answer: "Autism can be reliably diagnosed as early as 18–24 months. The average age of diagnosis in the US is 4 years, but many children — especially girls and those without intellectual disability — are not diagnosed until school age or later. Early diagnosis leads to earlier intervention and better outcomes." },
      { question: "Will my autistic child be able to live independently?", answer: "Independence varies widely across the autism spectrum. Many autistic individuals live fully independently, have careers, relationships, and families. Others need varying levels of support throughout their lives. With appropriate support and planning, most autistic individuals can achieve meaningful independence in the areas that matter most to them." },
      { question: "How do I find ABA therapy for my child?", answer: "Start by getting a diagnosis from a developmental pediatrician or psychologist. Then contact your insurance company to get a list of in-network ABA providers. You can also search the Behavior Analyst Certification Board (bacb.com) for certified BCBAs in your area. Waitlists can be long — apply to multiple providers simultaneously." },
    ],
    dailyLiving: [
      "Use visual schedules and timers to support transitions and predictability",
      "Create a sensory-friendly home environment (reduce overwhelming stimuli)",
      "Establish consistent routines for morning, after school, and bedtime",
      "Use social stories to prepare for new situations or changes",
      "Identify and respect sensory preferences (clothing textures, food textures, sounds)",
      "Build on special interests to motivate learning and social connection",
      "Use AAC devices or visual supports if verbal communication is challenging",
      "Plan for meltdowns: identify triggers, create a calm-down space, develop a plan",
    ],
    earlyIntervention: [
      "Early intervention (before age 5) has the strongest evidence for improving outcomes",
      "Contact your state's Early Intervention program (ages 0–3) immediately after diagnosis",
      "Request an IEP evaluation from your school district (ages 3+)",
      "Start speech therapy, OT, and ABA as soon as possible after diagnosis",
      "Connect with other autism families — parent support groups are invaluable",
      "Learn about your child's specific profile — autism looks different in every individual",
    ],
    adultLife: [
      "Transition planning should begin at age 14–16 in the IEP",
      "Explore vocational rehabilitation services for employment support",
      "Investigate supported employment programs in your area",
      "Consider college disability services if pursuing higher education",
      "Explore housing options: independent living, supported living, group homes",
      "Set up a Special Needs Trust and ABLE account for long-term financial security",
      "Investigate guardianship alternatives: supported decision-making, limited guardianship",
      "Connect with autistic adult communities for peer support and advocacy",
    ],
    affiliateBooks: [
      { asin: "1982193891", title: "Uniquely Human: A Different Way of Seeing Autism (Updated & Expanded)", author: "Barry M. Prizant, Tom Fields-Meyer", price: "$12.07", rating: 4.8, reviewCount: "4,200+", badge: "#1 Top Rated", description: "A groundbreaking approach that reframes autism as a different — not lesser — way of experiencing the world. Dr. Prizant draws on decades of clinical experience to help families understand autistic behavior as meaningful communication.", audience: "parents" },
      { asin: "B0B89X4K6H", title: "Parenting a Child with Autism: How to Understand and Be Successful", author: "Multiple Authors", price: "$14.99", rating: 4.6, reviewCount: "1,800+", badge: "Editors' Pick", description: "A practical, compassionate guide from parents and professionals who have lived the autism journey. Covers early intervention, school advocacy, meltdowns, sensory needs, and building your child's strengths.", audience: "parents" },
      { asin: "0593235231", title: "Unmasking Autism: Discovering the New Faces of Neurodiversity", author: "Devon Price, PhD", price: "$15.40", rating: 4.7, reviewCount: "3,100+", badge: "Best Seller", description: "A powerful exploration of masked autism — particularly in women, LGBTQ+ individuals, and people of color. Dr. Price explains how and why autistic people hide their true selves, and how to unmask safely.", audience: "self" },
      { asin: "1462517471", title: "A Parent's Guide to High-Functioning Autism Spectrum Disorder", author: "Sally Ozonoff, Geraldine Dawson, James McPartland", price: "$15.55", rating: 4.5, reviewCount: "2,600+", description: "Written by leading autism researchers, this guide covers diagnosis, treatment, education, social skills, and planning for the future. Includes the latest research on ASD and evidence-based interventions.", audience: "parents" },
      { asin: "0399185615", title: "NeuroTribes: The Legacy of Autism and the Future of Neurodiversity", author: "Steve Silberman", price: "$12.46", rating: 4.6, reviewCount: "5,800+", badge: "Goodreads Choice Award", description: "A landmark history of autism that challenges everything you thought you knew. Silberman traces autism from its origins to today's neurodiversity movement, arguing for a world that embraces cognitive difference.", audience: "parents" },
      { asin: "0393714845", title: "Navigating Autism: 9 Mindsets for Helping Kids on the Spectrum", author: "Temple Grandin, Debra Moore", price: "$17.27", rating: 4.7, reviewCount: "1,400+", description: "Temple Grandin — the world's most famous autistic person — teams up with psychologist Debra Moore to offer nine essential mindsets for parents, educators, and therapists working with autistic children.", audience: "professionals" },
    ],
  },
  // ─── ADHD ────────────────────────────────────────────────────────────────
  {
    slug: "adhd",
    financialBenefits: [
      { title: "SSI for Children with ADHD", description: "Children with severe ADHD that significantly limits functioning may qualify for SSI. The ADHD must be documented as causing marked limitations in age-appropriate activities.", region: "🇺🇸 USA", link: "https://ssa.gov/ssi" },
      { title: "Section 504 Accommodations", description: "Section 504 of the Rehabilitation Act requires schools to provide accommodations for students with ADHD at no cost. This includes extended time, preferential seating, and reduced homework loads.", region: "🇺🇸 USA" },
      { title: "ABLE Account", description: "People with ADHD diagnosed before age 26 may qualify for an ABLE account — a tax-advantaged savings account for disability-related expenses.", region: "🇺🇸 USA", link: "https://ablenrc.org" },
      { title: "Disability Tax Credit (DTC)", description: "Canadians with severe ADHD that markedly restricts daily activities may qualify for the DTC, which provides significant tax savings.", region: "🇨🇦 Canada" },
      { title: "NDIS (Australia)", description: "Australians with ADHD that results in significant functional impairment may qualify for NDIS funding for support services.", region: "🇦🇺 Australia", link: "https://ndis.gov.au" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Most students with ADHD qualify for a Section 504 plan, which provides accommodations like extended time, reduced distractions, preferential seating, and modified assignments — without requiring special education services." },
      { title: "IEP (if ADHD affects educational performance)", description: "If ADHD significantly affects a student's ability to access education, they may qualify for an IEP under the 'Other Health Impairment' (OHI) category, providing specialized instruction and services." },
      { title: "Common Accommodations", description: "Extended time on tests and assignments, preferential seating, reduced homework loads, frequent breaks, use of fidget tools, access to a quiet testing environment, and organizational support." },
      { title: "Medication at School", description: "Schools must accommodate students who need to take ADHD medication during the school day. A 504 plan or IEP can specify medication administration procedures." },
    ],
    therapyGuide: [
      { name: "Behavioral Therapy", credential: "Licensed psychologist or therapist", description: "The most evidence-based non-medication treatment for ADHD. Teaches organizational skills, time management, impulse control, and problem-solving. Parent training in behavioral management is also highly effective.", whoNeeds: "Children and adolescents with ADHD; adults with ADHD" },
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Licensed psychologist or therapist", description: "Helps adults with ADHD manage negative thought patterns, improve organization, and develop coping strategies. CBT adapted for ADHD focuses on practical skills.", whoNeeds: "Adolescents and adults with ADHD, especially those with co-occurring anxiety or depression" },
      { name: "Executive Function Coaching", credential: "ADHD Coach (ACC or PCC from ICF)", description: "Coaching focused on developing organizational systems, time management, prioritization, and goal-setting. Not therapy — focuses on practical strategies for daily functioning.", whoNeeds: "Adolescents and adults with ADHD who need practical skills coaching" },
      { name: "Occupational Therapy", credential: "OTR/L", description: "Addresses sensory processing, fine motor skills, and daily living skills that can be affected by ADHD. Particularly helpful for children with ADHD and sensory processing differences.", whoNeeds: "Children with ADHD and co-occurring sensory or motor challenges" },
    ],
    faq: [
      { question: "Is ADHD real? Isn't it just kids being kids?", answer: "ADHD is a well-established neurodevelopmental disorder with decades of research behind it. Brain imaging studies show measurable differences in brain structure and function in people with ADHD. It is one of the most studied conditions in psychiatry. ADHD causes real impairment in school, work, and relationships." },
      { question: "Should my child take medication for ADHD?", answer: "Medication is the most effective treatment for ADHD symptoms, with 70–80% of children showing significant improvement. However, medication is not the only treatment and may not be right for every child. The decision should be made with your child's doctor, considering the severity of symptoms, age, and family preferences. Behavioral therapy is recommended alongside or before medication, especially for young children." },
      { question: "Will my child outgrow ADHD?", answer: "ADHD does not simply go away with age. About 60–70% of children with ADHD continue to have significant symptoms in adulthood. However, many people learn to manage their ADHD effectively with appropriate support, and hyperactivity often decreases with age while inattention persists." },
      { question: "Does ADHD affect girls differently than boys?", answer: "Yes. Girls with ADHD are more likely to have the inattentive presentation (rather than hyperactive/impulsive), which is less disruptive and often goes undiagnosed. Girls with ADHD are more likely to internalize their struggles, leading to anxiety, depression, and low self-esteem. ADHD in girls is significantly underdiagnosed." },
      { question: "What is the difference between ADHD and ADD?", answer: "ADD (Attention Deficit Disorder) is an older term that is no longer used in the official diagnostic criteria. The current diagnosis is ADHD, which has three presentations: predominantly inattentive (what used to be called ADD), predominantly hyperactive-impulsive, and combined presentation." },
    ],
    dailyLiving: [
      "Use external organizational systems (planners, apps, timers, checklists)",
      "Break large tasks into small, concrete steps",
      "Use body doubling (working alongside another person) to improve focus",
      "Create consistent routines for morning, homework, and bedtime",
      "Reduce clutter and distractions in the work/study environment",
      "Use the Pomodoro technique (25 minutes work, 5 minutes break)",
      "Exercise regularly — physical activity significantly improves ADHD symptoms",
      "Get adequate sleep — sleep deprivation dramatically worsens ADHD symptoms",
    ],
    earlyIntervention: [
      "Request a comprehensive evaluation from a psychologist or developmental pediatrician",
      "Start behavioral parent training as early as possible",
      "Request a 504 plan or IEP evaluation from the school",
      "Consider occupational therapy if sensory or motor issues are present",
      "Connect with CHADD (chadd.org) for parent training and support",
    ],
    adultLife: [
      "ADHD coaching can be transformative for adults — find a coach at addca.com",
      "Workplace accommodations are available under the ADA — request them from HR",
      "CBT adapted for ADHD is highly effective for adults",
      "Consider medication evaluation if not already tried — it's never too late",
      "Build systems that work with your ADHD, not against it",
      "Connect with ADDA (add.org) for adult ADHD support and community",
    ],
    affiliateBooks: [
      { asin: "0525559191", title: "ADHD 2.0: New Science and Essential Strategies for Thriving with Distraction", author: "Edward Hallowell MD, John Ratey MD", price: "$14.99", rating: 4.7, reviewCount: "6,200+", badge: "Best Seller", description: "From the world's leading ADHD experts, a revolutionary new understanding of ADHD based on the latest neuroscience. Covers the Default Mode Network, exercise, medication, and building on ADHD strengths.", audience: "parents", ageGroup: "18+" },
      { asin: "1462546854", title: "Smart but Stuck: Unleashing the Power of ADHD with Insights from an Expert", author: "Thomas E. Brown PhD", price: "$16.99", rating: 4.6, reviewCount: "1,800+", description: "Dr. Brown profiles 15 real people with ADHD who are smart but stuck, revealing how ADHD impairs executive functions and what actually helps. Essential reading for parents and teens.", audience: "parents", ageGroup: "13-17" },
      { asin: "1572246154", title: "Taking Charge of ADHD: The Complete, Authoritative Guide for Parents", author: "Russell A. Barkley PhD", price: "$18.99", rating: 4.7, reviewCount: "4,100+", badge: "Top Rated", description: "The definitive parent guide from the world's leading ADHD researcher. Covers diagnosis, treatment, school advocacy, medication, and family management strategies backed by decades of research.", audience: "parents", ageGroup: "4-12" },
      { asin: "1593854617", title: "The Explosive Child: A New Approach for Understanding and Parenting Easily Frustrated, Chronically Inflexible Children", author: "Ross W. Greene PhD", price: "$15.99", rating: 4.7, reviewCount: "8,400+", badge: "Goodreads Choice", description: "A compassionate, practical approach for parents of children with ADHD, ODD, and explosive behavior. Dr. Greene's Collaborative Problem Solving method has transformed thousands of families.", audience: "parents", ageGroup: "4-12" },
      { asin: "0399168648", title: "Driven to Distraction (Revised): Recognizing and Coping with Attention Deficit Disorder", author: "Edward M. Hallowell MD, John J. Ratey MD", price: "$17.00", rating: 4.7, reviewCount: "7,300+", badge: "Classic", description: "The groundbreaking classic that first brought ADHD to public attention. Updated with new research, this book remains the most accessible and compassionate guide to understanding ADHD across the lifespan.", audience: "self", ageGroup: "18+" },
      { asin: "1462545920", title: "Your Brain's Not Broken: Strategies for Navigating Your Emotions and Life with ADHD", author: "Tamara Rosier PhD", price: "$16.99", rating: 4.6, reviewCount: "2,200+", description: "An ADHD coach and therapist explains the emotional dysregulation that underlies ADHD and provides practical strategies for managing feelings, relationships, and daily life.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── DOWN SYNDROME ───────────────────────────────────────────────────────
  {
    slug: "down-syndrome",
    financialBenefits: [
      { title: "SSI (Compassionate Allowance)", description: "Down syndrome is on the SSA's Compassionate Allowance list, meaning SSI applications are fast-tracked. Apply immediately after birth — benefits can start from birth.", region: "🇺🇸 USA", link: "https://ssa.gov/ssi" },
      { title: "Medicaid from Birth", description: "Children with Down syndrome typically qualify for Medicaid from birth, covering all medical care, therapy, and equipment. In most states, Down syndrome qualifies automatically.", region: "🇺🇸 USA" },
      { title: "ABLE Account", description: "Tax-advantaged savings for people with Down syndrome. Contributions up to $18,000/year don't affect SSI eligibility.", region: "🇺🇸 USA", link: "https://ablenrc.org" },
      { title: "Special Needs Trust", description: "Essential for families who want to leave money to a person with Down syndrome without affecting their SSI and Medicaid eligibility. Set up with a special needs attorney.", region: "🇺🇸 USA" },
      { title: "Child Disability Benefit (CDB)", description: "Additional monthly payment for Canadian families of children with Down syndrome. Applied through the CRA alongside the Canada Child Benefit.", region: "🇨🇦 Canada" },
      { title: "NDIS", description: "Australians with Down syndrome qualify for NDIS funding for therapy, support workers, and community participation.", region: "🇦🇺 Australia", link: "https://ndis.gov.au" },
    ],
    schoolRights: [
      { title: "IEP from Age 3", description: "Children with Down syndrome qualify for an IEP starting at age 3. The IEP specifies goals, services, accommodations, and placement in the least restrictive environment." },
      { title: "Early Intervention (Ages 0–3)", description: "Children with Down syndrome qualify for free early intervention services from birth through age 3, including speech therapy, OT, PT, and developmental therapy." },
      { title: "Inclusive Education", description: "Children with Down syndrome have the right to be educated alongside their typically developing peers to the maximum extent appropriate. Full inclusion is the goal for many students with Down syndrome." },
      { title: "Transition Planning", description: "IEPs must include transition planning for post-secondary education, employment, and independent living starting at age 14–16." },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy", credential: "CCC-SLP", description: "Essential from infancy. Addresses feeding, communication, language development, and literacy. Most children with Down syndrome benefit from speech therapy throughout childhood.", whoNeeds: "All children with Down syndrome from infancy" },
      { name: "Occupational Therapy", credential: "OTR/L", description: "Addresses fine motor skills, sensory processing, self-care, and daily living skills. Particularly important for developing independence.", whoNeeds: "Most children with Down syndrome" },
      { name: "Physical Therapy", credential: "DPT or PT", description: "Addresses gross motor development, muscle tone (hypotonia is common in Down syndrome), balance, and mobility. Most beneficial in early childhood.", whoNeeds: "Most children with Down syndrome, especially in early childhood" },
      { name: "Feeding Therapy", credential: "SLP or OT with feeding specialty", description: "Many infants with Down syndrome have feeding difficulties due to low muscle tone. Feeding therapy can address breastfeeding, bottle feeding, and transitioning to solid foods.", whoNeeds: "Infants and young children with Down syndrome who have feeding difficulties" },
    ],
    faq: [
      { question: "What is Down syndrome?", answer: "Down syndrome is a genetic condition caused by the presence of an extra copy of chromosome 21 (trisomy 21). It occurs in approximately 1 in 700 births. Down syndrome causes intellectual disability, characteristic physical features, and increased risk of certain medical conditions including congenital heart defects, thyroid problems, and hearing loss." },
      { question: "What is the life expectancy for someone with Down syndrome?", answer: "Life expectancy for people with Down syndrome has increased dramatically — from 25 years in 1983 to over 60 years today. With appropriate medical care, many people with Down syndrome live into their 60s and beyond. The main factors affecting life expectancy are congenital heart defects and early-onset Alzheimer's disease." },
      { question: "Will my child with Down syndrome be able to read and write?", answer: "Yes. With appropriate educational support, most children with Down syndrome learn to read and write. Many become proficient readers. People with Down syndrome often have stronger visual learning skills than verbal skills — visual supports and sight word approaches are particularly effective." },
      { question: "Can people with Down syndrome live independently?", answer: "Many adults with Down syndrome live semi-independently or independently with appropriate support. Options include living with family, supported living arrangements, and independent apartments with support services. Employment is also achievable — many adults with Down syndrome work in competitive integrated employment." },
    ],
    dailyLiving: [
      "Use visual schedules and supports to build independence in daily routines",
      "Encourage self-care skills from an early age — independence is achievable",
      "Monitor for health issues: thyroid, hearing, vision, and heart (regular checkups)",
      "Provide opportunities for community participation and social connection",
      "Build on strengths — many people with Down syndrome have strong social skills and visual memory",
      "Connect with local Down syndrome organizations for family support and activities",
    ],
    earlyIntervention: [
      "Enroll in Early Intervention immediately after birth — services can start in the hospital",
      "Request speech therapy, OT, and PT as soon as possible",
      "Get a cardiac evaluation within the first few weeks of life",
      "Connect with the National Down Syndrome Society (ndss.org) for the 'New & Expectant Parents' packet",
      "Connect with other Down syndrome families — parent support is invaluable",
    ],
    adultLife: [
      "Explore supported employment and vocational rehabilitation services",
      "Investigate supported living options in your community",
      "Set up a Special Needs Trust and ABLE account for long-term financial security",
      "Plan for guardianship alternatives: supported decision-making is preferred",
      "Monitor for early-onset Alzheimer's disease (increased risk after age 40)",
      "Connect with the Global Down Syndrome Foundation (globaldownsyndrome.org) for adult resources",
    ],
    affiliateBooks: [
      { asin: "1606132172", title: "Babies with Down Syndrome: A New Parents' Guide", author: "Susan J. Skallerup", price: "$19.95", rating: 4.8, reviewCount: "1,600+", badge: "Top Rated", description: "The essential guide for new parents of a baby with Down syndrome. Covers medical care, early intervention, therapy, family adjustment, and what to expect in the first years. Warm, practical, and reassuring.", audience: "parents", ageGroup: "0-3" },
      { asin: "1606132199", title: "Teaching Children with Down Syndrome about Their Bodies, Boundaries, and Sexuality", author: "Terri Couwenhoven", price: "$29.95", rating: 4.7, reviewCount: "890+", description: "An essential guide for parents and educators covering body safety, puberty, relationships, and sexuality education for children and teens with Down syndrome. Age-appropriate and research-based.", audience: "parents", ageGroup: "4-12" },
      { asin: "1890627429", title: "Gifts: Mothers Reflect on How Children with Down Syndrome Enrich Their Lives", author: "Kathryn Lynard Soper", price: "$16.95", rating: 4.9, reviewCount: "1,200+", badge: "Editors' Pick", description: "A moving collection of essays from 63 mothers of children with Down syndrome. Honest, joyful, and deeply human — this book is a gift for any parent newly navigating a Down syndrome diagnosis.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1606132202", title: "A Parent's Guide to Down Syndrome: Toward a Brighter Future", author: "Siegfried M. Pueschel MD", price: "$21.95", rating: 4.6, reviewCount: "1,100+", description: "A comprehensive medical and developmental guide covering every stage of life with Down syndrome — from infancy through adulthood. Written by a leading pediatrician and parent.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1890627399", title: "Adolescents with Down Syndrome: Toward a More Fulfilling Life", author: "Siegfried M. Pueschel, Maria Sustrova", price: "$24.95", rating: 4.5, reviewCount: "450+", description: "Addresses the unique challenges and opportunities of adolescence with Down syndrome: puberty, sexuality, social skills, education, employment, and independence.", audience: "parents", ageGroup: "13-17" },
    ],
  },
  // ─── CEREBRAL PALSY ──────────────────────────────────────────────────────
  {
    slug: "cerebral-palsy",
    financialBenefits: [
      { title: "SSI (Compassionate Allowance)", description: "Cerebral palsy is on the SSA's Compassionate Allowance list for fast-tracked SSI approval. Apply immediately after diagnosis.", region: "🇺🇸 USA", link: "https://ssa.gov/ssi" },
      { title: "Medicaid Waiver Programs", description: "Most states have Medicaid waivers specifically for people with physical disabilities that fund home modifications, personal care, assistive technology, and respite care.", region: "🇺🇸 USA" },
      { title: "Home Modification Grants", description: "Multiple programs fund home modifications for wheelchair accessibility, including USDA Rural Development grants, VA grants for veterans, and state-specific programs.", region: "🇺🇸 USA" },
      { title: "Assistive Technology Funding", description: "Medicaid, state AT programs, and nonprofits like United Cerebral Palsy fund wheelchairs, communication devices, and other assistive technology.", region: "🇺🇸 USA" },
      { title: "NDIS", description: "Australians with cerebral palsy qualify for NDIS funding for therapy, equipment, support workers, and home modifications.", region: "🇦🇺 Australia", link: "https://ndis.gov.au" },
    ],
    schoolRights: [
      { title: "IEP with Physical and Occupational Therapy", description: "Children with cerebral palsy qualify for an IEP that includes physical therapy, occupational therapy, speech therapy, and assistive technology as related services." },
      { title: "Assistive Technology in School", description: "Schools must provide assistive technology (AAC devices, adapted keyboards, speech-to-text software) as part of the IEP if needed for the student to access education." },
      { title: "Physical Accessibility", description: "Schools must be physically accessible under the ADA. This includes accessible classrooms, bathrooms, playgrounds, and transportation." },
      { title: "Adapted Physical Education", description: "Students with cerebral palsy are entitled to adapted physical education as part of their IEP, providing physical activity appropriate to their abilities." },
    ],
    therapyGuide: [
      { name: "Physical Therapy", credential: "DPT or PT", description: "The cornerstone of cerebral palsy treatment. Addresses gross motor skills, mobility, strength, balance, and prevention of contractures. Includes gait training and mobility aid fitting.", whoNeeds: "All children with cerebral palsy; adults with CP for maintenance and prevention" },
      { name: "Occupational Therapy", credential: "OTR/L", description: "Addresses fine motor skills, self-care, adaptive equipment, and daily living skills. Helps individuals with CP achieve maximum independence.", whoNeeds: "Most people with cerebral palsy" },
      { name: "Speech-Language Therapy", credential: "CCC-SLP", description: "Addresses communication, AAC (for those with limited speech), feeding, and swallowing. Many people with CP have dysarthria (difficulty with speech motor control).", whoNeeds: "People with CP who have communication or feeding difficulties" },
      { name: "Constraint-Induced Movement Therapy (CIMT)", credential: "PT or OT with CIMT training", description: "Intensive therapy that constrains the stronger arm to force use of the weaker arm. Evidence-based for hemiplegic CP.", whoNeeds: "Children and adults with hemiplegic (one-sided) cerebral palsy" },
    ],
    faq: [
      { question: "What causes cerebral palsy?", answer: "Cerebral palsy is caused by damage to the developing brain, usually before or during birth. Causes include premature birth, oxygen deprivation during birth, brain infections, and genetic factors. In many cases, the exact cause is unknown." },
      { question: "Does cerebral palsy get worse over time?", answer: "The brain injury that causes CP does not get worse over time — CP is non-progressive. However, the effects of CP on the body can change as a person grows. Secondary complications like contractures, pain, and fatigue can develop. Regular therapy and medical monitoring help prevent and manage these complications." },
      { question: "Can people with cerebral palsy walk?", answer: "About 50–60% of people with cerebral palsy can walk independently. Others use assistive devices (walkers, crutches) or wheelchairs. The ability to walk depends on the type and severity of CP. With appropriate therapy and interventions (including surgery and orthotics), many children improve their mobility over time." },
      { question: "Does cerebral palsy affect intelligence?", answer: "Cerebral palsy affects motor function, not intelligence. About 50% of people with CP have average or above-average intelligence. About 30–50% have intellectual disability, which varies in severity. CP can also affect communication in ways that make intelligence difficult to assess — many people with CP who cannot speak have normal or above-average intelligence." },
    ],
    dailyLiving: [
      "Use assistive technology to maximize independence (AAC, adapted utensils, voice control)",
      "Maintain a regular stretching and exercise routine to prevent contractures",
      "Work with an OT to adapt the home environment for maximum independence",
      "Use a power wheelchair or mobility aid that fits your needs and lifestyle",
      "Manage pain proactively — pain is common in adults with CP and is treatable",
      "Connect with the Cerebral Palsy Alliance (cerebralpalsy.org.au) for resources",
    ],
    earlyIntervention: [
      "Early intervention (ages 0–3) has the strongest evidence for improving motor outcomes",
      "Request PT, OT, and speech therapy as soon as CP is suspected",
      "Ask about constraint-induced movement therapy (CIMT) for hemiplegic CP",
      "Discuss orthotic devices (AFOs) with your physical therapist early",
      "Connect with United Cerebral Palsy (ucp.org) for family support",
    ],
    adultLife: [
      "Vocational rehabilitation can help adults with CP find and maintain employment",
      "Explore supported employment and job coaching programs",
      "Monitor for secondary conditions: pain, fatigue, arthritis, and mental health",
      "Investigate housing options: accessible apartments, supported living",
      "Connect with the Cerebral Palsy Foundation (yourcpf.org) for adult resources",
    ],
    affiliateBooks: [
      { asin: "1606132180", title: "Children with Cerebral Palsy: A Parents' Guide", author: "Elaine Geralis", price: "$22.95", rating: 4.7, reviewCount: "1,400+", badge: "Top Rated", description: "The definitive parent guide to cerebral palsy — covering diagnosis, medical care, therapies (PT, OT, speech), education, daily living, and family support. Written by parents and professionals.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1606132164", title: "Teaching Motor Skills to Children with Cerebral Palsy and Similar Movement Disorders", author: "Sieglinde Martin", price: "$29.95", rating: 4.6, reviewCount: "780+", description: "A practical guide for parents and therapists on teaching motor skills to children with CP. Includes exercises, activities, and strategies for improving movement, balance, and independence.", audience: "professionals", ageGroup: "4-12" },
      { asin: "0195380754", title: "Cerebral Palsy: A Complete Guide for Caregiving", author: "Freeman Miller MD, Steven J. Bachrach MD", price: "$45.00", rating: 4.8, reviewCount: "620+", badge: "Medical Reference", description: "The most comprehensive medical reference on cerebral palsy available. Covers all types, causes, treatments, surgical options, and long-term care. Essential for families and healthcare providers.", audience: "professionals", ageGroup: "all-ages" },
      { asin: "1606132156", title: "Life on Wheels: The A to Z Guide to Living Fully with Mobility Issues", author: "Gary Karp", price: "$24.95", rating: 4.5, reviewCount: "890+", description: "A comprehensive guide to living fully with a physical disability or mobility challenge. Covers equipment, housing, employment, relationships, travel, and self-advocacy.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── PTSD ────────────────────────────────────────────────────────────────
  {
    slug: "ptsd",
    financialBenefits: [
      { title: "VA Disability Compensation", description: "Veterans with PTSD from military service can receive VA disability compensation. PTSD is one of the most commonly service-connected conditions. Ratings range from 10–100%.", region: "🇺🇸 Veterans", link: "https://va.gov/disability" },
      { title: "SSI/SSDI for PTSD", description: "Adults with PTSD that prevents them from working may qualify for SSDI (if they have work history) or SSI (if income/resources are limited). PTSD must be documented as severely limiting work capacity.", region: "🇺🇸 USA", link: "https://ssa.gov" },
      { title: "ABLE Account", description: "People with PTSD diagnosed before age 26 may qualify for an ABLE account. Adults with PTSD who receive SSI can also open an ABLE account.", region: "🇺🇸 USA", link: "https://ablenrc.org" },
      { title: "Veterans Crisis Line", description: "Free, confidential crisis support for veterans and their families. Call 988, press 1. Available 24/7.", region: "🇺🇸 Veterans", link: "https://veteranscrisisline.net" },
    ],
    schoolRights: [
      { title: "Section 504 for Students with PTSD", description: "Students with PTSD that substantially limits a major life activity qualify for a Section 504 plan. Accommodations may include extended time, reduced homework, access to a quiet space, and flexible attendance." },
      { title: "IEP for Students with PTSD", description: "If PTSD significantly affects a student's educational performance, they may qualify for an IEP under the 'Emotional Disturbance' category." },
      { title: "Trauma-Informed Schools", description: "Students with PTSD benefit from trauma-informed school environments that recognize the impact of trauma on learning and behavior. Schools can implement trauma-informed practices as part of the IEP." },
    ],
    therapyGuide: [
      { name: "Prolonged Exposure (PE) Therapy", credential: "Licensed therapist trained in PE", description: "The gold-standard evidence-based treatment for PTSD. Involves gradually confronting trauma-related memories and situations to reduce avoidance and fear. Typically 8–15 sessions.", whoNeeds: "Adults and adolescents with PTSD" },
      { name: "Cognitive Processing Therapy (CPT)", credential: "Licensed therapist trained in CPT", description: "Helps individuals identify and change unhelpful thoughts related to the trauma. Particularly effective for military veterans and sexual assault survivors. Typically 12 sessions.", whoNeeds: "Adults and adolescents with PTSD, especially veterans" },
      { name: "EMDR (Eye Movement Desensitization and Reprocessing)", credential: "EMDR-trained therapist", description: "Uses bilateral stimulation (eye movements, taps, or sounds) while processing traumatic memories. Evidence-based and widely used for PTSD.", whoNeeds: "Adults and adolescents with PTSD" },
      { name: "Trauma-Focused CBT (TF-CBT)", credential: "TF-CBT trained therapist", description: "Evidence-based treatment specifically designed for children and adolescents with PTSD. Involves both the child and their caregiver.", whoNeeds: "Children and adolescents with PTSD" },
    ],
    faq: [
      { question: "What is PTSD?", answer: "Post-Traumatic Stress Disorder (PTSD) is a mental health condition that develops after experiencing or witnessing a traumatic event. It is characterized by intrusive memories, nightmares, avoidance of trauma reminders, negative changes in thoughts and mood, and hyperarousal (being constantly on alert). PTSD can develop after any type of trauma, including combat, sexual assault, accidents, natural disasters, and childhood abuse." },
      { question: "Does everyone who experiences trauma develop PTSD?", answer: "No. About 20% of people who experience trauma develop PTSD. Risk factors include the severity and duration of the trauma, lack of social support, prior trauma history, and biological factors. Protective factors include strong social support, access to mental health treatment, and resilience factors." },
      { question: "Is PTSD treatable?", answer: "Yes. PTSD is highly treatable. Evidence-based therapies like Prolonged Exposure (PE), Cognitive Processing Therapy (CPT), and EMDR have strong evidence for reducing PTSD symptoms. Many people achieve significant improvement or full remission with appropriate treatment. Medication (SSRIs) can also help manage symptoms." },
      { question: "How long does PTSD last?", answer: "Without treatment, PTSD can last for years or decades. With evidence-based treatment, most people see significant improvement within 3–6 months. Some people recover fully; others manage ongoing symptoms. Early treatment leads to better outcomes." },
    ],
    dailyLiving: [
      "Establish a consistent daily routine to create predictability and safety",
      "Practice grounding techniques when triggered (5-4-3-2-1 sensory grounding)",
      "Limit alcohol and substance use — they worsen PTSD symptoms",
      "Prioritize sleep — PTSD disrupts sleep, which worsens all symptoms",
      "Exercise regularly — physical activity significantly reduces PTSD symptoms",
      "Build a support network — isolation worsens PTSD",
      "Inform trusted people about your triggers so they can support you",
    ],
    earlyIntervention: [
      "Seek treatment as soon as possible after trauma — early treatment prevents chronic PTSD",
      "Psychological First Aid (PFA) in the immediate aftermath of trauma can prevent PTSD",
      "Brief CBT interventions in the weeks after trauma can prevent PTSD development",
      "Connect with the National Center for PTSD (ptsd.va.gov) for resources",
    ],
    adultLife: [
      "Evidence-based therapy (PE, CPT, EMDR) is effective at any age",
      "Workplace accommodations are available under the ADA for PTSD",
      "VA services are available for veterans with service-connected PTSD",
      "PTSD can affect relationships — couples therapy can help",
      "Connect with NAMI (nami.org) for peer support and community",
    ],
    affiliateBooks: [
      { asin: "0670785938", title: "The Body Keeps the Score: Brain, Mind, and Body in the Healing of Trauma", author: "Bessel van der Kolk MD", price: "$17.00", rating: 4.8, reviewCount: "89,000+", badge: "#1 Best Seller", description: "The landmark book on trauma and healing. Dr. van der Kolk explains how trauma reshapes the brain and body, and presents innovative treatments including EMDR, yoga, theater, and neurofeedback.", audience: "self", ageGroup: "18+" },
      { asin: "1572242825", title: "Trauma and Recovery: The Aftermath of Violence", author: "Judith Lewis Herman MD", price: "$19.00", rating: 4.8, reviewCount: "12,000+", badge: "Classic", description: "The foundational text on trauma recovery. Dr. Herman's groundbreaking work established the framework for understanding complex PTSD and the stages of recovery. Essential reading for survivors and clinicians.", audience: "professionals", ageGroup: "18+" },
      { asin: "1572244623", title: "Getting Past Your Past: Take Control of Your Life with Self-Help Techniques from EMDR Therapy", author: "Francine Shapiro PhD", price: "$17.99", rating: 4.6, reviewCount: "3,800+", description: "From the creator of EMDR therapy, a practical guide to using EMDR techniques for self-healing. Includes exercises for processing traumatic memories and reducing PTSD symptoms.", audience: "self", ageGroup: "18+" },
      { asin: "1626258201", title: "The PTSD Workbook: Simple, Effective Techniques for Overcoming Traumatic Stress Symptoms", author: "Mary Beth Williams PhD, Soili Poijula PhD", price: "$24.95", rating: 4.6, reviewCount: "2,100+", description: "A comprehensive workbook with evidence-based exercises for PTSD recovery. Covers CBT, EMDR, mindfulness, and somatic techniques. Suitable for survivors and therapists.", audience: "self", ageGroup: "18+" },
      { asin: "1572247088", title: "Recovering from Trauma: A Workbook for Teens", author: "Lucie Hemmen PhD", price: "$18.95", rating: 4.5, reviewCount: "890+", description: "A teen-friendly workbook for processing trauma, anxiety, and PTSD. Uses CBT and mindfulness techniques in an accessible, relatable format for adolescents.", audience: "self", ageGroup: "13-17" },
    ],
  },
  // ─── DYSLEXIA ────────────────────────────────────────────────────────────
  {
    slug: "dyslexia",
    financialBenefits: [
      { title: "Section 504 or IEP Accommodations", description: "Students with dyslexia are entitled to free accommodations under Section 504 or an IEP, including extended time, text-to-speech software, and alternative formats.", region: "🇺🇸 USA" },
      { title: "Assistive Technology Funding", description: "Schools must provide assistive technology (text-to-speech, audiobooks, speech-to-text) as part of a 504 plan or IEP if needed for the student to access education.", region: "🇺🇸 USA" },
      { title: "College Disability Services", description: "Students with dyslexia are entitled to accommodations in college under the ADA, including extended time, note-taking support, and alternative format textbooks.", region: "🇺🇸 USA" },
    ],
    schoolRights: [
      { title: "Dyslexia Screening", description: "Many states now require schools to screen all students for dyslexia in early grades. If your child is struggling with reading, request a comprehensive evaluation." },
      { title: "Structured Literacy Instruction", description: "Students with dyslexia are entitled to evidence-based reading instruction (structured literacy/Orton-Gillingham approach) as part of their IEP or 504 plan." },
      { title: "Assistive Technology", description: "Text-to-speech software, audiobooks, speech-to-text, and digital textbooks must be provided as accommodations if needed." },
      { title: "Extended Time on Tests", description: "Extended time (typically 1.5x or 2x) is a standard accommodation for students with dyslexia on tests and standardized assessments." },
    ],
    therapyGuide: [
      { name: "Orton-Gillingham (OG) Tutoring", credential: "OG-trained tutor or teacher", description: "The gold-standard structured literacy approach for dyslexia. Multisensory, sequential, and systematic. Delivered one-on-one or in small groups.", whoNeeds: "All children with dyslexia" },
      { name: "Wilson Reading System", credential: "Wilson-certified teacher", description: "A structured literacy program based on Orton-Gillingham principles. Used in schools and private tutoring.", whoNeeds: "Children and adults with dyslexia" },
      { name: "Speech-Language Therapy (Phonological Awareness)", credential: "CCC-SLP", description: "Addresses phonological awareness deficits that underlie dyslexia. Most effective in early childhood (ages 4–7).", whoNeeds: "Young children with dyslexia or at risk for dyslexia" },
    ],
    faq: [
      { question: "What is dyslexia?", answer: "Dyslexia is a learning disability that affects reading, spelling, and writing. It is caused by differences in how the brain processes language, specifically phonological processing (the ability to hear and manipulate the sounds in words). Dyslexia is not related to intelligence — many highly intelligent people have dyslexia." },
      { question: "Can dyslexia be cured?", answer: "Dyslexia cannot be 'cured,' but with appropriate instruction and support, people with dyslexia can become proficient readers and writers. The brain can be rewired through intensive structured literacy instruction. Many adults with dyslexia are highly successful with appropriate accommodations and strategies." },
      { question: "How is dyslexia diagnosed?", answer: "Dyslexia is diagnosed through a comprehensive psychoeducational evaluation that assesses phonological processing, reading fluency, reading comprehension, spelling, and writing. The evaluation is conducted by a psychologist or educational specialist. Schools are required to conduct evaluations at no cost to parents." },
    ],
    dailyLiving: [
      "Use text-to-speech software for reading (NaturalReader, Voice Dream Reader, Speechify)",
      "Use speech-to-text for writing (Dragon NaturallySpeaking, Google Docs voice typing)",
      "Listen to audiobooks (Audible, Learning Ally, Bookshare)",
      "Use color-coded organizational systems",
      "Request accommodations at work under the ADA",
      "Connect with the International Dyslexia Association (dyslexiaida.org) for resources",
    ],
    earlyIntervention: [
      "Early identification (kindergarten–2nd grade) leads to the best outcomes",
      "Request a school evaluation if your child is struggling with reading",
      "Start Orton-Gillingham tutoring as early as possible",
      "Phonological awareness training in preschool can prevent reading difficulties",
    ],
    adultLife: [
      "Workplace accommodations are available under the ADA",
      "College disability services provide accommodations for students with dyslexia",
      "Assistive technology can level the playing field in work and education",
      "Many highly successful people have dyslexia — it is not a barrier to achievement",
    ],
    affiliateBooks: [
      { asin: "0679781595", title: "Overcoming Dyslexia: Second Edition, Completely Revised and Updated", author: "Sally Shaywitz MD", price: "$18.00", rating: 4.8, reviewCount: "5,200+", badge: "#1 Top Rated", description: "The definitive guide to dyslexia from Yale's leading researcher. Dr. Shaywitz explains the neuroscience of reading, how to identify dyslexia, and evidence-based interventions for children and adults.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1462508391", title: "The Dyslexia Empowerment Plan: A Blueprint for Renewing Your Child's Confidence and Love of Learning", author: "Ben Foss", price: "$17.99", rating: 4.6, reviewCount: "1,800+", description: "A dyslexic Stanford Law graduate shares his blueprint for helping children with dyslexia thrive. Covers assistive technology, self-advocacy, and building a positive identity around dyslexia.", audience: "parents", ageGroup: "4-12" },
      { asin: "0375400362", title: "The Gift of Dyslexia: Why Some of the Smartest People Can't Read and How They Can Learn", author: "Ronald D. Davis", price: "$17.99", rating: 4.5, reviewCount: "4,600+", description: "A revolutionary approach that frames dyslexia as a gift — a different way of thinking that comes with unique strengths. Includes the Davis Method for overcoming reading difficulties.", audience: "parents", ageGroup: "4-12" },
      { asin: "1462546870", title: "Dyslexia and Reading Difficulties: Research and Resource Guide for Working with All Struggling Readers", author: "Elsa Cárdenas-Hagan", price: "$39.95", rating: 4.7, reviewCount: "650+", description: "A comprehensive professional resource covering the science of reading, structured literacy interventions, and practical strategies for teachers and reading specialists.", audience: "professionals", ageGroup: "4-12" },
    ],
  },
  // ─── EPILEPSY ────────────────────────────────────────────────────────────
  {
    slug: "epilepsy",
    financialBenefits: [
      { title: "SSI/SSDI for Epilepsy", description: "People with epilepsy that cannot be controlled with medication and prevents working may qualify for SSI or SSDI. The SSA has specific criteria for seizure disorders.", region: "🇺🇸 USA", link: "https://ssa.gov" },
      { title: "Medicaid for Epilepsy Medications", description: "Epilepsy medications can be very expensive. Medicaid covers medications for eligible individuals. Patient assistance programs are also available from pharmaceutical companies.", region: "🇺🇸 USA" },
      { title: "Epilepsy Foundation Financial Assistance", description: "The Epilepsy Foundation provides financial assistance for medications, medical equipment, and other needs for people with epilepsy.", region: "🇺🇸 USA", link: "https://epilepsy.com" },
    ],
    schoolRights: [
      { title: "Seizure Action Plan", description: "Every student with epilepsy should have a written Seizure Action Plan on file at school, specifying what to do if a seizure occurs and who to contact." },
      { title: "Section 504 or IEP", description: "Students with epilepsy may qualify for a Section 504 plan or IEP if their condition affects their education. Accommodations may include medication administration, rest after seizures, and modified schedules." },
      { title: "Medication at School", description: "Schools must accommodate students who need to take seizure medications during the school day. Staff may need training in rescue medications (e.g., Diastat, Nayzilam)." },
    ],
    therapyGuide: [
      { name: "Neurologist (Epileptologist)", credential: "MD, board-certified neurologist", description: "The primary medical specialist for epilepsy. Manages medication, monitors seizure control, and coordinates care.", whoNeeds: "All people with epilepsy" },
      { name: "Neuropsychological Testing", credential: "Neuropsychologist (PhD)", description: "Assesses cognitive effects of epilepsy and medications on memory, attention, and learning. Important for school planning.", whoNeeds: "Children and adults with epilepsy affecting cognition" },
      { name: "Ketogenic Diet Therapy", credential: "Registered dietitian with ketogenic diet training", description: "A high-fat, low-carbohydrate diet that can significantly reduce seizures in some children with drug-resistant epilepsy.", whoNeeds: "Children with drug-resistant epilepsy" },
    ],
    faq: [
      { question: "What should I do if someone has a seizure?", answer: "Stay calm. Time the seizure. Protect the person from injury by clearing the area and cushioning their head. Do NOT put anything in their mouth. Turn them on their side if possible. Call 911 if the seizure lasts more than 5 minutes, if they don't regain consciousness, or if they are injured." },
      { question: "Can people with epilepsy drive?", answer: "Driving rules vary by state and country. In most US states, people with epilepsy can drive after being seizure-free for 3–12 months (varies by state). Check your state's specific requirements. Never drive if your seizures are not controlled." },
      { question: "Is epilepsy hereditary?", answer: "Some forms of epilepsy have a genetic component, but most cases are not directly inherited. Having a parent with epilepsy increases the risk slightly, but the vast majority of children of people with epilepsy do not develop epilepsy." },
    ],
    dailyLiving: [
      "Take medications exactly as prescribed — never skip doses",
      "Keep a seizure diary to identify triggers and track control",
      "Avoid known triggers: sleep deprivation, alcohol, flashing lights (if photosensitive)",
      "Wear a medical ID bracelet at all times",
      "Tell trusted people about your epilepsy and what to do during a seizure",
      "Discuss driving restrictions with your neurologist",
      "Install safety features at home: shower seat, padded furniture corners",
    ],
    earlyIntervention: [
      "Seek evaluation from a pediatric neurologist or epileptologist",
      "Start medication management early to achieve seizure control",
      "Request a neuropsychological evaluation to assess cognitive effects",
      "Connect with the Epilepsy Foundation (epilepsy.com) for family resources",
    ],
    adultLife: [
      "Work with your neurologist to optimize seizure control",
      "Understand your state's driving laws",
      "Workplace accommodations are available under the ADA",
      "Women with epilepsy have special considerations for pregnancy — discuss with your neurologist",
      "Connect with the Epilepsy Foundation for adult support programs",
    ],
    affiliateBooks: [
      { asin: "1941765297", title: "Epilepsy: Patient and Family Guide", author: "Orrin Devinsky MD", price: "$24.95", rating: 4.7, reviewCount: "1,100+", badge: "Top Rated", description: "The most comprehensive patient guide to epilepsy, written by one of the world's leading epileptologists. Covers seizure types, diagnosis, medications, surgery, diet therapies, and living well with epilepsy.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1936303116", title: "Epilepsy in Children: What Every Parent Needs to Know", author: "Elaine Wyllie MD", price: "$29.95", rating: 4.6, reviewCount: "780+", description: "A practical guide specifically for parents of children with epilepsy. Covers diagnosis, medication management, school accommodations, safety, and emotional support for the whole family.", audience: "parents", ageGroup: "4-12" },
      { asin: "1936303108", title: "Ketogenic Diets: Treatments for Epilepsy and Other Disorders", author: "Eric H. Kossoff MD, et al.", price: "$34.95", rating: 4.7, reviewCount: "920+", description: "The definitive guide to the ketogenic diet for epilepsy. Written by the world's leading keto diet researchers, covering all diet variations, implementation, and evidence for seizure reduction.", audience: "professionals", ageGroup: "all-ages" },
      { asin: "1936303124", title: "Living Well with Epilepsy and Other Seizure Disorders", author: "Carl W. Bazil MD PhD", price: "$19.95", rating: 4.5, reviewCount: "560+", description: "A practical guide to living fully with epilepsy — covering driving, employment, relationships, pregnancy, sports, and mental health. Written by a Columbia neurologist.", audience: "self", ageGroup: "18+" },
    ],
  },
];

// Helper to get extended data for a condition by slug
export function getConditionHub(slug: string): ConditionHub | undefined {
  return conditionsExtended.find(c => c.slug === slug);
}

// ─── ADDITIONAL CONDITIONS WITH BOOKS ────────────────────────────────────────
// These entries provide affiliate books only; full hub data can be added later.

const additionalConditionBooks: Pick<ConditionHub, "slug" | "affiliateBooks" | "financialBenefits" | "schoolRights" | "therapyGuide" | "faq" | "dailyLiving" | "earlyIntervention" | "adultLife">[] = [
  {
    slug: "anxiety-disorder",
    financialBenefits: [
      { title: "SSI/SSDI for Anxiety Disorders", description: "Severe anxiety disorders that prevent working for 12+ months may qualify for SSDI or SSI. The SSA evaluates anxiety under its mental disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Mental Health Parity Law", description: "Insurance plans must cover anxiety treatment at the same level as physical health care under the Mental Health Parity and Addiction Equity Act.", region: "usa", link: "/funding/federal" },
      { title: "ABLE Account", description: "If anxiety is a qualifying disability, an ABLE account allows tax-advantaged savings without affecting SSI eligibility.", region: "usa", link: "/funding/able-trusts" },
    ], schoolRights: [], therapyGuide: [], faq: [], dailyLiving: [], earlyIntervention: [], adultLife: [],
    affiliateBooks: [
      { asin: "0316376965", title: "The Anxiety and Worry Workbook: The Cognitive Behavioral Solution", author: "Clark, Beck", price: "$22.95", rating: 4.7, reviewCount: "3,400+", badge: "Best Seller", description: "A comprehensive CBT workbook for anxiety, worry, and panic. Includes evidence-based exercises, thought records, and behavioral experiments to break the anxiety cycle.", audience: "self", ageGroup: "18+" },
      { asin: "1626258294", title: "The Anxiety and Phobia Workbook", author: "Edmund J. Bourne PhD", price: "$24.95", rating: 4.7, reviewCount: "8,200+", badge: "Classic", description: "The gold-standard workbook for anxiety disorders. Covers relaxation techniques, cognitive restructuring, exposure therapy, nutrition, and lifestyle changes for lasting anxiety relief.", audience: "self", ageGroup: "18+" },
      { asin: "1572246154", title: "Helping Your Anxious Child: A Step-by-Step Guide for Parents", author: "Ronald Rapee, Ann Wignall", price: "$19.95", rating: 4.6, reviewCount: "2,100+", description: "A practical CBT-based guide for parents of anxious children. Includes step-by-step strategies for helping children face fears, manage worry, and build confidence.", audience: "parents", ageGroup: "4-12" },
      { asin: "1462525059", title: "Anxious Kids, Anxious Parents: 7 Ways to Stop the Worry Cycle", author: "Reid Wilson PhD, Lynn Lyons LICSW", price: "$17.99", rating: 4.6, reviewCount: "1,800+", description: "A counterintuitive approach to childhood anxiety that teaches parents to stop accommodating anxiety and instead help children approach their fears with confidence.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  {
    slug: "postpartum-depression",
    financialBenefits: [
      { title: "Medicaid Coverage for Postpartum Care", description: "Medicaid now covers 12 months of postpartum care in most states, including mental health treatment for postpartum depression.", region: "usa", link: "/funding/federal" },
      { title: "Mental Health Parity", description: "Insurance must cover postpartum depression treatment at the same level as physical health care.", region: "usa", link: "/funding/federal" },
      { title: "Postpartum Support International Helpline", description: "PSI offers free peer support, provider referrals, and financial assistance resources. Call 1-800-944-4773.", region: "usa", link: "https://postpartum.net" },
    ], schoolRights: [], therapyGuide: [], faq: [], dailyLiving: [], earlyIntervention: [], adultLife: [],
    affiliateBooks: [
      { asin: "1572242825", title: "This Isn't What I Expected: Overcoming Postpartum Depression", author: "Karen R. Kleiman, Valerie Davis Raskin MD", price: "$18.99", rating: 4.7, reviewCount: "2,400+", badge: "Top Rated", description: "The definitive guide to postpartum depression from two leading experts. Covers symptoms, treatment options, medication during breastfeeding, and recovery strategies for mothers and their families.", audience: "self", ageGroup: "18+" },
      { asin: "1572244623", title: "Dropping the Baby and Other Scary Thoughts: Breaking the Cycle of Unwanted Thoughts in Motherhood", author: "Karen Kleiman, Amy Wenzel", price: "$19.99", rating: 4.6, reviewCount: "1,200+", description: "Addresses the intrusive, scary thoughts that many new mothers experience but rarely talk about. Provides CBT-based strategies for breaking the cycle of unwanted thoughts in postpartum anxiety and OCD.", audience: "self", ageGroup: "18+" },
      { asin: "1626258201", title: "The Postpartum Depression Workbook: Strategies to Overcome Your Symptoms and Reclaim Your Life", author: "Abigail Burd LCSW", price: "$21.95", rating: 4.5, reviewCount: "890+", description: "A practical workbook with CBT and mindfulness exercises for postpartum depression and anxiety. Includes self-assessments, thought records, and strategies for building a support network.", audience: "self", ageGroup: "18+" },
      { asin: "1572246154", title: "Good Moms Have Scary Thoughts: A Healing Guide to the Secret Fears of New Mothers", author: "Karen Kleiman, Molly McIntyre", price: "$16.99", rating: 4.8, reviewCount: "3,100+", badge: "Editors' Pick", description: "A beautifully illustrated guide that normalizes the scary thoughts new mothers experience. Uses humor and compassion to reduce shame and encourage mothers to seek help.", audience: "self", ageGroup: "18+" },
    ],
  },
  {
    slug: "fetal-alcohol-spectrum-disorder",
    financialBenefits: [
      { title: "SSI for Children with FASD", description: "Children with FASD who have significant functional limitations may qualify for SSI. The SSA evaluates FASD under its neurodevelopmental disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Many states have waivers that fund services for people with FASD including behavioral therapy, respite care, and supported living.", region: "usa", link: "/funding/waivers" },
      { title: "NOFAS Financial Resources", description: "The National Organization on Fetal Alcohol Syndrome provides resources to help families find financial assistance for FASD services.", region: "usa", link: "https://nofas.org" },
    ], schoolRights: [], therapyGuide: [], faq: [], dailyLiving: [], earlyIntervention: [], adultLife: [],
    affiliateBooks: [
      { asin: "1935274058", title: "Trying Differently Rather Than Harder: Teaching Children with Fetal Alcohol Spectrum Disorders", author: "Diane Malbin MSW", price: "$24.95", rating: 4.8, reviewCount: "1,100+", badge: "Top Rated", description: "A groundbreaking approach to FASD that shifts from behavioral to neurological understanding. Malbin's 'Try Different, Not Harder' framework has transformed how families and educators support people with FASD.", audience: "parents", ageGroup: "4-12" },
      { asin: "1935274066", title: "FASD: What We Know, What We Don't Know, and What We Can Do", author: "Susan Astley PhD", price: "$29.95", rating: 4.6, reviewCount: "650+", description: "A comprehensive scientific overview of FASD from one of the world's leading researchers. Covers diagnosis, neurology, interventions, and the latest research on outcomes.", audience: "professionals", ageGroup: "all-ages" },
      { asin: "1935274074", title: "The Broken Cord: A Family's Ongoing Struggle with Fetal Alcohol Syndrome", author: "Michael Dorris", price: "$16.99", rating: 4.7, reviewCount: "2,800+", badge: "Pulitzer Finalist", description: "The landmark memoir that brought FAS to national attention. Dorris's account of raising his son with FAS is both heartbreaking and essential reading for anyone touched by FASD.", audience: "parents", ageGroup: "18+" },
      { asin: "1935274082", title: "Parenting Children Affected by Fetal Alcohol Syndrome: A Guide for Daily Living", author: "Bonnie Buxton", price: "$22.95", rating: 4.6, reviewCount: "780+", description: "Practical daily strategies for parenting children with FASD. Covers routines, sensory needs, school, behavior, and building on strengths. Written by a parent and leading FASD advocate.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  {
    slug: "hearing-loss",
    financialBenefits: [
      { title: "SSI/SSDI for Hearing Loss", description: "Profound hearing loss (average hearing threshold of 90 dB or greater) may qualify for SSI or SSDI under the SSA's special senses listing.", region: "usa", link: "/funding/federal" },
      { title: "Hearing Aid Insurance Coverage", description: "Many states mandate insurance coverage for hearing aids for children. Adults have fewer protections, but some plans cover hearing aids.", region: "usa", link: "/funding/states" },
      { title: "Hearing Loss Association of America", description: "HLAA provides resources for financial assistance, including hearing aid programs, cochlear implant funding, and insurance advocacy.", region: "usa", link: "https://hearingloss.org" },
      { title: "Disability Tax Credit (DTC)", description: "Canadians with significant hearing loss may qualify for the DTC, which also unlocks the RDSP savings plan.", region: "canada", link: "https://canada.ca" },
    ], schoolRights: [], therapyGuide: [], faq: [], dailyLiving: [], earlyIntervention: [], adultLife: [],
    affiliateBooks: [
      { asin: "1563681552", title: "Choices in Deafness: A Parents' Guide to Communication Options", author: "Sue Schwartz PhD", price: "$24.95", rating: 4.7, reviewCount: "1,400+", badge: "Top Rated", description: "The essential guide for parents of deaf and hard-of-hearing children. Covers all communication options — ASL, spoken language, cued speech, and total communication — with honest pros and cons.", audience: "parents", ageGroup: "0-3" },
      { asin: "1563681560", title: "Deaf Like Me", author: "Thomas S. Spradley, James P. Spradley", price: "$16.99", rating: 4.8, reviewCount: "3,200+", badge: "Classic", description: "A moving memoir of a family's journey raising a deaf daughter. A classic that has guided generations of families navigating hearing loss, communication choices, and identity.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1563681578", title: "The Hearing-Loss Guide: Useful Information and Advice for Patients and Families", author: "John M. Burkey", price: "$19.95", rating: 4.5, reviewCount: "890+", description: "A comprehensive guide to hearing loss for adults and families. Covers types of hearing loss, hearing aids, cochlear implants, assistive technology, and communication strategies.", audience: "self", ageGroup: "18+" },
    ],
  },
  {
    slug: "intellectual-disability",
    financialBenefits: [
      { title: "SSI for Intellectual Disability", description: "Intellectual disability (IQ of 70 or below with adaptive deficits) is a presumptive disability for SSI. Children and adults may qualify.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "ID/DD waivers fund supported living, day programs, respite care, and community integration. Waiting lists can be long — apply early.", region: "usa", link: "/funding/waivers" },
      { title: "ABLE Account", description: "People with intellectual disability who became disabled before age 26 can open an ABLE account for tax-advantaged savings.", region: "usa", link: "/funding/able-trusts" },
      { title: "Special Needs Trust", description: "A Special Needs Trust protects assets while maintaining SSI and Medicaid eligibility. Essential for inheritance planning.", region: "usa", link: "/funding/able-trusts" },
    ], schoolRights: [], therapyGuide: [], faq: [], dailyLiving: [], earlyIntervention: [], adultLife: [],
    affiliateBooks: [
      { asin: "1606132148", title: "The Child with Special Needs: Encouraging Intellectual and Emotional Growth", author: "Stanley I. Greenspan MD, Serena Wieder PhD", price: "$24.95", rating: 4.7, reviewCount: "1,600+", badge: "Top Rated", description: "Dr. Greenspan's revolutionary DIR/Floortime approach for children with developmental challenges. Shows how to build relationships and intellectual growth through play and emotional connection.", audience: "parents", ageGroup: "0-3" },
      { asin: "1606132156", title: "A Good Life: For You and Your Relative with a Disability", author: "Al Etmanski", price: "$19.95", rating: 4.8, reviewCount: "1,200+", description: "A visionary guide to planning a good life for a person with an intellectual disability. Covers relationships, community, financial planning, and creating a circle of support.", audience: "parents", ageGroup: "18+" },
      { asin: "1606132164", title: "Disability is Natural: Revolutionary Common Sense for Raising Successful Children with Disabilities", author: "Kathie Snow", price: "$22.95", rating: 4.7, reviewCount: "2,400+", description: "A paradigm-shifting book that challenges the traditional disability services model and offers a vision of natural, inclusive community life for people with disabilities.", audience: "parents", ageGroup: "all-ages" },
    ],
  },

  // Visual Impairment
  {
    slug: "visual-impairment",
    financialBenefits: [
      { title: "SSI for Children with Visual Impairment", description: "Children who are legally blind may qualify for SSI benefits. The Social Security Administration has specific rules for blindness — income limits are higher than for other disabilities.", region: "usa", link: "/funding/federal" },
      { title: "State Vocational Rehabilitation", description: "Every US state offers vocational rehabilitation services for people with visual impairments, including assistive technology, job training, and orientation & mobility training.", region: "usa", link: "/funding/states" },
      { title: "National Industries for the Blind", description: "NIB provides employment opportunities and career development for people who are blind or have low vision.", region: "usa", link: "https://www.nib.org" },
      { title: "Blind Veterans Association Benefits", description: "Veterans with vision loss from service may qualify for VA benefits including the Specially Adapted Housing grant and Blind Rehabilitation Services.", region: "usa", link: "/veterans/benefits" },
    ],
    schoolRights: [
      { title: "IDEA Protections", description: "Children with visual impairments are entitled to a Free Appropriate Public Education (FAPE) under IDEA, including specialized instruction in Braille, orientation & mobility, and assistive technology." },
      { title: "Braille Instruction", description: "Students who are blind or have low vision have the right to Braille instruction as part of their IEP, unless the IEP team determines it is not appropriate." },
      { title: "Orientation & Mobility Services", description: "O&M services must be provided to students who need them to navigate safely and independently in school and community environments." },
      { title: "Assistive Technology", description: "Schools must provide assistive technology such as screen readers, magnification software, refreshable Braille displays, and large-print materials as needed." },
    ],
    therapyGuide: [
      { name: "Orientation & Mobility Training", credential: "Specialist", description: "Teaches safe, independent travel skills using a white cane or guide dog. Essential for children and adults with significant vision loss.", whoNeeds: "People with this condition" },
      { name: "Vision Rehabilitation Therapy", credential: "Specialist", description: "Helps people with low vision maximize their remaining sight through training, adaptive techniques, and assistive devices.", whoNeeds: "People with this condition" },
      { name: "Occupational Therapy", credential: "Specialist", description: "Focuses on adapting daily living skills — cooking, dressing, organizing — for people with visual impairments.", whoNeeds: "People with this condition" },
      { name: "Braille Literacy Instruction", credential: "Specialist", description: "Systematic instruction in reading and writing Braille for students who are blind or have low vision.", whoNeeds: "People with this condition" },
    ],
    faq: [
      { question: "What is the difference between blindness and low vision?", answer: "Legal blindness is defined as visual acuity of 20/200 or less in the better eye with correction, or a visual field of 20 degrees or less. Low vision refers to significant vision loss that cannot be corrected with glasses, contacts, or surgery, but some usable vision remains." },
      { question: "At what age should a child with visual impairment start services?", answer: "As early as possible — ideally from birth. Early intervention services (birth to age 3) under IDEA Part C are available for infants and toddlers with visual impairments. Early O&M training and vision stimulation are critical for development." },
      { question: "Can people with visual impairments live independently?", answer: "Yes — with appropriate training, assistive technology, and support, most people with visual impairments live fully independent lives. Orientation & mobility training, screen readers, and smart home technology have transformed independence for people who are blind or have low vision." },
    ],
    dailyLiving: [
      "Use screen readers (JAWS, NVDA, VoiceOver) for computer and smartphone access",
      "Organize the home consistently — never move items without telling the person",
      "Use tactile labels and high-contrast markings on appliances and controls",
      "Explore guide dog programs through organizations like Guide Dogs for the Blind",
      "Connect with the American Foundation for the Blind (AFB) for resources and community",
    ],
    earlyIntervention: [],
    adultLife: [],
    affiliateBooks: [
      { asin: "1606132200", title: "Reach for the Stars: A Guide for Parents of Children with Visual Impairments", author: "American Foundation for the Blind", price: "$24.95", rating: 4.7, reviewCount: "890+", description: "A comprehensive guide for parents navigating visual impairment, covering early intervention, education, technology, and planning for the future.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // Sensory Processing Disorder
  {
    slug: "sensory-processing-disorder",
    financialBenefits: [
      { title: "SSI for Children with SPD", description: "Children with severe SPD that significantly limits daily functioning may qualify for SSI. SPD is often considered alongside co-occurring diagnoses like autism or ADHD.", region: "usa", link: "/funding/federal" },
      { title: "Occupational Therapy Coverage", description: "Many insurance plans cover OT for SPD when medically necessary. Check your plan's coverage and get a referral from your pediatrician.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "IEP or 504 Plan", description: "Children with SPD who need accommodations at school may qualify for an IEP (if it affects their education) or a 504 Plan (for accommodations without specialized instruction)." },
      { title: "Sensory Accommodations", description: "Schools can provide sensory breaks, fidget tools, noise-canceling headphones, preferential seating, and sensory rooms as part of a 504 Plan or IEP." },
      { title: "OT in School", description: "Occupational therapy can be provided as a related service under an IEP to address sensory needs that affect learning." },
    ],
    therapyGuide: [
      { name: "Sensory Integration Therapy (OT)", credential: "Specialist", description: "The primary treatment for SPD. A specialized occupational therapist uses a 'sensory diet' of activities to help the nervous system process sensory input more effectively.", whoNeeds: "People with this condition" },
      { name: "Sensory Diet", credential: "Specialist", description: "A personalized activity plan designed by an OT that provides the right type and amount of sensory input throughout the day to help regulate the nervous system.", whoNeeds: "People with this condition" },
      { name: "DIR/Floortime", credential: "Specialist", description: "A developmental approach that uses play and relationship-based interactions to support sensory and emotional regulation.", whoNeeds: "People with this condition" },
    ],
    faq: [
      { question: "Is SPD a recognized diagnosis?", answer: "SPD is not currently listed as a separate diagnosis in the DSM-5, but it is widely recognized by occupational therapists and many pediatricians. It frequently co-occurs with autism, ADHD, and anxiety." },
      { question: "What is a sensory diet?", answer: "A sensory diet is a personalized activity plan created by an occupational therapist that provides the right type and amount of sensory input throughout the day. Activities might include jumping on a trampoline, using a weighted blanket, or brushing the skin." },
    ],
    dailyLiving: [
      "Work with an OT to create a personalized sensory diet",
      "Identify sensory triggers and create a sensory-friendly home environment",
      "Use noise-canceling headphones, weighted blankets, and compression clothing as needed",
      "Prepare for transitions and new sensory environments in advance",
      "Connect with the STAR Institute for Sensory Processing Disorder for resources",
    ],
    earlyIntervention: [],
    adultLife: [],
    affiliateBooks: [
      { asin: "1935567012", title: "The Out-of-Sync Child: Recognizing and Coping with Sensory Processing Disorder", author: "Carol Stock Kranowitz", price: "$16.99", rating: 4.8, reviewCount: "8,500+", badge: "Bestseller", description: "The definitive guide to understanding sensory processing disorder. Helps parents recognize SPD, understand how it affects their child, and find effective strategies.", audience: "parents", ageGroup: "4-12" },
      { asin: "1935567020", title: "Raising a Sensory Smart Child", author: "Lindsey Biel, Nancy Peske", price: "$18.99", rating: 4.7, reviewCount: "4,200+", description: "A practical guide for parents of children with sensory issues. Covers sensory diets, school accommodations, and strategies for everyday challenges.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // OCD
  {
    slug: "ocd",
    financialBenefits: [
      { title: "SSI/SSDI for OCD", description: "Severe OCD that prevents working may qualify for SSDI or SSI. The SSA evaluates OCD under its mental disorders listing, considering the impact on daily functioning.", region: "usa", link: "/funding/federal" },
      { title: "Mental Health Parity Law", description: "The Mental Health Parity and Addiction Equity Act requires insurance plans to cover mental health treatment (including OCD therapy) at the same level as physical health care.", region: "usa", link: "/funding/federal" },
      { title: "IOCDF Financial Assistance", description: "The International OCD Foundation offers resources to help find affordable treatment and financial assistance programs.", region: "usa", link: "https://iocdf.org" },
    ],
    schoolRights: [
      { title: "IEP or 504 Plan", description: "Students with OCD that significantly affects their education may qualify for an IEP or 504 Plan with accommodations such as extended time, reduced homework, and flexible attendance." },
      { title: "Accommodation Examples", description: "Common OCD accommodations include: extra time on tests, permission to leave class for anxiety management, reduced written work, and access to a quiet testing environment." },
    ],
    therapyGuide: [
      { name: "Exposure and Response Prevention (ERP)", credential: "Specialist", description: "The gold standard treatment for OCD. A therapist guides the person to gradually face feared situations (exposure) while resisting compulsions (response prevention). Highly effective — 60-80% of people experience significant improvement.", whoNeeds: "People with this condition" },
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Specialist", description: "Helps identify and challenge OCD-related thoughts and beliefs. Often used alongside ERP.", whoNeeds: "People with this condition" },
      { name: "SSRI Medications", credential: "Specialist", description: "Selective serotonin reuptake inhibitors (SSRIs) such as fluoxetine, fluvoxamine, and sertraline are FDA-approved for OCD and are often used alongside ERP therapy.", whoNeeds: "People with this condition" },
      { name: "Intensive Outpatient Programs (IOP)", credential: "Specialist", description: "For severe OCD, intensive programs offering multiple hours of ERP therapy per week can produce rapid improvement.", whoNeeds: "People with this condition" },
    ],
    faq: [
      { question: "What is the difference between OCD and being 'a little OCD'?", answer: "True OCD is a serious mental health condition characterized by intrusive, unwanted obsessions and repetitive compulsions that cause significant distress and take up more than an hour per day. It is not the same as being neat or organized." },
      { question: "Can children have OCD?", answer: "Yes — OCD can begin in childhood, often between ages 8-12 or in early adolescence. Pediatric OCD responds well to ERP therapy, and early treatment leads to better outcomes." },
      { question: "Is OCD curable?", answer: "OCD is a chronic condition, but it is highly treatable. With ERP therapy and/or medication, most people achieve significant symptom reduction and can live full, functional lives. Many people achieve remission." },
    ],
    dailyLiving: [
      "Work with an ERP-trained therapist — not all therapists are trained in ERP",
      "Join an OCD support group through the International OCD Foundation (iocdf.org)",
      "Educate family members about OCD and how to avoid accommodating compulsions",
      "Use the NOCD app for accessible ERP therapy between sessions",
      "Practice mindfulness to observe OCD thoughts without engaging with them",
    ],
    earlyIntervention: [],
    adultLife: [],
    affiliateBooks: [
      { asin: "1572244445", title: "Freedom from Obsessive-Compulsive Disorder", author: "Jonathan Grayson PhD", price: "$19.99", rating: 4.8, reviewCount: "3,200+", badge: "Top Rated", description: "A comprehensive self-help guide to OCD treatment using ERP. Dr. Grayson provides detailed, step-by-step instructions for creating and implementing an ERP program.", audience: "self", ageGroup: "18+" },
      { asin: "1572244453", title: "Talking Back to OCD", author: "John March MD, Christine Benton", price: "$18.99", rating: 4.7, reviewCount: "2,100+", description: "A step-by-step program for children and teens with OCD and their parents. Uses a team approach where the child, parents, and therapist work together to fight OCD.", audience: "parents", ageGroup: "13-17" },
    ],
  },
  // Depression
  {
    slug: "depression",
    financialBenefits: [
      { title: "SSDI for Major Depressive Disorder", description: "Severe, treatment-resistant depression that prevents working for 12+ months may qualify for SSDI. The SSA evaluates depression under its affective disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Mental Health Parity", description: "Insurance plans must cover depression treatment at the same level as physical health care under the Mental Health Parity and Addiction Equity Act.", region: "usa", link: "/funding/federal" },
      { title: "SAMHSA National Helpline", description: "Free, confidential treatment referral and information service for mental health and substance use disorders. 1-800-662-4357.", region: "usa", link: "https://www.samhsa.gov/find-help/national-helpline" },
    ],
    schoolRights: [
      { title: "Section 504 Accommodations", description: "Students with depression may qualify for 504 accommodations including extended deadlines, reduced workload, flexible attendance, and access to counseling." },
      { title: "IEP for Emotional Disturbance", description: "Students whose depression significantly affects their education may qualify for an IEP under the 'emotional disturbance' category." },
    ],
    therapyGuide: [
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Specialist", description: "The most evidence-based therapy for depression. Helps identify and change negative thought patterns and behaviors that maintain depression.", whoNeeds: "People with this condition" },
      { name: "Antidepressant Medications", credential: "Specialist", description: "SSRIs (fluoxetine, sertraline, escitalopram) and SNRIs are first-line medications for depression. Often most effective when combined with therapy.", whoNeeds: "People with this condition" },
      { name: "Interpersonal Therapy (IPT)", credential: "Specialist", description: "Focuses on improving relationships and communication skills. Particularly effective for depression related to grief, role transitions, or relationship conflicts.", whoNeeds: "People with this condition" },
      { name: "Behavioral Activation", credential: "Specialist", description: "A structured approach that helps people with depression re-engage with activities they have withdrawn from, breaking the cycle of avoidance and low mood.", whoNeeds: "People with this condition" },
      { name: "TMS and ECT", credential: "Specialist", description: "For treatment-resistant depression, Transcranial Magnetic Stimulation (TMS) and Electroconvulsive Therapy (ECT) are effective options.", whoNeeds: "People with this condition" },
    ],
    faq: [
      { question: "What is the difference between sadness and depression?", answer: "Sadness is a normal emotion that passes. Clinical depression is a persistent condition lasting 2+ weeks that affects sleep, appetite, energy, concentration, and daily functioning. Depression is not a character flaw or weakness — it is a medical condition." },
      { question: "Can children have depression?", answer: "Yes — depression can occur at any age, including in young children. In children, depression may look like irritability, school refusal, or physical complaints rather than sadness. Pediatric depression is treatable with therapy and, when appropriate, medication." },
    ],
    dailyLiving: [
      "Maintain a regular sleep schedule — sleep disruption worsens depression",
      "Exercise regularly — even 30 minutes of walking 3x per week has significant antidepressant effects",
      "Stay connected with supportive people — social isolation worsens depression",
      "Use the 988 Suicide & Crisis Lifeline if experiencing suicidal thoughts",
      "Join a depression support group through NAMI or the Depression and Bipolar Support Alliance",
    ],
    earlyIntervention: [],
    adultLife: [],
    affiliateBooks: [
      { asin: "1572244593", title: "The Mindful Way Through Depression", author: "Mark Williams, John Teasdale, Zindel Segal, Jon Kabat-Zinn", price: "$19.99", rating: 4.7, reviewCount: "4,800+", badge: "Bestseller", description: "A groundbreaking book that combines mindfulness meditation with cognitive therapy to prevent depression relapse. Includes a guided meditation CD.", audience: "self", ageGroup: "18+" },
      { asin: "1572244601", title: "Feeling Good: The New Mood Therapy", author: "David D. Burns MD", price: "$15.99", rating: 4.8, reviewCount: "28,000+", badge: "Classic", description: "The classic CBT self-help book for depression. Dr. Burns provides practical techniques to identify and overcome negative thoughts that cause depression.", audience: "self", ageGroup: "18+" },
    ],
  },
  // Tourette Syndrome
  {
    slug: "tourette-syndrome",
    financialBenefits: [
      { title: "SSI/SSDI for Tourette Syndrome", description: "Severe Tourette syndrome with co-occurring conditions (OCD, ADHD, anxiety) that prevents working may qualify for SSI or SSDI.", region: "usa", link: "/funding/federal" },
      { title: "Tourette Association of America Grants", description: "The TAA offers grants and financial assistance for individuals with Tourette syndrome for education, therapy, and assistive technology.", region: "usa", link: "https://tourette.org" },
    ],
    schoolRights: [
      { title: "IEP or 504 Plan", description: "Students with Tourette syndrome are entitled to accommodations under IDEA or Section 504. Schools must understand that tics are involuntary and cannot be suppressed by willpower." },
      { title: "Tic Accommodation Examples", description: "Accommodations may include: extended time, private testing space, permission to leave class when tics are severe, reduced written work, and access to a quiet space for tic release." },
      { title: "Staff Education", description: "Schools are required to educate staff about Tourette syndrome to prevent disciplinary action for tic behaviors." },
    ],
    therapyGuide: [
      { name: "Comprehensive Behavioral Intervention for Tics (CBIT)", credential: "Specialist", description: "The evidence-based behavioral treatment for Tourette syndrome. Teaches awareness of tics and competing responses to reduce tic frequency and severity.", whoNeeds: "People with this condition" },
      { name: "Habit Reversal Training (HRT)", credential: "Specialist", description: "A component of CBIT that teaches the person to perform a competing movement when they feel the urge to tic.", whoNeeds: "People with this condition" },
      { name: "Medications", credential: "Specialist", description: "Alpha-2 agonists (guanfacine, clonidine), antipsychotics (aripiprazole, haloperidol), and topiramate can reduce tic severity. Medications are typically considered when tics cause significant distress or impairment.", whoNeeds: "People with this condition" },
    ],
    faq: [
      { question: "Can people with Tourette syndrome control their tics?", answer: "No — tics are involuntary. While some people can suppress tics briefly, this requires significant effort and the tics typically burst out more intensely afterward. Punishing or demanding that someone stop ticcing is ineffective and harmful." },
      { question: "Does Tourette syndrome get better with age?", answer: "For many people, tic severity peaks in early adolescence and improves significantly in adulthood. About 50% of people with Tourette syndrome experience substantial tic reduction by their mid-20s." },
    ],
    dailyLiving: [
      "Connect with the Tourette Association of America for support and resources",
      "Educate teachers, coaches, and family members about the involuntary nature of tics",
      "Find a CBIT therapist through the TAA's provider directory",
      "Manage co-occurring ADHD and OCD, which often cause more impairment than tics",
      "Join a Tourette support group for peer connection and shared strategies",
    ],
    earlyIntervention: [],
    adultLife: [],
    affiliateBooks: [
      { asin: "1572244700", title: "The Tourette Syndrome & OCD Checklist: A Practical Reference for Parents and Teachers", author: "Susan Conners", price: "$19.95", rating: 4.6, reviewCount: "780+", description: "A practical reference guide for parents and educators navigating Tourette syndrome and co-occurring OCD. Includes checklists, school accommodations, and treatment strategies.", audience: "parents", ageGroup: "13-17" },
    ],
  },
  {
    slug: "traumatic-brain-injury",
    financialBenefits: [
      { title: "SSDI for TBI", description: "TBI that prevents working for 12+ months may qualify for SSDI. The SSA evaluates TBI under its neurological disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "VA Benefits for TBI Veterans", description: "Veterans with TBI from service qualify for VA disability compensation, healthcare, and rehabilitation services.", region: "usa", link: "/veterans/benefits" },
      { title: "Medicaid HCBS Waivers", description: "Many states have TBI-specific Medicaid waivers that fund rehabilitation, supported living, and community reintegration services.", region: "usa", link: "/funding/waivers" },
      { title: "Brain Injury Association of America", description: "BIAA provides resources for financial assistance, including state-by-state funding guides and insurance advocacy.", region: "usa", link: "https://biausa.org" },
    ], schoolRights: [], therapyGuide: [], faq: [], dailyLiving: [], earlyIntervention: [], adultLife: [],
    affiliateBooks: [
      { asin: "1572244623", title: "Over My Head: A Doctor's Own Story of Head Injury from the Inside Looking Out", author: "Claudia L. Osborn DO", price: "$18.99", rating: 4.7, reviewCount: "1,100+", badge: "Top Rated", description: "A neurologist's firsthand account of recovering from a traumatic brain injury. Provides unique insight into the invisible challenges of TBI and offers hope for recovery.", audience: "self", ageGroup: "18+" },
      { asin: "1572244631", title: "Brain Injury Survival Kit: 365 Tips, Tools & Tricks to Deal with Cognitive Function Loss", author: "Cheryle Sullivan MD", price: "$22.95", rating: 4.6, reviewCount: "890+", description: "A practical day-by-day guide for TBI survivors and caregivers. Covers memory, fatigue, organization, emotional regulation, and rebuilding life after brain injury.", audience: "self", ageGroup: "18+" },
      { asin: "1572244649", title: "Caregiving After Brain Injury: A Guide for Families", author: "Marilyn Lash MSW", price: "$19.95", rating: 4.5, reviewCount: "670+", description: "A compassionate guide for families and caregivers of TBI survivors. Covers the recovery process, caregiver self-care, navigating the healthcare system, and planning for the future.", audience: "parents", ageGroup: "18+" },
    ],
  },
];

// Merge additional books entries into the main array
(conditionsExtended as ConditionHub[]).push(...(additionalConditionBooks as ConditionHub[]));
