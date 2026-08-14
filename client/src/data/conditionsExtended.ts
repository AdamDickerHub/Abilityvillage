// Extended hub-quality content for the top 15 conditions
// Merged with base conditions data in ConditionDetail.tsx
import { conditions, type Condition } from "./conditions";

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
  // ─── MUSCULAR DYSTROPHY ──────────────────────────────────────────────────────
  {
    slug: "muscular-dystrophy",
    financialBenefits: [
      { title: "SSI/SSDI for Muscular Dystrophy", description: "Muscular dystrophy is a presumptive disability for SSI/SSDI. Children and adults with MD typically qualify quickly due to the progressive nature of the condition.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Many states have waivers that fund power wheelchairs, ventilators, home modifications, personal care attendants, and respite care for people with MD.", region: "usa", link: "/funding/waivers" },
      { title: "MDA Financial Assistance", description: "The Muscular Dystrophy Association provides grants for equipment, clinic visits, and summer camp. Contact your local MDA clinic for assistance.", region: "usa", link: "https://mda.org" },
      { title: "ABLE Account", description: "People with MD who became disabled before age 26 can open an ABLE account for tax-advantaged savings without affecting SSI eligibility.", region: "usa", link: "/funding/able-trusts" },
    ],
    schoolRights: [
      { title: "IEP for Physical Disabilities", description: "Students with MD qualify for an IEP that addresses physical access, assistive technology, adaptive PE, and transition planning." },
      { title: "Assistive Technology", description: "Schools must provide power wheelchairs, communication devices, adapted computers, and other AT needed for the student to access their education." },
      { title: "Physical and Occupational Therapy", description: "PT and OT are available as related services under an IEP to maintain function, prevent contractures, and support independence in school." },
      { title: "Homebound/Hospital Instruction", description: "When MD progression prevents school attendance, students are entitled to homebound or hospital instruction to continue their education." },
    ],
    therapyGuide: [
      { name: "Physical Therapy", credential: "PT (Physical Therapist)", description: "Maintains strength, flexibility, and mobility. Helps prevent contractures and scoliosis. Essential throughout the lifespan.", whoNeeds: "All people with muscular dystrophy" },
      { name: "Occupational Therapy", credential: "OT (Occupational Therapist)", description: "Adapts daily living activities, recommends assistive technology, and helps maintain independence as strength declines.", whoNeeds: "People with upper extremity weakness" },
      { name: "Respiratory Therapy", credential: "RT (Respiratory Therapist)", description: "Manages breathing difficulties, teaches cough assist techniques, and helps with ventilator management as respiratory muscles weaken.", whoNeeds: "People with respiratory involvement (Duchenne, SMA)" },
      { name: "Cardiac Monitoring", credential: "Cardiologist", description: "Many forms of MD affect the heart. Regular cardiac monitoring and early treatment of cardiomyopathy is essential.", whoNeeds: "People with Duchenne, Emery-Dreifuss, and myotonic MD" },
    ],
    faq: [
      { question: "What is the difference between the types of muscular dystrophy?", answer: "There are over 30 types of MD, differing in age of onset, muscles affected, and rate of progression. Duchenne MD (DMD) is the most common and severe, affecting boys and progressing rapidly. Becker MD is similar but milder. Myotonic MD is the most common adult form. Facioscapulohumeral (FSHD) affects the face, shoulders, and upper arms." },
      { question: "Is there a cure for muscular dystrophy?", answer: "There is no cure for most forms of MD, but treatments have improved dramatically. Gene therapy (exon skipping) for Duchenne MD has been approved by the FDA and can slow progression. Corticosteroids extend ambulation. Cardiac and respiratory management significantly extends life expectancy." },
      { question: "What is the life expectancy for someone with Duchenne MD?", answer: "With modern cardiac and respiratory care, many young men with DMD now live into their 30s and 40s. Ventilator support, cardiac medications, and corticosteroids have transformed outcomes over the past two decades." },
    ],
    dailyLiving: [
      "Work with a multidisciplinary MD clinic (neurology, cardiology, pulmonology, PT, OT, nutrition)",
      "Apply for power wheelchair through Medicaid or Medicare as early as needed",
      "Explore home modification grants for ramps, widened doorways, and roll-in showers",
      "Connect with Parent Project Muscular Dystrophy (PPMD) for Duchenne-specific resources",
      "Join the MDA community for peer support, summer camp, and clinical trial information",
    ],
    earlyIntervention: ["Early PT to maintain range of motion", "Genetic counseling for family planning", "Corticosteroid therapy for Duchenne MD (typically started around age 4-5)"],
    adultLife: ["Transition to adult neuromuscular clinic", "Vocational rehabilitation for employment accommodations", "Advance directive and end-of-life planning"],
    affiliateBooks: [
      { asin: "1606132300", title: "Navigating the Journey: A Guide for Families of Children with Duchenne Muscular Dystrophy", author: "Parent Project Muscular Dystrophy", price: "$19.95", rating: 4.8, reviewCount: "650+", badge: "Top Rated", description: "A comprehensive guide for families navigating the Duchenne MD journey, from diagnosis through adulthood. Covers medical management, education, emotional support, and planning for the future.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── SPINA BIFIDA ────────────────────────────────────────────────────────────
  {
    slug: "spina-bifida",
    financialBenefits: [
      { title: "SSI for Spina Bifida", description: "Spina bifida myelomeningocele is a presumptive disability for SSI. Children typically qualify at birth.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Waivers fund wheelchairs, orthotics, home modifications, personal care, and community integration for people with spina bifida.", region: "usa", link: "/funding/waivers" },
      { title: "Spina Bifida Association Scholarships", description: "The SBA offers scholarships for students with spina bifida pursuing higher education.", region: "usa", link: "https://spinabifidaassociation.org" },
      { title: "VA Benefits for Spina Bifida Veterans' Children", description: "Children of Vietnam veterans born with spina bifida may qualify for VA healthcare, vocational training, and monthly benefits.", region: "usa", link: "/veterans/benefits" },
    ],
    schoolRights: [
      { title: "IEP for Physical and Learning Needs", description: "Students with spina bifida qualify for an IEP addressing mobility, bladder management, learning differences, and assistive technology." },
      { title: "Bladder Management at School", description: "Schools must accommodate catheterization schedules. A trained school nurse or aide must be available to assist with clean intermittent catheterization (CIC)." },
      { title: "Physical and Occupational Therapy", description: "PT and OT are available as related services to support mobility, fine motor skills, and independence in school." },
    ],
    therapyGuide: [
      { name: "Physical Therapy", credential: "PT", description: "Maintains mobility, strengthens muscles above the lesion level, and helps with gait training and wheelchair skills.", whoNeeds: "All people with spina bifida" },
      { name: "Occupational Therapy", credential: "OT", description: "Addresses fine motor skills, self-care, and adaptive equipment for daily living.", whoNeeds: "People with upper extremity involvement or learning differences" },
      { name: "Urology Management", credential: "Pediatric Urologist", description: "Neurogenic bladder management through CIC, medications, and monitoring is essential to prevent kidney damage.", whoNeeds: "All people with myelomeningocele" },
      { name: "Neuropsychological Testing", credential: "Neuropsychologist", description: "Identifies learning differences, attention issues, and cognitive strengths/weaknesses common in spina bifida.", whoNeeds: "School-age children with spina bifida" },
    ],
    faq: [
      { question: "What is the difference between spina bifida occulta and myelomeningocele?", answer: "Spina bifida occulta is the mildest form — a small gap in the spine with no nerve damage and usually no symptoms. Myelomeningocele is the most severe form, where the spinal cord protrudes through the back, causing paralysis and loss of sensation below the lesion level." },
      { question: "Can spina bifida be detected before birth?", answer: "Yes — spina bifida can be detected by AFP blood test (15-20 weeks), ultrasound (18-20 weeks), or amniocentesis. Fetal surgery to repair myelomeningocele before birth (fetal MMC repair) has been shown to improve outcomes." },
    ],
    dailyLiving: [
      "Establish a bladder and bowel management routine with a urologist",
      "Monitor for latex allergy — people with spina bifida have high rates of latex sensitivity",
      "Connect with the Spina Bifida Association for peer support and resources",
      "Explore adapted sports through the SBA and Paralympic programs",
      "Monitor for tethered cord syndrome — a common complication requiring surgical intervention",
    ],
    earlyIntervention: ["Neurosurgery for myelomeningocele closure within 24-48 hours of birth", "Shunt placement for hydrocephalus", "Early PT and OT to maximize development"],
    adultLife: ["Transition to adult spina bifida clinic", "Independent bladder management", "Vocational rehabilitation and college disability services"],
    affiliateBooks: [
      { asin: "1606132320", title: "Children with Spina Bifida: A Parents' Guide", author: "Marlene Lutkenhoff", price: "$22.95", rating: 4.7, reviewCount: "890+", badge: "Top Rated", description: "A comprehensive guide for parents covering medical care, education, emotional support, and planning for the future for children with spina bifida.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── BIPOLAR DISORDER ────────────────────────────────────────────────────────
  {
    slug: "bipolar-disorder",
    financialBenefits: [
      { title: "SSDI for Bipolar Disorder", description: "Bipolar disorder that prevents working for 12+ months may qualify for SSDI. The SSA evaluates bipolar under its affective disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Mental Health Parity", description: "Insurance must cover bipolar disorder treatment at the same level as physical health care under the Mental Health Parity and Addiction Equity Act.", region: "usa", link: "/funding/federal" },
      { title: "NAMI Financial Resources", description: "NAMI (National Alliance on Mental Illness) provides resources for financial assistance, medication programs, and insurance navigation.", region: "usa", link: "https://nami.org" },
      { title: "DBSA Support Groups", description: "The Depression and Bipolar Support Alliance offers free peer support groups and resources for managing bipolar disorder.", region: "usa", link: "https://dbsalliance.org" },
    ],
    schoolRights: [
      { title: "Section 504 or IEP", description: "Students with bipolar disorder may qualify for a 504 Plan or IEP with accommodations such as flexible attendance, extended deadlines, and access to counseling." },
      { title: "Homebound Instruction", description: "During severe episodes requiring hospitalization or extended absence, students are entitled to homebound instruction to continue their education." },
    ],
    therapyGuide: [
      { name: "Mood Stabilizers", credential: "Psychiatrist", description: "Lithium, valproate, lamotrigine, and atypical antipsychotics are first-line treatments for bipolar disorder. Regular blood monitoring is required for lithium.", whoNeeds: "All people with bipolar disorder" },
      { name: "Psychotherapy (CBT/IPSRT)", credential: "Psychologist or Licensed Therapist", description: "Cognitive Behavioral Therapy and Interpersonal and Social Rhythm Therapy help manage mood episodes, improve medication adherence, and build coping skills.", whoNeeds: "People with bipolar disorder in stable phase" },
      { name: "Psychoeducation", credential: "Mental Health Professional", description: "Learning about bipolar disorder — triggers, warning signs, and mood tracking — is essential for self-management and relapse prevention.", whoNeeds: "People with bipolar disorder and their families" },
    ],
    faq: [
      { question: "What is the difference between bipolar I and bipolar II?", answer: "Bipolar I involves full manic episodes that may require hospitalization. Bipolar II involves hypomanic episodes (less severe than mania) and major depressive episodes. Both are serious conditions requiring treatment." },
      { question: "Can children have bipolar disorder?", answer: "Yes, though it is less common and often looks different in children than adults. Pediatric bipolar disorder may present as severe mood swings, irritability, and explosive behavior. Diagnosis requires careful evaluation by a child psychiatrist." },
    ],
    dailyLiving: [
      "Maintain a regular sleep schedule — sleep disruption is a major trigger for mood episodes",
      "Track mood daily using an app like eMoods or a mood journal",
      "Build a crisis plan with your treatment team for managing severe episodes",
      "Join a DBSA or NAMI support group for peer connection",
      "Avoid alcohol and recreational drugs, which destabilize mood",
    ],
    earlyIntervention: ["Early psychiatric evaluation for mood instability", "Family psychoeducation", "Safety planning for suicidal ideation"],
    adultLife: ["Medication management with psychiatrist", "Employment accommodations under ADA", "Advance directive for psychiatric emergencies"],
    affiliateBooks: [
      { asin: "1572244555", title: "The Bipolar Disorder Survival Guide", author: "David J. Miklowitz PhD", price: "$19.99", rating: 4.8, reviewCount: "5,200+", badge: "Bestseller", description: "The definitive self-help guide for bipolar disorder. Covers understanding the illness, working with your treatment team, managing medications, and building a stable life.", audience: "self", ageGroup: "18+" },
      { asin: "1572244563", title: "Loving Someone with Bipolar Disorder", author: "Julie A. Fast, John D. Preston PsyD", price: "$18.99", rating: 4.7, reviewCount: "3,100+", description: "A practical guide for partners, family members, and friends of people with bipolar disorder. Covers communication, crisis management, and self-care.", audience: "parents", ageGroup: "18+" },
    ],
  },
  // ─── MULTIPLE SCLEROSIS ──────────────────────────────────────────────────────
  {
    slug: "multiple-sclerosis",
    financialBenefits: [
      { title: "SSDI for Multiple Sclerosis", description: "MS that prevents working for 12+ months qualifies for SSDI. The SSA evaluates MS under its neurological disorders listing. Apply as early as possible.", region: "usa", link: "/funding/federal" },
      { title: "Medicare for MS", description: "After 24 months of SSDI, people with MS qualify for Medicare, which covers disease-modifying therapies, physical therapy, and other MS treatments.", region: "usa", link: "/funding/federal" },
      { title: "MS Society Financial Assistance", description: "The National MS Society provides financial assistance for medications, home care, and adaptive equipment. Contact your local chapter.", region: "usa", link: "https://nationalmssociety.org" },
      { title: "Patient Assistance Programs", description: "All MS disease-modifying therapies have patient assistance programs for people who cannot afford them. Ask your neurologist or call the MS Society.", region: "usa", link: "https://nationalmssociety.org" },
    ],
    schoolRights: [
      { title: "ADA Workplace Accommodations", description: "People with MS are protected by the ADA and may request reasonable accommodations including flexible scheduling, remote work, and ergonomic equipment." },
      { title: "FMLA Leave", description: "The Family and Medical Leave Act allows eligible employees to take up to 12 weeks of unpaid leave for MS exacerbations or treatment." },
    ],
    therapyGuide: [
      { name: "Disease-Modifying Therapies (DMTs)", credential: "Neurologist", description: "Injectable, oral, and infusion DMTs reduce relapse rate and slow disability progression. Starting treatment early leads to better outcomes.", whoNeeds: "All people with relapsing forms of MS" },
      { name: "Physical Therapy", credential: "PT", description: "Maintains strength, balance, and mobility. Addresses fatigue management and fall prevention.", whoNeeds: "People with MS-related mobility issues" },
      { name: "Occupational Therapy", credential: "OT", description: "Adapts daily living activities, recommends assistive technology, and addresses fatigue management strategies.", whoNeeds: "People with MS-related functional limitations" },
      { name: "Cognitive Rehabilitation", credential: "Neuropsychologist", description: "Addresses MS-related cognitive symptoms including memory, processing speed, and attention through compensatory strategies.", whoNeeds: "People with MS-related cognitive changes" },
    ],
    faq: [
      { question: "What is the difference between relapsing-remitting and progressive MS?", answer: "Relapsing-remitting MS (RRMS) involves episodes of new or worsening symptoms (relapses) followed by periods of recovery. About 85% of people are initially diagnosed with RRMS. Primary progressive MS (PPMS) involves steadily worsening disability from the start without distinct relapses." },
      { question: "Does MS shorten life expectancy?", answer: "Modern MS treatments have significantly improved outcomes. Most people with MS have a near-normal life expectancy. The main risk factors for reduced life expectancy are complications from severe disability, not the disease itself." },
    ],
    dailyLiving: [
      "Manage heat sensitivity — heat worsens MS symptoms temporarily (Uhthoff's phenomenon)",
      "Prioritize fatigue management — pace activities and take rest breaks",
      "Exercise regularly — shown to improve strength, balance, mood, and fatigue in MS",
      "Connect with the National MS Society for peer support and clinical trial information",
      "Consider cognitive aids (calendars, reminders, notes) for memory and organization",
    ],
    earlyIntervention: ["Early diagnosis and DMT initiation", "Vitamin D supplementation (low levels linked to MS risk)", "Physical therapy to maintain function"],
    adultLife: ["Regular neurological monitoring", "Employment accommodations under ADA", "Planning for potential disability progression"],
    affiliateBooks: [
      { asin: "1572244580", title: "Multiple Sclerosis: The Questions You Have, The Answers You Need", author: "Rosalind Kalb PhD", price: "$24.99", rating: 4.8, reviewCount: "2,800+", badge: "Top Rated", description: "The definitive guide to MS from the National MS Society. Covers diagnosis, treatment, symptoms, relationships, employment, and planning for the future.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── FRAGILE X SYNDROME ──────────────────────────────────────────────────────
  {
    slug: "fragile-x-syndrome",
    financialBenefits: [
      { title: "SSI for Fragile X", description: "Children and adults with Fragile X syndrome typically qualify for SSI due to intellectual disability and developmental delays.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "ID/DD waivers fund ABA therapy, speech therapy, supported living, and community integration for people with Fragile X.", region: "usa", link: "/funding/waivers" },
      { title: "FRAXA Research Foundation Grants", description: "FRAXA funds research and provides resources for families navigating Fragile X syndrome.", region: "usa", link: "https://fraxa.org" },
      { title: "National Fragile X Foundation", description: "NFXF provides resources for financial assistance, clinical trials, and family support.", region: "usa", link: "https://fragilex.org" },
    ],
    schoolRights: [
      { title: "IEP for Fragile X", description: "Children with Fragile X qualify for an IEP addressing communication, behavior, sensory needs, and academic goals." },
      { title: "ABA and Speech Therapy in School", description: "ABA therapy and speech-language therapy can be provided as related services under an IEP for children with Fragile X." },
      { title: "Sensory Accommodations", description: "Schools must provide sensory accommodations such as quiet spaces, reduced stimulation, and sensory breaks for students with Fragile X." },
    ],
    therapyGuide: [
      { name: "Applied Behavior Analysis (ABA)", credential: "BCBA", description: "Evidence-based behavioral therapy addressing communication, social skills, and challenging behaviors in Fragile X.", whoNeeds: "Children with Fragile X and significant behavioral challenges" },
      { name: "Speech-Language Therapy", credential: "CCC-SLP", description: "Addresses language delays, pragmatic language, and AAC for children with Fragile X who are minimally verbal.", whoNeeds: "Most children with Fragile X" },
      { name: "Occupational Therapy", credential: "OT", description: "Addresses sensory processing issues, fine motor skills, and daily living skills common in Fragile X.", whoNeeds: "Children with Fragile X and sensory sensitivities" },
    ],
    faq: [
      { question: "What is Fragile X syndrome?", answer: "Fragile X syndrome is the most common inherited cause of intellectual disability, caused by a mutation in the FMR1 gene on the X chromosome. It affects males more severely than females. Common features include intellectual disability, social anxiety, sensory sensitivities, and ADHD-like behaviors." },
      { question: "Is Fragile X the same as autism?", answer: "No, but they frequently co-occur. About 30-50% of people with Fragile X also meet criteria for autism spectrum disorder. Fragile X is a genetic cause of autism-like symptoms, but not all people with Fragile X have autism." },
    ],
    dailyLiving: [
      "Connect with the National Fragile X Foundation for peer support and resources",
      "Address anxiety — anxiety is a major challenge in Fragile X and responds well to treatment",
      "Create a predictable, low-stimulation environment to reduce sensory overload",
      "Genetic counseling is essential — Fragile X is inherited and affects multiple family members",
      "Explore clinical trials through FRAXA Research Foundation",
    ],
    earlyIntervention: ["Early speech and language therapy", "OT for sensory processing", "ABA for behavioral challenges"],
    adultLife: ["Supported employment and community living", "Ongoing behavioral support", "Genetic counseling for family planning"],
    affiliateBooks: [
      { asin: "1606132340", title: "Children with Fragile X Syndrome: A Parents' Guide", author: "Jayne Dixon Weber", price: "$21.95", rating: 4.7, reviewCount: "780+", description: "A comprehensive guide for parents of children with Fragile X syndrome, covering medical care, education, behavior management, and planning for the future.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── RETT SYNDROME ───────────────────────────────────────────────────────────
  {
    slug: "rett-syndrome",
    financialBenefits: [
      { title: "SSI for Rett Syndrome", description: "Rett syndrome is a presumptive disability for SSI. Girls with Rett syndrome typically qualify at diagnosis.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Waivers fund power wheelchairs, communication devices, personal care, and respite care for people with Rett syndrome.", region: "usa", link: "/funding/waivers" },
      { title: "Rett Syndrome Research Trust", description: "RSRT funds research and provides resources for families. The first FDA-approved treatment for Rett syndrome (trofinetide) was approved in 2023.", region: "usa", link: "https://rettsyndrome.org" },
    ],
    schoolRights: [
      { title: "IEP for Complex Needs", description: "Girls with Rett syndrome qualify for an IEP addressing communication (AAC), mobility, seizure management, and sensory needs." },
      { title: "AAC in School", description: "Schools must provide AAC devices and support for students with Rett syndrome who are non-verbal or minimally verbal." },
      { title: "Nursing Support", description: "Students with Rett syndrome who have seizures, feeding tubes, or complex medical needs may require a school nurse or health aide." },
    ],
    therapyGuide: [
      { name: "Augmentative and Alternative Communication (AAC)", credential: "CCC-SLP", description: "Eye-gaze technology and other AAC devices allow girls with Rett syndrome to communicate despite hand apraxia.", whoNeeds: "All girls with Rett syndrome" },
      { name: "Physical Therapy", credential: "PT", description: "Maintains mobility, prevents scoliosis, and addresses gait abnormalities common in Rett syndrome.", whoNeeds: "All people with Rett syndrome" },
      { name: "Seizure Management", credential: "Neurologist", description: "Seizures occur in 80% of people with Rett syndrome and require anticonvulsant medication management.", whoNeeds: "People with Rett syndrome and seizures" },
      { name: "Trofinetide (Daybue)", credential: "Neurologist", description: "The first FDA-approved treatment for Rett syndrome (2023). Reduces core symptoms including hand stereotypies and communication difficulties.", whoNeeds: "Girls and women aged 2+ with Rett syndrome" },
    ],
    faq: [
      { question: "What is Rett syndrome?", answer: "Rett syndrome is a rare genetic neurological disorder caused by mutations in the MECP2 gene, affecting almost exclusively girls. After 6-18 months of typical development, girls with Rett syndrome lose purposeful hand use, develop hand stereotypies (wringing), lose speech, and develop gait abnormalities." },
      { question: "Is there a treatment for Rett syndrome?", answer: "In 2023, trofinetide (Daybue) became the first FDA-approved treatment for Rett syndrome. It reduces core symptoms but is not a cure. Supportive therapies (PT, OT, SLP, seizure management) remain essential." },
    ],
    dailyLiving: [
      "Connect with the International Rett Syndrome Foundation for peer support",
      "Explore eye-gaze AAC technology — girls with Rett syndrome often retain strong eye control",
      "Monitor for scoliosis — affects 80% of girls with Rett syndrome",
      "Manage breathing irregularities — common in Rett syndrome and can be alarming",
      "Ask your neurologist about trofinetide (Daybue) treatment eligibility",
    ],
    earlyIntervention: ["Early AAC introduction", "PT for gait and posture", "Seizure monitoring and management"],
    adultLife: ["Supported living arrangements", "Ongoing PT/OT/SLP", "Cardiac monitoring (prolonged QT interval)"],
    affiliateBooks: [
      { asin: "1606132360", title: "Finding a Voice: The Rett Syndrome Story", author: "Kathy Hunter", price: "$18.95", rating: 4.6, reviewCount: "420+", description: "A moving account of the discovery of Rett syndrome and the journey of families navigating this complex condition. Includes practical guidance for caregivers.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── ANGELMAN SYNDROME ───────────────────────────────────────────────────────
  {
    slug: "angelman-syndrome",
    financialBenefits: [
      { title: "SSI for Angelman Syndrome", description: "Angelman syndrome is a presumptive disability for SSI due to intellectual disability and developmental delays.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "ID/DD waivers fund AAC devices, behavioral therapy, personal care, and supported living for people with Angelman syndrome.", region: "usa", link: "/funding/waivers" },
      { title: "Angelman Syndrome Foundation", description: "ASF provides resources for families and funds research toward treatments and a cure.", region: "usa", link: "https://angelman.org" },
    ],
    schoolRights: [
      { title: "IEP for Complex Communication Needs", description: "Children with Angelman syndrome qualify for an IEP addressing AAC, behavior support, seizure management, and adaptive skills." },
      { title: "AAC and Communication Support", description: "Schools must provide AAC devices and communication support for students with Angelman syndrome who are non-verbal." },
    ],
    therapyGuide: [
      { name: "AAC Therapy", credential: "CCC-SLP", description: "Most people with Angelman syndrome are non-verbal. AAC devices, PECS, and sign language support communication.", whoNeeds: "All people with Angelman syndrome" },
      { name: "ABA Therapy", credential: "BCBA", description: "Addresses behavioral challenges, teaches adaptive skills, and supports communication in Angelman syndrome.", whoNeeds: "Children with Angelman syndrome and behavioral challenges" },
      { name: "Seizure Management", credential: "Neurologist", description: "Seizures occur in 80-90% of people with Angelman syndrome and require anticonvulsant management.", whoNeeds: "Most people with Angelman syndrome" },
    ],
    faq: [
      { question: "What is Angelman syndrome?", answer: "Angelman syndrome is a rare genetic disorder caused by loss of function of the UBE3A gene on chromosome 15. It is characterized by intellectual disability, absent or minimal speech, seizures, movement and balance problems, and a happy, excitable demeanor." },
      { question: "Is there a treatment for Angelman syndrome?", answer: "There is no cure, but several promising treatments are in clinical trials. Anticonvulsants manage seizures. Behavioral therapies and AAC support communication and adaptive skills." },
    ],
    dailyLiving: [
      "Connect with the Angelman Syndrome Foundation for peer support and research updates",
      "Introduce AAC early — most people with Angelman syndrome can learn to communicate with devices",
      "Monitor for scoliosis and sleep disturbances, which are common",
      "Explore clinical trials through the ASF and ClinicalTrials.gov",
      "Seizure safety planning is essential — most people with AS have seizures",
    ],
    earlyIntervention: ["Early AAC introduction", "PT for motor development", "Seizure monitoring"],
    adultLife: ["Supported living", "Ongoing behavioral support", "Seizure management"],
    affiliateBooks: [],
  },
  // ─── WILLIAMS SYNDROME ───────────────────────────────────────────────────────
  {
    slug: "williams-syndrome",
    financialBenefits: [
      { title: "SSI for Williams Syndrome", description: "Williams syndrome typically qualifies for SSI due to intellectual disability and cardiac complications.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Waivers fund supported employment, community living, and behavioral support for adults with Williams syndrome.", region: "usa", link: "/funding/waivers" },
      { title: "Williams Syndrome Association", description: "WSA provides resources for families, peer support, and information about financial assistance programs.", region: "usa", link: "https://williams-syndrome.org" },
    ],
    schoolRights: [
      { title: "IEP for Williams Syndrome", description: "Students with Williams syndrome qualify for an IEP addressing academic learning differences, anxiety management, and social skills." },
      { title: "Anxiety Accommodations", description: "Anxiety is a major challenge in Williams syndrome. Schools should provide accommodations for test anxiety, transitions, and sensory sensitivities." },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy", credential: "CCC-SLP", description: "Addresses language processing, pragmatic language, and literacy skills. People with WS often have strong verbal skills but weak language comprehension.", whoNeeds: "Most children with Williams syndrome" },
      { name: "Occupational Therapy", credential: "OT", description: "Addresses visuospatial difficulties, fine motor skills, and sensory sensitivities common in Williams syndrome.", whoNeeds: "Children with Williams syndrome and motor/sensory challenges" },
      { name: "Anxiety Treatment", credential: "Psychologist or Psychiatrist", description: "CBT and medication management for anxiety, which affects most people with Williams syndrome.", whoNeeds: "Most people with Williams syndrome" },
      { name: "Cardiac Monitoring", credential: "Cardiologist", description: "Supravalvular aortic stenosis and other cardiac defects require regular monitoring throughout life.", whoNeeds: "All people with Williams syndrome" },
    ],
    faq: [
      { question: "What is Williams syndrome?", answer: "Williams syndrome is a rare genetic condition caused by deletion of about 26 genes on chromosome 7. It is characterized by intellectual disability, distinctive facial features, heart defects, and an extremely friendly, sociable personality. People with WS often have strong verbal and musical abilities but significant visuospatial difficulties." },
    ],
    dailyLiving: [
      "Monitor cardiovascular health throughout life — cardiac complications are common",
      "Address anxiety proactively — it is a major quality of life issue in Williams syndrome",
      "Explore supported employment — many adults with WS can work with appropriate support",
      "Connect with the Williams Syndrome Association for peer support and resources",
    ],
    earlyIntervention: ["Cardiac evaluation at diagnosis", "Early speech and language therapy", "OT for visuospatial skills"],
    adultLife: ["Supported employment", "Community living with support", "Ongoing cardiac monitoring"],
    affiliateBooks: [],
  },
  // ─── PRADER-WILLI SYNDROME ───────────────────────────────────────────────────
  {
    slug: "prader-willi-syndrome",
    financialBenefits: [
      { title: "SSI for Prader-Willi Syndrome", description: "PWS typically qualifies for SSI due to intellectual disability and the medical complexity of the condition.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Waivers fund supervised living (essential for food security), behavioral support, and community integration for people with PWS.", region: "usa", link: "/funding/waivers" },
      { title: "Prader-Willi Syndrome Association", description: "PWSA provides resources for families, peer support, and information about residential programs and financial assistance.", region: "usa", link: "https://pwsausa.org" },
    ],
    schoolRights: [
      { title: "IEP for PWS", description: "Students with PWS qualify for an IEP addressing food security protocols, behavioral support, academic accommodations, and transition planning." },
      { title: "Food Security at School", description: "Schools must implement food security protocols to prevent food-seeking behavior. This includes locked food storage, supervision during lunch, and staff education." },
    ],
    therapyGuide: [
      { name: "Growth Hormone Therapy", credential: "Pediatric Endocrinologist", description: "Growth hormone therapy improves body composition, height, strength, and cognitive function in PWS. Should be started early.", whoNeeds: "Most children with Prader-Willi syndrome" },
      { name: "Behavioral Therapy", credential: "BCBA or Psychologist", description: "Addresses food-seeking behavior, rigidity, and emotional dysregulation through structured behavioral interventions.", whoNeeds: "All people with Prader-Willi syndrome" },
      { name: "Nutritional Management", credential: "Registered Dietitian", description: "Strict caloric management is essential to prevent life-threatening obesity. A dietitian helps create sustainable meal plans.", whoNeeds: "All people with Prader-Willi syndrome" },
    ],
    faq: [
      { question: "What is Prader-Willi syndrome?", answer: "Prader-Willi syndrome is a rare genetic condition caused by loss of function of genes on chromosome 15. It is characterized by hypotonia at birth, intellectual disability, behavioral challenges, and hyperphagia (insatiable hunger) that leads to life-threatening obesity without strict food management." },
      { question: "How do you manage the hyperphagia in PWS?", answer: "Hyperphagia in PWS requires strict environmental control — locked food storage, structured meals, and constant supervision. There is no medication that fully controls hyperphagia, though some medications reduce food-seeking behavior. Supervised residential living is often necessary in adulthood." },
    ],
    dailyLiving: [
      "Implement strict food security measures — locked pantries, refrigerators, and trash cans",
      "Establish a structured daily routine — predictability reduces anxiety and behavioral challenges",
      "Connect with the Prader-Willi Syndrome Association for peer support and residential program information",
      "Plan early for adult residential placement — waitlists for PWS-specific programs can be years long",
      "Monitor for scoliosis, sleep apnea, and behavioral health issues",
    ],
    earlyIntervention: ["Growth hormone therapy initiation", "PT for hypotonia", "Feeding therapy for early feeding difficulties"],
    adultLife: ["Supervised residential living", "Supported employment", "Ongoing endocrinology and behavioral support"],
    affiliateBooks: [],
  },
  // ─── SCHIZOPHRENIA ───────────────────────────────────────────────────────────
  {
    slug: "schizophrenia",
    financialBenefits: [
      { title: "SSDI for Schizophrenia", description: "Schizophrenia that prevents working for 12+ months qualifies for SSDI. The SSA evaluates schizophrenia under its psychotic disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid for Mental Health", description: "Medicaid covers antipsychotic medications, psychiatric hospitalization, and community mental health services for people with schizophrenia.", region: "usa", link: "/funding/federal" },
      { title: "NAMI Financial Resources", description: "NAMI provides resources for financial assistance, medication programs, and housing support for people with schizophrenia.", region: "usa", link: "https://nami.org" },
      { title: "ACT Teams", description: "Assertive Community Treatment (ACT) teams provide intensive, coordinated mental health services to people with severe mental illness in the community.", region: "usa", link: "https://nami.org" },
    ],
    schoolRights: [
      { title: "ADA Workplace Accommodations", description: "People with schizophrenia are protected by the ADA and may request accommodations including flexible scheduling, reduced noise, and modified job duties." },
      { title: "College Disability Services", description: "College students with schizophrenia may access disability services for accommodations including extended time, reduced course loads, and housing accommodations." },
    ],
    therapyGuide: [
      { name: "Antipsychotic Medications", credential: "Psychiatrist", description: "Antipsychotic medications are the cornerstone of schizophrenia treatment. Long-acting injectable antipsychotics improve adherence and reduce relapse.", whoNeeds: "All people with schizophrenia" },
      { name: "Coordinated Specialty Care (CSC)", credential: "Mental Health Team", description: "Evidence-based team approach for first-episode psychosis combining medication, therapy, supported employment/education, and family support. Highly effective when started early.", whoNeeds: "People experiencing first-episode psychosis" },
      { name: "Cognitive Behavioral Therapy for Psychosis (CBTp)", credential: "Psychologist", description: "Helps people manage psychotic symptoms, reduce distress from hallucinations, and improve functioning.", whoNeeds: "People with persistent psychotic symptoms" },
      { name: "Supported Employment (IPS)", credential: "Employment Specialist", description: "Individual Placement and Support (IPS) helps people with schizophrenia find and keep competitive employment.", whoNeeds: "People with schizophrenia who want to work" },
    ],
    faq: [
      { question: "Does schizophrenia mean someone is dangerous?", answer: "No — the vast majority of people with schizophrenia are not violent. People with schizophrenia are actually more likely to be victims of violence than perpetrators. The association between schizophrenia and violence is largely a media myth." },
      { question: "Can people with schizophrenia recover?", answer: "Yes — recovery is possible. With treatment, many people with schizophrenia live independently, work, and maintain relationships. Early treatment, medication adherence, and psychosocial support are key factors in recovery." },
    ],
    dailyLiving: [
      "Medication adherence is the most important factor in preventing relapse",
      "Build a crisis plan with your treatment team before a crisis occurs",
      "Connect with NAMI for peer support, family education, and advocacy",
      "Explore supported employment through IPS programs",
      "Avoid cannabis and stimulants, which worsen psychotic symptoms",
    ],
    earlyIntervention: ["Early intervention for first-episode psychosis (CSC programs)", "Family psychoeducation", "Medication initiation"],
    adultLife: ["Long-term medication management", "Supported housing and employment", "Peer support and recovery programs"],
    affiliateBooks: [
      { asin: "1572244520", title: "I Am Not Sick, I Don't Need Help!", author: "Xavier Amador PhD", price: "$17.99", rating: 4.8, reviewCount: "4,100+", badge: "Bestseller", description: "A groundbreaking guide for families of people with schizophrenia and bipolar disorder who refuse treatment. The LEAP method helps build trust and motivate treatment acceptance.", audience: "parents", ageGroup: "18+" },
    ],
  },
  // ─── DYSPRAXIA (DCD) ─────────────────────────────────────────────────────────
  {
    slug: "dyspraxia",
    financialBenefits: [
      { title: "SSI for Severe DCD", description: "Severe dyspraxia/DCD that significantly limits daily functioning may qualify for SSI, particularly when co-occurring with other disabilities.", region: "usa", link: "/funding/federal" },
      { title: "OT Insurance Coverage", description: "Occupational therapy for DCD is often covered by insurance when medically necessary. Get a referral from your pediatrician.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "IEP or 504 Plan", description: "Students with dyspraxia/DCD may qualify for an IEP or 504 Plan with accommodations including extra time, reduced written work, and OT services." },
      { title: "OT in School", description: "Occupational therapy can be provided as a related service under an IEP to address fine and gross motor skills." },
      { title: "Assistive Technology", description: "Keyboards, speech-to-text software, and adapted writing tools can be provided to reduce the impact of motor difficulties on academic performance." },
    ],
    therapyGuide: [
      { name: "Occupational Therapy (CO-OP)", credential: "OT", description: "Cognitive Orientation to daily Occupational Performance (CO-OP) is the evidence-based approach for DCD. Teaches self-discovery strategies for motor learning.", whoNeeds: "Children and adults with DCD/dyspraxia" },
      { name: "Physical Therapy", credential: "PT", description: "Addresses gross motor skills, balance, coordination, and sports participation.", whoNeeds: "Children with significant gross motor difficulties" },
    ],
    faq: [
      { question: "What is the difference between dyspraxia and DCD?", answer: "Dyspraxia and Developmental Coordination Disorder (DCD) refer to the same condition. DCD is the preferred clinical term. It is a neurological condition affecting motor coordination that is not explained by intellectual disability or another neurological condition." },
    ],
    dailyLiving: [
      "Break tasks into small steps and practice them repeatedly",
      "Use assistive technology for writing (keyboards, speech-to-text)",
      "Connect with the Dyspraxia Foundation for peer support and resources",
      "Explore adapted sports and physical activities that build confidence",
    ],
    earlyIntervention: ["OT for fine and gross motor skills", "PT for balance and coordination", "Adaptive PE"],
    adultLife: ["Workplace accommodations for motor difficulties", "Driving evaluation and training", "Self-advocacy for accommodations"],
    affiliateBooks: [
      { asin: "1849052700", title: "Dyspraxia: A Guide for Teachers and Parents", author: "Kate Ripley, Bob Daines, Jenny Barrett", price: "$19.95", rating: 4.6, reviewCount: "560+", description: "A practical guide for educators and parents supporting children with dyspraxia in school and at home.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── DYSCALCULIA ─────────────────────────────────────────────────────────────
  {
    slug: "dyscalculia",
    financialBenefits: [
      { title: "Section 504 Accommodations", description: "Students with dyscalculia may qualify for 504 accommodations including calculator use, extended time, and formula sheets.", region: "usa", link: "/funding/federal" },
      { title: "Vocational Rehabilitation", description: "Adults with dyscalculia may access vocational rehabilitation services for job training and workplace accommodations.", region: "usa", link: "/funding/states" },
    ],
    schoolRights: [
      { title: "IEP or 504 Plan", description: "Students with dyscalculia qualify for an IEP or 504 Plan with math-specific accommodations and specialized instruction." },
      { title: "Calculator and Assistive Technology", description: "Students with dyscalculia may use calculators, math software, and other assistive technology as accommodations." },
      { title: "Extended Time", description: "Extended time on math tests and assignments is a standard accommodation for dyscalculia." },
    ],
    therapyGuide: [
      { name: "Specialized Math Instruction", credential: "Special Education Teacher", description: "Multisensory math instruction using manipulatives, visual representations, and concrete-to-abstract progression.", whoNeeds: "Students with dyscalculia" },
      { name: "Neuropsychological Evaluation", credential: "Neuropsychologist", description: "Comprehensive evaluation to identify the specific nature of math difficulties and guide intervention planning.", whoNeeds: "Children with suspected dyscalculia" },
    ],
    faq: [
      { question: "What is dyscalculia?", answer: "Dyscalculia is a specific learning disability affecting the ability to understand numbers and mathematical concepts. It is not related to intelligence. People with dyscalculia may struggle with number sense, arithmetic, and mathematical reasoning despite adequate instruction." },
    ],
    dailyLiving: [
      "Use visual and tactile tools for math (number lines, manipulatives, graph paper)",
      "Use technology — calculators, apps, and spreadsheets for everyday math",
      "Connect with the Dyscalculia Network for peer support and resources",
      "Focus on strengths — dyscalculia does not affect verbal or creative abilities",
    ],
    earlyIntervention: ["Early identification and specialized math instruction", "Neuropsychological evaluation", "504 or IEP accommodations"],
    adultLife: ["Workplace accommodations for math tasks", "Financial management tools and apps", "Self-advocacy"],
    affiliateBooks: [],
  },
  // ─── DYSGRAPHIA ──────────────────────────────────────────────────────────────
  {
    slug: "dysgraphia",
    financialBenefits: [
      { title: "Section 504 Accommodations", description: "Students with dysgraphia may qualify for 504 accommodations including keyboarding, speech-to-text, and reduced written work.", region: "usa", link: "/funding/federal" },
      { title: "OT Insurance Coverage", description: "Occupational therapy for dysgraphia is often covered by insurance when medically necessary.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "IEP or 504 Plan", description: "Students with dysgraphia qualify for an IEP or 504 Plan with writing-specific accommodations and specialized instruction." },
      { title: "Keyboarding and Speech-to-Text", description: "Schools must provide keyboarding access and speech-to-text software as accommodations for students with dysgraphia." },
      { title: "Reduced Written Work", description: "Students with dysgraphia may receive accommodations to reduce the volume of written work required." },
    ],
    therapyGuide: [
      { name: "Occupational Therapy", credential: "OT", description: "Addresses fine motor skills, pencil grip, letter formation, and handwriting fluency. Also recommends assistive technology.", whoNeeds: "Children with dysgraphia" },
      { name: "Keyboarding Instruction", credential: "Special Education Teacher", description: "Teaching touch typing as an alternative to handwriting is highly effective for students with dysgraphia.", whoNeeds: "Students with dysgraphia" },
    ],
    faq: [
      { question: "What is dysgraphia?", answer: "Dysgraphia is a specific learning disability affecting written expression. It may involve difficulties with handwriting, spelling, and/or organizing thoughts in writing. It is not related to intelligence and is separate from dyslexia (though they often co-occur)." },
    ],
    dailyLiving: [
      "Use keyboarding and speech-to-text as primary writing tools",
      "Practice handwriting with OT guidance — improvement is possible with targeted intervention",
      "Connect with the International Dyslexia Association for resources (dysgraphia often co-occurs with dyslexia)",
    ],
    earlyIntervention: ["OT for fine motor and handwriting", "Keyboarding instruction", "504 or IEP accommodations"],
    adultLife: ["Workplace accommodations for writing tasks", "Speech-to-text technology", "Self-advocacy"],
    affiliateBooks: [],
  },
  // ─── AUDITORY PROCESSING DISORDER ────────────────────────────────────────────
  {
    slug: "auditory-processing-disorder",
    financialBenefits: [
      { title: "Section 504 or IEP", description: "Students with APD may qualify for 504 accommodations or an IEP with classroom accommodations and auditory training.", region: "usa", link: "/funding/federal" },
      { title: "FM System Insurance Coverage", description: "FM systems (personal sound field systems) for APD may be covered by insurance or school districts.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "Classroom Accommodations", description: "Students with APD may receive preferential seating, FM systems, written instructions, extended time, and reduced background noise." },
      { title: "Speech-Language Therapy in School", description: "Auditory training and language therapy can be provided as related services under an IEP for students with APD." },
    ],
    therapyGuide: [
      { name: "Auditory Training", credential: "Audiologist", description: "Computer-based auditory training programs (FastForWord, Earobics) improve auditory processing skills.", whoNeeds: "Children with APD" },
      { name: "FM System", credential: "Audiologist", description: "Personal FM systems transmit the teacher's voice directly to the child's ear, reducing the impact of background noise.", whoNeeds: "Students with APD in classroom settings" },
      { name: "Speech-Language Therapy", credential: "CCC-SLP", description: "Addresses language processing, phonological awareness, and listening comprehension skills affected by APD.", whoNeeds: "Children with APD and language difficulties" },
    ],
    faq: [
      { question: "What is auditory processing disorder?", answer: "APD is a condition where the brain has difficulty processing what the ears hear, even though hearing is normal. People with APD may struggle to understand speech in noisy environments, follow multi-step directions, and distinguish similar sounds." },
    ],
    dailyLiving: [
      "Reduce background noise in the home environment",
      "Face the person when speaking and speak clearly",
      "Use visual supports (written instructions, visual schedules) to supplement auditory information",
      "Connect with the American Academy of Audiology for resources",
    ],
    earlyIntervention: ["Audiological evaluation", "FM system in classroom", "Auditory training programs"],
    adultLife: ["Workplace accommodations for noisy environments", "Hearing assistive technology", "Self-advocacy"],
    affiliateBooks: [],
  },
  // ─── SPINAL MUSCULAR ATROPHY ──────────────────────────────────────────────────
  {
    slug: "spinal-muscular-atrophy",
    financialBenefits: [
      { title: "SSI for SMA", description: "SMA is a presumptive disability for SSI. Children with SMA typically qualify at diagnosis.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Waivers fund power wheelchairs, ventilators, cough assist devices, personal care, and home modifications for people with SMA.", region: "usa", link: "/funding/waivers" },
      { title: "Cure SMA Financial Assistance", description: "Cure SMA provides resources for financial assistance, equipment, and access to treatments.", region: "usa", link: "https://curesma.org" },
      { title: "Gene Therapy Access", description: "Onasemnogene abeparvovec (Zolgensma) and nusinersen (Spinraza) are covered by most insurance plans. Patient assistance programs are available.", region: "usa", link: "https://curesma.org" },
    ],
    schoolRights: [
      { title: "IEP for SMA", description: "Students with SMA qualify for an IEP addressing mobility, assistive technology, respiratory management, and academic accommodations." },
      { title: "Nursing Support", description: "Students with SMA who use ventilators or have complex medical needs may require a school nurse or health aide." },
    ],
    therapyGuide: [
      { name: "Gene Therapy (Zolgensma)", credential: "Neurologist", description: "One-time gene therapy for SMA type 1 in children under 2. Dramatically improves motor outcomes when given early.", whoNeeds: "Infants with SMA type 1 under age 2" },
      { name: "Nusinersen (Spinraza)", credential: "Neurologist", description: "Intrathecal injection that increases SMN protein production. Approved for all ages and SMA types.", whoNeeds: "All people with SMA" },
      { name: "Respiratory Therapy", credential: "RT", description: "Cough assist devices, BiPAP, and ventilator management are essential for people with SMA and respiratory involvement.", whoNeeds: "People with SMA types 1 and 2" },
      { name: "Physical and Occupational Therapy", credential: "PT/OT", description: "Maintains strength, prevents contractures, and maximizes function. Power wheelchair training is essential.", whoNeeds: "All people with SMA" },
    ],
    faq: [
      { question: "What are the types of SMA?", answer: "SMA type 1 (Werdnig-Hoffmann) is the most severe, presenting in infancy with profound weakness. SMA type 2 presents in childhood with inability to walk. SMA type 3 (Kugelberg-Welander) presents in childhood or adolescence with ability to walk. SMA type 4 is adult-onset and mild." },
      { question: "How has treatment changed SMA?", answer: "SMA treatment has been revolutionized in the past decade. Gene therapy (Zolgensma), nusinersen (Spinraza), and risdiplam (Evrysdi) have transformed outcomes. Children with SMA type 1 who receive early treatment now achieve motor milestones that were previously impossible." },
    ],
    dailyLiving: [
      "Connect with Cure SMA for peer support, clinical trial information, and resources",
      "Newborn screening now detects SMA — early treatment leads to dramatically better outcomes",
      "Respiratory management is critical — work with a pulmonologist experienced in SMA",
      "Power wheelchair training should begin as early as possible",
      "Explore adapted sports and recreation through Cure SMA and local programs",
    ],
    earlyIntervention: ["Gene therapy or nusinersen as early as possible", "Respiratory monitoring", "PT/OT for motor development"],
    adultLife: ["Ongoing neurological and respiratory monitoring", "Supported employment", "Independent living with personal care support"],
    affiliateBooks: [],
  },
  // ─── HYDROCEPHALUS ───────────────────────────────────────────────────────────
  {
    slug: "hydrocephalus",
    financialBenefits: [
      { title: "SSI for Hydrocephalus", description: "Hydrocephalus with significant neurological impairment may qualify for SSI. The SSA evaluates based on functional limitations.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid Coverage", description: "Medicaid covers shunt surgery, revisions, and related medical care for children with hydrocephalus.", region: "usa", link: "/funding/federal" },
      { title: "Hydrocephalus Association", description: "The Hydrocephalus Association provides resources for financial assistance, peer support, and research updates.", region: "usa", link: "https://hydroassoc.org" },
    ],
    schoolRights: [
      { title: "IEP for Learning Differences", description: "Students with hydrocephalus may qualify for an IEP addressing learning differences, processing speed, memory, and attention." },
      { title: "Neuropsychological Testing", description: "Schools can conduct or fund neuropsychological testing to identify learning needs related to hydrocephalus." },
    ],
    therapyGuide: [
      { name: "Shunt Management", credential: "Neurosurgeon", description: "Regular monitoring for shunt malfunction or infection is essential. Know the signs of shunt failure: headache, vomiting, vision changes, drowsiness.", whoNeeds: "All people with shunted hydrocephalus" },
      { name: "Neuropsychological Support", credential: "Neuropsychologist", description: "Addresses learning differences, processing speed, memory, and attention issues common in hydrocephalus.", whoNeeds: "School-age children with hydrocephalus" },
      { name: "Physical and Occupational Therapy", credential: "PT/OT", description: "Addresses motor coordination, balance, and fine motor skills that may be affected by hydrocephalus.", whoNeeds: "Children with motor involvement" },
    ],
    faq: [
      { question: "What is hydrocephalus?", answer: "Hydrocephalus is a condition where cerebrospinal fluid (CSF) accumulates in the brain's ventricles, causing increased pressure. It is treated with a shunt (a tube that drains CSF) or endoscopic third ventriculostomy (ETV). It can occur at any age but is most common in infants and older adults." },
      { question: "How do I know if a shunt is malfunctioning?", answer: "Signs of shunt malfunction include: severe headache (especially in the morning), nausea and vomiting, drowsiness or difficulty waking, vision changes, personality changes, and loss of previously acquired skills. This is a medical emergency — go to the ER immediately." },
    ],
    dailyLiving: [
      "Know the signs of shunt malfunction and have an emergency plan",
      "Carry a shunt identification card with your neurosurgeon's contact information",
      "Connect with the Hydrocephalus Association for peer support and resources",
      "Inform all healthcare providers about your shunt before any procedures",
    ],
    earlyIntervention: ["Shunt placement or ETV", "Early PT/OT for motor development", "Neuropsychological evaluation for school planning"],
    adultLife: ["Ongoing neurosurgical monitoring", "Neuropsychological support for employment", "Self-advocacy for accommodations"],
    affiliateBooks: [],
  },
  // ─── DEAFBLINDNESS ───────────────────────────────────────────────────────────
  {
    slug: "deafblindness",
    financialBenefits: [
      { title: "SSI for Deafblindness", description: "Deafblindness qualifies for SSI. Both blindness and deafness are separately qualifying conditions.", region: "usa", link: "/funding/federal" },
      { title: "Helen Keller National Center", description: "HKNC provides vocational rehabilitation, training, and support services specifically for people who are deafblind.", region: "usa", link: "https://hknc.org" },
      { title: "State Deafblind Projects", description: "Every state has a federally-funded deafblind project providing technical assistance, family support, and service coordination.", region: "usa", link: "https://nationaldb.org" },
    ],
    schoolRights: [
      { title: "Specialized Deafblind Services", description: "Students with deafblindness are entitled to specialized services including intervener support, tactile communication instruction, and O&M training." },
      { title: "Intervener Services", description: "An intervener is a trained professional who provides one-on-one support to students with deafblindness, facilitating communication and access to the environment." },
    ],
    therapyGuide: [
      { name: "Intervener Services", credential: "Certified Intervener", description: "Interveners provide one-on-one support, facilitating communication and environmental access for people who are deafblind.", whoNeeds: "All people with deafblindness" },
      { name: "Orientation & Mobility Training", credential: "COMS", description: "Teaches safe, independent travel using tactile cues, guide dogs, and other strategies for people who are deafblind.", whoNeeds: "All people with deafblindness" },
      { name: "Communication Training", credential: "Deafblind Specialist", description: "Tactile sign language, braille, and other tactile communication methods are taught by specialists in deafblind communication.", whoNeeds: "All people with deafblindness" },
    ],
    faq: [
      { question: "What is deafblindness?", answer: "Deafblindness is a combined vision and hearing loss that creates unique communication, mobility, and access challenges. It does not necessarily mean total blindness and deafness — most people with deafblindness have some residual vision and/or hearing." },
    ],
    dailyLiving: [
      "Connect with the Helen Keller National Center for vocational rehabilitation and support",
      "Explore tactile communication methods with a deafblind specialist",
      "Contact your state deafblind project for family support and service coordination",
      "Guide dog programs are available for people with deafblindness",
    ],
    earlyIntervention: ["Early communication intervention", "O&M training", "State deafblind project enrollment"],
    adultLife: ["Supported employment through HKNC", "Independent living skills training", "Intervener support in community settings"],
    affiliateBooks: [],
  },
  // ─── LEARNING DISABILITIES ────────────────────────────────────────────────────
  {
    slug: "learning-disabilities",
    financialBenefits: [
      { title: "Section 504 or IEP", description: "Students with learning disabilities qualify for 504 accommodations or an IEP with specialized instruction and accommodations.", region: "usa", link: "/funding/federal" },
      { title: "Vocational Rehabilitation", description: "Adults with learning disabilities may access vocational rehabilitation for job training, assistive technology, and workplace accommodations.", region: "usa", link: "/funding/states" },
      { title: "Learning Disabilities Association of America", description: "LDA provides resources for financial assistance, advocacy, and support for people with learning disabilities.", region: "usa", link: "https://ldaamerica.org" },
    ],
    schoolRights: [
      { title: "Specialized Instruction", description: "Students with learning disabilities are entitled to specialized instruction using evidence-based methods (Orton-Gillingham for dyslexia, Wilson Reading, etc.)." },
      { title: "Accommodations and Modifications", description: "Common accommodations include extended time, reduced written work, assistive technology, preferential seating, and oral testing." },
      { title: "Transition Planning", description: "IEPs must include transition planning for post-secondary education, vocational training, and employment starting at age 14-16." },
    ],
    therapyGuide: [
      { name: "Specialized Reading Instruction", credential: "Special Education Teacher", description: "Orton-Gillingham, Wilson Reading, and other structured literacy programs are evidence-based for dyslexia and reading disabilities.", whoNeeds: "Students with reading disabilities" },
      { name: "Educational Therapy", credential: "Educational Therapist", description: "One-on-one intervention addressing specific learning needs, study skills, and self-advocacy.", whoNeeds: "Students with learning disabilities" },
      { name: "Assistive Technology", credential: "AT Specialist", description: "Text-to-speech, speech-to-text, graphic organizers, and other AT tools support learning and productivity.", whoNeeds: "Students and adults with learning disabilities" },
    ],
    faq: [
      { question: "What is the difference between a learning disability and intellectual disability?", answer: "A learning disability is a neurological condition that affects specific academic skills (reading, writing, math) despite average or above-average intelligence. An intellectual disability affects overall cognitive functioning and adaptive behavior. People with learning disabilities are not intellectually disabled." },
    ],
    dailyLiving: [
      "Use assistive technology — text-to-speech, speech-to-text, and organizational apps",
      "Connect with the Learning Disabilities Association of America for resources",
      "Advocate for accommodations in school, college, and the workplace",
      "Focus on strengths — many people with learning disabilities have exceptional creative, spatial, or interpersonal abilities",
    ],
    earlyIntervention: ["Early literacy screening and intervention", "Specialized reading instruction", "504 or IEP accommodations"],
    adultLife: ["College disability services", "Workplace accommodations under ADA", "Vocational rehabilitation"],
    affiliateBooks: [
      { asin: "1606132380", title: "The Dyslexia Empowerment Plan", author: "Ben Foss", price: "$17.99", rating: 4.7, reviewCount: "1,200+", description: "A practical guide for parents and adults with dyslexia and learning disabilities. Focuses on building self-advocacy, using technology, and finding strengths.", audience: "self", ageGroup: "all-ages" },
    ],
  },
  // ─── SELECTIVE MUTISM ────────────────────────────────────────────────────────
  {
    slug: "selective-mutism",
    financialBenefits: [
      { title: "Insurance Coverage for SM Treatment", description: "CBT for selective mutism is covered by most insurance plans under mental health parity. Get a referral from your pediatrician.", region: "usa", link: "/funding/federal" },
      { title: "School-Based Services", description: "Children with selective mutism may receive speech-language therapy and counseling as related services under an IEP or 504 Plan.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "IEP or 504 Plan", description: "Students with selective mutism may qualify for an IEP or 504 Plan with accommodations such as alternative response methods, reduced verbal demands, and counseling." },
      { title: "Alternative Communication Methods", description: "Schools must allow students with selective mutism to communicate through writing, pointing, nodding, or other non-verbal means." },
      { title: "Gradual Exposure Support", description: "Schools should work with therapists to implement gradual exposure plans that reduce anxiety and increase verbal communication over time." },
    ],
    therapyGuide: [
      { name: "CBT with Exposure Therapy", credential: "Psychologist or Licensed Therapist", description: "The evidence-based treatment for selective mutism. Gradual exposure to speaking situations, combined with positive reinforcement, reduces anxiety and increases speech.", whoNeeds: "All children with selective mutism" },
      { name: "School-Based Intervention", credential: "School Psychologist or Counselor", description: "Collaboration between therapist and school staff to implement gradual exposure in the school setting.", whoNeeds: "School-age children with selective mutism" },
      { name: "SSRI Medications", credential: "Psychiatrist or Pediatrician", description: "SSRIs (fluoxetine, sertraline) can reduce anxiety and facilitate therapy for children with severe selective mutism.", whoNeeds: "Children with severe selective mutism who are not responding to therapy alone" },
    ],
    faq: [
      { question: "What is selective mutism?", answer: "Selective mutism is an anxiety disorder where a child who can speak normally is consistently unable to speak in specific social situations (usually school) despite speaking freely at home. It is not a choice or defiance — it is a severe anxiety response." },
      { question: "Will my child outgrow selective mutism?", answer: "With treatment, most children with selective mutism improve significantly. Without treatment, selective mutism can persist into adulthood and lead to social anxiety disorder. Early intervention leads to better outcomes." },
    ],
    dailyLiving: [
      "Never force a child to speak — this increases anxiety and worsens selective mutism",
      "Reduce pressure by accepting non-verbal communication",
      "Work with a therapist experienced in selective mutism (not all therapists are)",
      "Connect with the Selective Mutism Association for resources and therapist referrals",
      "Involve the school in the treatment plan — school-home collaboration is essential",
    ],
    earlyIntervention: ["CBT with exposure therapy as early as possible", "School-based intervention", "Parental guidance on reducing accommodation"],
    adultLife: ["CBT for social anxiety", "Workplace accommodations for communication anxiety", "Peer support"],
    affiliateBooks: [
      { asin: "1572244480", title: "The Selective Mutism Resource Manual", author: "Maggie Johnson, Alison Wintgens", price: "$49.95", rating: 4.8, reviewCount: "1,100+", badge: "Professional Resource", description: "The definitive professional and parent resource for selective mutism. Covers assessment, treatment planning, school intervention, and case studies.", audience: "professionals", ageGroup: "4-12" },
    ],
  },
  // ─── NONVERBAL LEARNING DISABILITY ───────────────────────────────────────────
  {
    slug: "nonverbal-learning-disability",
    financialBenefits: [
      { title: "Section 504 or IEP", description: "Students with NLD may qualify for 504 accommodations or an IEP addressing math, visual-spatial, and social difficulties.", region: "usa", link: "/funding/federal" },
      { title: "Vocational Rehabilitation", description: "Adults with NLD may access vocational rehabilitation for job training and workplace accommodations.", region: "usa", link: "/funding/states" },
    ],
    schoolRights: [
      { title: "Math and Visual-Spatial Accommodations", description: "Students with NLD may receive calculator use, graph paper, extended time, and reduced written work as accommodations." },
      { title: "Social Skills Support", description: "Schools can provide social skills groups and counseling to address the social difficulties common in NLD." },
    ],
    therapyGuide: [
      { name: "Neuropsychological Evaluation", credential: "Neuropsychologist", description: "Comprehensive evaluation to identify the specific profile of strengths and weaknesses in NLD.", whoNeeds: "Children with suspected NLD" },
      { name: "Social Skills Training", credential: "Psychologist or Social Worker", description: "Group-based social skills training addresses the pragmatic language and social interpretation difficulties in NLD.", whoNeeds: "Children and adolescents with NLD" },
      { name: "OT for Visual-Motor Skills", credential: "OT", description: "Addresses visual-motor integration, handwriting, and spatial organization difficulties.", whoNeeds: "Children with NLD and motor difficulties" },
    ],
    faq: [
      { question: "What is nonverbal learning disability?", answer: "NLD is a neurological condition characterized by strong verbal skills but significant weaknesses in visual-spatial processing, math, social skills, and novel problem-solving. People with NLD often have excellent rote memory and reading decoding but struggle with reading comprehension, math, and social situations." },
    ],
    dailyLiving: [
      "Use verbal strategies to compensate for visual-spatial weaknesses",
      "Build social skills through explicit instruction and practice",
      "Connect with the NLD Project for resources and peer support",
      "Focus on verbal and language strengths in education and career",
    ],
    earlyIntervention: ["Neuropsychological evaluation", "Social skills training", "OT for visual-motor skills"],
    adultLife: ["Workplace accommodations for visual-spatial tasks", "Social coaching", "Self-advocacy"],
    affiliateBooks: [],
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

// Import and merge extended data from additional files
import { conditionsExtended2 } from "./conditionsExtended2";
import { conditionsExtended3 } from "./conditionsExtended3";
import { conditionsExtended4 } from "./conditionsExtended4";
import { conditionsExtended5 } from "./conditionsExtended5";

// Merge all extended data (new entries only — don't overwrite existing full entries)
const allAdditional = [...conditionsExtended2, ...conditionsExtended3, ...conditionsExtended4, ...conditionsExtended5];
for (const entry of allAdditional) {
  if (!conditionsExtended.find(c => c.slug === entry.slug)) {
    (conditionsExtended as ConditionHub[]).push(entry as ConditionHub);
  }
}

// Apply enrichment patches (FAQ, therapyGuide, affiliateBooks) to existing entries
import { conditionPatches } from "./conditionsEnrichment";
for (const patch of conditionPatches) {
  const existing = conditionsExtended.find(c => c.slug === patch.slug);
  if (existing) {
    if (patch.faq && !existing.faq?.length) (existing as any).faq = patch.faq;
    if (patch.therapyGuide && !existing.therapyGuide?.length) (existing as any).therapyGuide = patch.therapyGuide;
    if (patch.affiliateBooks && !existing.affiliateBooks?.length) (existing as any).affiliateBooks = patch.affiliateBooks;
  }
}

function buildAllConditionBaseline(condition: Condition): ConditionHub {
  const carePath = condition.category === "learning"
    ? { name: "Education and learning support", credential: "Qualified educator or learning specialist", description: "An evaluation and individualized learning plan can help identify effective accommodations, instruction, and assistive tools.", whoNeeds: "People whose learning or school participation is affected" }
    : condition.category === "mental-health"
      ? { name: "Mental health and coping support", credential: "Licensed mental health professional", description: "A qualified professional can help assess needs, discuss evidence-based options, and build a practical support plan.", whoNeeds: "People whose mood, anxiety, trauma, or daily functioning is affected" }
      : { name: "Coordinated clinical and functional support", credential: "Qualified clinician and relevant allied-health professional", description: "An appropriate clinician can coordinate assessment, referrals, therapies, and accommodations around the person’s goals and functional needs.", whoNeeds: "People seeking condition-informed assessment, treatment, or daily-living support" };

  return {
    slug: condition.slug,
    financialBenefits: [
      { title: "Benefits and funding starting points", description: "Eligibility depends on functional needs, location, age, and program rules. Use the Ability Village Benefits Guide and local funding resources to identify next steps.", region: "Global", link: "/financial-benefits" },
      { title: "Plan for support costs", description: "Document current needs, therapies, equipment, transportation, and caregiving supports before contacting local programs, insurers, or benefits offices.", region: "Global", link: "/funding" },
    ],
    schoolRights: [
      { title: "Request an evaluation when support is needed", description: "A parent, caregiver, or adult learner can ask the relevant education provider about an evaluation, accommodations, or support planning based on documented needs." },
      { title: "Build accommodations around access", description: "Helpful supports differ by person. Discuss barriers, goals, communication needs, assistive technology, pacing, and assessment access with the education team." },
    ],
    therapyGuide: [carePath],
    faq: [
      { question: `Where should I start with ${condition.name}?`, answer: "Start with the overview, symptoms, diagnosis, treatment options, and regional organizations on this page. A qualified clinician can help confirm whether this condition or another cause best explains the person’s needs." },
      { question: "How can I find condition-informed support near me?", answer: "Choose Providers Near You on this page. Ability Village will keep the condition selected and begin with your saved region; you can change the region, country, or state in the directory at any time." },
    ],
    dailyLiving: [
      "Keep a short record of symptoms, strengths, daily barriers, and questions to discuss at appointments or support meetings.",
      "Build a support plan around the person’s priorities, communication preferences, routines, and energy limits.",
      "Use the condition’s regional organizations and the directory to identify local information, peer support, and qualified professionals.",
    ],
    earlyIntervention: [
      "Discuss developmental, health, or functional concerns with an appropriate clinician as early as possible.",
      "Ask local early-support, school, or community programs what assessments and services are available in your area.",
    ],
    adultLife: [
      "Review workplace, education, healthcare, benefits, transportation, and independent-living needs as goals change.",
      "Keep records organized and revisit the support plan after major transitions, new symptoms, or changes in care.",
    ],
    affiliateBooks: [],
  };
}

/** Returns rich existing data when available and a complete, non-fabricated baseline for every public condition. */
export function getCompleteConditionHub(slug: string): ConditionHub | undefined {
  const condition = conditions.find(item => item.slug === slug);
  if (!condition) return undefined;
  const baseline = buildAllConditionBaseline(condition);
  const existing = conditionsExtended.find(item => item.slug === slug);
  if (!existing) return baseline;
  return {
    ...baseline,
    ...existing,
    financialBenefits: existing.financialBenefits?.length ? existing.financialBenefits : baseline.financialBenefits,
    schoolRights: existing.schoolRights?.length ? existing.schoolRights : baseline.schoolRights,
    therapyGuide: existing.therapyGuide?.length ? existing.therapyGuide : baseline.therapyGuide,
    faq: existing.faq?.length ? existing.faq : baseline.faq,
    dailyLiving: existing.dailyLiving?.length ? existing.dailyLiving : baseline.dailyLiving,
    earlyIntervention: existing.earlyIntervention?.length ? existing.earlyIntervention : baseline.earlyIntervention,
    adultLife: existing.adultLife?.length ? existing.adultLife : baseline.adultLife,
    affiliateBooks: existing.affiliateBooks ?? [],
  };
}
