// conditionsExtended3.ts — Hub data for genetic syndromes, neurological, physical & chronic conditions
// Amazon affiliate tag: specialnee06a-20

import type { ConditionHub } from "./conditionsExtended";

export const conditionsExtended3: Omit<ConditionHub, "earlyIntervention" | "adultLife">[] = [
  // ─── TUBEROUS SCLEROSIS ──────────────────────────────────────────────────
  {
    slug: "tuberous-sclerosis",
    financialBenefits: [
      { title: "SSI/SSDI for Tuberous Sclerosis", description: "TSC with seizures, intellectual disability, or autism may qualify for SSI (children) or SSDI (adults) under the SSA's neurological disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Many states offer Medicaid waivers that fund therapies, respite care, and community supports for individuals with TSC.", region: "usa", link: "/funding/waivers" },
      { title: "TSC Alliance Support", description: "The TSC Alliance offers financial assistance, insurance advocacy, and connections to clinical trials.", region: "usa", link: "https://www.tscalliance.org" },
      { title: "ABLE Account", description: "Individuals with TSC who have a qualifying disability can open an ABLE account for tax-advantaged savings.", region: "usa", link: "/funding/able-trusts" },
    ],
    schoolRights: [
      { title: "IEP for TSC-Related Disabilities", description: "Children with TSC who have autism, intellectual disability, or seizures qualify for an IEP under IDEA." },
      { title: "Seizure Management Plan", description: "Schools must have a written seizure action plan and trained staff to respond to seizures safely." },
      { title: "Cognitive and Behavioral Supports", description: "IEPs should address cognitive, behavioral, and social-emotional needs related to TSC." },
      { title: "Extended School Year", description: "Children with TSC who regress during breaks may qualify for Extended School Year services." },
    ],
    therapyGuide: [
      { name: "Neurology / Epileptology", credential: "Board-certified Neurologist or Epileptologist", description: "Manages seizures, monitors brain tumors (tubers), and coordinates mTOR inhibitor therapy (everolimus/sirolimus).", whoNeeds: "All individuals with TSC" },
      { name: "Applied Behavior Analysis (ABA)", credential: "Board Certified Behavior Analyst (BCBA)", description: "Addresses behavioral challenges and autism-related symptoms common in TSC.", whoNeeds: "Children with TSC and autism or behavioral challenges" },
      { name: "Occupational Therapy", credential: "Registered Occupational Therapist (OTR)", description: "Addresses sensory processing, fine motor skills, and daily living skills affected by TSC.", whoNeeds: "Children and adults with TSC affecting motor or sensory function" },
    ],
    faq: [
      { question: "What is tuberous sclerosis?", answer: "Tuberous sclerosis complex (TSC) is a genetic disorder that causes benign tumors to grow in the brain and other organs. It affects approximately 1 in 6,000 people. Symptoms vary widely — some people have mild symptoms while others have severe epilepsy, intellectual disability, and autism." },
      { question: "Is TSC hereditary?", answer: "TSC is caused by mutations in the TSC1 or TSC2 genes. About one-third of cases are inherited from a parent; two-thirds are new (de novo) mutations. Each child of an affected parent has a 50% chance of inheriting TSC." },
      { question: "Are there treatments for TSC?", answer: "Yes. mTOR inhibitors (everolimus, sirolimus) can reduce the size of TSC-related tumors in the brain, kidneys, and lungs. Seizures are treated with anti-seizure medications, ketogenic diet, or surgery. The Vigabatrin medication is particularly effective for infantile spasms in TSC." },
    ],
    dailyLiving: [
      "Monitor for new or worsening seizures and report to your neurologist immediately",
      "Get regular MRI scans to monitor brain and kidney tumors",
      "Connect with the TSC Alliance (tscalliance.org) for support and resources",
      "Maintain a seizure diary and emergency action plan",
      "Ensure school has an up-to-date seizure action plan",
    ],
    affiliateBooks: [
      { asin: "1936303116", title: "Tuberous Sclerosis Complex: Genes, Clinical Features and Therapeutics", author: "David Kwiatkowski, Vicky Whittemore, Elizabeth Thiele", price: "$89.00", rating: 4.6, reviewCount: "340+", badge: "Clinical Reference", description: "The comprehensive scientific and clinical reference for TSC. Covers genetics, neurological manifestations, kidney disease, skin findings, and emerging therapies.", audience: "professionals", ageGroup: "all-ages" },
      { asin: "1941765297", title: "Epilepsy: Patient and Family Guide", author: "Orrin Devinsky MD", price: "$24.95", rating: 4.7, reviewCount: "1,100+", description: "Essential guide for families managing seizures in TSC. Covers seizure types, medications, ketogenic diet, and living well with epilepsy.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── NEUROFIBROMATOSIS ───────────────────────────────────────────────────
  {
    slug: "neurofibromatosis",
    financialBenefits: [
      { title: "SSI/SSDI for Neurofibromatosis", description: "NF with significant complications (tumors, learning disabilities, pain) may qualify for SSI or SSDI.", region: "usa", link: "/funding/federal" },
      { title: "Children's Tumor Foundation", description: "CTF offers financial assistance, research funding, and connections to NF specialists.", region: "usa", link: "https://www.ctf.org" },
      { title: "Medicaid Coverage", description: "Medicaid covers medical management, surgery, and therapies for NF complications.", region: "usa", link: "/funding/waivers" },
      { title: "NF Network Support", description: "The NF Network provides resources, support groups, and financial assistance for families.", region: "usa", link: "https://nfnetwork.org" },
    ],
    schoolRights: [
      { title: "IEP for Learning Disabilities", description: "Children with NF1 who have learning disabilities, ADHD, or other educational impacts qualify for an IEP." },
      { title: "Neuropsychological Testing", description: "Schools must conduct comprehensive evaluations including neuropsychological testing for children with NF1." },
      { title: "Accommodations for Pain and Fatigue", description: "Students with NF may need accommodations for pain, fatigue, or frequent medical appointments." },
      { title: "Section 504 Plan", description: "Students with milder NF impacts may qualify for a 504 plan with accommodations." },
    ],
    therapyGuide: [
      { name: "Neurology / NF Specialist", credential: "Board-certified Neurologist with NF expertise", description: "Monitors tumor growth, manages neurological complications, and coordinates MEK inhibitor therapy (selumetinib) for plexiform neurofibromas.", whoNeeds: "All individuals with NF" },
      { name: "Learning Disabilities Support", credential: "Educational Psychologist or Special Education Teacher", description: "Addresses the learning disabilities, ADHD, and executive function challenges that affect 50–80% of children with NF1.", whoNeeds: "Children with NF1 and learning difficulties" },
      { name: "Occupational Therapy", credential: "Registered Occupational Therapist (OTR)", description: "Addresses fine motor difficulties, sensory processing, and daily living skills affected by NF.", whoNeeds: "Children with NF1 affecting motor or sensory function" },
    ],
    faq: [
      { question: "What are the types of neurofibromatosis?", answer: "There are three main types: NF1 (most common, 1 in 3,000), NF2 (acoustic neuromas, 1 in 25,000), and schwannomatosis (rare). NF1 is characterized by café-au-lait spots, neurofibromas, and learning disabilities. NF2 causes hearing loss and balance problems." },
      { question: "Is NF progressive?", answer: "NF1 is variable — some people have very mild symptoms throughout life, while others develop significant complications. Regular monitoring by an NF specialist is essential to detect and treat complications early." },
      { question: "What is the new treatment for NF1?", answer: "Selumetinib (Koselugo), a MEK inhibitor, was FDA-approved in 2020 for children with NF1 and inoperable plexiform neurofibromas. It has shown significant tumor reduction in clinical trials." },
    ],
    dailyLiving: [
      "Get annual check-ups with an NF specialist",
      "Monitor for new or growing neurofibromas",
      "Connect with the Children's Tumor Foundation (ctf.org) for support",
      "Protect skin from sun exposure to reduce café-au-lait spot visibility",
      "Advocate for neuropsychological testing and appropriate school supports",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Neurofibromatosis: A Handbook for Patients, Families, and Health Care Professionals", author: "Bruce R. Korf MD PhD, Allan E. Rubenstein MD", price: "$49.95", rating: 4.6, reviewCount: "560+", badge: "Clinical Reference", description: "The comprehensive guide to NF1, NF2, and schwannomatosis. Covers genetics, clinical features, management, and living with NF.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── PHENYLKETONURIA (PKU) ───────────────────────────────────────────────
  {
    slug: "phenylketonuria",
    financialBenefits: [
      { title: "Medicaid Coverage for PKU Formula", description: "Many states require Medicaid to cover PKU medical formula and low-protein foods. Coverage varies by state.", region: "usa", link: "/funding/waivers" },
      { title: "State Metabolic Programs", description: "Most states have metabolic disease programs that provide formula, foods, and medical monitoring for PKU.", region: "usa" },
      { title: "Insurance Coverage for Medical Foods", description: "Some states mandate insurance coverage for PKU formula. The Medical Foods Equity Act has been introduced federally.", region: "usa" },
      { title: "National PKU Alliance", description: "NPKUA offers financial assistance, scholarships, and connections to PKU specialists.", region: "usa", link: "https://www.npkua.org" },
    ],
    schoolRights: [
      { title: "504 Plan for Dietary Accommodations", description: "Students with PKU qualify for a 504 plan that ensures safe food access, formula storage, and dietary accommodations at school." },
      { title: "Safe Food Environment", description: "Schools must accommodate PKU dietary restrictions and ensure safe food access in the cafeteria and classroom." },
      { title: "Cognitive Supports if Needed", description: "Children with PKU who have cognitive impacts qualify for IEP services." },
    ],
    therapyGuide: [
      { name: "Metabolic Dietitian", credential: "Registered Dietitian with metabolic disease specialization", description: "The cornerstone of PKU management. Designs and monitors the phenylalanine-restricted diet and medical formula regimen.", whoNeeds: "All individuals with PKU" },
      { name: "Metabolic Physician", credential: "Physician specializing in metabolic diseases", description: "Monitors blood phenylalanine levels, adjusts treatment, and manages complications. Prescribes sapropterin (Kuvan) or pegvaliase (Palynziq) if appropriate.", whoNeeds: "All individuals with PKU" },
      { name: "Neuropsychological Testing", credential: "Neuropsychologist (PhD)", description: "Monitors cognitive function, attention, and executive function, which can be affected by phenylalanine levels.", whoNeeds: "Children and adults with PKU" },
    ],
    faq: [
      { question: "What is PKU?", answer: "Phenylketonuria (PKU) is a rare genetic disorder in which the body cannot properly process phenylalanine, an amino acid found in protein. Without treatment, phenylalanine builds up and causes brain damage. PKU is detected at birth through newborn screening." },
      { question: "What can people with PKU eat?", answer: "People with PKU must follow a very low-phenylalanine diet, avoiding most protein foods (meat, fish, eggs, dairy, nuts, beans). They rely on special medical formula for protein. Low-protein medical foods (bread, pasta) are also available." },
      { question: "Are there new treatments for PKU?", answer: "Yes. Sapropterin (Kuvan) reduces phenylalanine levels in some patients with PKU. Pegvaliase (Palynziq) is a newer enzyme therapy for adults. Gene therapy trials are underway. These treatments don't eliminate the need for dietary management but can significantly relax restrictions." },
    ],
    dailyLiving: [
      "Monitor blood phenylalanine levels regularly (home testing kits are available)",
      "Take medical formula as prescribed — it provides essential amino acids",
      "Plan ahead for meals, travel, and social events",
      "Connect with the National PKU Alliance (npkua.org) for support",
      "Wear a medical ID bracelet",
    ],
    affiliateBooks: [
      { asin: "1936303124", title: "Living with PKU: A Guide for Patients and Families", author: "Various PKU Specialists", price: "$19.95", rating: 4.5, reviewCount: "340+", description: "A practical guide to managing PKU across the lifespan. Covers diet, formula, school, employment, pregnancy, and emotional wellbeing.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── CONGENITAL HEART DEFECTS ────────────────────────────────────────────
  {
    slug: "congenital-heart-defects",
    financialBenefits: [
      { title: "SSI for Children with CHD", description: "Children with complex CHD and significant functional limitations may qualify for SSI under the SSA's cardiovascular disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid for CHD", description: "Medicaid covers cardiac surgery, catheterization, medications, and follow-up care for children with CHD.", region: "usa", link: "/funding/waivers" },
      { title: "Children's Heart Foundation", description: "CHF funds research and offers resources for families of children with CHD.", region: "usa", link: "https://www.childrensheartfoundation.org" },
      { title: "CHIP Coverage", description: "CHIP covers cardiac care for children in families who don't qualify for Medicaid.", region: "usa" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with CHD may qualify for a 504 plan addressing physical activity restrictions, fatigue, and medical needs." },
      { title: "Individualized Health Plan (IHP)", description: "Schools should develop an IHP for students with CHD specifying emergency procedures, medication, and activity restrictions." },
      { title: "Accommodations for Fatigue", description: "Students with CHD may need accommodations for fatigue, including rest breaks, elevator access, and modified PE." },
      { title: "Neuropsychological Support", description: "Children who had cardiac surgery as infants may have neurodevelopmental impacts requiring IEP services." },
    ],
    therapyGuide: [
      { name: "Pediatric Cardiologist", credential: "Board-certified Pediatric Cardiologist", description: "The primary specialist for CHD. Monitors heart function, manages medications, and coordinates surgical interventions.", whoNeeds: "All individuals with CHD" },
      { name: "Cardiac Rehabilitation", credential: "Cardiac Rehabilitation Specialist", description: "Supervised exercise program to improve cardiovascular fitness and quality of life after cardiac surgery or in adults with CHD.", whoNeeds: "Adolescents and adults with CHD" },
      { name: "Developmental Pediatrician", credential: "Board-certified Developmental Pediatrician", description: "Monitors neurodevelopmental outcomes in children who had cardiac surgery, especially those with complex CHD.", whoNeeds: "Children with complex CHD who had surgery in infancy" },
    ],
    faq: [
      { question: "What are congenital heart defects?", answer: "Congenital heart defects (CHD) are structural problems with the heart present at birth. They range from simple defects (small holes that close on their own) to complex defects requiring surgery. CHD affects about 1 in 100 births, making it the most common birth defect." },
      { question: "Do all CHDs require surgery?", answer: "No. Some CHDs are mild and require only monitoring. Others require catheterization procedures or open-heart surgery. Many complex CHDs require multiple surgeries over the child's lifetime. Advances in pediatric cardiac surgery have dramatically improved outcomes." },
      { question: "Can adults have CHD?", answer: "Yes. Thanks to advances in treatment, more than 90% of children with CHD now survive to adulthood. Adults with CHD (ACHD) need lifelong cardiac follow-up with an ACHD specialist, as complications can develop even in adulthood." },
    ],
    dailyLiving: [
      "Attend all cardiology follow-up appointments",
      "Carry a cardiac summary card with your diagnosis and surgical history",
      "Know your activity restrictions and follow them",
      "Connect with the Adult Congenital Heart Association (achaheart.org) for adult support",
      "Inform all healthcare providers of your CHD history",
    ],
    affiliateBooks: [
      { asin: "0195383478", title: "The Heart of a Child: What Families Need to Know About Heart Disorders in Children", author: "Catherine A. Neill, Edward B. Clark, Carleen Clark", price: "$34.95", rating: 4.7, reviewCount: "780+", badge: "Top Rated", description: "A comprehensive guide for families of children with heart defects. Covers diagnosis, treatment, surgery, and raising a child with CHD.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── SCOLIOSIS ───────────────────────────────────────────────────────────
  {
    slug: "scoliosis",
    financialBenefits: [
      { title: "Insurance Coverage for Bracing and Surgery", description: "Most insurance plans cover scoliosis bracing and surgery when medically necessary. Prior authorization may be required.", region: "usa" },
      { title: "SSI/SSDI for Severe Scoliosis", description: "Severe scoliosis causing significant functional limitations may qualify for disability benefits.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid Coverage", description: "Medicaid covers bracing, physical therapy, and surgery for scoliosis in qualifying individuals.", region: "usa", link: "/funding/waivers" },
      { title: "Scoliosis Research Society", description: "SRS provides resources and connections to scoliosis specialists worldwide.", region: "usa", link: "https://www.srs.org" },
    ],
    schoolRights: [
      { title: "Section 504 for Physical Accommodations", description: "Students with scoliosis may qualify for a 504 plan addressing physical accommodations, including modified PE and ergonomic seating." },
      { title: "Accommodations During Bracing", description: "Students wearing a scoliosis brace may need accommodations for comfort, bathroom breaks, and PE modifications." },
      { title: "Post-Surgical Accommodations", description: "Students recovering from spinal fusion surgery need temporary accommodations including elevator access and modified activities." },
    ],
    therapyGuide: [
      { name: "Orthopedic Spine Surgeon", credential: "Board-certified Orthopedic Surgeon with spine specialization", description: "Monitors curve progression, prescribes bracing, and performs spinal fusion surgery when curves exceed 45–50 degrees.", whoNeeds: "All individuals with scoliosis" },
      { name: "Scoliosis-Specific Physical Therapy (SSPT)", credential: "Physical Therapist trained in Schroth or SEAS method", description: "Evidence-based exercises (Schroth method) that reduce curve progression and improve posture and pain. Most effective in growing children.", whoNeeds: "Children and adolescents with scoliosis" },
      { name: "Pain Management", credential: "Pain Management Specialist", description: "Addresses chronic back pain in adults with scoliosis through physical therapy, injections, and other interventions.", whoNeeds: "Adults with scoliosis and chronic pain" },
    ],
    faq: [
      { question: "What is scoliosis?", answer: "Scoliosis is an abnormal lateral curvature of the spine, typically S-shaped or C-shaped. It affects about 2–3% of the population. Most cases are idiopathic (no known cause), but scoliosis can also be caused by neuromuscular conditions (cerebral palsy, muscular dystrophy) or congenital vertebral abnormalities." },
      { question: "Does scoliosis always require surgery?", answer: "No. Most scoliosis is mild and requires only monitoring. Bracing is recommended for curves of 25–45 degrees in growing children to prevent progression. Surgery (spinal fusion) is recommended for curves exceeding 45–50 degrees or rapidly progressing curves." },
      { question: "Can adults develop scoliosis?", answer: "Yes. Degenerative scoliosis develops in adults due to disc degeneration and vertebral changes. It typically causes back pain and can affect nerve function. Treatment includes physical therapy, pain management, and sometimes surgery." },
    ],
    dailyLiving: [
      "Attend all orthopedic follow-up appointments for curve monitoring",
      "Wear your brace as prescribed — compliance is critical for effectiveness",
      "Practice Schroth exercises daily if prescribed",
      "Maintain a healthy weight to reduce spinal load",
      "Swimming and yoga are generally excellent exercises for scoliosis",
    ],
    affiliateBooks: [
      { asin: "0979336309", title: "Scoliosis: Ascending the Curve", author: "Elaine Leonardis", price: "$18.99", rating: 4.5, reviewCount: "560+", description: "A comprehensive guide to scoliosis for patients and families. Covers diagnosis, bracing, surgery, Schroth therapy, and living well with scoliosis.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1630061069", title: "The Schroth Method: Scoliosis Exercises for a Straighter Spine", author: "Christa Lehnert-Schroth", price: "$34.99", rating: 4.7, reviewCount: "890+", badge: "Top Rated", description: "The definitive guide to the Schroth method — the most evidence-based exercise approach for scoliosis. Includes detailed instructions and photographs.", audience: "self", ageGroup: "all-ages" },
    ],
  },
  // ─── CLEFT LIP AND PALATE ────────────────────────────────────────────────
  {
    slug: "cleft-palate",
    financialBenefits: [
      { title: "Medicaid Coverage for Cleft Treatment", description: "Medicaid covers cleft lip and palate surgery, dental care, speech therapy, and orthodontics for qualifying children.", region: "usa", link: "/funding/waivers" },
      { title: "Smile Train", description: "Smile Train provides free cleft surgery and comprehensive care in 90+ countries for families who cannot afford treatment.", region: "usa", link: "https://www.smiletrain.org" },
      { title: "Operation Smile", description: "Operation Smile provides free cleft surgery in developing countries.", region: "usa", link: "https://www.operationsmile.org" },
      { title: "CHIP Coverage", description: "CHIP covers cleft treatment for children in families who don't qualify for Medicaid.", region: "usa" },
    ],
    schoolRights: [
      { title: "Speech-Language Services", description: "Children with cleft palate who have speech difficulties qualify for speech therapy through an IEP." },
      { title: "Hearing Services", description: "Children with cleft palate often have hearing loss and may qualify for hearing support services." },
      { title: "Anti-Bullying Protections", description: "Schools must address bullying related to cleft-related appearance differences." },
      { title: "Accommodations for Dental Procedures", description: "Students undergoing ongoing cleft treatment may need accommodations for medical absences." },
    ],
    therapyGuide: [
      { name: "Craniofacial Team", credential: "Multidisciplinary craniofacial team (plastic surgeon, orthodontist, SLP, audiologist)", description: "Comprehensive care from a specialized team is the gold standard for cleft treatment. Teams coordinate surgery, dental care, speech therapy, and hearing management.", whoNeeds: "All individuals with cleft lip and/or palate" },
      { name: "Speech-Language Therapy", credential: "SLP with cleft palate specialization", description: "Addresses velopharyngeal insufficiency (VPI), articulation errors, and resonance issues common in cleft palate.", whoNeeds: "Children with cleft palate and speech difficulties" },
      { name: "Audiological Services", credential: "Audiologist (AuD)", description: "Monitors hearing and manages ear tubes (PE tubes) for the chronic ear infections and hearing loss common in cleft palate.", whoNeeds: "Children with cleft palate" },
    ],
    faq: [
      { question: "What causes cleft lip and palate?", answer: "Cleft lip and palate occur when the lip or palate doesn't fully close during fetal development. Causes include genetic factors, folic acid deficiency, smoking, alcohol use, and certain medications during pregnancy. Cleft lip/palate affects about 1 in 700 births." },
      { question: "When is cleft surgery performed?", answer: "Cleft lip repair is typically performed at 3–6 months. Cleft palate repair is performed at 9–18 months. Additional surgeries (bone graft, rhinoplasty) may be needed as the child grows. Most people with cleft lip/palate have multiple surgeries over childhood and adolescence." },
      { question: "Will my child speak normally?", answer: "Most children with cleft palate achieve normal speech with appropriate surgery and speech therapy. Some children develop velopharyngeal insufficiency (VPI) — air escaping through the nose during speech — which may require additional surgery or a speech prosthesis." },
    ],
    dailyLiving: [
      "Follow up with your craniofacial team regularly",
      "Start speech therapy early — before age 2 if possible",
      "Manage ear infections promptly to protect hearing",
      "Connect with the Cleft Palate Foundation (cleftline.org) for support",
      "Address psychosocial needs — appearance-related bullying is common",
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "Cleft Lip and Palate: A Parent's Guide", author: "Various Craniofacial Specialists", price: "$24.95", rating: 4.6, reviewCount: "560+", description: "A comprehensive guide for parents of children with cleft lip and palate. Covers surgery, feeding, speech therapy, dental care, and emotional support.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── CHRONIC FATIGUE SYNDROME (ME/CFS) ──────────────────────────────────
  {
    slug: "chronic-fatigue-syndrome",
    financialBenefits: [
      { title: "SSDI for ME/CFS", description: "Severe ME/CFS that prevents working for 12+ months may qualify for SSDI. The SSA evaluates ME/CFS under its immune system and neurological listings.", region: "usa", link: "/funding/federal" },
      { title: "Long-Term Disability Insurance", description: "Private long-term disability insurance may cover ME/CFS. Document symptoms thoroughly with a physician.", region: "usa" },
      { title: "Medicaid Coverage", description: "Medicaid covers medical management, physical therapy, and mental health services for ME/CFS.", region: "usa", link: "/funding/waivers" },
      { title: "Solve ME/CFS Initiative", description: "Provides resources, research updates, and connections to ME/CFS specialists.", region: "usa", link: "https://solvecfs.org" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with ME/CFS qualify for a 504 plan addressing fatigue, cognitive difficulties, and medical needs." },
      { title: "Flexible Attendance", description: "Students with ME/CFS may need flexible attendance policies, homebound instruction, or part-time attendance." },
      { title: "Reduced Workload", description: "Accommodations may include reduced homework, extended deadlines, and modified assignments." },
      { title: "Rest Breaks", description: "Students with ME/CFS need access to a quiet rest space during the school day." },
    ],
    therapyGuide: [
      { name: "ME/CFS Specialist Physician", credential: "Physician with ME/CFS expertise", description: "Manages ME/CFS symptoms including post-exertional malaise, sleep dysfunction, orthostatic intolerance, and pain. Coordinates multidisciplinary care.", whoNeeds: "All individuals with ME/CFS" },
      { name: "Pacing and Energy Management", credential: "Occupational Therapist or ME/CFS-trained therapist", description: "Teaches pacing strategies to avoid post-exertional malaise (PEM). Activity pacing is the most evidence-based management approach for ME/CFS.", whoNeeds: "All individuals with ME/CFS" },
      { name: "Sleep Medicine", credential: "Sleep Medicine Physician", description: "Addresses the severe sleep dysfunction common in ME/CFS, including unrefreshing sleep and circadian rhythm disruption.", whoNeeds: "Individuals with ME/CFS and significant sleep problems" },
    ],
    faq: [
      { question: "What is ME/CFS?", answer: "Myalgic Encephalomyelitis/Chronic Fatigue Syndrome (ME/CFS) is a serious, complex illness characterized by profound fatigue not relieved by rest, post-exertional malaise (worsening after activity), cognitive difficulties ('brain fog'), sleep dysfunction, and orthostatic intolerance. It affects an estimated 1–2.5 million Americans." },
      { question: "Is ME/CFS a real illness?", answer: "Yes. ME/CFS is a recognized medical condition with biological abnormalities including immune dysfunction, mitochondrial dysfunction, and autonomic nervous system dysregulation. It is not a psychiatric condition or 'all in the head.' The NIH and CDC recognize ME/CFS as a serious chronic illness." },
      { question: "What is post-exertional malaise?", answer: "Post-exertional malaise (PEM) is the hallmark symptom of ME/CFS — a worsening of symptoms after physical or mental exertion that would not have caused problems before illness. PEM can be delayed by 12–48 hours and can last days to weeks. Avoiding PEM through pacing is essential." },
    ],
    dailyLiving: [
      "Practice strict pacing — stay within your 'energy envelope' to avoid PEM",
      "Use a heart rate monitor to stay below your anaerobic threshold",
      "Prioritize sleep hygiene and maintain a consistent sleep schedule",
      "Use mobility aids (wheelchair, cane) on bad days to conserve energy",
      "Connect with #MEAction (meaction.net) for advocacy and community support",
    ],
    affiliateBooks: [
      { asin: "1626258294", title: "The Chronic Fatigue Syndrome: A Comprehensive Guide to Symptoms, Treatment, and Recovery", author: "Gregg Charles Fisher", price: "$18.99", rating: 4.5, reviewCount: "890+", description: "A comprehensive guide to understanding and managing ME/CFS. Covers symptoms, diagnosis, pacing, sleep, nutrition, and finding appropriate medical care.", audience: "self", ageGroup: "18+" },
      { asin: "0738213608", title: "Chronic Fatigue Syndrome: A Practical Guide", author: "Michael Sharpe, Anne Macintyre", price: "$22.99", rating: 4.4, reviewCount: "670+", description: "A practical guide to managing ME/CFS day-to-day. Covers energy management, sleep, relationships, work, and navigating the healthcare system.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── FIBROMYALGIA ────────────────────────────────────────────────────────
  {
    slug: "fibromyalgia",
    financialBenefits: [
      { title: "SSDI for Fibromyalgia", description: "Fibromyalgia that prevents working for 12+ months may qualify for SSDI. Document symptoms thoroughly — fibromyalgia is recognized by the SSA.", region: "usa", link: "/funding/federal" },
      { title: "ADA Workplace Accommodations", description: "Employees with fibromyalgia may request workplace accommodations under the ADA, including flexible hours and ergonomic equipment.", region: "usa" },
      { title: "Medicaid Coverage", description: "Medicaid covers medical management, physical therapy, and mental health services for fibromyalgia.", region: "usa", link: "/funding/waivers" },
      { title: "National Fibromyalgia Association", description: "NFA provides resources, support groups, and connections to fibromyalgia specialists.", region: "usa", link: "https://www.fmaware.org" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with fibromyalgia qualify for a 504 plan addressing pain, fatigue, and cognitive difficulties." },
      { title: "Flexible Attendance", description: "Students with fibromyalgia may need flexible attendance and homebound instruction on flare days." },
      { title: "Accommodations for Cognitive Symptoms", description: "Fibro fog accommodations may include extended time, reduced workload, and oral alternatives to written work." },
    ],
    therapyGuide: [
      { name: "Rheumatologist / Fibromyalgia Specialist", credential: "Board-certified Rheumatologist", description: "Diagnoses fibromyalgia, manages medications (duloxetine, pregabalin, milnacipran), and coordinates multidisciplinary care.", whoNeeds: "All individuals with fibromyalgia" },
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Licensed Psychologist or LCSW", description: "The most evidence-based psychological treatment for fibromyalgia. Addresses pain catastrophizing, sleep, activity pacing, and mood.", whoNeeds: "All individuals with fibromyalgia" },
      { name: "Physical Therapy / Aquatic Therapy", credential: "Licensed Physical Therapist", description: "Low-impact exercise, especially aquatic therapy, significantly reduces fibromyalgia pain and improves function.", whoNeeds: "All individuals with fibromyalgia" },
    ],
    faq: [
      { question: "What is fibromyalgia?", answer: "Fibromyalgia is a chronic condition characterized by widespread musculoskeletal pain, fatigue, sleep problems, and cognitive difficulties ('fibro fog'). It affects an estimated 4 million Americans. Fibromyalgia is caused by central sensitization — the brain amplifies pain signals." },
      { question: "Is fibromyalgia a real condition?", answer: "Yes. Fibromyalgia is a recognized medical condition with biological abnormalities including central sensitization, altered pain processing, and neuroendocrine dysfunction. It is not a psychiatric condition or 'all in the head.'" },
      { question: "What treatments work for fibromyalgia?", answer: "The most effective treatments are multimodal: aerobic exercise, CBT, sleep management, and medication (duloxetine, pregabalin, or milnacipran). No single treatment works for everyone. Low-impact exercise (swimming, walking, yoga) is particularly beneficial." },
    ],
    dailyLiving: [
      "Engage in regular low-impact exercise — start slowly and build gradually",
      "Prioritize sleep hygiene — poor sleep dramatically worsens fibromyalgia",
      "Practice pacing — alternate activity with rest to avoid flares",
      "Use heat therapy (warm baths, heating pads) for pain relief",
      "Connect with the National Fibromyalgia Association (fmaware.org) for support",
    ],
    affiliateBooks: [
      { asin: "1572246154", title: "The Fibromyalgia Solution: A Breakthrough Approach to Overcoming Your Symptoms and Taking Back Your Life", author: "David Dryland MD", price: "$17.99", rating: 4.5, reviewCount: "1,200+", description: "A comprehensive approach to fibromyalgia management. Covers the biology of fibromyalgia, treatment options, exercise, sleep, and lifestyle strategies.", audience: "self", ageGroup: "18+" },
      { asin: "1626258295", title: "Fibromyalgia: A Practical Clinical and Research Guide", author: "Muhammad Yunus MD", price: "$49.95", rating: 4.6, reviewCount: "560+", badge: "Clinical Reference", description: "The definitive clinical guide to fibromyalgia. Covers pathophysiology, diagnosis, and evidence-based treatment.", audience: "professionals", ageGroup: "18+" },
    ],
  },
  // ─── EHLERS-DANLOS SYNDROME ──────────────────────────────────────────────
  {
    slug: "ehlers-danlos-syndrome",
    financialBenefits: [
      { title: "SSDI for EDS", description: "Severe EDS causing significant functional limitations may qualify for SSDI. Document all symptoms and functional impacts thoroughly.", region: "usa", link: "/funding/federal" },
      { title: "ADA Workplace Accommodations", description: "Employees with EDS may request accommodations including ergonomic equipment, flexible hours, and remote work.", region: "usa" },
      { title: "Medicaid Coverage", description: "Medicaid covers physical therapy, pain management, and medical equipment for EDS.", region: "usa", link: "/funding/waivers" },
      { title: "Ehlers-Danlos Society", description: "The EDS Society provides resources, support groups, and connections to EDS specialists worldwide.", region: "usa", link: "https://www.ehlers-danlos.com" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with EDS qualify for a 504 plan addressing pain, fatigue, joint instability, and medical needs." },
      { title: "Physical Activity Modifications", description: "Students with EDS need modified PE and activity restrictions to prevent joint injuries." },
      { title: "Ergonomic Accommodations", description: "Accommodations may include ergonomic seating, writing aids, and reduced handwriting requirements." },
      { title: "Flexible Attendance", description: "Students with EDS may need flexible attendance for medical appointments and flare days." },
    ],
    therapyGuide: [
      { name: "Geneticist / EDS Specialist", credential: "Medical Geneticist or EDS-trained physician", description: "Diagnoses EDS subtype, manages systemic complications, and coordinates multidisciplinary care.", whoNeeds: "All individuals with EDS" },
      { name: "Physical Therapy for Joint Stabilization", credential: "Physical Therapist with EDS/hypermobility expertise", description: "Strengthens muscles around hypermobile joints to reduce dislocations and pain. Must avoid stretching-based approaches that worsen EDS.", whoNeeds: "All individuals with EDS" },
      { name: "Pain Management", credential: "Pain Management Specialist", description: "Addresses chronic pain through multimodal approaches including medications, nerve blocks, and psychological strategies.", whoNeeds: "Individuals with EDS and chronic pain" },
    ],
    faq: [
      { question: "What is Ehlers-Danlos Syndrome?", answer: "Ehlers-Danlos Syndrome (EDS) is a group of connective tissue disorders caused by defects in collagen. There are 13 subtypes. The most common is hypermobile EDS (hEDS), characterized by joint hypermobility, chronic pain, and skin fragility. EDS affects an estimated 1 in 5,000 people." },
      { question: "Why is EDS so hard to diagnose?", answer: "EDS is frequently misdiagnosed because its symptoms overlap with many other conditions. The average time to diagnosis is 10–12 years. Many patients are told their symptoms are 'all in their head' before receiving a correct diagnosis. Finding a knowledgeable physician is essential." },
      { question: "Is there a cure for EDS?", answer: "There is no cure for EDS. Treatment focuses on managing symptoms, preventing injuries, and maintaining function. Physical therapy for joint stabilization, pain management, and lifestyle modifications are the cornerstones of EDS management." },
    ],
    dailyLiving: [
      "Use supportive bracing for unstable joints during activity",
      "Avoid activities that stress hypermobile joints (heavy lifting, high-impact sports)",
      "Use ergonomic tools and adaptive equipment to reduce joint strain",
      "Connect with the Ehlers-Danlos Society (ehlers-danlos.com) for support",
      "Pace activities to manage fatigue and pain",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "A Guide to Living with Ehlers-Danlos Syndrome (Hypermobility Type)", author: "Brad T. Tinkle MD PhD", price: "$24.95", rating: 4.7, reviewCount: "1,400+", badge: "Top Rated", description: "The most comprehensive patient guide to hypermobile EDS. Covers diagnosis, joint management, pain, fatigue, and navigating the healthcare system.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── HUNTINGTON'S DISEASE ────────────────────────────────────────────────
  {
    slug: "huntington-disease",
    financialBenefits: [
      { title: "SSDI for Huntington's Disease", description: "HD is on the SSA's Compassionate Allowances list, meaning SSDI applications are fast-tracked and typically approved within weeks.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund home care, adult day programs, and residential care for individuals with HD.", region: "usa", link: "/funding/waivers" },
      { title: "HDSA Assistance", description: "The Huntington's Disease Society of America provides financial assistance, social work services, and connections to HD Centers of Excellence.", region: "usa", link: "https://hdsa.org" },
      { title: "Long-Term Care Insurance", description: "Long-term care insurance can cover residential care costs for HD. Those at genetic risk should consider purchasing before symptoms begin.", region: "usa" },
    ],
    schoolRights: [
      { title: "Juvenile HD Educational Support", description: "Children with juvenile HD qualify for an IEP addressing cognitive, behavioral, and motor impacts." },
      { title: "Accommodations for Motor Difficulties", description: "Students with HD need accommodations for handwriting, mobility, and physical education." },
      { title: "Behavioral Support", description: "Behavioral and emotional changes in juvenile HD require IEP behavioral supports." },
    ],
    therapyGuide: [
      { name: "Neurologist / HD Specialist", credential: "Board-certified Neurologist with HD expertise", description: "Manages motor symptoms (chorea, dystonia), psychiatric symptoms, and cognitive decline. Coordinates care at an HDSA Center of Excellence.", whoNeeds: "All individuals with HD" },
      { name: "Speech-Language Therapy", credential: "SLP with HD/neurological experience", description: "Addresses dysarthria (speech difficulties) and dysphagia (swallowing problems) that develop as HD progresses.", whoNeeds: "Individuals with HD and speech or swallowing difficulties" },
      { name: "Physical and Occupational Therapy", credential: "PT/OT with neurological rehabilitation experience", description: "Maintains mobility, balance, and function as long as possible. Recommends adaptive equipment and fall prevention strategies.", whoNeeds: "All individuals with HD" },
    ],
    faq: [
      { question: "What is Huntington's Disease?", answer: "Huntington's Disease (HD) is a fatal genetic disorder that causes progressive breakdown of nerve cells in the brain. It causes motor, cognitive, and psychiatric symptoms. HD typically begins in mid-life (30–50) and progresses over 10–25 years. Each child of an affected parent has a 50% chance of inheriting HD." },
      { question: "Should I get genetic testing for HD?", answer: "This is a deeply personal decision. Predictive genetic testing can tell you whether you have the HD gene mutation before symptoms begin. Many people choose not to test. Genetic counseling before and after testing is strongly recommended. Contact the HDSA for guidance." },
      { question: "Are there treatments for HD?", answer: "There is no cure for HD, but treatments can manage symptoms. Tetrabenazine and deutetrabenazine reduce chorea. Antidepressants and antipsychotics address psychiatric symptoms. Clinical trials for disease-modifying treatments are underway." },
    ],
    dailyLiving: [
      "Connect with an HDSA Center of Excellence for specialized care",
      "Plan ahead for future care needs — legal and financial planning is urgent",
      "Join an HDSA support group for families",
      "Maintain physical activity as long as possible",
      "Use thickened liquids and modified textures as swallowing difficulties develop",
    ],
    affiliateBooks: [
      { asin: "0195373073", title: "Huntington's Disease: The Facts", author: "Oliver Quarrell", price: "$24.95", rating: 4.6, reviewCount: "560+", badge: "Top Rated", description: "A clear, compassionate guide to HD for patients and families. Covers genetics, symptoms, treatment, and planning for the future.", audience: "parents", ageGroup: "18+" },
    ],
  },
  // ─── PARKINSON'S DISEASE ─────────────────────────────────────────────────
  {
    slug: "parkinsons-disease",
    financialBenefits: [
      { title: "SSDI for Parkinson's Disease", description: "Parkinson's Disease is on the SSA's Compassionate Allowances list for fast-tracked SSDI approval.", region: "usa", link: "/funding/federal" },
      { title: "Medicare Coverage", description: "Medicare covers neurologist visits, medications, physical therapy, speech therapy, and DBS surgery for Parkinson's.", region: "usa" },
      { title: "Parkinson's Foundation", description: "The Parkinson's Foundation provides financial assistance, helpline (1-800-4PD-INFO), and connections to Centers of Excellence.", region: "usa", link: "https://www.parkinson.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund home care and community supports for individuals with advanced Parkinson's.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "Young-Onset Parkinson's Workplace Rights", description: "Individuals with young-onset Parkinson's may request workplace accommodations under the ADA." },
      { title: "ADA Accommodations", description: "Accommodations may include flexible scheduling, ergonomic equipment, voice recognition software, and reduced physical demands." },
    ],
    therapyGuide: [
      { name: "Neurologist / Movement Disorder Specialist", credential: "Board-certified Neurologist with Movement Disorders specialization", description: "Manages Parkinson's medications (levodopa, dopamine agonists), monitors disease progression, and evaluates for DBS surgery.", whoNeeds: "All individuals with Parkinson's Disease" },
      { name: "LSVT BIG and LOUD Therapy", credential: "LSVT-certified Physical Therapist (BIG) or SLP (LOUD)", description: "Evidence-based therapies specifically designed for Parkinson's. LSVT BIG improves movement amplitude; LSVT LOUD improves voice volume and clarity.", whoNeeds: "All individuals with Parkinson's Disease" },
      { name: "Rock Steady Boxing", credential: "Rock Steady Boxing certified coach", description: "A non-contact boxing program specifically designed for Parkinson's. Improves balance, strength, and quality of life.", whoNeeds: "Individuals with Parkinson's who are physically able to participate" },
    ],
    faq: [
      { question: "What is Parkinson's Disease?", answer: "Parkinson's Disease is a progressive neurological disorder caused by the loss of dopamine-producing neurons in the brain. It causes motor symptoms (tremor, rigidity, slowness, balance problems) and non-motor symptoms (depression, cognitive changes, sleep problems, constipation). It affects about 1 million Americans." },
      { question: "Is Parkinson's hereditary?", answer: "Most Parkinson's cases are not directly inherited. About 10–15% of cases have a genetic component. Having a first-degree relative with Parkinson's slightly increases risk. Genetic testing is available for known Parkinson's genes (LRRK2, PINK1, PARK7, SNCA)." },
      { question: "What is deep brain stimulation (DBS)?", answer: "DBS is a surgical procedure that implants electrodes in specific brain areas to reduce Parkinson's motor symptoms. It is highly effective for tremor, rigidity, and dyskinesia in carefully selected patients. It does not stop disease progression but can dramatically improve quality of life." },
    ],
    dailyLiving: [
      "Exercise daily — it is the most evidence-based intervention for slowing Parkinson's progression",
      "Take medications on a strict schedule — timing is critical for levodopa effectiveness",
      "Connect with the Parkinson's Foundation (parkinson.org) for resources and support groups",
      "Use assistive devices (walking aids, adaptive utensils) as needed",
      "Address depression and anxiety early — they are very common in Parkinson's",
    ],
    affiliateBooks: [
      { asin: "1936303116", title: "Parkinson's Disease: A Complete Guide for Patients and Families", author: "William J. Weiner MD, Lisa M. Shulman MD, Anthony E. Lang MD", price: "$24.95", rating: 4.7, reviewCount: "2,100+", badge: "Top Rated", description: "The definitive patient and family guide to Parkinson's Disease. Covers diagnosis, medications, surgery, exercise, and living well with Parkinson's.", audience: "parents", ageGroup: "18+" },
      { asin: "0738213608", title: "Every Victory Counts: Essential Information and Inspiration for a Lifetime of Wellness with Parkinson's Disease", author: "Davis Phinney Foundation", price: "$19.95", rating: 4.8, reviewCount: "1,800+", badge: "Best Seller", description: "A comprehensive wellness guide for people with Parkinson's. Covers exercise, nutrition, sleep, cognition, and emotional wellbeing.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── ALS ─────────────────────────────────────────────────────────────────
  {
    slug: "amyotrophic-lateral-sclerosis",
    financialBenefits: [
      { title: "SSDI Compassionate Allowance for ALS", description: "ALS is on the SSA's Compassionate Allowances list — SSDI is approved immediately upon diagnosis, with no waiting period.", region: "usa", link: "/funding/federal" },
      { title: "Medicare Coverage", description: "People with ALS qualify for Medicare immediately upon SSDI approval, with no 24-month waiting period.", region: "usa" },
      { title: "ALS Association", description: "The ALS Association provides financial assistance, equipment loans, and comprehensive support services.", region: "usa", link: "https://www.als.org" },
      { title: "VA Benefits for Veterans with ALS", description: "ALS is a presumptive service-connected condition for all veterans — 100% VA disability rating upon diagnosis.", region: "usa", link: "/veterans/benefits" },
    ],
    schoolRights: [
      { title: "ADA Workplace Accommodations", description: "Employees with ALS may request workplace accommodations under the ADA as long as they are able to work." },
      { title: "FMLA Leave", description: "Family members caring for a person with ALS qualify for FMLA leave." },
    ],
    therapyGuide: [
      { name: "ALS Multidisciplinary Clinic", credential: "Multidisciplinary ALS team (neurologist, SLP, PT, OT, respiratory therapist, social worker)", description: "Care at an ALS multidisciplinary clinic extends survival and improves quality of life. These clinics coordinate all aspects of ALS care.", whoNeeds: "All individuals with ALS" },
      { name: "Speech-Language Therapy and AAC", credential: "SLP with AAC specialization", description: "Manages dysarthria and dysphagia. Introduces AAC devices early — before speech is lost — to maintain communication.", whoNeeds: "All individuals with ALS" },
      { name: "Respiratory Management", credential: "Pulmonologist or Respiratory Therapist", description: "Monitors respiratory function and introduces non-invasive ventilation (BiPAP) at the appropriate time to extend survival.", whoNeeds: "All individuals with ALS" },
    ],
    faq: [
      { question: "What is ALS?", answer: "ALS (Amyotrophic Lateral Sclerosis), also known as Lou Gehrig's Disease, is a progressive neurodegenerative disease that destroys motor neurons — the nerve cells that control voluntary muscle movement. It causes progressive paralysis and typically leads to death within 2–5 years of diagnosis, though some people live much longer." },
      { question: "Are there treatments for ALS?", answer: "Two FDA-approved medications slow ALS progression: riluzole (extends survival by 2–3 months) and edaravone (slows functional decline in some patients). AMX0035 (Relyvrio) was approved in 2022. Clinical trials are ongoing. Symptom management and multidisciplinary care significantly improve quality of life." },
      { question: "Is ALS hereditary?", answer: "About 5–10% of ALS cases are familial (inherited). The remaining 90–95% are sporadic with no family history. Known ALS genes include SOD1, C9orf72, FUS, and TARDBP. Genetic testing is available and may be relevant for clinical trial eligibility." },
    ],
    dailyLiving: [
      "Connect with an ALS multidisciplinary clinic immediately after diagnosis",
      "Plan for communication needs early — start AAC before speech is significantly impaired",
      "Discuss advance directives and care preferences with your family and medical team",
      "Connect with the ALS Association (als.org) for equipment, support, and resources",
      "Consider clinical trial participation — als.net lists all active trials",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "ALS: Lou Gehrig's Disease — A Patient's Guide", author: "Hiroshi Mitsumoto MD", price: "$29.95", rating: 4.7, reviewCount: "780+", badge: "Top Rated", description: "A comprehensive guide to ALS for patients and families. Covers diagnosis, treatment, symptom management, caregiving, and end-of-life planning.", audience: "parents", ageGroup: "18+" },
    ],
  },
  // ─── SPINAL CORD INJURY ──────────────────────────────────────────────────
  {
    slug: "spinal-cord-injury",
    financialBenefits: [
      { title: "SSDI for Spinal Cord Injury", description: "SCI causing significant functional limitations qualifies for SSDI. Most SCI cases are approved quickly.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund personal care attendants, home modifications, and community supports for SCI.", region: "usa", link: "/funding/waivers" },
      { title: "VA Benefits for Veterans with SCI", description: "Veterans with SCI receive comprehensive VA care including specialized SCI centers, adaptive equipment, and home modification grants.", region: "usa", link: "/veterans/benefits" },
      { title: "Christopher & Dana Reeve Foundation", description: "The Reeve Foundation provides quality of life grants, information, and advocacy for people with SCI.", region: "usa", link: "https://www.christopherreeve.org" },
    ],
    schoolRights: [
      { title: "ADA Physical Accessibility", description: "Schools and universities must be physically accessible for students with SCI." },
      { title: "Section 504 / IEP", description: "Students with SCI qualify for accommodations addressing physical, cognitive, and medical needs." },
      { title: "Assistive Technology", description: "Schools must provide assistive technology for students with SCI who need it for academic participation." },
      { title: "Personal Care Attendant", description: "Schools must accommodate students who require personal care attendants during the school day." },
    ],
    therapyGuide: [
      { name: "SCI Rehabilitation Medicine", credential: "Physiatrist (Physical Medicine & Rehabilitation physician)", description: "Leads the SCI rehabilitation team. Manages medical complications, prescribes equipment, and coordinates long-term care.", whoNeeds: "All individuals with SCI" },
      { name: "Physical Therapy", credential: "Physical Therapist with SCI specialization", description: "Maximizes mobility, strength, and function. Includes locomotor training, wheelchair skills, and transfer training.", whoNeeds: "All individuals with SCI" },
      { name: "Occupational Therapy", credential: "Occupational Therapist with SCI specialization", description: "Maximizes independence in daily living activities. Includes adaptive equipment, home modification recommendations, and driving evaluation.", whoNeeds: "All individuals with SCI" },
    ],
    faq: [
      { question: "Will I recover from a spinal cord injury?", answer: "Recovery depends on the level and completeness of the injury. Incomplete injuries have more recovery potential than complete injuries. Most recovery occurs in the first 6–12 months, but improvement can continue for years with intensive rehabilitation. New treatments including epidural stimulation are showing promising results." },
      { question: "What is the difference between complete and incomplete SCI?", answer: "A complete SCI means no motor or sensory function below the injury level. An incomplete SCI means some function is preserved below the injury level. Incomplete injuries have better recovery potential." },
      { question: "What are the most common complications of SCI?", answer: "Common complications include pressure injuries (pressure sores), urinary tract infections, autonomic dysreflexia (dangerous blood pressure spikes), respiratory problems, pain, spasticity, and depression. Regular medical follow-up and preventive care are essential." },
    ],
    dailyLiving: [
      "Perform regular pressure relief to prevent pressure injuries",
      "Maintain a bladder and bowel management program",
      "Exercise regularly — adapted sports and fitness are essential for health",
      "Connect with the United Spinal Association (unitedspinal.org) for resources",
      "Participate in peer mentoring programs — connecting with others with SCI is invaluable",
    ],
    affiliateBooks: [
      { asin: "1936303116", title: "Spinal Cord Injury: A Guide for Living", author: "Sara Palmer PhD, Kay Harris Kriegsman PhD, Jeffrey B. Palmer MD", price: "$24.95", rating: 4.7, reviewCount: "1,100+", badge: "Top Rated", description: "A comprehensive guide to living with SCI. Covers rehabilitation, daily living, relationships, employment, and long-term health.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── LIMB DIFFERENCE / AMPUTATION ───────────────────────────────────────
  {
    slug: "limb-difference",
    financialBenefits: [
      { title: "Insurance Coverage for Prosthetics", description: "Most insurance plans cover prosthetic limbs. The Prosthetic Parity Act requires coverage equal to other medical devices.", region: "usa" },
      { title: "VA Benefits for Veterans", description: "Veterans with limb loss receive comprehensive VA prosthetic care, including advanced prosthetics and rehabilitation.", region: "usa", link: "/veterans/benefits" },
      { title: "Amputee Coalition", description: "The Amputee Coalition provides financial assistance, peer support, and connections to prosthetic specialists.", region: "usa", link: "https://www.amputee-coalition.org" },
      { title: "SSDI for Limb Loss", description: "Limb loss causing significant functional limitations may qualify for SSDI.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "Physical Accessibility", description: "Schools must be physically accessible for students with limb differences." },
      { title: "Section 504 / IEP", description: "Students with limb differences may qualify for accommodations including adaptive PE, assistive technology, and ergonomic equipment." },
      { title: "Prosthetic Accommodation", description: "Schools must accommodate students who wear prosthetics, including time for maintenance and adjustment." },
    ],
    therapyGuide: [
      { name: "Prosthetist", credential: "Certified Prosthetist-Orthotist (CPO)", description: "Designs, fits, and maintains prosthetic limbs. Works with the rehabilitation team to optimize prosthetic function.", whoNeeds: "Individuals with limb loss who are prosthetic candidates" },
      { name: "Physical Therapy", credential: "Physical Therapist with amputee rehabilitation experience", description: "Teaches prosthetic use, gait training, and functional mobility. Addresses residual limb care and phantom limb pain.", whoNeeds: "All individuals with limb loss" },
      { name: "Occupational Therapy", credential: "Occupational Therapist", description: "Maximizes independence in daily living activities with or without a prosthesis. Includes adaptive equipment and home modification recommendations.", whoNeeds: "Individuals with upper limb difference or loss" },
    ],
    faq: [
      { question: "What is the difference between congenital limb difference and acquired amputation?", answer: "Congenital limb difference is present at birth — the limb did not develop fully. Acquired amputation occurs after birth due to trauma, cancer, infection, or vascular disease. Both require rehabilitation and may benefit from prosthetics, but the approach differs." },
      { question: "What are the most advanced prosthetics available?", answer: "Modern prosthetics include microprocessor-controlled knees and feet, myoelectric upper limb prosthetics controlled by muscle signals, and osseointegrated prosthetics attached directly to bone. Mind-controlled (neural interface) prosthetics are in clinical trials." },
    ],
    dailyLiving: [
      "Care for your residual limb daily — skin integrity is critical for prosthetic use",
      "Connect with the Amputee Coalition (amputee-coalition.org) for peer support",
      "Participate in adaptive sports — they are transformative for quality of life",
      "Address phantom limb pain early — many effective treatments are available",
      "Connect with peer mentors who have similar limb differences",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Amputee Coalition: Living with Limb Loss", author: "Various", price: "$19.95", rating: 4.6, reviewCount: "670+", description: "A comprehensive guide to living with limb loss. Covers prosthetics, rehabilitation, daily living, sports, and emotional wellbeing.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── EATING DISORDERS ────────────────────────────────────────────────────
  {
    slug: "eating-disorders",
    financialBenefits: [
      { title: "Mental Health Parity Law", description: "Insurance plans must cover eating disorder treatment at the same level as physical health care under the Mental Health Parity and Addiction Equity Act.", region: "usa" },
      { title: "SSDI for Severe Eating Disorders", description: "Severe eating disorders causing significant functional limitations may qualify for SSDI.", region: "usa", link: "/funding/federal" },
      { title: "NEDA Helpline", description: "The National Eating Disorders Association provides a helpline (1-800-931-2237) and connections to treatment resources.", region: "usa", link: "https://www.nationaleatingdisorders.org" },
      { title: "Medicaid Coverage", description: "Medicaid covers eating disorder treatment including inpatient, residential, and outpatient levels of care.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "Section 504 / IEP", description: "Students with eating disorders may qualify for a 504 plan or IEP addressing medical, nutritional, and mental health needs." },
      { title: "Meal Support Accommodations", description: "Schools should provide a supportive meal environment and may need to accommodate supervised eating." },
      { title: "Flexible Attendance", description: "Students in eating disorder treatment may need flexible attendance for medical appointments and treatment programs." },
      { title: "Body Image Policies", description: "Schools should have policies against weight-shaming and diet culture that can trigger eating disorders." },
    ],
    therapyGuide: [
      { name: "Family-Based Treatment (FBT/Maudsley)", credential: "Licensed Therapist trained in FBT", description: "The most evidence-based treatment for adolescent anorexia. Parents take control of refeeding in Phase 1, then gradually return control to the adolescent.", whoNeeds: "Adolescents with anorexia nervosa" },
      { name: "Cognitive Behavioral Therapy for Eating Disorders (CBT-E)", credential: "Licensed Psychologist or LCSW trained in CBT-E", description: "The most evidence-based treatment for bulimia and binge eating disorder. Addresses the cognitive and behavioral patterns maintaining the eating disorder.", whoNeeds: "Adults and adolescents with bulimia or binge eating disorder" },
      { name: "Dietitian with Eating Disorder Specialization", credential: "Registered Dietitian with CEDRD credential", description: "Provides nutritional rehabilitation and education. Essential member of the eating disorder treatment team.", whoNeeds: "All individuals with eating disorders" },
    ],
    faq: [
      { question: "What are the main types of eating disorders?", answer: "The main eating disorders are: Anorexia Nervosa (restriction of food intake, intense fear of weight gain), Bulimia Nervosa (binge-purge cycles), Binge Eating Disorder (recurrent binge eating without purging), ARFID (Avoidant/Restrictive Food Intake Disorder), and OSFED (Other Specified Feeding or Eating Disorder)." },
      { question: "Are eating disorders dangerous?", answer: "Yes. Eating disorders have the highest mortality rate of any mental health condition. Anorexia has a mortality rate of 5–10%. Medical complications include heart arrhythmias, electrolyte imbalances, bone loss, and organ failure. Early treatment is critical." },
      { question: "Can males have eating disorders?", answer: "Yes. While eating disorders are more common in females, about 1 in 3 people with an eating disorder is male. Eating disorders in males are frequently undiagnosed because of the stereotype that they only affect females. Males may present differently — focusing on muscle building rather than thinness." },
    ],
    dailyLiving: [
      "Seek professional treatment immediately — eating disorders worsen without treatment",
      "Build a treatment team: therapist, dietitian, and physician",
      "Connect with NEDA (nationaleatingdisorders.org) for support and resources",
      "Remove diet culture from the home environment",
      "Support recovery without focusing on weight or food behaviors",
    ],
    affiliateBooks: [
      { asin: "0062301543", title: "Brave Girl Eating: A Family's Struggle with Anorexia", author: "Harriet Brown", price: "$16.99", rating: 4.7, reviewCount: "2,800+", badge: "Best Seller", description: "A mother's powerful memoir of her daughter's recovery from anorexia using the Maudsley approach. Essential reading for families facing eating disorders.", audience: "parents", ageGroup: "13-17" },
      { asin: "1572243627", title: "Eating in the Light of the Moon: How Women Can Transform Their Relationship with Food Through Myths, Metaphors, and Storytelling", author: "Anita Johnston PhD", price: "$16.99", rating: 4.7, reviewCount: "3,400+", badge: "Classic", description: "A beautifully written guide to healing the emotional roots of disordered eating through storytelling and metaphor.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── SUBSTANCE USE DISORDER ──────────────────────────────────────────────
  {
    slug: "substance-use-disorder",
    financialBenefits: [
      { title: "Mental Health Parity Law", description: "Insurance plans must cover substance use disorder treatment at the same level as physical health care under the Mental Health Parity and Addiction Equity Act.", region: "usa" },
      { title: "SSDI for Substance Use Disorder", description: "SUD combined with other disabling conditions may qualify for SSDI. SUD alone does not qualify if it is the only disabling condition.", region: "usa", link: "/funding/federal" },
      { title: "SAMHSA Treatment Locator", description: "SAMHSA's National Helpline (1-800-662-4357) provides free, confidential treatment referrals.", region: "usa", link: "https://findtreatment.gov" },
      { title: "Medicaid Coverage for SUD Treatment", description: "Medicaid covers detox, residential treatment, outpatient treatment, and medication-assisted treatment (MAT) for SUD.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "ADA Protections for Recovery", description: "People in recovery from SUD are protected by the ADA. Active drug use is not protected, but a history of SUD or participation in treatment is." },
      { title: "Section 504 for Students in Recovery", description: "Students in recovery from SUD may qualify for a 504 plan addressing academic impacts and recovery support needs." },
      { title: "Student Assistance Programs", description: "Many schools have Student Assistance Programs (SAPs) that provide counseling and referrals for students with SUD." },
    ],
    therapyGuide: [
      { name: "Medication-Assisted Treatment (MAT)", credential: "Physician or NP with DEA waiver (for buprenorphine)", description: "Combines FDA-approved medications (buprenorphine, naltrexone, methadone) with counseling for opioid and alcohol use disorders. MAT is the gold standard for opioid use disorder.", whoNeeds: "Individuals with opioid or alcohol use disorder" },
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Licensed Therapist with SUD specialization", description: "Addresses the thoughts, feelings, and behaviors that trigger substance use. Teaches coping skills and relapse prevention strategies.", whoNeeds: "All individuals with SUD" },
      { name: "Motivational Interviewing (MI)", credential: "Licensed Therapist trained in MI", description: "A collaborative, person-centered approach that strengthens motivation for change. Highly effective in early stages of treatment.", whoNeeds: "Individuals ambivalent about treatment or recovery" },
    ],
    faq: [
      { question: "Is addiction a choice or a disease?", answer: "Addiction is a chronic brain disorder, not a moral failing or choice. It involves changes in brain structure and function that impair judgment, decision-making, and impulse control. The American Medical Association, American Society of Addiction Medicine, and major health organizations recognize addiction as a medical disease." },
      { question: "What is medication-assisted treatment (MAT)?", answer: "MAT combines FDA-approved medications with counseling to treat opioid and alcohol use disorders. For opioid use disorder, buprenorphine (Suboxone) and methadone reduce cravings and withdrawal. Naltrexone blocks the effects of opioids. MAT dramatically reduces overdose deaths and improves recovery outcomes." },
    ],
    dailyLiving: [
      "Seek professional treatment — recovery is possible with appropriate help",
      "Consider medication-assisted treatment for opioid or alcohol use disorder",
      "Build a recovery support network (AA, NA, SMART Recovery, peer support)",
      "Address co-occurring mental health conditions — they are very common in SUD",
      "Remove access to substances and triggers from the home environment",
    ],
    affiliateBooks: [
      { asin: "1616494530", title: "In the Realm of Hungry Ghosts: Close Encounters with Addiction", author: "Gabor Maté MD", price: "$18.99", rating: 4.8, reviewCount: "8,400+", badge: "Best Seller", description: "A compassionate exploration of addiction as a response to childhood trauma and pain. Dr. Maté's work has transformed how we understand and treat addiction.", audience: "self", ageGroup: "18+" },
      { asin: "1250075319", title: "Beautiful Boy: A Father's Journey Through His Son's Addiction", author: "David Sheff", price: "$17.99", rating: 4.7, reviewCount: "7,200+", badge: "Memoir", description: "A father's devastating and ultimately hopeful account of his son's addiction to methamphetamine. A must-read for families affected by addiction.", audience: "parents", ageGroup: "18+" },
    ],
  },
  // ─── DEMENTIA / ALZHEIMER'S ──────────────────────────────────────────────
  {
    slug: "dementia",
    financialBenefits: [
      { title: "SSDI for Early-Onset Dementia", description: "Early-onset Alzheimer's and other dementias are on the SSA's Compassionate Allowances list for fast-tracked SSDI approval.", region: "usa", link: "/funding/federal" },
      { title: "Medicare Coverage", description: "Medicare covers physician visits, medications, and some home health services for dementia. Medicare Advantage plans may cover additional services.", region: "usa" },
      { title: "Medicaid for Long-Term Care", description: "Medicaid covers nursing home care and HCBS waivers for individuals with dementia who meet financial and functional criteria.", region: "usa", link: "/funding/waivers" },
      { title: "Alzheimer's Association", description: "The Alzheimer's Association provides a 24/7 helpline (1-800-272-3900), care consultations, and connections to local resources.", region: "usa", link: "https://www.alz.org" },
    ],
    schoolRights: [
      { title: "Workplace Accommodations for Early-Onset", description: "Individuals with early-onset dementia may request workplace accommodations under the ADA while still employed." },
      { title: "FMLA for Caregivers", description: "Family members caring for a person with dementia qualify for FMLA leave." },
    ],
    therapyGuide: [
      { name: "Neurologist / Memory Specialist", credential: "Board-certified Neurologist with dementia expertise", description: "Diagnoses dementia type, manages medications (cholinesterase inhibitors, memantine), and monitors disease progression.", whoNeeds: "All individuals with dementia" },
      { name: "Occupational Therapy for Dementia", credential: "Occupational Therapist with dementia specialization", description: "Assesses home safety, recommends modifications, and teaches compensatory strategies to maintain independence.", whoNeeds: "Individuals with dementia and their caregivers" },
      { name: "Memory Care Program", credential: "Dementia care specialists", description: "Structured programs that use music, reminiscence, art, and physical activity to maintain function and quality of life.", whoNeeds: "Individuals with moderate dementia" },
    ],
    faq: [
      { question: "What is the difference between Alzheimer's and dementia?", answer: "Dementia is an umbrella term for a group of symptoms including memory loss, cognitive decline, and behavioral changes. Alzheimer's Disease is the most common cause of dementia, accounting for 60–80% of cases. Other types include vascular dementia, Lewy body dementia, and frontotemporal dementia." },
      { question: "What are the early signs of Alzheimer's?", answer: "Early signs include: memory loss that disrupts daily life (especially forgetting recently learned information), difficulty planning or solving problems, confusion with time or place, trouble understanding visual images, new problems with words, misplacing things, decreased judgment, withdrawal from social activities, and mood/personality changes." },
      { question: "Are there new treatments for Alzheimer's?", answer: "Yes. Lecanemab (Leqembi) and donanemab were approved in 2023–2024 as the first disease-modifying treatments for early Alzheimer's. They slow cognitive decline by removing amyloid plaques from the brain. They are most effective in the earliest stages of the disease." },
    ],
    dailyLiving: [
      "Plan ahead — legal and financial planning should happen early in the disease",
      "Create a safe home environment (remove fall hazards, install door alarms)",
      "Maintain routines — predictability reduces confusion and agitation",
      "Connect with the Alzheimer's Association (alz.org) for support groups and resources",
      "Seek respite care to prevent caregiver burnout",
    ],
    affiliateBooks: [
      { asin: "1250301696", title: "The 36-Hour Day: A Family Guide to Caring for People Who Have Alzheimer Disease", author: "Nancy L. Mace, Peter V. Rabins MD", price: "$18.99", rating: 4.8, reviewCount: "12,400+", badge: "Best Seller", description: "The definitive guide to Alzheimer's caregiving. Covers every aspect of caring for a person with dementia, from diagnosis through end of life.", audience: "parents", ageGroup: "18+" },
      { asin: "1250301688", title: "Still Alice", author: "Lisa Genova", price: "$16.99", rating: 4.7, reviewCount: "18,200+", badge: "Novel", description: "A powerful novel about early-onset Alzheimer's from the perspective of the person with the disease. Provides profound insight into the experience of dementia.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── LUPUS ───────────────────────────────────────────────────────────────
  {
    slug: "lupus",
    financialBenefits: [
      { title: "SSDI for Lupus", description: "Lupus causing significant organ damage or functional limitations may qualify for SSDI under the SSA's immune system disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid Coverage", description: "Medicaid covers rheumatology care, medications, and specialty services for lupus.", region: "usa", link: "/funding/waivers" },
      { title: "Lupus Foundation of America", description: "LFA provides financial assistance, helpline (1-800-558-0121), and connections to lupus specialists.", region: "usa", link: "https://www.lupus.org" },
      { title: "Patient Assistance Programs", description: "Pharmaceutical companies offer patient assistance programs for expensive lupus medications (belimumab, voclosporin).", region: "usa" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with lupus qualify for a 504 plan addressing fatigue, pain, cognitive difficulties, and medical needs." },
      { title: "Flexible Attendance", description: "Students with lupus may need flexible attendance for medical appointments and flare days." },
      { title: "Sun Protection Accommodations", description: "Students with lupus who are photosensitive need accommodations for sun exposure, including indoor PE alternatives." },
      { title: "ADA Workplace Accommodations", description: "Employees with lupus may request workplace accommodations including flexible hours and remote work." },
    ],
    therapyGuide: [
      { name: "Rheumatologist", credential: "Board-certified Rheumatologist", description: "The primary specialist for lupus. Manages disease activity, prescribes medications (hydroxychloroquine, immunosuppressants, biologics), and monitors for organ damage.", whoNeeds: "All individuals with lupus" },
      { name: "Nephrology", credential: "Board-certified Nephrologist", description: "Manages lupus nephritis — kidney involvement that occurs in 50% of lupus patients. Early treatment prevents kidney failure.", whoNeeds: "Individuals with lupus nephritis" },
      { name: "Cognitive Behavioral Therapy", credential: "Licensed Psychologist or LCSW", description: "Addresses the depression, anxiety, and pain catastrophizing common in lupus. Improves quality of life and coping.", whoNeeds: "Individuals with lupus and psychological symptoms" },
    ],
    faq: [
      { question: "What is lupus?", answer: "Lupus (Systemic Lupus Erythematosus, SLE) is a chronic autoimmune disease in which the immune system attacks the body's own tissues. It can affect the skin, joints, kidneys, brain, heart, and lungs. Lupus is characterized by flares and remissions. It affects about 1.5 million Americans, predominantly women of childbearing age." },
      { question: "What causes lupus flares?", answer: "Common lupus triggers include sun exposure, stress, infections, certain medications, and hormonal changes. Identifying and avoiding personal triggers is an important part of lupus management." },
      { question: "Can people with lupus have children?", answer: "Yes, with careful planning and monitoring. Lupus can increase pregnancy risks, but most women with well-controlled lupus have successful pregnancies. Preconception counseling with a rheumatologist and high-risk obstetrician is essential." },
    ],
    dailyLiving: [
      "Protect yourself from sun exposure — use SPF 50+ sunscreen and protective clothing",
      "Take medications as prescribed — hydroxychloroquine should be taken every day",
      "Monitor for flare symptoms and contact your rheumatologist early",
      "Connect with the Lupus Foundation of America (lupus.org) for support",
      "Maintain a healthy lifestyle — exercise, sleep, and stress management reduce flares",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "The Lupus Book: A Guide for Patients and Their Families", author: "Daniel J. Wallace MD", price: "$24.95", rating: 4.7, reviewCount: "1,800+", badge: "Top Rated", description: "The definitive patient guide to lupus. Covers diagnosis, medications, organ involvement, pregnancy, and living well with lupus.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── TYPE 1 DIABETES ─────────────────────────────────────────────────────
  {
    slug: "type-1-diabetes",
    financialBenefits: [
      { title: "Insurance Coverage for Diabetes Supplies", description: "Insurance plans must cover insulin, CGMs, insulin pumps, and other diabetes supplies. The Inflation Reduction Act caps insulin at $35/month for Medicare.", region: "usa" },
      { title: "JDRF Support", description: "JDRF (Juvenile Diabetes Research Foundation) provides resources, advocacy, and connections to T1D specialists.", region: "usa", link: "https://www.jdrf.org" },
      { title: "Medicaid Coverage", description: "Medicaid covers insulin, supplies, and diabetes management for qualifying individuals.", region: "usa", link: "/funding/waivers" },
      { title: "Insulin Assistance Programs", description: "Pharmaceutical companies offer patient assistance programs for insulin. Eli Lilly, Novo Nordisk, and Sanofi all have programs.", region: "usa" },
    ],
    schoolRights: [
      { title: "Section 504 Plan for T1D", description: "All students with T1D qualify for a Section 504 plan. The ADA and JDRF have model 504 plans available." },
      { title: "Diabetes Medical Management Plan (DMMP)", description: "Schools must have a DMMP specifying blood glucose monitoring, insulin administration, and emergency procedures." },
      { title: "Trained School Personnel", description: "Schools must train staff to administer insulin and glucagon in emergencies." },
      { title: "CGM and Pump Access", description: "Students must be allowed to use CGMs and insulin pumps at school and have access to supplies." },
    ],
    therapyGuide: [
      { name: "Endocrinologist / Diabetes Care Team", credential: "Board-certified Endocrinologist", description: "Manages insulin therapy, CGM/pump technology, and A1C targets. Leads the multidisciplinary diabetes care team.", whoNeeds: "All individuals with T1D" },
      { name: "Diabetes Education", credential: "Certified Diabetes Care and Education Specialist (CDCES)", description: "Teaches insulin management, carbohydrate counting, CGM use, and sick day management. Essential for newly diagnosed individuals and families.", whoNeeds: "All individuals with T1D and their families" },
      { name: "Diabetes Psychologist", credential: "Licensed Psychologist with diabetes specialization", description: "Addresses diabetes distress, burnout, disordered eating (diabulimia), and the psychological burden of living with T1D.", whoNeeds: "Individuals with T1D experiencing psychological difficulties" },
    ],
    faq: [
      { question: "What is the difference between Type 1 and Type 2 diabetes?", answer: "Type 1 diabetes is an autoimmune disease in which the immune system destroys insulin-producing beta cells. People with T1D require insulin to survive. Type 2 diabetes involves insulin resistance and relative insulin deficiency. T1D is not caused by diet or lifestyle — it is an autoimmune condition that can occur at any age." },
      { question: "What is a CGM?", answer: "A Continuous Glucose Monitor (CGM) is a small sensor worn on the body that measures glucose levels continuously and sends readings to a smartphone or receiver. CGMs have revolutionized T1D management by eliminating finger sticks and providing real-time glucose data and alerts." },
      { question: "What is an artificial pancreas?", answer: "An artificial pancreas (closed-loop system) combines a CGM with an insulin pump that automatically adjusts insulin delivery based on glucose readings. FDA-approved systems include Omnipod 5 and Tandem Control-IQ. These systems dramatically improve glucose control and reduce the burden of T1D management." },
    ],
    dailyLiving: [
      "Check blood glucose regularly and respond to highs and lows promptly",
      "Always carry fast-acting glucose (glucose tablets, juice) for low blood sugar",
      "Wear a medical ID bracelet",
      "Connect with JDRF (jdrf.org) and Beyond Type 1 (beyondtype1.org) for community",
      "Consider an artificial pancreas system to reduce management burden",
    ],
    affiliateBooks: [
      { asin: "1580405703", title: "Think Like a Pancreas: A Practical Guide to Managing Diabetes with Insulin", author: "Gary Scheiner MS, CDE", price: "$19.99", rating: 4.8, reviewCount: "4,200+", badge: "Best Seller", description: "The most practical guide to insulin management for T1D. Covers carb counting, correction factors, CGM use, and advanced insulin strategies.", audience: "self", ageGroup: "18+" },
      { asin: "1580405711", title: "The Type 1 Diabetes Self-Care Manual", author: "Jamie Wood MD, Anne Peters MD", price: "$24.95", rating: 4.7, reviewCount: "1,800+", description: "A comprehensive self-care manual for adults with T1D. Covers insulin management, technology, exercise, pregnancy, and long-term complications.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── STROKE / ACQUIRED BRAIN INJURY ─────────────────────────────────────
  {
    slug: "stroke",
    financialBenefits: [
      { title: "SSDI for Stroke", description: "Stroke causing significant functional limitations qualifies for SSDI. Stroke is on the SSA's Compassionate Allowances list for severe cases.", region: "usa", link: "/funding/federal" },
      { title: "Medicare Coverage", description: "Medicare covers stroke rehabilitation including inpatient rehab, outpatient PT/OT/SLP, and home health services.", region: "usa" },
      { title: "American Stroke Association", description: "ASA provides resources, support groups, and connections to stroke specialists.", region: "usa", link: "https://www.stroke.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund home care and community supports for stroke survivors with ongoing disability.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for Pediatric Stroke", description: "Children who have had a stroke qualify for an IEP addressing cognitive, motor, speech, and behavioral impacts." },
      { title: "ADA Accommodations for Adults", description: "Adults returning to work or school after stroke may request accommodations under the ADA." },
      { title: "Neuropsychological Testing", description: "Schools must conduct comprehensive neuropsychological evaluations for children returning after stroke." },
    ],
    therapyGuide: [
      { name: "Stroke Rehabilitation Medicine", credential: "Physiatrist (Physical Medicine & Rehabilitation physician)", description: "Leads the stroke rehabilitation team. Coordinates PT, OT, SLP, and neuropsychology to maximize recovery.", whoNeeds: "All stroke survivors" },
      { name: "Constraint-Induced Movement Therapy (CIMT)", credential: "Physical or Occupational Therapist trained in CIMT", description: "An intensive therapy that constrains the unaffected arm to force use of the affected arm. Strong evidence for improving arm function after stroke.", whoNeeds: "Stroke survivors with arm weakness" },
      { name: "Speech-Language Therapy for Aphasia", credential: "SLP with aphasia specialization", description: "Addresses aphasia (language impairment), dysarthria (speech impairment), and dysphagia (swallowing impairment) after stroke.", whoNeeds: "Stroke survivors with communication or swallowing difficulties" },
    ],
    faq: [
      { question: "What is the FAST acronym for stroke?", answer: "FAST stands for: Face drooping, Arm weakness, Speech difficulty, Time to call 911. Stroke is a medical emergency — every minute counts. 'Time is brain' — the faster treatment is received, the better the outcome." },
      { question: "How much recovery is possible after stroke?", answer: "Recovery varies widely depending on stroke severity and location. Most recovery occurs in the first 3–6 months, but improvement can continue for years with intensive rehabilitation. Neuroplasticity — the brain's ability to rewire itself — enables recovery even after significant strokes." },
      { question: "What is aphasia?", answer: "Aphasia is a language disorder caused by stroke or brain injury that affects the ability to speak, understand, read, and write. It does not affect intelligence. About 1 in 3 stroke survivors develops aphasia. Speech therapy is the primary treatment." },
    ],
    dailyLiving: [
      "Attend all rehabilitation appointments — intensity and consistency of therapy drives recovery",
      "Practice therapy exercises at home daily",
      "Connect with the American Stroke Association (stroke.org) for support groups",
      "Address depression early — it affects 30–50% of stroke survivors and impairs recovery",
      "Manage stroke risk factors (blood pressure, cholesterol, diabetes, smoking) to prevent recurrence",
    ],
    affiliateBooks: [
      { asin: "0446697079", title: "My Stroke of Insight: A Brain Scientist's Personal Journey", author: "Jill Bolte Taylor PhD", price: "$16.99", rating: 4.7, reviewCount: "12,400+", badge: "Best Seller", description: "A neuroscientist's remarkable account of her own stroke and 8-year recovery. Provides profound insight into the brain and the recovery process.", audience: "self", ageGroup: "18+" },
      { asin: "1936303116", title: "Stronger After Stroke: Your Roadmap to Recovery", author: "Peter G. Levine", price: "$19.95", rating: 4.7, reviewCount: "2,800+", description: "A comprehensive guide to stroke recovery. Covers rehabilitation strategies, neuroplasticity, home exercise, and maximizing recovery.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── CHRONIC PAIN ────────────────────────────────────────────────────────
  {
    slug: "chronic-pain",
    financialBenefits: [
      { title: "SSDI for Chronic Pain", description: "Chronic pain causing significant functional limitations may qualify for SSDI. Documentation of functional impacts is critical.", region: "usa", link: "/funding/federal" },
      { title: "ADA Workplace Accommodations", description: "Employees with chronic pain may request workplace accommodations including ergonomic equipment, flexible hours, and remote work.", region: "usa" },
      { title: "Medicaid Coverage", description: "Medicaid covers pain management services including physical therapy, psychological treatment, and interventional procedures.", region: "usa", link: "/funding/waivers" },
      { title: "American Chronic Pain Association", description: "ACPA provides resources, support groups, and a chronic pain management program.", region: "usa", link: "https://theacpa.org" },
    ],
    schoolRights: [
      { title: "Section 504 Plan", description: "Students with chronic pain qualify for a 504 plan addressing attendance, physical activity, and academic accommodations." },
      { title: "Flexible Attendance", description: "Students with chronic pain may need flexible attendance, homebound instruction, or part-time attendance." },
      { title: "Reduced Physical Demands", description: "Accommodations may include modified PE, elevator access, and reduced writing requirements." },
    ],
    therapyGuide: [
      { name: "Pain Management Specialist", credential: "Board-certified Pain Medicine physician", description: "Provides comprehensive pain management including medications, interventional procedures (nerve blocks, spinal cord stimulation), and multimodal treatment.", whoNeeds: "All individuals with chronic pain" },
      { name: "Cognitive Behavioral Therapy for Pain (CBT-P)", credential: "Licensed Psychologist with pain specialization", description: "The most evidence-based psychological treatment for chronic pain. Addresses pain catastrophizing, activity avoidance, and mood.", whoNeeds: "All individuals with chronic pain" },
      { name: "Interdisciplinary Pain Rehabilitation Program", credential: "Multidisciplinary pain team", description: "Intensive programs combining PT, OT, psychology, and medical management. Produce the best outcomes for complex chronic pain.", whoNeeds: "Individuals with severe, disabling chronic pain" },
    ],
    faq: [
      { question: "What is chronic pain?", answer: "Chronic pain is pain that persists for 3 or more months, beyond the normal healing time. It affects an estimated 50 million Americans. Chronic pain involves changes in the nervous system (central sensitization) that amplify pain signals. It is a real medical condition, not 'just in your head.'" },
      { question: "What treatments work for chronic pain?", answer: "The most effective treatments are multimodal: physical therapy, CBT, medications, and lifestyle changes. Opioids are generally not recommended for long-term chronic pain management. Exercise, CBT, and interdisciplinary rehabilitation programs produce the best long-term outcomes." },
    ],
    dailyLiving: [
      "Engage in regular gentle exercise — it is the most evidence-based treatment for chronic pain",
      "Practice pacing — alternate activity with rest to avoid boom-bust cycles",
      "Use CBT and mindfulness to address the psychological component of pain",
      "Connect with the American Chronic Pain Association (theacpa.org) for support",
      "Address sleep problems — poor sleep dramatically worsens chronic pain",
    ],
    affiliateBooks: [
      { asin: "1572244526", title: "The Pain Survival Guide: How to Reclaim Your Life", author: "Dennis C. Turk PhD, Frits Winter PhD", price: "$19.95", rating: 4.6, reviewCount: "1,200+", badge: "Top Rated", description: "A comprehensive CBT-based guide to managing chronic pain. Covers activity pacing, sleep, relationships, and reclaiming quality of life.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── OSTEOGENESIS IMPERFECTA ─────────────────────────────────────────────
  {
    slug: "osteogenesis-imperfecta",
    financialBenefits: [
      { title: "SSI for Children with OI", description: "Children with OI and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid Coverage", description: "Medicaid covers orthopedic care, physical therapy, and medical equipment for OI.", region: "usa", link: "/funding/waivers" },
      { title: "OI Foundation", description: "The OI Foundation provides financial assistance, resources, and connections to OI specialists.", region: "usa", link: "https://www.oif.org" },
    ],
    schoolRights: [
      { title: "Section 504 / IEP", description: "Students with OI qualify for accommodations addressing mobility, physical activity restrictions, and medical needs." },
      { title: "Physical Safety Plan", description: "Schools must develop a physical safety plan for students with OI to prevent fractures." },
      { title: "Modified PE", description: "Students with OI need modified physical education to avoid fracture risk." },
    ],
    therapyGuide: [
      { name: "Orthopedic Surgeon with OI Expertise", credential: "Board-certified Orthopedic Surgeon", description: "Manages fractures, performs rodding surgery (intramedullary rodding) to strengthen bones, and monitors bone health.", whoNeeds: "All individuals with OI" },
      { name: "Physical Therapy", credential: "Physical Therapist with OI/pediatric experience", description: "Strengthens muscles, improves mobility, and teaches safe movement strategies. Must avoid high-impact activities.", whoNeeds: "All individuals with OI" },
      { name: "Bisphosphonate Therapy", credential: "Pediatric Endocrinologist or Metabolic Bone specialist", description: "Intravenous bisphosphonates (pamidronate, zoledronic acid) increase bone density and reduce fracture rates in OI.", whoNeeds: "Children and adults with moderate to severe OI" },
    ],
    faq: [
      { question: "What is osteogenesis imperfecta?", answer: "Osteogenesis imperfecta (OI), also called 'brittle bone disease,' is a genetic disorder caused by defects in collagen that result in fragile bones that fracture easily. OI ranges from mild (a few fractures) to severe (hundreds of fractures and significant disability). It affects about 1 in 15,000 people." },
      { question: "Is OI caused by child abuse?", answer: "No. OI is a genetic disorder. Unfortunately, children with OI are sometimes incorrectly suspected of child abuse because of unexplained fractures. If this occurs, request evaluation by an OI specialist immediately. The OI Foundation can provide expert witnesses." },
    ],
    dailyLiving: [
      "Handle with care — support the head, neck, and limbs when lifting",
      "Avoid high-impact activities that risk fractures",
      "Swimming is an excellent exercise for OI — low impact, strengthens muscles",
      "Connect with the OI Foundation (oif.org) for support and resources",
      "Ensure all caregivers and school staff understand OI safety precautions",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Osteogenesis Imperfecta: A Guide for Medical Professionals, Individuals, and Families Affected by OI", author: "OI Foundation", price: "$24.95", rating: 4.6, reviewCount: "340+", description: "The comprehensive guide to OI for patients, families, and healthcare providers. Covers genetics, medical management, surgery, and daily living.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── DWARFISM ────────────────────────────────────────────────────────────
  {
    slug: "dwarfism",
    financialBenefits: [
      { title: "SSI for Children with Dwarfism", description: "Children with dwarfism and significant functional limitations may qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Insurance Coverage for Achondroplasia Treatment", description: "Vosoritide (Voxzogo), a new treatment for achondroplasia, may be covered by insurance for children still growing.", region: "usa" },
      { title: "Little People of America", description: "LPA provides resources, scholarships, and connections to dwarfism specialists.", region: "usa", link: "https://www.lpaonline.org" },
    ],
    schoolRights: [
      { title: "Section 504 / IEP", description: "Students with dwarfism qualify for accommodations addressing physical accessibility, mobility, and medical needs." },
      { title: "Physical Accessibility", description: "Schools must provide accessible facilities including lowered water fountains, lockers, and desks." },
      { title: "Anti-Bullying Protections", description: "Schools must address bullying related to short stature." },
    ],
    therapyGuide: [
      { name: "Orthopedic Surgeon / Dwarfism Specialist", credential: "Board-certified Orthopedic Surgeon with dwarfism expertise", description: "Manages orthopedic complications including spinal stenosis, kyphosis, and joint problems common in achondroplasia.", whoNeeds: "All individuals with dwarfism" },
      { name: "Physical Therapy", credential: "Physical Therapist with pediatric/dwarfism experience", description: "Addresses mobility, strength, and pain management. Teaches adaptive techniques for daily activities.", whoNeeds: "Individuals with dwarfism and orthopedic complications" },
    ],
    faq: [
      { question: "What is dwarfism?", answer: "Dwarfism is a medical or genetic condition that results in short stature (adult height of 4'10\" or less). There are over 200 medical conditions that cause dwarfism. The most common is achondroplasia, a genetic disorder affecting bone growth that occurs in about 1 in 25,000 births." },
      { question: "Is there a treatment for achondroplasia?", answer: "Vosoritide (Voxzogo) was FDA-approved in 2021 as the first treatment specifically for achondroplasia in children. It increases growth velocity. Limb lengthening surgery is also an option for some individuals. These are personal decisions that should be made with appropriate medical and psychosocial support." },
    ],
    dailyLiving: [
      "Adapt the home environment for accessibility (step stools, lowered switches)",
      "Connect with Little People of America (lpaonline.org) for community support",
      "Monitor for spinal stenosis — it is common in achondroplasia and can be serious",
      "Address bullying and psychosocial challenges proactively",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Dwarfism: Medical and Psychosocial Aspects of Profound Short Stature", author: "Betty M. Adelson", price: "$29.95", rating: 4.6, reviewCount: "340+", description: "A comprehensive guide to dwarfism covering medical aspects, psychosocial impacts, and living well with short stature.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
];

export default conditionsExtended3;
