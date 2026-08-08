// conditionsExtended4.ts — Hub data for rare syndromes, vision/hearing, GI, social communication, and developmental conditions
// Amazon affiliate tag: specialnee06a-20

import type { ConditionHub } from "./conditionsExtended";

export const conditionsExtended4: Omit<ConditionHub, "earlyIntervention" | "adultLife">[] = [
  // ─── RETINITIS PIGMENTOSA ────────────────────────────────────────────────
  {
    slug: "retinitis-pigmentosa",
    financialBenefits: [
      { title: "SSI/SSDI for Vision Loss", description: "RP causing significant vision loss may qualify for SSI or SSDI under the SSA's visual disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "State Vocational Rehabilitation", description: "State VR agencies provide assistive technology, training, and employment support for people with RP.", region: "usa" },
      { title: "Foundation Fighting Blindness", description: "FFB funds research and provides resources for people with RP and related retinal diseases.", region: "usa", link: "https://www.fightingblindness.org" },
      { title: "Guide Dog Programs", description: "Guide dogs are provided free of charge by organizations like Guide Dogs for the Blind and Guiding Eyes for the Blind.", region: "usa" },
    ],
    schoolRights: [
      { title: "IEP for Visual Impairment", description: "Students with RP qualify for an IEP with specialized services from a Teacher of the Visually Impaired (TVI)." },
      { title: "Orientation and Mobility Training", description: "Students with RP are entitled to Orientation and Mobility (O&M) training to navigate safely." },
      { title: "Assistive Technology", description: "Schools must provide assistive technology including screen magnification, screen readers, and braille materials." },
      { title: "Accommodations for Low Vision", description: "Accommodations may include large print, preferential seating, and reduced lighting requirements." },
    ],
    therapyGuide: [
      { name: "Retinal Specialist / Ophthalmologist", credential: "Board-certified Ophthalmologist with retinal specialization", description: "Monitors RP progression, evaluates for gene therapy eligibility, and manages associated conditions.", whoNeeds: "All individuals with RP" },
      { name: "Low Vision Rehabilitation", credential: "Low Vision Optometrist or Ophthalmologist", description: "Maximizes functional vision through optical aids, lighting recommendations, and adaptive strategies.", whoNeeds: "Individuals with RP and functional vision loss" },
      { name: "Orientation and Mobility Specialist", credential: "Certified Orientation and Mobility Specialist (COMS)", description: "Teaches safe navigation using a white cane, guide dog, or other techniques.", whoNeeds: "Individuals with RP and significant vision loss" },
    ],
    faq: [
      { question: "What is retinitis pigmentosa?", answer: "Retinitis pigmentosa (RP) is a group of genetic disorders that cause progressive degeneration of the retina. It typically begins with night blindness and peripheral vision loss, progressing to tunnel vision and eventually severe vision loss. RP affects about 1 in 4,000 people worldwide." },
      { question: "Is there a treatment for RP?", answer: "Voretigene neparvovec (Luxturna) is an FDA-approved gene therapy for RP caused by RPE65 mutations. Clinical trials for other RP subtypes are underway. Vitamin A palmitate supplementation may slow progression in some RP types. Retinal prostheses (Argus II) can restore some light perception in advanced RP." },
      { question: "Will I go completely blind from RP?", answer: "Most people with RP retain some functional vision throughout their lives, though the degree of vision loss varies widely. Some people develop legal blindness (20/200 or worse) in their 40s–50s; others retain useful vision much longer. Regular monitoring and low vision rehabilitation are important." },
    ],
    dailyLiving: [
      "Get regular retinal monitoring — annual exams are essential",
      "Use bright, directed lighting to maximize functional vision",
      "Learn orientation and mobility skills early — don't wait until vision is severely impaired",
      "Connect with the Foundation Fighting Blindness (fightingblindness.org) for resources",
      "Consider a guide dog — they provide independence and companionship",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Coping with Vision Loss: Maximizing What You Can See and Do", author: "Bill Chapman", price: "$19.95", rating: 4.5, reviewCount: "560+", description: "A practical guide to maximizing independence with vision loss. Covers assistive technology, daily living adaptations, and emotional adjustment.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── USHER SYNDROME ──────────────────────────────────────────────────────
  {
    slug: "usher-syndrome",
    financialBenefits: [
      { title: "SSI/SSDI for Usher Syndrome", description: "Usher syndrome with significant hearing and vision loss qualifies for SSI or SSDI.", region: "usa", link: "/funding/federal" },
      { title: "Helen Keller National Center", description: "HKNC provides vocational rehabilitation, assistive technology, and support for people with combined hearing and vision loss.", region: "usa", link: "https://www.helenkeller.org/hknc" },
      { title: "Usher Syndrome Coalition", description: "Provides resources, support, and connections to Usher syndrome specialists and clinical trials.", region: "usa", link: "https://www.usher-syndrome.org" },
    ],
    schoolRights: [
      { title: "IEP for Deafblindness", description: "Students with Usher syndrome qualify for an IEP under the deafblindness category with specialized support." },
      { title: "Intervener Services", description: "Students with combined hearing and vision loss are entitled to one-on-one intervener services." },
      { title: "Assistive Technology", description: "Schools must provide assistive technology for both hearing and vision needs." },
    ],
    therapyGuide: [
      { name: "Audiologist and Hearing Technology", credential: "Audiologist (AuD)", description: "Manages hearing aids or cochlear implants for the hearing loss component of Usher syndrome.", whoNeeds: "All individuals with Usher syndrome" },
      { name: "Low Vision and Orientation & Mobility", credential: "Low Vision Specialist and COMS", description: "Addresses the progressive vision loss (RP) component of Usher syndrome.", whoNeeds: "All individuals with Usher syndrome" },
      { name: "Intervener", credential: "Certified Intervener", description: "A one-on-one support person who provides access to environmental information for individuals with combined hearing and vision loss.", whoNeeds: "Students and adults with Usher syndrome and significant deafblindness" },
    ],
    faq: [
      { question: "What is Usher syndrome?", answer: "Usher syndrome is a genetic condition that causes both hearing loss and progressive vision loss (retinitis pigmentosa). It is the most common cause of combined deafblindness. There are three types: Type 1 (profound deafness from birth, balance problems, RP in childhood), Type 2 (moderate hearing loss, no balance problems, RP in adolescence), and Type 3 (progressive hearing and vision loss)." },
      { question: "Are there treatments for Usher syndrome?", answer: "Cochlear implants can significantly improve hearing in Usher syndrome. Clinical trials for gene therapy for the RP component are underway. Early identification and intervention are critical for maximizing outcomes." },
    ],
    dailyLiving: [
      "Get cochlear implant evaluation early if hearing loss is severe",
      "Begin orientation and mobility training before vision loss is severe",
      "Learn tactile communication methods (tactile ASL, braille) as vision declines",
      "Connect with the Usher Syndrome Coalition for support and clinical trial information",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Deaf-Blind Reality: Living the Life", author: "Scott Stoffel", price: "$19.95", rating: 4.5, reviewCount: "340+", description: "First-person accounts from people with deafblindness including Usher syndrome. Provides insight and hope for individuals and families.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── HYPOTONIA ───────────────────────────────────────────────────────────
  {
    slug: "hypotonia",
    financialBenefits: [
      { title: "Early Intervention Services", description: "Children under 3 with hypotonia qualify for free Early Intervention services including PT, OT, and speech therapy.", region: "usa", link: "/education/early-intervention" },
      { title: "Medicaid Coverage for Therapies", description: "Medicaid covers physical therapy, occupational therapy, and speech therapy for hypotonia.", region: "usa", link: "/funding/waivers" },
      { title: "SSI for Underlying Conditions", description: "If hypotonia is caused by an underlying condition (Down syndrome, SMA, etc.), SSI may be available.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "IEP for Hypotonia", description: "Children with hypotonia affecting motor development or learning qualify for an IEP." },
      { title: "Physical and Occupational Therapy", description: "Schools must provide PT and OT as part of the IEP for children with hypotonia." },
      { title: "Adaptive PE", description: "Students with hypotonia need modified physical education to build strength safely." },
    ],
    therapyGuide: [
      { name: "Physical Therapy", credential: "Physical Therapist with pediatric specialization", description: "The cornerstone of hypotonia treatment. Builds core strength, improves motor development, and addresses gross motor delays.", whoNeeds: "All children with hypotonia" },
      { name: "Occupational Therapy", credential: "Occupational Therapist with pediatric specialization", description: "Addresses fine motor skills, feeding difficulties, and sensory processing issues associated with hypotonia.", whoNeeds: "Children with hypotonia affecting fine motor or feeding" },
      { name: "Genetic Evaluation", credential: "Medical Geneticist", description: "Identifies the underlying cause of hypotonia, which guides treatment and prognosis.", whoNeeds: "All children with unexplained hypotonia" },
    ],
    faq: [
      { question: "What is hypotonia?", answer: "Hypotonia means low muscle tone — the muscles are less stiff than normal, making the body feel 'floppy.' It is a symptom, not a diagnosis. Hypotonia can be caused by many conditions including Down syndrome, SMA, Prader-Willi syndrome, and cerebral palsy, or it may be idiopathic (no identifiable cause)." },
      { question: "Will my child with hypotonia catch up?", answer: "Many children with idiopathic hypotonia make significant progress with early intervention therapy and catch up to their peers. Children with hypotonia caused by underlying conditions may have ongoing challenges. Early, intensive therapy produces the best outcomes." },
    ],
    dailyLiving: [
      "Start physical and occupational therapy as early as possible",
      "Encourage tummy time from birth to build core strength",
      "Use supportive seating and positioning to promote good posture",
      "Celebrate all motor milestones — progress may be slower but is meaningful",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", description: "Essential guide for parents of children with developmental delays including hypotonia. Teaches parents to support communication and motor development.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── PANS/PANDAS ─────────────────────────────────────────────────────────
  {
    slug: "pans-pandas",
    financialBenefits: [
      { title: "Insurance Coverage for PANS/PANDAS Treatment", description: "Insurance coverage for PANS/PANDAS treatment varies widely. Document symptoms thoroughly and appeal denials.", region: "usa" },
      { title: "PANDAS Network", description: "The PANDAS Network provides resources, physician referrals, and advocacy for insurance coverage.", region: "usa", link: "https://www.pandasnetwork.org" },
      { title: "Medicaid Coverage", description: "Medicaid covers medical evaluation and treatment for PANS/PANDAS for qualifying children.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "Section 504 / IEP During Flares", description: "Students with PANS/PANDAS may need a 504 plan or IEP during flares, addressing cognitive and behavioral impacts." },
      { title: "Flexible Attendance", description: "Students with PANS/PANDAS may need flexible attendance during acute flares." },
      { title: "Accommodations for Cognitive Symptoms", description: "Accommodations may include extended time, reduced workload, and oral alternatives to written work." },
    ],
    therapyGuide: [
      { name: "PANS/PANDAS Specialist Physician", credential: "Physician with PANS/PANDAS expertise (often pediatric neurologist, rheumatologist, or immunologist)", description: "Diagnoses PANS/PANDAS, manages antibiotic and immunomodulatory treatment, and coordinates care.", whoNeeds: "All children with suspected PANS/PANDAS" },
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Licensed Psychologist with OCD/anxiety expertise", description: "Addresses OCD, anxiety, and behavioral symptoms during and after PANS/PANDAS flares.", whoNeeds: "Children with PANS/PANDAS and OCD or anxiety symptoms" },
    ],
    faq: [
      { question: "What is PANS/PANDAS?", answer: "PANDAS (Pediatric Autoimmune Neuropsychiatric Disorders Associated with Streptococcal Infections) is triggered by strep infections. PANS (Pediatric Acute-onset Neuropsychiatric Syndrome) is a broader category triggered by various infections or other immune events. Both cause sudden, dramatic onset of OCD, tics, anxiety, and behavioral changes in children." },
      { question: "How is PANS/PANDAS treated?", answer: "Treatment involves antibiotics (to treat the underlying infection), anti-inflammatory medications (NSAIDs, steroids), and immunomodulatory therapies (IVIG, plasmapheresis) for severe cases. Behavioral therapy (CBT/ERP) addresses OCD and anxiety symptoms." },
      { question: "Is PANS/PANDAS a real condition?", answer: "Yes. PANS/PANDAS is recognized by the National Institute of Mental Health (NIMH) and major medical organizations. Research has documented immune dysfunction, brain inflammation, and autoantibodies in affected children. However, diagnosis can be challenging and controversial." },
    ],
    dailyLiving: [
      "Treat strep infections promptly — even in asymptomatic carriers",
      "Keep a symptom diary to track flares and triggers",
      "Connect with the PANDAS Network (pandasnetwork.org) for physician referrals",
      "Advocate for your child — PANS/PANDAS is frequently misdiagnosed",
      "Address school accommodations during flares proactively",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Saving Sammy: Curing the Boy Who Caught OCD", author: "Beth Maloney", price: "$15.99", rating: 4.7, reviewCount: "2,400+", badge: "Best Seller", description: "A mother's account of her son's sudden onset OCD caused by PANDAS and his recovery with antibiotic treatment. The book that brought PANDAS to public attention.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── CELIAC DISEASE ──────────────────────────────────────────────────────
  {
    slug: "celiac-disease",
    financialBenefits: [
      { title: "Tax Deduction for Gluten-Free Foods", description: "The incremental cost of gluten-free foods over regular foods may be deductible as a medical expense for people with celiac disease.", region: "usa" },
      { title: "Insurance Coverage for Dietitian", description: "Most insurance plans cover dietitian visits for celiac disease management.", region: "usa" },
      { title: "Celiac Disease Foundation", description: "CDF provides resources, advocacy, and connections to celiac specialists.", region: "usa", link: "https://celiac.org" },
    ],
    schoolRights: [
      { title: "Section 504 Plan for Celiac Disease", description: "Students with celiac disease qualify for a Section 504 plan ensuring safe, gluten-free meals at school." },
      { title: "Safe School Meals", description: "Schools must provide gluten-free meal options or allow students to bring safe meals from home." },
      { title: "Gluten-Free Classroom Environment", description: "Schools should minimize gluten in classroom activities (art projects, food rewards) for students with celiac." },
    ],
    therapyGuide: [
      { name: "Gastroenterologist with Celiac Expertise", credential: "Board-certified Gastroenterologist", description: "Diagnoses celiac disease, monitors intestinal healing, and manages complications.", whoNeeds: "All individuals with celiac disease" },
      { name: "Registered Dietitian with Celiac Expertise", credential: "Registered Dietitian (RD)", description: "The cornerstone of celiac management. Teaches the strict gluten-free diet, label reading, cross-contamination prevention, and nutritional adequacy.", whoNeeds: "All individuals with celiac disease" },
    ],
    faq: [
      { question: "What is celiac disease?", answer: "Celiac disease is an autoimmune disorder in which ingesting gluten (a protein in wheat, barley, and rye) triggers an immune response that damages the small intestine. It affects about 1% of the population. The only treatment is a strict, lifelong gluten-free diet." },
      { question: "What happens if someone with celiac eats gluten?", answer: "Even small amounts of gluten (as little as 20 parts per million) can trigger an immune response in celiac disease. Symptoms include abdominal pain, diarrhea, bloating, and fatigue. Long-term exposure causes intestinal damage, malnutrition, and increased risk of complications." },
      { question: "Is a gluten-free diet healthy for people without celiac?", answer: "A gluten-free diet is medically necessary for people with celiac disease. For people without celiac, it offers no proven health benefits and may actually be nutritionally inferior if not carefully planned." },
    ],
    dailyLiving: [
      "Maintain a strict gluten-free diet — even trace amounts cause damage",
      "Learn to read labels carefully — gluten hides in many unexpected foods",
      "Use separate cooking equipment to prevent cross-contamination",
      "Connect with the Celiac Disease Foundation (celiac.org) for resources",
      "Get regular follow-up with your gastroenterologist to monitor intestinal healing",
    ],
    affiliateBooks: [
      { asin: "1580405703", title: "The Gluten-Free Bible: The Thoroughly Indispensable Guide to Negotiating Life Without Wheat", author: "Jax Peters Lowell", price: "$19.99", rating: 4.6, reviewCount: "1,800+", badge: "Best Seller", description: "The comprehensive guide to living gluten-free. Covers the gluten-free diet, eating out, travel, label reading, and emotional aspects of celiac disease.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── CROHN'S DISEASE ─────────────────────────────────────────────────────
  {
    slug: "crohns-disease",
    financialBenefits: [
      { title: "SSDI for Crohn's Disease", description: "Severe Crohn's disease causing significant functional limitations may qualify for SSDI under the SSA's digestive system disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Crohn's & Colitis Foundation", description: "CCF provides financial assistance, resources, and connections to IBD specialists.", region: "usa", link: "https://www.crohnscolitisfoundation.org" },
      { title: "Patient Assistance Programs", description: "Pharmaceutical companies offer patient assistance programs for expensive Crohn's biologics (adalimumab, infliximab, vedolizumab).", region: "usa" },
      { title: "Medicaid Coverage", description: "Medicaid covers gastroenterology care, medications, and surgery for Crohn's disease.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with Crohn's disease qualify for a 504 plan addressing bathroom access, fatigue, and medical needs." },
      { title: "Unrestricted Bathroom Access", description: "Students with Crohn's must have immediate, unrestricted access to bathrooms at all times." },
      { title: "Flexible Attendance", description: "Students with Crohn's may need flexible attendance for medical appointments and flare days." },
      { title: "Accommodations for Fatigue", description: "Accommodations may include rest breaks, reduced workload, and extended deadlines during flares." },
    ],
    therapyGuide: [
      { name: "Gastroenterologist / IBD Specialist", credential: "Board-certified Gastroenterologist with IBD specialization", description: "Manages Crohn's disease with medications (aminosalicylates, immunomodulators, biologics) and monitors for complications.", whoNeeds: "All individuals with Crohn's disease" },
      { name: "IBD Dietitian", credential: "Registered Dietitian with IBD specialization", description: "Addresses nutritional deficiencies, identifies food triggers, and supports nutritional therapy during flares.", whoNeeds: "All individuals with Crohn's disease" },
      { name: "IBD Psychologist", credential: "Licensed Psychologist with IBD specialization", description: "Addresses the anxiety, depression, and quality of life impacts of living with Crohn's disease.", whoNeeds: "Individuals with Crohn's and psychological symptoms" },
    ],
    faq: [
      { question: "What is Crohn's disease?", answer: "Crohn's disease is a chronic inflammatory bowel disease (IBD) that can affect any part of the digestive tract. It causes inflammation, abdominal pain, diarrhea, fatigue, and malnutrition. Crohn's is characterized by flares and remissions. It affects about 780,000 Americans." },
      { question: "What is the difference between Crohn's and ulcerative colitis?", answer: "Both are inflammatory bowel diseases, but they differ in location and pattern. Crohn's can affect any part of the GI tract and involves all layers of the bowel wall. Ulcerative colitis affects only the colon and involves only the innermost lining." },
      { question: "Can Crohn's disease be cured?", answer: "There is no cure for Crohn's disease, but many people achieve long-term remission with appropriate treatment. Biologic medications (anti-TNF agents, integrin inhibitors, IL-12/23 inhibitors) have revolutionized Crohn's treatment. Surgery may be needed for complications but does not cure Crohn's." },
    ],
    dailyLiving: [
      "Take medications as prescribed — biologics must be taken consistently",
      "Keep a food and symptom diary to identify personal triggers",
      "Maintain adequate nutrition — Crohn's causes malabsorption",
      "Connect with the Crohn's & Colitis Foundation (crohnscolitisfoundation.org) for support",
      "Plan for bathroom access when traveling or in new environments",
    ],
    affiliateBooks: [
      { asin: "1572243627", title: "Crohn's Disease and Ulcerative Colitis: Everything You Need to Know", author: "Fred Saibil MD", price: "$22.95", rating: 4.7, reviewCount: "1,400+", badge: "Top Rated", description: "A comprehensive guide to IBD for patients and families. Covers diagnosis, medications, surgery, nutrition, and living well with Crohn's or colitis.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── ULCERATIVE COLITIS ──────────────────────────────────────────────────
  {
    slug: "ulcerative-colitis",
    financialBenefits: [
      { title: "SSDI for Ulcerative Colitis", description: "Severe UC causing significant functional limitations may qualify for SSDI.", region: "usa", link: "/funding/federal" },
      { title: "Crohn's & Colitis Foundation", description: "CCF provides financial assistance, resources, and connections to IBD specialists.", region: "usa", link: "https://www.crohnscolitisfoundation.org" },
      { title: "Patient Assistance Programs", description: "Pharmaceutical companies offer patient assistance programs for UC biologics.", region: "usa" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with UC qualify for a 504 plan addressing bathroom access, fatigue, and medical needs." },
      { title: "Unrestricted Bathroom Access", description: "Students with UC must have immediate, unrestricted access to bathrooms." },
      { title: "Flexible Attendance", description: "Students with UC may need flexible attendance during flares." },
    ],
    therapyGuide: [
      { name: "Gastroenterologist / IBD Specialist", credential: "Board-certified Gastroenterologist", description: "Manages UC with medications (aminosalicylates, immunomodulators, biologics) and monitors for complications including colorectal cancer.", whoNeeds: "All individuals with UC" },
      { name: "Colorectal Surgeon", credential: "Board-certified Colorectal Surgeon", description: "Evaluates for surgical options including colectomy (which can cure UC) when medical management fails.", whoNeeds: "Individuals with UC refractory to medical treatment" },
    ],
    faq: [
      { question: "What is ulcerative colitis?", answer: "Ulcerative colitis (UC) is a chronic inflammatory bowel disease that causes inflammation and ulcers in the colon and rectum. Symptoms include bloody diarrhea, abdominal pain, and urgency. UC is characterized by flares and remissions." },
      { question: "Can UC be cured?", answer: "Unlike Crohn's disease, UC can be cured by removing the colon (colectomy). However, surgery is reserved for severe cases or when cancer risk is high. Many people achieve long-term remission with biologic medications." },
    ],
    dailyLiving: [
      "Take medications as prescribed — consistency is critical for maintaining remission",
      "Get regular colonoscopies — UC increases colorectal cancer risk",
      "Connect with the Crohn's & Colitis Foundation for support",
      "Plan for bathroom access in all environments",
    ],
    affiliateBooks: [
      { asin: "1572243627", title: "Crohn's Disease and Ulcerative Colitis: Everything You Need to Know", author: "Fred Saibil MD", price: "$22.95", rating: 4.7, reviewCount: "1,400+", badge: "Top Rated", description: "A comprehensive guide to IBD for patients and families. Covers diagnosis, medications, surgery, nutrition, and living well with Crohn's or colitis.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── SOCIAL (PRAGMATIC) COMMUNICATION DISORDER ──────────────────────────
  {
    slug: "social-communication-disorder",
    financialBenefits: [
      { title: "School-Based Speech Therapy", description: "Students with SCD qualify for speech-language therapy through an IEP addressing social communication skills.", region: "usa", link: "/education/iep" },
      { title: "Early Intervention Services", description: "Children under 3 with social communication delays qualify for free Early Intervention services.", region: "usa", link: "/education/early-intervention" },
    ],
    schoolRights: [
      { title: "IEP for Social Communication", description: "Students with SCD qualify for an IEP with speech-language therapy and social skills support." },
      { title: "Social Skills Groups", description: "Schools should provide social skills groups as part of the IEP for students with SCD." },
      { title: "Structured Social Opportunities", description: "Schools should create structured opportunities for social interaction and peer relationships." },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy for Social Communication", credential: "SLP with social communication specialization", description: "Addresses pragmatic language skills — using language in social contexts, understanding nonverbal cues, and maintaining conversations.", whoNeeds: "All individuals with SCD" },
      { name: "Social Skills Training", credential: "Licensed Psychologist or LCSW", description: "Structured programs (PEERS, Social Thinking) that teach social skills through explicit instruction and practice.", whoNeeds: "Children and adolescents with SCD" },
    ],
    faq: [
      { question: "What is Social (Pragmatic) Communication Disorder?", answer: "SCD is a condition characterized by difficulty using language in social contexts — understanding and using the unwritten rules of conversation, interpreting nonverbal cues, and adjusting communication for different situations. It is distinct from autism because there are no restricted/repetitive behaviors." },
      { question: "How is SCD different from autism?", answer: "SCD and autism share social communication difficulties. The key difference is that autism also involves restricted, repetitive behaviors and interests. If a child has both social communication difficulties AND restricted/repetitive behaviors, autism is the appropriate diagnosis." },
    ],
    dailyLiving: [
      "Practice social scripts for common situations",
      "Use social stories to prepare for new social situations",
      "Connect with a therapist trained in social communication",
      "Build on the child's interests to create social connection opportunities",
    ],
    affiliateBooks: [
      { asin: "1598572199", title: "Social Thinking and Me: Kids' Guidebook", author: "Michelle Garcia Winner, Pamela Crooke", price: "$29.95", rating: 4.7, reviewCount: "1,200+", description: "A child-friendly guide to social thinking concepts. Teaches children about expected and unexpected behaviors in social situations.", audience: "children", ageGroup: "4-12" },
    ],
  },
  // ─── DEVELOPMENTAL COORDINATION DISORDER ────────────────────────────────
  {
    slug: "developmental-coordination-disorder",
    financialBenefits: [
      { title: "School-Based Occupational Therapy", description: "Students with DCD qualify for occupational therapy through an IEP addressing motor coordination and daily living skills.", region: "usa", link: "/education/iep" },
      { title: "Early Intervention Services", description: "Children under 3 with motor delays qualify for free Early Intervention services.", region: "usa", link: "/education/early-intervention" },
    ],
    schoolRights: [
      { title: "IEP for DCD", description: "Students with DCD qualify for an IEP with occupational therapy and adaptive PE." },
      { title: "Handwriting Accommodations", description: "Students with DCD may use keyboards, voice recognition, or other alternatives to handwriting." },
      { title: "Modified PE", description: "Students with DCD need modified physical education that builds skills without highlighting difficulties." },
      { title: "Extended Time", description: "Students with DCD may need extended time for written work and physical tasks." },
    ],
    therapyGuide: [
      { name: "Occupational Therapy", credential: "Occupational Therapist with pediatric specialization", description: "The primary treatment for DCD. Uses task-oriented approaches (CO-OP, MABC) to improve motor skills and daily living activities.", whoNeeds: "All children with DCD" },
      { name: "Physical Therapy", credential: "Physical Therapist with pediatric specialization", description: "Addresses gross motor coordination, balance, and physical fitness.", whoNeeds: "Children with DCD and significant gross motor difficulties" },
    ],
    faq: [
      { question: "What is Developmental Coordination Disorder?", answer: "DCD (also called dyspraxia) is a neurodevelopmental condition characterized by significant difficulty with motor coordination that impacts daily activities and academic performance. It affects about 5–6% of school-age children. DCD is not caused by intellectual disability or neurological conditions." },
      { question: "Will my child outgrow DCD?", answer: "DCD does not typically resolve on its own. Without intervention, children with DCD often continue to struggle with motor tasks and may develop secondary problems including low self-esteem, reduced physical activity, and anxiety. With appropriate OT intervention, most children make significant progress." },
    ],
    dailyLiving: [
      "Break motor tasks into small, explicit steps",
      "Allow extra time for tasks requiring coordination",
      "Use assistive technology (keyboards, voice recognition) to reduce handwriting demands",
      "Encourage physical activity that builds confidence (swimming, martial arts)",
    ],
    affiliateBooks: [
      { asin: "1849057613", title: "The Dyspraxia Foundation Guide to Developmental Coordination Disorder", author: "Amanda Kirby", price: "$24.95", rating: 4.6, reviewCount: "780+", description: "A comprehensive guide to DCD for parents and professionals. Covers assessment, intervention, school accommodations, and supporting children with DCD.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── CHILDHOOD APRAXIA OF SPEECH ────────────────────────────────────────
  {
    slug: "childhood-apraxia-of-speech",
    financialBenefits: [
      { title: "Early Intervention Services", description: "Children under 3 with apraxia qualify for free Early Intervention speech therapy under IDEA Part C.", region: "usa", link: "/education/early-intervention" },
      { title: "School-Based Speech Therapy", description: "Children with CAS qualify for intensive speech therapy through an IEP — typically 3–5 sessions per week.", region: "usa", link: "/education/iep" },
      { title: "CASANA Grants", description: "The Childhood Apraxia of Speech Association of North America offers grants for families who cannot afford private speech therapy.", region: "usa", link: "https://apraxia-kids.org" },
    ],
    schoolRights: [
      { title: "Intensive Speech Therapy", description: "Children with CAS require more frequent therapy than other speech disorders — IEPs should reflect this." },
      { title: "AAC Support", description: "Schools must provide AAC devices to support communication while speech develops." },
      { title: "Accommodations for Communication", description: "Students with CAS may need alternative communication methods for classroom participation." },
    ],
    therapyGuide: [
      { name: "DTTC or PROMPT Therapy", credential: "SLP trained in DTTC or PROMPT", description: "Evidence-based motor speech therapies specifically designed for CAS. Require intensive, frequent sessions (3–5 per week).", whoNeeds: "All children with CAS" },
      { name: "AAC Implementation", credential: "SLP with AAC specialization", description: "Introduces AAC to support communication while speech develops. AAC does not hinder speech development.", whoNeeds: "Children with CAS who cannot communicate functionally with speech alone" },
    ],
    faq: [
      { question: "What is Childhood Apraxia of Speech?", answer: "CAS is a motor speech disorder in which children have difficulty coordinating the movements needed to produce speech sounds, syllables, and words. The child knows what they want to say but has difficulty executing the motor plan. CAS is not caused by muscle weakness." },
      { question: "How much therapy does a child with CAS need?", answer: "CAS requires intensive, frequent therapy — ideally 3–5 sessions per week. Once-weekly therapy is generally insufficient. Intensive therapy produces significantly better outcomes." },
    ],
    dailyLiving: [
      "Practice speech therapy targets at home daily — 10–15 minutes of focused practice",
      "Use AAC to support communication while speech develops",
      "Find an SLP who specializes in CAS — not all SLPs have CAS expertise",
      "Connect with CASANA (apraxia-kids.org) for resources and support",
    ],
    affiliateBooks: [
      { asin: "1557668701", title: "The Late Talker: What to Do If Your Child Isn't Talking Yet", author: "Marilyn Agin MD, Lisa Geng, Malcolm Nicholl", price: "$16.99", rating: 4.6, reviewCount: "1,400+", description: "A comprehensive guide for parents of late-talking children including those with CAS. Covers evaluation, therapy options, and school advocacy.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── SEPARATION ANXIETY (duplicate slug handled) ─────────────────────────
  // ─── ENURESIS (BEDWETTING) ───────────────────────────────────────────────
  {
    slug: "enuresis",
    financialBenefits: [
      { title: "Insurance Coverage for Enuresis Treatment", description: "Most insurance plans cover evaluation and treatment for enuresis, including bedwetting alarms and medications.", region: "usa" },
      { title: "Medicaid Coverage", description: "Medicaid covers evaluation and treatment for enuresis for qualifying children.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "Section 504 for Daytime Accidents", description: "Children with daytime enuresis may qualify for a 504 plan addressing bathroom access and dignity." },
      { title: "Unrestricted Bathroom Access", description: "Children with enuresis must have immediate, unrestricted access to bathrooms at school." },
      { title: "Privacy and Dignity", description: "Schools must handle enuresis incidents with privacy and dignity, without shaming the child." },
    ],
    therapyGuide: [
      { name: "Bedwetting Alarm Therapy", credential: "Pediatrician or Continence Specialist", description: "The most effective treatment for nocturnal enuresis. A moisture-sensing alarm wakes the child at the first sign of urination, conditioning the bladder over 8–12 weeks.", whoNeeds: "Children with nocturnal enuresis (ages 7+)" },
      { name: "Behavioral Interventions", credential: "Pediatrician or Child Psychologist", description: "Includes fluid management, bladder training, and positive reinforcement. First-line treatment for enuresis.", whoNeeds: "All children with enuresis" },
    ],
    faq: [
      { question: "Is bedwetting normal?", answer: "Bedwetting (nocturnal enuresis) is very common in young children. About 15% of 5-year-olds, 5% of 10-year-olds, and 1–2% of adults wet the bed. Most children outgrow it naturally. Treatment is recommended when bedwetting causes distress or is persistent beyond age 7." },
      { question: "What is the most effective treatment for bedwetting?", answer: "Bedwetting alarms are the most effective long-term treatment, with success rates of 60–80%. Desmopressin (DDAVP) is effective for short-term management (sleepovers, camp). Combining alarm therapy with desmopressin produces the best outcomes." },
    ],
    dailyLiving: [
      "Use a bedwetting alarm consistently — it takes 8–12 weeks to work",
      "Limit fluids 2 hours before bedtime",
      "Encourage regular daytime voiding",
      "Use waterproof mattress covers and keep spare bedding accessible",
      "Avoid shaming — bedwetting is not the child's fault",
    ],
    affiliateBooks: [
      { asin: "1572244526", title: "Waking Up Dry: A Guide to Help Children Overcome Bedwetting", author: "Howard J. Bennett MD", price: "$16.99", rating: 4.7, reviewCount: "1,200+", badge: "Top Rated", description: "A comprehensive, child-friendly guide to overcoming bedwetting. Covers alarm therapy, medications, and strategies for children and parents.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── TIC DISORDERS ───────────────────────────────────────────────────────
  {
    slug: "tic-disorders",
    financialBenefits: [
      { title: "Insurance Coverage for Tic Disorder Treatment", description: "Most insurance plans cover behavioral therapy (CBIT) and medications for tic disorders.", region: "usa" },
      { title: "Tourette Association of America", description: "TAA provides resources, support groups, and connections to tic disorder specialists.", region: "usa", link: "https://tourette.org" },
      { title: "School-Based Support", description: "Students with tic disorders may qualify for school support services through a 504 plan or IEP.", region: "usa" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with tic disorders may qualify for a 504 plan addressing accommodations for tics in the classroom." },
      { title: "Tic Awareness Education", description: "Schools should educate staff and classmates about tic disorders to prevent bullying." },
      { title: "Testing Accommodations", description: "Students with tics may need a separate testing room to reduce distraction and anxiety." },
    ],
    therapyGuide: [
      { name: "Comprehensive Behavioral Intervention for Tics (CBIT)", credential: "Licensed Psychologist trained in CBIT", description: "The gold-standard behavioral treatment for tic disorders. Teaches awareness training and competing responses to reduce tic frequency.", whoNeeds: "Children and adults with tic disorders causing distress or impairment" },
      { name: "Neurologist / Movement Disorder Specialist", credential: "Board-certified Neurologist", description: "Evaluates tic disorders, rules out other conditions, and prescribes medications (clonidine, guanfacine, fluphenazine) when needed.", whoNeeds: "Individuals with severe tic disorders" },
    ],
    faq: [
      { question: "What is the difference between a tic disorder and Tourette syndrome?", answer: "Tic disorders are a spectrum. A transient tic disorder involves tics lasting less than 12 months. Persistent tic disorder involves either motor or vocal tics for 12+ months. Tourette syndrome involves both motor AND vocal tics for 12+ months, with onset before age 18." },
      { question: "Should tics always be treated?", answer: "Not necessarily. Many tics are mild and do not require treatment. Treatment is recommended when tics cause significant distress, social impairment, or physical discomfort. CBIT is the first-line treatment and is effective for most people." },
    ],
    dailyLiving: [
      "Educate family, teachers, and peers about tic disorders",
      "Reduce stress — stress significantly worsens tics",
      "Connect with the Tourette Association of America (tourette.org) for support",
      "Consider CBIT therapy — it is highly effective and medication-free",
    ],
    affiliateBooks: [
      { asin: "1572244321", title: "Tic Disorders: A Guide for Parents and Professionals", author: "Uttom Chowdhury, Tara Murphy", price: "$24.95", rating: 4.6, reviewCount: "560+", description: "A comprehensive guide to tic disorders for parents and professionals. Covers assessment, CBIT, medications, and school support.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── TWICE-EXCEPTIONAL (2E) ──────────────────────────────────────────────
  {
    slug: "intellectual-giftedness",
    financialBenefits: [
      { title: "Gifted Education Programs", description: "Many states fund gifted education programs. 2e students are entitled to both gifted services and disability accommodations.", region: "usa" },
      { title: "IEP and Gifted Services", description: "2e students may qualify for both an IEP (for their disability) and gifted programming simultaneously.", region: "usa" },
    ],
    schoolRights: [
      { title: "Dual Identification", description: "2e students are entitled to identification and services for both their giftedness and their disability." },
      { title: "IEP for Disability", description: "The disability component of 2e must be addressed through an IEP or 504 plan." },
      { title: "Gifted Programming", description: "2e students should not be excluded from gifted programs because of their disability." },
      { title: "Strengths-Based Approach", description: "IEPs for 2e students should build on strengths while addressing areas of difficulty." },
    ],
    therapyGuide: [
      { name: "Neuropsychological Evaluation", credential: "Neuropsychologist (PhD)", description: "Identifies the 2e profile — areas of giftedness and areas of disability. Essential for appropriate educational planning.", whoNeeds: "All 2e students" },
      { name: "Educational Therapy", credential: "Educational Therapist", description: "Addresses the specific learning challenges of 2e students while building on their strengths.", whoNeeds: "2e students with learning disabilities" },
    ],
    faq: [
      { question: "What is twice-exceptional (2e)?", answer: "Twice-exceptional (2e) students are intellectually gifted AND have one or more disabilities (learning disabilities, ADHD, autism, sensory processing disorder, etc.). Their giftedness may mask their disability, and their disability may mask their giftedness, making identification challenging." },
      { question: "How are 2e students identified?", answer: "2e students are often missed because their giftedness compensates for their disability, and their disability prevents them from performing at their gifted level. Comprehensive neuropsychological evaluation is the most reliable way to identify the 2e profile." },
    ],
    dailyLiving: [
      "Advocate for both gifted services and disability accommodations",
      "Focus on strengths — 2e students thrive when their gifts are nurtured",
      "Connect with the 2e Newsletter and SENG (Supporting Emotional Needs of Gifted) for resources",
      "Find a school or program that understands 2e students",
    ],
    affiliateBooks: [
      { asin: "1575423529", title: "Twice-Exceptional Gifted Children: Understanding, Teaching, and Counseling Gifted Students", author: "Beverly Trail EdD", price: "$34.95", rating: 4.7, reviewCount: "780+", badge: "Top Rated", description: "A comprehensive guide to understanding and educating twice-exceptional students. Covers identification, IEP planning, and strengths-based approaches.", audience: "professionals", ageGroup: "all-ages" },
      { asin: "1618218697", title: "The Twice-Exceptional Child: Gifted Kids with Learning Disabilities", author: "James T. Webb PhD, et al.", price: "$24.95", rating: 4.6, reviewCount: "1,200+", description: "A practical guide for parents and educators of 2e children. Covers identification, advocacy, educational strategies, and emotional support.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── FETAL ALCOHOL SPECTRUM DISORDER (FASD) — alternate slug ─────────────
  {
    slug: "fetal-alcohol-spectrum-disorder-fasd",
    financialBenefits: [
      { title: "SSI for FASD", description: "Children with FASD and significant functional limitations may qualify for SSI under the SSA's mental disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid Coverage", description: "Medicaid covers evaluation, therapies, and support services for FASD.", region: "usa", link: "/funding/waivers" },
      { title: "NOFAS Resources", description: "The National Organization on Fetal Alcohol Syndrome provides resources and connections to FASD specialists.", region: "usa", link: "https://www.nofas.org" },
    ],
    schoolRights: [
      { title: "IEP for FASD", description: "Children with FASD qualify for an IEP addressing cognitive, behavioral, and adaptive needs." },
      { title: "Concrete, Structured Teaching", description: "Students with FASD need concrete, repetitive, structured instruction with visual supports." },
      { title: "Behavioral Support", description: "IEPs should include behavioral supports addressing the executive function and impulse control challenges of FASD." },
    ],
    therapyGuide: [
      { name: "FASD Diagnostic Team", credential: "Multidisciplinary team including physician, psychologist, SLP, OT", description: "Provides comprehensive FASD diagnosis and recommendations. FASD is frequently misdiagnosed.", whoNeeds: "All individuals with suspected FASD" },
      { name: "Occupational Therapy", credential: "Occupational Therapist with FASD/sensory experience", description: "Addresses sensory processing, fine motor, and daily living skills affected by FASD.", whoNeeds: "Children with FASD and sensory or motor difficulties" },
    ],
    faq: [
      { question: "What is FASD?", answer: "Fetal Alcohol Spectrum Disorders (FASD) are a group of conditions caused by prenatal alcohol exposure. They include Fetal Alcohol Syndrome (FAS), partial FAS, Alcohol-Related Neurodevelopmental Disorder (ARND), and Alcohol-Related Birth Defects (ARBD). FASD is the leading preventable cause of intellectual disability." },
      { question: "Is FASD a lifelong condition?", answer: "Yes. FASD is a permanent brain-based disability. However, early diagnosis and appropriate supports significantly improve outcomes. Protective factors include stable, nurturing home environment, early diagnosis, and appropriate educational and therapeutic supports." },
    ],
    dailyLiving: [
      "Provide a structured, predictable environment",
      "Use concrete, visual instructions",
      "Connect with NOFAS (nofas.org) for resources and support",
      "Advocate for appropriate school supports",
      "Address secondary disabilities (mental health, substance use) proactively",
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "Trying Differently Rather Than Harder: Fetal Alcohol Spectrum Disorders", author: "Diane Malbin MSW", price: "$19.95", rating: 4.7, reviewCount: "1,200+", badge: "Top Rated", description: "A paradigm-shifting approach to FASD that reframes challenging behaviors as brain differences requiring different strategies, not harder discipline.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── ALBINISM ────────────────────────────────────────────────────────────
  {
    slug: "albinism",
    financialBenefits: [
      { title: "State Vocational Rehabilitation", description: "State VR agencies provide assistive technology, training, and employment support for people with albinism and visual impairment.", region: "usa" },
      { title: "SSI for Visual Impairment", description: "Albinism with significant visual impairment may qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "NOAH Resources", description: "The National Organization for Albinism and Hypopigmentation provides resources and support.", region: "usa", link: "https://www.albinism.org" },
    ],
    schoolRights: [
      { title: "IEP for Visual Impairment", description: "Students with albinism qualify for an IEP with services from a Teacher of the Visually Impaired (TVI)." },
      { title: "Low Vision Accommodations", description: "Accommodations include large print, preferential seating, and assistive technology." },
      { title: "Sun Protection Accommodations", description: "Students with albinism need sun protection accommodations including indoor recess alternatives and protective clothing." },
    ],
    therapyGuide: [
      { name: "Low Vision Specialist", credential: "Low Vision Optometrist or Ophthalmologist", description: "Maximizes functional vision through optical aids and adaptive strategies.", whoNeeds: "All individuals with albinism" },
      { name: "Orientation and Mobility Training", credential: "Certified Orientation and Mobility Specialist (COMS)", description: "Teaches safe navigation strategies for individuals with significant vision loss from albinism.", whoNeeds: "Individuals with albinism and significant vision loss" },
    ],
    faq: [
      { question: "What is albinism?", answer: "Albinism is a genetic condition characterized by reduced or absent melanin pigment in the skin, hair, and eyes. It causes visual impairment (nystagmus, photophobia, reduced visual acuity) and increased skin cancer risk. Albinism affects about 1 in 17,000 people in the US." },
      { question: "Does albinism affect intelligence?", answer: "No. Albinism does not affect intellectual ability. The primary impacts are visual impairment and skin sensitivity. With appropriate accommodations and support, people with albinism achieve the same educational and professional outcomes as their peers." },
    ],
    dailyLiving: [
      "Use high SPF sunscreen (50+) and protective clothing daily",
      "Wear UV-protective sunglasses",
      "Get annual skin checks for skin cancer",
      "Connect with NOAH (albinism.org) for support and resources",
      "Use low vision aids and assistive technology",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Coping with Vision Loss: Maximizing What You Can See and Do", author: "Bill Chapman", price: "$19.95", rating: 4.5, reviewCount: "560+", description: "A practical guide to maximizing independence with vision loss. Covers assistive technology, daily living adaptations, and emotional adjustment.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── GALACTOSEMIA ────────────────────────────────────────────────────────
  {
    slug: "galactosemia",
    financialBenefits: [
      { title: "State Metabolic Programs", description: "Most states have metabolic disease programs that provide dietary support and medical monitoring for galactosemia.", region: "usa" },
      { title: "Medicaid Coverage", description: "Medicaid covers medical management and therapies for galactosemia.", region: "usa", link: "/funding/waivers" },
      { title: "Galactosemia Foundation", description: "The Galactosemia Foundation provides resources and connections to specialists.", region: "usa", link: "https://galactosemia.org" },
    ],
    schoolRights: [
      { title: "IEP for Galactosemia", description: "Children with galactosemia who have cognitive or speech impacts qualify for an IEP." },
      { title: "Dietary Accommodations", description: "Schools must accommodate the galactose-restricted diet and ensure safe food access." },
      { title: "Speech and Language Services", description: "Children with galactosemia often have speech/language delays requiring IEP services." },
    ],
    therapyGuide: [
      { name: "Metabolic Physician and Dietitian", credential: "Physician specializing in metabolic diseases, Registered Dietitian", description: "Manages the galactose-restricted diet and monitors for complications.", whoNeeds: "All individuals with galactosemia" },
      { name: "Speech-Language Therapy", credential: "Speech-Language Pathologist (SLP)", description: "Addresses the speech and language delays common in classic galactosemia.", whoNeeds: "Children with galactosemia and speech/language delays" },
    ],
    faq: [
      { question: "What is galactosemia?", answer: "Galactosemia is a rare genetic disorder in which the body cannot properly metabolize galactose, a sugar found in milk and dairy products. Classic galactosemia can cause liver damage, intellectual disability, and other serious complications if not treated immediately after birth. It is detected through newborn screening." },
      { question: "What can people with galactosemia eat?", answer: "People with classic galactosemia must avoid all dairy products and other galactose-containing foods for life. A galactose-restricted diet must begin immediately after birth to prevent complications." },
    ],
    dailyLiving: [
      "Maintain a strict galactose-restricted diet",
      "Read labels carefully — galactose is found in many unexpected foods",
      "Connect with the Galactosemia Foundation for support",
      "Monitor for long-term complications including ovarian insufficiency and cognitive impacts",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Living with Metabolic Disease: A Family Guide", author: "Various Metabolic Specialists", price: "$19.95", rating: 4.5, reviewCount: "340+", description: "A practical guide for families managing metabolic conditions including galactosemia. Covers diet, medical management, and daily living.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── ACQUIRED BRAIN INJURY ───────────────────────────────────────────────
  {
    slug: "acquired-brain-injury",
    financialBenefits: [
      { title: "SSDI for Acquired Brain Injury", description: "ABI causing significant functional limitations qualifies for SSDI.", region: "usa", link: "/funding/federal" },
      { title: "Brain Injury Association of America", description: "BIAA provides resources, state affiliate connections, and financial assistance for ABI.", region: "usa", link: "https://biausa.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund rehabilitation, supported living, and community reintegration for ABI.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for ABI", description: "Children with ABI qualify for an IEP addressing cognitive, behavioral, and physical impacts." },
      { title: "Neuropsychological Testing", description: "Schools must conduct comprehensive neuropsychological evaluations for children returning after ABI." },
      { title: "Gradual Return to School", description: "Children with ABI need a gradual, supported return to school with accommodations." },
    ],
    therapyGuide: [
      { name: "Brain Injury Rehabilitation", credential: "Physiatrist and multidisciplinary rehabilitation team", description: "Comprehensive rehabilitation addressing cognitive, physical, and behavioral impacts of ABI.", whoNeeds: "All individuals with ABI" },
      { name: "Cognitive Rehabilitation Therapy", credential: "Neuropsychologist or Cognitive Rehabilitation Therapist", description: "Addresses memory, attention, executive function, and processing speed deficits after ABI.", whoNeeds: "Individuals with ABI and cognitive difficulties" },
    ],
    faq: [
      { question: "What is an acquired brain injury?", answer: "An acquired brain injury (ABI) is any brain injury that occurs after birth, including traumatic brain injury (from accidents, falls, violence), stroke, anoxic brain injury (from lack of oxygen), infection, and tumor. ABI can cause a wide range of cognitive, physical, and behavioral changes." },
    ],
    dailyLiving: [
      "Attend all rehabilitation appointments",
      "Use compensatory strategies for memory and cognitive difficulties",
      "Connect with the Brain Injury Association of America (biausa.org) for support",
      "Address depression and anxiety — they are very common after ABI",
    ],
    affiliateBooks: [
      { asin: "1572244623", title: "Over My Head: A Doctor's Own Story of Head Injury from the Inside Looking Out", author: "Claudia L. Osborn DO", price: "$18.99", rating: 4.7, reviewCount: "1,100+", description: "A neurologist's firsthand account of recovering from a brain injury. Essential reading for ABI survivors and families.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── CEREBROVASCULAR DISEASE ─────────────────────────────────────────────
  {
    slug: "cerebrovascular-disease",
    financialBenefits: [
      { title: "SSDI for Cerebrovascular Disease", description: "Cerebrovascular disease causing significant functional limitations qualifies for SSDI.", region: "usa", link: "/funding/federal" },
      { title: "Medicare Coverage", description: "Medicare covers neurologist visits, medications, and rehabilitation for cerebrovascular disease.", region: "usa" },
      { title: "American Stroke Association", description: "ASA provides resources and support for people with cerebrovascular disease.", region: "usa", link: "https://www.stroke.org" },
    ],
    schoolRights: [
      { title: "ADA Accommodations", description: "Adults with cerebrovascular disease may request workplace accommodations under the ADA." },
      { title: "IEP for Pediatric Cerebrovascular Disease", description: "Children with cerebrovascular disease qualify for an IEP addressing cognitive and physical impacts." },
    ],
    therapyGuide: [
      { name: "Neurologist / Vascular Neurologist", credential: "Board-certified Neurologist with cerebrovascular specialization", description: "Manages cerebrovascular disease, prevents recurrence, and coordinates rehabilitation.", whoNeeds: "All individuals with cerebrovascular disease" },
      { name: "Cardiac Rehabilitation", credential: "Cardiac Rehabilitation Specialist", description: "Improves cardiovascular fitness and reduces risk of recurrent cerebrovascular events.", whoNeeds: "Individuals with cerebrovascular disease and cardiac risk factors" },
    ],
    faq: [
      { question: "What is cerebrovascular disease?", answer: "Cerebrovascular disease refers to conditions affecting blood flow to the brain, including stroke, TIA (mini-stroke), carotid artery disease, and cerebral small vessel disease. It is a leading cause of disability and death worldwide." },
    ],
    dailyLiving: [
      "Control vascular risk factors (blood pressure, cholesterol, diabetes, smoking)",
      "Take prescribed medications consistently",
      "Attend all neurology follow-up appointments",
      "Connect with the American Stroke Association for resources",
    ],
    affiliateBooks: [
      { asin: "0446697079", title: "My Stroke of Insight", author: "Jill Bolte Taylor PhD", price: "$16.99", rating: 4.7, reviewCount: "12,400+", badge: "Best Seller", description: "A neuroscientist's account of her stroke and recovery. Essential reading for anyone affected by cerebrovascular disease.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── SPASTIC PARAPLEGIA ──────────────────────────────────────────────────
  {
    slug: "spastic-paraplegia",
    financialBenefits: [
      { title: "SSDI for Hereditary Spastic Paraplegia", description: "HSP causing significant functional limitations may qualify for SSDI.", region: "usa", link: "/funding/federal" },
      { title: "Spastic Paraplegia Foundation", description: "SPF provides resources, research funding, and connections to HSP specialists.", region: "usa", link: "https://sp-foundation.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund mobility equipment, home modifications, and personal care for HSP.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "Section 504 / IEP", description: "Students with HSP qualify for accommodations addressing mobility, fatigue, and physical needs." },
      { title: "Physical Accessibility", description: "Schools must provide accessible facilities for students with mobility impairments from HSP." },
      { title: "Adaptive PE", description: "Students with HSP need modified physical education." },
    ],
    therapyGuide: [
      { name: "Neurologist with HSP Expertise", credential: "Board-certified Neurologist", description: "Manages HSP progression, prescribes medications for spasticity (baclofen, tizanidine), and coordinates care.", whoNeeds: "All individuals with HSP" },
      { name: "Physical Therapy", credential: "Physical Therapist with neurological specialization", description: "Maintains mobility, manages spasticity, and recommends mobility aids.", whoNeeds: "All individuals with HSP" },
    ],
    faq: [
      { question: "What is hereditary spastic paraplegia?", answer: "Hereditary Spastic Paraplegia (HSP) is a group of inherited neurological disorders characterized by progressive weakness and spasticity of the legs. There are over 80 genetic subtypes. HSP ranges from mild (walking with a cane) to severe (wheelchair use)." },
    ],
    dailyLiving: [
      "Engage in regular physical therapy to maintain mobility",
      "Use mobility aids (cane, walker, wheelchair) as needed",
      "Connect with the Spastic Paraplegia Foundation (sp-foundation.org) for support",
      "Manage spasticity with medications and stretching",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Spinal Cord Injury: A Guide for Living", author: "Sara Palmer PhD et al.", price: "$24.95", rating: 4.7, reviewCount: "1,100+", description: "A comprehensive guide to living with spinal cord and related conditions. Covers rehabilitation, daily living, and long-term health.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── MEDICATION-RELATED DISABILITY ──────────────────────────────────────
  {
    slug: "selective-serotonin-reuptake-inhibitor-discontinuation",
    financialBenefits: [
      { title: "Insurance Coverage for Medication Management", description: "Insurance plans must cover psychiatric medication management under mental health parity laws.", region: "usa" },
      { title: "Medicaid Coverage", description: "Medicaid covers psychiatric medications and medication management services.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "Section 504 for Medication-Related Impacts", description: "Students experiencing medication-related disabilities may qualify for a 504 plan." },
      { title: "Flexible Attendance", description: "Students managing medication changes may need flexible attendance accommodations." },
    ],
    therapyGuide: [
      { name: "Psychiatrist / Prescribing Physician", credential: "Board-certified Psychiatrist", description: "Manages psychiatric medications, guides tapering schedules, and monitors for discontinuation syndrome.", whoNeeds: "All individuals managing psychiatric medication changes" },
      { name: "Psychotherapy", credential: "Licensed Psychologist or LCSW", description: "Provides psychological support during medication changes and addresses underlying conditions.", whoNeeds: "Individuals experiencing medication-related difficulties" },
    ],
    faq: [
      { question: "What is SSRI discontinuation syndrome?", answer: "SSRI discontinuation syndrome occurs when antidepressants are stopped abruptly or reduced too quickly. Symptoms include dizziness, flu-like symptoms, sensory disturbances ('brain zaps'), anxiety, and irritability. It is not the same as addiction or withdrawal. Gradual tapering under medical supervision prevents discontinuation syndrome." },
      { question: "How should SSRIs be stopped?", answer: "SSRIs should always be tapered gradually under medical supervision, not stopped abruptly. The tapering schedule depends on the specific medication, dose, and duration of use. Some people require very slow tapers over months. Never stop psychiatric medications without consulting your prescriber." },
    ],
    dailyLiving: [
      "Never stop psychiatric medications abruptly — always taper under medical supervision",
      "Report discontinuation symptoms to your prescriber immediately",
      "Keep a symptom diary during medication changes",
      "Maintain therapy during medication transitions",
    ],
    affiliateBooks: [
      { asin: "1250301696", title: "Anatomy of an Epidemic: Magic Bullets, Psychiatric Drugs, and the Astonishing Rise of Mental Illness in America", author: "Robert Whitaker", price: "$17.99", rating: 4.6, reviewCount: "3,400+", description: "An investigative account of psychiatric medication use in America. Provides important context for informed decision-making about psychiatric medications.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── SENSORY INTEGRATION DYSFUNCTION ────────────────────────────────────
  {
    slug: "sensory-integration-dysfunction",
    financialBenefits: [
      { title: "School-Based OT for Sensory Issues", description: "Students with sensory integration dysfunction qualify for occupational therapy through an IEP.", region: "usa", link: "/education/iep" },
      { title: "Early Intervention Services", description: "Children under 3 with sensory processing difficulties qualify for free Early Intervention services.", region: "usa", link: "/education/early-intervention" },
    ],
    schoolRights: [
      { title: "IEP for Sensory Integration Dysfunction", description: "Students with sensory integration dysfunction affecting learning qualify for an IEP with OT services." },
      { title: "Sensory Accommodations", description: "Accommodations may include a sensory break space, fidget tools, noise-canceling headphones, and modified lighting." },
      { title: "Sensory Diet", description: "Schools should implement a sensory diet (scheduled sensory activities) as part of the IEP." },
    ],
    therapyGuide: [
      { name: "Sensory Integration Occupational Therapy", credential: "Occupational Therapist with Sensory Integration certification (SIPT)", description: "The primary treatment for sensory integration dysfunction. Uses structured sensory activities to improve sensory processing.", whoNeeds: "Children with sensory integration dysfunction" },
    ],
    faq: [
      { question: "What is sensory integration dysfunction?", answer: "Sensory integration dysfunction (also called sensory processing disorder) occurs when the brain has difficulty receiving and responding to sensory information. It can cause over-sensitivity (hypersensitivity) or under-sensitivity (hyposensitivity) to touch, sound, movement, taste, smell, and visual input." },
      { question: "Is sensory processing disorder a real diagnosis?", answer: "Sensory processing differences are real and well-documented. However, Sensory Processing Disorder (SPD) is not currently listed as a separate diagnosis in the DSM-5. Sensory processing difficulties frequently co-occur with autism, ADHD, and other developmental conditions." },
    ],
    dailyLiving: [
      "Implement a sensory diet — scheduled sensory activities throughout the day",
      "Identify sensory triggers and modify the environment",
      "Use sensory tools (weighted blankets, fidgets, noise-canceling headphones)",
      "Connect with the STAR Institute for Sensory Processing (spdstar.org) for resources",
    ],
    affiliateBooks: [
      { asin: "0399524622", title: "The Out-of-Sync Child: Recognizing and Coping with Sensory Processing Disorder", author: "Carol Stock Kranowitz MA", price: "$17.99", rating: 4.7, reviewCount: "6,800+", badge: "Best Seller", description: "The definitive parent guide to sensory processing disorder. Covers recognition, understanding, and strategies for supporting children with SPD.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
];

// ─── FEEDING AND EATING DISORDERS (ARFID/PEDIATRIC) ─────────────────────────
conditionsExtended4.push({
  slug: "feeding-disorders",
  financialBenefits: [
    { title: "Early Intervention Feeding Therapy", description: "Children under 3 with feeding disorders qualify for free Early Intervention services including feeding therapy.", region: "usa", link: "/education/early-intervention" },
    { title: "Medicaid Coverage for Feeding Therapy", description: "Medicaid covers occupational therapy and speech therapy for feeding disorders in children.", region: "usa", link: "/funding/waivers" },
    { title: "Insurance Coverage", description: "Most insurance plans cover feeding therapy when medically necessary. Document weight concerns and nutritional deficiencies.", region: "usa" },
  ],
  schoolRights: [
    { title: "IEP for Feeding Disorders", description: "Children with feeding disorders affecting nutrition and development qualify for an IEP with feeding therapy services." },
    { title: "Safe Meal Environment", description: "Schools must accommodate children with feeding disorders, including texture modifications and safe food access." },
    { title: "504 Plan for ARFID", description: "Students with ARFID may qualify for a 504 plan addressing meal accommodations and anxiety management." },
  ],
  therapyGuide: [
    { name: "Feeding Therapy (OT/SLP)", credential: "Occupational Therapist or SLP with feeding specialization", description: "Addresses sensory, motor, and behavioral aspects of feeding disorders. Sequential Oral Sensory (SOS) approach is widely used.", whoNeeds: "All children with feeding disorders" },
    { name: "Dietitian", credential: "Registered Dietitian (RD)", description: "Ensures adequate nutrition and guides introduction of new foods.", whoNeeds: "All children with feeding disorders" },
  ],
  faq: [
    { question: "What is ARFID?", answer: "Avoidant/Restrictive Food Intake Disorder (ARFID) is a feeding disorder characterized by extremely limited food acceptance based on sensory characteristics, fear of choking/vomiting, or lack of interest in food. It is not related to body image concerns. ARFID can cause nutritional deficiencies and growth problems." },
    { question: "Is picky eating the same as a feeding disorder?", answer: "No. Picky eating is common in young children and typically resolves. A feeding disorder involves more severe food restriction that impacts nutrition, growth, or daily functioning. If your child's eating is significantly impacting their health or development, seek evaluation from a feeding specialist." },
  ],
  dailyLiving: [
    "Work with a feeding therapist to gradually expand food acceptance",
    "Reduce mealtime pressure — anxiety worsens feeding disorders",
    "Offer accepted foods alongside new foods without pressure",
    "Connect with ARFID Awareness for resources and support",
  ],
  affiliateBooks: [
    { asin: "0399524622", title: "The Out-of-Sync Child Has Fun: Activities for Kids with Sensory Processing Disorder", author: "Carol Stock Kranowitz MA", price: "$17.99", rating: 4.7, reviewCount: "2,800+", description: "Practical activities for children with sensory processing differences including feeding sensitivities.", audience: "parents", ageGroup: "4-12" },
  ],
} as any);

// ─── ENCOPRESIS ──────────────────────────────────────────────────────────────
conditionsExtended4.push({
  slug: "encopresis",
  financialBenefits: [
    { title: "Insurance Coverage for Encopresis Treatment", description: "Most insurance plans cover evaluation and treatment for encopresis.", region: "usa" },
    { title: "Medicaid Coverage", description: "Medicaid covers evaluation and treatment for encopresis for qualifying children.", region: "usa", link: "/funding/waivers" },
  ],
  schoolRights: [
    { title: "Section 504 for Encopresis", description: "Children with encopresis may qualify for a 504 plan addressing bathroom access and dignity." },
    { title: "Privacy and Dignity", description: "Schools must handle encopresis incidents with privacy and dignity, without shaming the child." },
    { title: "Unrestricted Bathroom Access", description: "Children with encopresis must have immediate, unrestricted access to bathrooms at school." },
  ],
  therapyGuide: [
    { name: "Pediatric Gastroenterologist", credential: "Board-certified Pediatric Gastroenterologist", description: "Manages the constipation underlying most encopresis cases with laxative therapy and bowel retraining.", whoNeeds: "All children with encopresis" },
    { name: "Behavioral Therapy", credential: "Licensed Child Psychologist or LCSW", description: "Addresses the behavioral and emotional aspects of encopresis, including toilet anxiety and avoidance.", whoNeeds: "Children with encopresis and behavioral components" },
  ],
  faq: [
    { question: "What is encopresis?", answer: "Encopresis is the repeated passing of feces in inappropriate places (clothing, floor) in children over age 4. It is usually caused by chronic constipation leading to overflow incontinence — liquid stool leaks around a hard stool blockage. It affects about 1–3% of children." },
    { question: "Is encopresis the child's fault?", answer: "No. Encopresis is a medical condition, not willful misbehavior. The child often cannot feel the urge to defecate due to rectal stretching from chronic constipation. Shaming or punishing the child makes the problem worse." },
  ],
  dailyLiving: [
    "Follow the laxative and bowel retraining program prescribed by your doctor",
    "Establish a regular toilet sitting routine after meals",
    "Increase fiber and fluid intake",
    "Never shame or punish the child for accidents",
    "Address constipation promptly — it is the root cause of most encopresis",
  ],
  affiliateBooks: [
    { asin: "1572244526", title: "Waking Up Dry: A Guide to Help Children Overcome Bedwetting", author: "Howard J. Bennett MD", price: "$16.99", rating: 4.7, reviewCount: "1,200+", description: "Includes guidance on bowel and bladder issues in children. Practical strategies for parents.", audience: "parents", ageGroup: "4-12" },
  ],
} as any);

// ─── CEREBRAL VISUAL IMPAIRMENT ──────────────────────────────────────────────
conditionsExtended4.push({
  slug: "cerebral-visual-impairment",
  financialBenefits: [
    { title: "SSI for CVI", description: "Children with CVI and significant visual impairment may qualify for SSI.", region: "usa", link: "/funding/federal" },
    { title: "State Vocational Rehabilitation", description: "State VR agencies provide assistive technology and support for people with CVI.", region: "usa" },
    { title: "CVI Now Resources", description: "Perkins School for the Blind's CVI Now provides resources and connections to CVI specialists.", region: "usa", link: "https://www.perkins.org/cvi" },
  ],
  schoolRights: [
    { title: "IEP for CVI", description: "Children with CVI qualify for an IEP with services from a Teacher of the Visually Impaired (TVI) trained in CVI." },
    { title: "CVI-Specific Accommodations", description: "CVI requires unique accommodations different from other visual impairments — complexity reduction, color use, and movement." },
    { title: "Assistive Technology", description: "Schools must provide assistive technology appropriate for CVI, including high-contrast materials and iPad-based tools." },
  ],
  therapyGuide: [
    { name: "CVI-Specialist Teacher of the Visually Impaired (TVI)", credential: "Certified TVI with CVI specialization", description: "Provides CVI-specific intervention using the CVI Range assessment and Roman-Lantzy approach.", whoNeeds: "All children with CVI" },
    { name: "Pediatric Neuro-Ophthalmologist", credential: "Board-certified Neuro-Ophthalmologist", description: "Evaluates the neurological basis of CVI and monitors visual function.", whoNeeds: "All individuals with CVI" },
  ],
  faq: [
    { question: "What is cerebral visual impairment?", answer: "Cerebral Visual Impairment (CVI) is a visual impairment caused by damage to the visual processing areas of the brain, not the eyes themselves. The eyes may be structurally normal, but the brain cannot interpret visual information correctly. CVI is the leading cause of visual impairment in children in developed countries." },
    { question: "How is CVI different from other visual impairments?", answer: "CVI requires different interventions than ocular visual impairments. Children with CVI often respond better to specific colors (usually yellow or red), simple backgrounds, movement, and familiar objects. Standard low vision approaches may not be effective for CVI." },
  ],
  dailyLiving: [
    "Use high-contrast, simple visual environments",
    "Use preferred colors (yellow, red) for important objects",
    "Reduce visual complexity in the environment",
    "Connect with CVI Now (perkins.org/cvi) for resources",
    "Find a TVI trained specifically in CVI",
  ],
  affiliateBooks: [
    { asin: "1936303108", title: "Cortical Visual Impairment: An Approach to Assessment and Intervention", author: "Christine Roman-Lantzy PhD", price: "$49.95", rating: 4.8, reviewCount: "560+", badge: "Clinical Standard", description: "The definitive clinical guide to CVI assessment and intervention. Essential for TVIs and families.", audience: "professionals", ageGroup: "all-ages" },
  ],
} as any);

// ─── NYSTAGMUS ───────────────────────────────────────────────────────────────
conditionsExtended4.push({
  slug: "nystagmus",
  financialBenefits: [
    { title: "SSI for Nystagmus with Visual Impairment", description: "Nystagmus causing significant visual impairment may qualify for SSI.", region: "usa", link: "/funding/federal" },
    { title: "State Vocational Rehabilitation", description: "State VR agencies provide assistive technology and support for people with nystagmus.", region: "usa" },
    { title: "American Nystagmus Network", description: "ANN provides resources and connections to nystagmus specialists.", region: "usa", link: "https://www.nystagmus.org" },
  ],
  schoolRights: [
    { title: "Section 504 / IEP for Nystagmus", description: "Students with nystagmus may qualify for a 504 plan or IEP addressing visual accommodations." },
    { title: "Preferential Seating", description: "Students with nystagmus need preferential seating to minimize head turn and maximize visual access." },
    { title: "Extended Time", description: "Nystagmus slows reading and visual tasks — extended time accommodations are appropriate." },
  ],
  therapyGuide: [
    { name: "Pediatric Ophthalmologist / Neuro-Ophthalmologist", credential: "Board-certified Ophthalmologist", description: "Evaluates nystagmus, prescribes glasses or contact lenses, and evaluates for surgical options.", whoNeeds: "All individuals with nystagmus" },
    { name: "Low Vision Rehabilitation", credential: "Low Vision Optometrist", description: "Maximizes functional vision through optical aids and adaptive strategies.", whoNeeds: "Individuals with nystagmus and significant visual impairment" },
  ],
  faq: [
    { question: "What is nystagmus?", answer: "Nystagmus is an involuntary, rhythmic movement of the eyes. It can be horizontal, vertical, or rotary. Nystagmus reduces visual acuity and can cause difficulties with reading, driving, and other visual tasks. It affects about 1 in 1,000 people." },
    { question: "Can nystagmus be treated?", answer: "There is no cure for most forms of nystagmus, but treatments can reduce severity. Contact lenses often work better than glasses for nystagmus. Tenotomy surgery can reduce nystagmus intensity in some cases. Treating underlying causes (albinism, cataracts) can improve nystagmus." },
  ],
  dailyLiving: [
    "Use contact lenses if possible — they often reduce nystagmus more than glasses",
    "Find your null point — the head position where nystagmus is least severe",
    "Use assistive technology for reading (large print, screen readers)",
    "Connect with the American Nystagmus Network (nystagmus.org) for support",
  ],
  affiliateBooks: [
    { asin: "1936303108", title: "Coping with Vision Loss: Maximizing What You Can See and Do", author: "Bill Chapman", price: "$19.95", rating: 4.5, reviewCount: "560+", description: "A practical guide to maximizing independence with vision loss including nystagmus.", audience: "self", ageGroup: "18+" },
  ],
} as any);

// ─── TINNITUS ────────────────────────────────────────────────────────────────
conditionsExtended4.push({
  slug: "tinnitus",
  financialBenefits: [
    { title: "VA Benefits for Veterans with Tinnitus", description: "Tinnitus is the most common service-connected disability for veterans. Veterans with tinnitus qualify for VA disability compensation.", region: "usa", link: "/veterans/benefits" },
    { title: "SSDI for Severe Tinnitus", description: "Severe tinnitus causing significant functional limitations may qualify for SSDI.", region: "usa", link: "/funding/federal" },
    { title: "ATA Resources", description: "The American Tinnitus Association provides resources and connections to tinnitus specialists.", region: "usa", link: "https://www.ata.org" },
  ],
  schoolRights: [
    { title: "Section 504 for Tinnitus", description: "Students with tinnitus may qualify for a 504 plan addressing concentration difficulties and noise sensitivity." },
    { title: "Quiet Testing Environment", description: "Students with tinnitus may need a quiet testing environment to reduce distraction." },
    { title: "Hearing Accommodations", description: "If tinnitus is accompanied by hearing loss, additional hearing accommodations are appropriate." },
  ],
  therapyGuide: [
    { name: "Audiologist with Tinnitus Specialization", credential: "Audiologist (AuD) with tinnitus expertise", description: "Evaluates tinnitus, provides sound therapy, and delivers Tinnitus Retraining Therapy (TRT) or Tinnitus Activities Treatment.", whoNeeds: "All individuals with bothersome tinnitus" },
    { name: "Cognitive Behavioral Therapy for Tinnitus", credential: "Licensed Psychologist with tinnitus CBT training", description: "The most evidence-based psychological treatment for tinnitus. Reduces tinnitus distress and improves quality of life.", whoNeeds: "Individuals with tinnitus causing significant distress" },
  ],
  faq: [
    { question: "What is tinnitus?", answer: "Tinnitus is the perception of sound (ringing, buzzing, hissing, roaring) without an external source. It affects about 15% of the population. Tinnitus is a symptom, not a disease — it can be caused by noise exposure, hearing loss, medications, or other conditions." },
    { question: "Is there a cure for tinnitus?", answer: "There is no universal cure for tinnitus, but effective treatments can significantly reduce its impact. Sound therapy, CBT, and tinnitus retraining therapy (TRT) are the most evidence-based approaches. Most people with tinnitus can achieve habituation — the brain learns to ignore the sound." },
    { question: "What makes tinnitus worse?", answer: "Tinnitus is typically worsened by noise exposure, stress, caffeine, alcohol, sleep deprivation, and certain medications (aspirin, NSAIDs, some antibiotics). Protecting hearing from further noise damage is essential." },
  ],
  dailyLiving: [
    "Protect your hearing from further noise damage — wear ear protection",
    "Use sound enrichment (white noise, nature sounds) to reduce tinnitus perception",
    "Reduce stress — stress significantly worsens tinnitus",
    "Limit caffeine and alcohol, which can worsen tinnitus",
    "Connect with the American Tinnitus Association (ata.org) for resources",
  ],
  affiliateBooks: [
    { asin: "1608823385", title: "Tinnitus: From Tyrant to Friend", author: "Paul Tobey", price: "$16.99", rating: 4.6, reviewCount: "780+", description: "A personal account of overcoming tinnitus distress. Provides practical strategies and hope for tinnitus sufferers.", audience: "self", ageGroup: "18+" },
    { asin: "1572246154", title: "Tinnitus Retraining Therapy: Implementing the Neurophysiological Model", author: "Pawel Jastreboff PhD, Jonathan Hazell FRCS", price: "$89.00", rating: 4.7, reviewCount: "340+", badge: "Clinical Reference", description: "The definitive guide to Tinnitus Retraining Therapy. Essential for audiologists and tinnitus specialists.", audience: "professionals", ageGroup: "18+" },
  ],
} as any);

export default conditionsExtended4;
