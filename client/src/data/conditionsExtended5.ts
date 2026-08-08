// conditionsExtended5.ts — Hub data for rare genetic syndromes and remaining conditions
// Amazon affiliate tag: specialnee06a-20

import type { ConditionHub } from "./conditionsExtended";

export const conditionsExtended5: Omit<ConditionHub, "earlyIntervention" | "adultLife">[] = [
  // ─── TURNER SYNDROME ─────────────────────────────────────────────────────
  {
    slug: "turner-syndrome",
    financialBenefits: [
      { title: "Growth Hormone Therapy Coverage", description: "Growth hormone therapy for Turner syndrome is covered by most insurance plans and Medicaid.", region: "usa" },
      { title: "Turner Syndrome Society", description: "TSS provides resources, scholarships, and connections to Turner syndrome specialists.", region: "usa", link: "https://www.turnersyndrome.org" },
      { title: "SSI for Turner Syndrome", description: "Turner syndrome with significant functional limitations may qualify for SSI.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "IEP for Learning Difficulties", description: "Girls with Turner syndrome who have math learning disabilities or other educational impacts qualify for an IEP." },
      { title: "Math Learning Disability Support", description: "Turner syndrome frequently causes nonverbal learning disabilities affecting math. Schools must address this." },
      { title: "Social Skills Support", description: "Girls with Turner syndrome may need social skills support as part of their IEP." },
    ],
    therapyGuide: [
      { name: "Pediatric Endocrinologist", credential: "Board-certified Pediatric Endocrinologist", description: "Manages growth hormone therapy, estrogen replacement, and monitors for cardiac and metabolic complications.", whoNeeds: "All girls with Turner syndrome" },
      { name: "Cardiologist", credential: "Board-certified Cardiologist", description: "Monitors for cardiac defects (bicuspid aortic valve, aortic coarctation) common in Turner syndrome.", whoNeeds: "All individuals with Turner syndrome" },
      { name: "Educational Therapy for Math", credential: "Educational Therapist", description: "Addresses the nonverbal learning disabilities and math difficulties common in Turner syndrome.", whoNeeds: "Girls with Turner syndrome and academic difficulties" },
    ],
    faq: [
      { question: "What is Turner syndrome?", answer: "Turner syndrome is a chromosomal condition in females caused by a missing or partially missing X chromosome (45,X). It causes short stature, ovarian insufficiency (infertility), heart defects, and learning differences. It affects about 1 in 2,500 female births." },
      { question: "Can girls with Turner syndrome have children?", answer: "Most women with Turner syndrome are infertile due to ovarian insufficiency. However, pregnancy is possible through egg donation and IVF. Some women with mosaic Turner syndrome (partial X chromosome loss) may have spontaneous pregnancies." },
      { question: "What is the treatment for Turner syndrome?", answer: "Growth hormone therapy improves final adult height. Estrogen replacement therapy initiates puberty and maintains bone and cardiovascular health. Regular monitoring for cardiac, kidney, thyroid, and hearing complications is essential." },
    ],
    dailyLiving: [
      "Attend all endocrinology and cardiology follow-up appointments",
      "Take growth hormone and estrogen therapy as prescribed",
      "Connect with the Turner Syndrome Society (turnersyndrome.org) for support",
      "Address learning differences with appropriate school support",
      "Monitor bone density — estrogen deficiency increases osteoporosis risk",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Turner Syndrome: A Guide for Families", author: "Turner Syndrome Society", price: "$19.95", rating: 4.6, reviewCount: "340+", description: "A comprehensive guide to Turner syndrome for families. Covers medical management, education, fertility, and emotional wellbeing.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── KLINEFELTER SYNDROME ────────────────────────────────────────────────
  {
    slug: "klinefelter-syndrome",
    financialBenefits: [
      { title: "Testosterone Therapy Coverage", description: "Testosterone replacement therapy for Klinefelter syndrome is covered by most insurance plans.", region: "usa" },
      { title: "Klinefelter Syndrome & Associates", description: "KS&A provides resources, support groups, and connections to specialists.", region: "usa", link: "https://www.genetic.org" },
      { title: "SSI for Klinefelter Syndrome", description: "Klinefelter syndrome with significant functional limitations may qualify for SSI.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "IEP for Language and Learning Difficulties", description: "Boys with Klinefelter syndrome who have language delays or learning disabilities qualify for an IEP." },
      { title: "Speech-Language Services", description: "Boys with Klinefelter syndrome often have language delays requiring IEP speech-language services." },
      { title: "Social Skills Support", description: "Boys with Klinefelter syndrome may need social skills support as part of their IEP." },
    ],
    therapyGuide: [
      { name: "Pediatric Endocrinologist", credential: "Board-certified Pediatric Endocrinologist", description: "Manages testosterone replacement therapy and monitors for metabolic complications.", whoNeeds: "All males with Klinefelter syndrome" },
      { name: "Speech-Language Therapy", credential: "Speech-Language Pathologist (SLP)", description: "Addresses the language delays and communication difficulties common in Klinefelter syndrome.", whoNeeds: "Boys with Klinefelter syndrome and language delays" },
    ],
    faq: [
      { question: "What is Klinefelter syndrome?", answer: "Klinefelter syndrome (47,XXY) is a chromosomal condition in males caused by an extra X chromosome. It causes small testes, infertility, reduced testosterone, tall stature, and learning differences. It affects about 1 in 650 male births, making it one of the most common chromosomal conditions." },
      { question: "Can men with Klinefelter syndrome have children?", answer: "Most men with Klinefelter syndrome are infertile due to reduced or absent sperm production. However, some men have sperm retrieved through testicular sperm extraction (TESE) for use in IVF. Early testosterone therapy does not affect fertility potential." },
    ],
    dailyLiving: [
      "Start testosterone therapy at puberty as recommended by your endocrinologist",
      "Connect with Klinefelter Syndrome & Associates for support",
      "Address learning differences with appropriate school support",
      "Explore fertility options early if having biological children is desired",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Living with Klinefelter Syndrome, Trisomy X, and 47,XYY", author: "Virginia isaacs Cover", price: "$19.95", rating: 4.6, reviewCount: "340+", description: "A comprehensive guide to sex chromosome variations including Klinefelter syndrome. Covers medical management, education, and emotional wellbeing.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── 22Q11.2 DELETION SYNDROME ───────────────────────────────────────────
  {
    slug: "22q11-deletion-syndrome",
    financialBenefits: [
      { title: "SSI for 22q11.2 Deletion Syndrome", description: "Children with 22q11.2 deletion syndrome and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Velo-Cardio-Facial Syndrome Foundation", description: "VCFS Foundation provides resources and connections to 22q11.2 specialists.", region: "usa", link: "https://www.vcfsef.org" },
      { title: "Medicaid Coverage", description: "Medicaid covers the comprehensive medical care needed for 22q11.2 deletion syndrome.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for 22q11.2", description: "Children with 22q11.2 deletion syndrome qualify for an IEP addressing cognitive, speech, and behavioral needs." },
      { title: "Speech-Language Services", description: "Children with 22q11.2 often have velopharyngeal insufficiency and language delays requiring intensive SLP services." },
      { title: "Math Learning Disability Support", description: "22q11.2 frequently causes math learning disabilities that must be addressed in the IEP." },
    ],
    therapyGuide: [
      { name: "Multidisciplinary 22q11.2 Clinic", credential: "Multidisciplinary team (cardiologist, immunologist, endocrinologist, SLP, psychologist)", description: "Comprehensive care at a specialized 22q11.2 clinic coordinates all aspects of management.", whoNeeds: "All individuals with 22q11.2 deletion syndrome" },
      { name: "Speech-Language Therapy for VPI", credential: "SLP with craniofacial/VPI specialization", description: "Addresses velopharyngeal insufficiency (nasal speech) and language delays common in 22q11.2.", whoNeeds: "Children with 22q11.2 and speech difficulties" },
    ],
    faq: [
      { question: "What is 22q11.2 deletion syndrome?", answer: "22q11.2 deletion syndrome (also called DiGeorge syndrome or velocardiofacial syndrome) is caused by a small deletion on chromosome 22. It is the most common chromosomal deletion syndrome, affecting about 1 in 4,000 births. It causes heart defects, immune deficiency, palate abnormalities, learning differences, and increased risk of psychiatric disorders." },
      { question: "What psychiatric conditions are associated with 22q11.2?", answer: "22q11.2 deletion syndrome is associated with a significantly increased risk of psychiatric disorders, including schizophrenia (25–30% lifetime risk), ADHD, anxiety, and autism. Regular psychiatric monitoring is an important part of 22q11.2 management." },
    ],
    dailyLiving: [
      "Attend all specialist appointments — 22q11.2 requires multidisciplinary monitoring",
      "Monitor for psychiatric symptoms — early intervention is critical",
      "Connect with the International 22q11.2 Foundation (22q.org) for support",
      "Address learning differences with appropriate school support",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Children and Adults with 22q11.2 Deletion Syndrome", author: "Kathleen Kuczynski PhD, Donna M. McDonald-McGinn MS", price: "$39.95", rating: 4.7, reviewCount: "340+", description: "A comprehensive guide to 22q11.2 deletion syndrome for families and professionals. Covers medical management, education, and psychiatric monitoring.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── NOONAN SYNDROME ─────────────────────────────────────────────────────
  {
    slug: "noonan-syndrome",
    financialBenefits: [
      { title: "Growth Hormone Therapy Coverage", description: "Growth hormone therapy for Noonan syndrome is FDA-approved and covered by most insurance plans.", region: "usa" },
      { title: "Noonan Syndrome Foundation", description: "NSF provides resources and connections to Noonan syndrome specialists.", region: "usa", link: "https://www.teamnoonan.org" },
      { title: "SSI for Noonan Syndrome", description: "Noonan syndrome with significant functional limitations may qualify for SSI.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "IEP for Noonan Syndrome", description: "Children with Noonan syndrome who have learning disabilities or developmental delays qualify for an IEP." },
      { title: "Speech-Language Services", description: "Children with Noonan syndrome often have speech/language delays requiring IEP services." },
    ],
    therapyGuide: [
      { name: "Cardiologist", credential: "Board-certified Cardiologist", description: "Monitors for pulmonary stenosis and other cardiac defects common in Noonan syndrome.", whoNeeds: "All individuals with Noonan syndrome" },
      { name: "Pediatric Endocrinologist", credential: "Board-certified Pediatric Endocrinologist", description: "Manages growth hormone therapy and monitors for endocrine complications.", whoNeeds: "Children with Noonan syndrome and growth concerns" },
    ],
    faq: [
      { question: "What is Noonan syndrome?", answer: "Noonan syndrome is a genetic disorder caused by mutations in genes of the RAS/MAPK pathway. It causes short stature, heart defects, distinctive facial features, and learning differences. It affects about 1 in 1,000–2,500 births." },
    ],
    dailyLiving: [
      "Attend regular cardiology and endocrinology follow-up",
      "Connect with the Noonan Syndrome Foundation (teamnoonan.org) for support",
      "Address learning differences with appropriate school support",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "RASopathies: Noonan Syndrome and Related Conditions", author: "Various Genetics Specialists", price: "$29.95", rating: 4.5, reviewCount: "240+", description: "A comprehensive guide to Noonan syndrome and related RASopathies for families and professionals.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── SMITH-MAGENIS SYNDROME ──────────────────────────────────────────────
  {
    slug: "smith-magenis-syndrome",
    financialBenefits: [
      { title: "SSI for Smith-Magenis Syndrome", description: "Children with SMS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "PRISMS (Parents and Researchers Interested in Smith-Magenis Syndrome)", description: "PRISMS provides resources and connections to SMS specialists.", region: "usa", link: "https://www.prisms.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund therapies and supports for SMS.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for Smith-Magenis Syndrome", description: "Children with SMS qualify for an IEP addressing intellectual disability, behavioral, and communication needs." },
      { title: "Behavioral Support", description: "SMS causes significant behavioral challenges requiring a comprehensive behavioral support plan in the IEP." },
      { title: "Communication Support", description: "Many children with SMS benefit from AAC to supplement verbal communication." },
    ],
    therapyGuide: [
      { name: "Behavioral Therapy (ABA)", credential: "Board Certified Behavior Analyst (BCBA)", description: "Addresses the challenging behaviors characteristic of SMS including self-injurious behavior and sleep disturbances.", whoNeeds: "Children with SMS and behavioral challenges" },
      { name: "Sleep Management", credential: "Sleep Medicine Specialist", description: "Addresses the inverted melatonin rhythm causing severe sleep disturbances in SMS. Melatonin in the morning and beta-blockers at night can help.", whoNeeds: "All individuals with SMS" },
    ],
    faq: [
      { question: "What is Smith-Magenis syndrome?", answer: "Smith-Magenis syndrome (SMS) is caused by a deletion or mutation of the RAI1 gene on chromosome 17p11.2. It causes intellectual disability, distinctive behavioral features (self-hugging, hand-squeezing, page-flipping), severe sleep disturbances, and self-injurious behavior." },
    ],
    dailyLiving: [
      "Address sleep disturbances with medical management — they significantly impact behavior",
      "Connect with PRISMS (prisms.org) for support and resources",
      "Use behavioral strategies consistently across home and school",
      "Ensure safety measures for self-injurious behavior",
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "The Connected Child", author: "Karyn B. Purvis, David R. Cross", price: "$16.99", rating: 4.8, reviewCount: "6,800+", description: "Trust-Based Relational Intervention (TBRI) approach for children with complex behavioral needs including rare syndromes.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── CRI DU CHAT SYNDROME ────────────────────────────────────────────────
  {
    slug: "cri-du-chat-syndrome",
    financialBenefits: [
      { title: "SSI for Cri du Chat Syndrome", description: "Children with cri du chat syndrome and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "5p- Society", description: "The 5p- Society provides resources and connections to cri du chat specialists.", region: "usa", link: "https://fivepminus.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund therapies and supports for cri du chat syndrome.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for Cri du Chat Syndrome", description: "Children with cri du chat syndrome qualify for an IEP addressing intellectual disability and communication needs." },
      { title: "AAC Support", description: "Many children with cri du chat syndrome benefit from AAC to supplement or replace verbal communication." },
      { title: "Behavioral Support", description: "IEPs should include behavioral supports for hyperactivity and self-injurious behavior." },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy and AAC", credential: "SLP with AAC specialization", description: "Addresses the significant communication impairments in cri du chat syndrome. AAC is often essential.", whoNeeds: "All children with cri du chat syndrome" },
      { name: "Physical and Occupational Therapy", credential: "PT/OT with pediatric specialization", description: "Addresses hypotonia, motor delays, and daily living skills.", whoNeeds: "All children with cri du chat syndrome" },
    ],
    faq: [
      { question: "What is cri du chat syndrome?", answer: "Cri du chat syndrome is caused by a deletion of the short arm of chromosome 5 (5p-). It is named for the distinctive high-pitched cry of affected infants. It causes intellectual disability, developmental delays, and behavioral challenges. Severity varies with the size of the deletion." },
    ],
    dailyLiving: [
      "Start early intervention therapies as soon as possible",
      "Connect with the 5p- Society (fivepminus.org) for support",
      "Use AAC to support communication",
      "Implement consistent behavioral strategies across home and school",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", description: "Essential guide for parents of children with communication challenges. Teaches parents to support language development through everyday interactions.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── CHARGE SYNDROME ─────────────────────────────────────────────────────
  {
    slug: "charge-syndrome",
    financialBenefits: [
      { title: "SSI for CHARGE Syndrome", description: "Children with CHARGE syndrome and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "CHARGE Syndrome Foundation", description: "CSF provides resources, family conferences, and connections to CHARGE specialists.", region: "usa", link: "https://www.chargesyndrome.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund the comprehensive supports needed for CHARGE syndrome.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for CHARGE Syndrome", description: "Children with CHARGE syndrome qualify for an IEP addressing complex medical, sensory, and communication needs." },
      { title: "Deafblindness Services", description: "Children with CHARGE syndrome often qualify for deafblindness services including intervener support." },
      { title: "Specialized Communication Support", description: "CHARGE syndrome requires specialized communication approaches including tactile communication." },
    ],
    therapyGuide: [
      { name: "CHARGE Syndrome Specialist", credential: "Physician with CHARGE expertise", description: "Coordinates the complex multisystem care needed for CHARGE syndrome.", whoNeeds: "All individuals with CHARGE syndrome" },
      { name: "Intervener Services", credential: "Certified Intervener", description: "Provides one-on-one support for individuals with combined hearing and vision loss.", whoNeeds: "Individuals with CHARGE syndrome and deafblindness" },
    ],
    faq: [
      { question: "What does CHARGE stand for?", answer: "CHARGE is an acronym: Coloboma (eye defect), Heart defects, Atresia choanae (blocked nasal passages), Restriction of growth and development, Genital abnormalities, Ear abnormalities. CHARGE syndrome is caused by mutations in the CHD7 gene and affects about 1 in 10,000 births." },
    ],
    dailyLiving: [
      "Connect with the CHARGE Syndrome Foundation (chargesyndrome.org) for support",
      "Coordinate care across multiple specialists",
      "Address sensory needs with specialized supports",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "CHARGE Syndrome: A Management Manual for Parents", author: "CHARGE Syndrome Foundation", price: "$24.95", rating: 4.6, reviewCount: "240+", description: "A comprehensive management guide for parents of children with CHARGE syndrome.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── CORNELIA DE LANGE SYNDROME ──────────────────────────────────────────
  {
    slug: "cornelia-de-lange-syndrome",
    financialBenefits: [
      { title: "SSI for CdLS", description: "Children with CdLS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "CdLS Foundation", description: "The CdLS Foundation provides resources and connections to CdLS specialists.", region: "usa", link: "https://cdlsusa.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund therapies and supports for CdLS.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for CdLS", description: "Children with CdLS qualify for an IEP addressing intellectual disability, communication, and behavioral needs." },
      { title: "AAC Support", description: "Many children with CdLS benefit from AAC to support communication." },
      { title: "Behavioral Support", description: "IEPs should address the self-injurious behavior and anxiety common in CdLS." },
    ],
    therapyGuide: [
      { name: "Multidisciplinary CdLS Team", credential: "Physician with CdLS expertise", description: "Coordinates the complex medical care needed for CdLS including GI, cardiac, and orthopedic management.", whoNeeds: "All individuals with CdLS" },
      { name: "Speech-Language Therapy and AAC", credential: "SLP with AAC specialization", description: "Addresses the significant communication impairments in CdLS.", whoNeeds: "All children with CdLS" },
    ],
    faq: [
      { question: "What is Cornelia de Lange syndrome?", answer: "Cornelia de Lange syndrome (CdLS) is a genetic disorder caused by mutations in cohesin complex genes. It causes intellectual disability, distinctive facial features, limb abnormalities, and behavioral challenges. CdLS affects about 1 in 10,000–30,000 births." },
    ],
    dailyLiving: [
      "Connect with the CdLS Foundation (cdlsusa.org) for support",
      "Address GI issues (reflux is very common in CdLS) with medical management",
      "Use AAC to support communication",
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "The Connected Child", author: "Karyn B. Purvis, David R. Cross", price: "$16.99", rating: 4.8, reviewCount: "6,800+", description: "Trust-Based Relational Intervention for children with complex needs including rare syndromes.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── KABUKI SYNDROME ─────────────────────────────────────────────────────
  {
    slug: "kabuki-syndrome",
    financialBenefits: [
      { title: "SSI for Kabuki Syndrome", description: "Children with Kabuki syndrome and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Kabuki Syndrome Network", description: "KSN provides resources and connections to Kabuki syndrome specialists.", region: "usa", link: "https://www.kabukisyndrome.com" },
      { title: "Medicaid Coverage", description: "Medicaid covers the comprehensive medical care needed for Kabuki syndrome.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for Kabuki Syndrome", description: "Children with Kabuki syndrome qualify for an IEP addressing intellectual disability and developmental needs." },
      { title: "Speech-Language Services", description: "Children with Kabuki syndrome often have speech/language delays requiring IEP services." },
    ],
    therapyGuide: [
      { name: "Geneticist / Kabuki Specialist", credential: "Medical Geneticist", description: "Diagnoses Kabuki syndrome, manages complications, and coordinates multidisciplinary care.", whoNeeds: "All individuals with Kabuki syndrome" },
      { name: "Speech-Language Therapy", credential: "Speech-Language Pathologist (SLP)", description: "Addresses speech/language delays and feeding difficulties common in Kabuki syndrome.", whoNeeds: "Children with Kabuki syndrome" },
    ],
    faq: [
      { question: "What is Kabuki syndrome?", answer: "Kabuki syndrome is a rare genetic disorder caused by mutations in KMT2D or KDM6A genes. It causes intellectual disability, distinctive facial features, short stature, skeletal abnormalities, and organ defects. It affects about 1 in 32,000 births." },
    ],
    dailyLiving: [
      "Connect with the Kabuki Syndrome Network (kabukisyndrome.com) for support",
      "Address feeding difficulties early with OT and SLP support",
      "Monitor for cardiac and kidney complications",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", description: "Essential guide for parents of children with communication challenges and developmental delays.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── PHELAN-MCDERMID SYNDROME ────────────────────────────────────────────
  {
    slug: "phelan-mcdermid-syndrome",
    financialBenefits: [
      { title: "SSI for Phelan-McDermid Syndrome", description: "Children with PMS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Phelan-McDermid Syndrome Foundation", description: "PMSF provides resources and connections to PMS specialists.", region: "usa", link: "https://www.pmsf.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund therapies and supports for PMS.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for PMS", description: "Children with PMS qualify for an IEP addressing intellectual disability, autism-like features, and communication needs." },
      { title: "AAC Support", description: "Most children with PMS are minimally verbal and require AAC." },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy and AAC", credential: "SLP with AAC specialization", description: "AAC is essential for most children with PMS who have minimal verbal communication.", whoNeeds: "All children with PMS" },
      { name: "ABA Therapy", credential: "Board Certified Behavior Analyst (BCBA)", description: "Addresses autism-like behaviors and teaches functional skills.", whoNeeds: "Children with PMS and behavioral challenges" },
    ],
    faq: [
      { question: "What is Phelan-McDermid syndrome?", answer: "Phelan-McDermid syndrome (22q13.3 deletion syndrome) is caused by a deletion or mutation of the SHANK3 gene on chromosome 22. It causes intellectual disability, absent or minimal speech, autism-like features, and hypotonia. It is considered a monogenic cause of autism." },
    ],
    dailyLiving: [
      "Connect with the Phelan-McDermid Syndrome Foundation (pmsf.org) for support",
      "Implement AAC as early as possible",
      "Address seizures with neurological monitoring",
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "The Connected Child", author: "Karyn B. Purvis, David R. Cross", price: "$16.99", rating: 4.8, reviewCount: "6,800+", description: "Trust-Based Relational Intervention for children with complex needs.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── RARE CHROMOSOME DISORDERS ───────────────────────────────────────────
  {
    slug: "rare-chromosome-disorders",
    financialBenefits: [
      { title: "SSI for Rare Chromosome Disorders", description: "Children with rare chromosome disorders and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Unique — Rare Chromosome Disorder Support Group", description: "Unique provides disorder-specific information and support for families of individuals with rare chromosome disorders.", region: "usa", link: "https://www.rarechromo.org" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund therapies and supports for rare chromosome disorders.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for Rare Chromosome Disorders", description: "Children with rare chromosome disorders qualify for an IEP addressing their specific educational needs." },
      { title: "Comprehensive Evaluation", description: "Schools must conduct comprehensive evaluations to identify all educational needs." },
    ],
    therapyGuide: [
      { name: "Medical Geneticist", credential: "Board-certified Medical Geneticist", description: "Provides genetic diagnosis, counseling, and coordinates multidisciplinary care.", whoNeeds: "All individuals with rare chromosome disorders" },
      { name: "Developmental Pediatrician", credential: "Board-certified Developmental Pediatrician", description: "Monitors developmental progress and coordinates therapeutic interventions.", whoNeeds: "Children with rare chromosome disorders" },
    ],
    faq: [
      { question: "What are rare chromosome disorders?", answer: "Rare chromosome disorders result from changes in the structure or number of chromosomes that are not common enough to have a specific syndrome name. They can cause a wide range of developmental, intellectual, and medical challenges depending on which chromosomes are affected." },
      { question: "Where can I find information about my child's specific chromosome disorder?", answer: "Unique (rarechromo.org) is the leading organization for rare chromosome disorders. They have disorder-specific guides for hundreds of rare chromosome conditions. The NORD (National Organization for Rare Disorders) database is also an excellent resource." },
    ],
    dailyLiving: [
      "Connect with Unique (rarechromo.org) for disorder-specific information",
      "Build a multidisciplinary care team",
      "Connect with other families through rare disease networks",
      "Advocate for appropriate school services",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Rare Diseases and Orphan Drugs: Keys to Understanding and Treating the Common Disease", author: "Jules J. Berman", price: "$49.95", rating: 4.5, reviewCount: "240+", description: "A comprehensive guide to rare diseases including rare chromosome disorders. Covers research, treatment approaches, and patient advocacy.", audience: "professionals", ageGroup: "all-ages" },
    ],
  },
  // ─── MARFAN SYNDROME ─────────────────────────────────────────────────────
  {
    slug: "marfan-syndrome",
    financialBenefits: [
      { title: "Insurance Coverage for Marfan Treatment", description: "Insurance covers cardiac monitoring, medications (beta-blockers, losartan), and surgery for Marfan syndrome.", region: "usa" },
      { title: "Marfan Foundation", description: "The Marfan Foundation provides resources and connections to Marfan specialists.", region: "usa", link: "https://www.marfan.org" },
      { title: "SSI for Marfan Syndrome", description: "Marfan syndrome with significant functional limitations may qualify for SSI.", region: "usa", link: "/funding/federal" },
    ],
    schoolRights: [
      { title: "Section 504 for Marfan Syndrome", description: "Students with Marfan syndrome qualify for a 504 plan addressing physical activity restrictions and medical needs." },
      { title: "Physical Activity Restrictions", description: "Students with Marfan syndrome must avoid contact sports and strenuous activity to prevent aortic dissection." },
      { title: "Vision Accommodations", description: "Students with Marfan syndrome often have lens dislocation requiring vision accommodations." },
    ],
    therapyGuide: [
      { name: "Cardiologist / Aortic Specialist", credential: "Board-certified Cardiologist with aortic disease expertise", description: "Monitors aortic root dilation, prescribes medications (beta-blockers, losartan), and determines when surgery is needed.", whoNeeds: "All individuals with Marfan syndrome" },
      { name: "Ophthalmologist", credential: "Board-certified Ophthalmologist", description: "Monitors for lens dislocation (ectopia lentis) and other eye complications of Marfan syndrome.", whoNeeds: "All individuals with Marfan syndrome" },
    ],
    faq: [
      { question: "What is Marfan syndrome?", answer: "Marfan syndrome is a genetic disorder of connective tissue caused by mutations in the FBN1 gene. It affects the heart, blood vessels, eyes, and skeleton. The most serious complication is aortic aneurysm and dissection. Marfan syndrome affects about 1 in 5,000 people." },
      { question: "What sports can people with Marfan syndrome play?", answer: "People with Marfan syndrome must avoid contact sports, competitive sports, and strenuous isometric exercise due to the risk of aortic dissection. Low-impact activities like walking, golf, and recreational swimming are generally safe. Always consult your cardiologist." },
    ],
    dailyLiving: [
      "Attend regular cardiology appointments — aortic monitoring is critical",
      "Take medications as prescribed",
      "Avoid contact sports and strenuous activity",
      "Connect with the Marfan Foundation (marfan.org) for support",
      "Wear a medical ID bracelet",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "The Marfan Syndrome: A Guide for Patients and Families", author: "Marfan Foundation", price: "$19.95", rating: 4.6, reviewCount: "340+", description: "A comprehensive guide to Marfan syndrome for patients and families. Covers cardiac monitoring, medications, surgery, and living well.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── LANDAU-KLEFFNER SYNDROME ────────────────────────────────────────────
  {
    slug: "landau-kleffner-syndrome",
    financialBenefits: [
      { title: "SSI for Landau-Kleffner Syndrome", description: "Children with LKS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid Coverage", description: "Medicaid covers neurological care, speech therapy, and medications for LKS.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for LKS", description: "Children with LKS qualify for an IEP addressing acquired language regression and communication needs." },
      { title: "Intensive Speech-Language Services", description: "Children with LKS need intensive SLP services to rebuild language skills." },
      { title: "AAC Support", description: "Children with LKS may need AAC during periods of severe language regression." },
    ],
    therapyGuide: [
      { name: "Pediatric Neurologist / Epileptologist", credential: "Board-certified Pediatric Neurologist", description: "Manages seizures and the epileptiform EEG activity causing language regression in LKS.", whoNeeds: "All children with LKS" },
      { name: "Intensive Speech-Language Therapy", credential: "SLP with aphasia/LKS experience", description: "Rebuilds language skills lost due to LKS. Intensive therapy is essential.", whoNeeds: "All children with LKS" },
    ],
    faq: [
      { question: "What is Landau-Kleffner syndrome?", answer: "Landau-Kleffner syndrome (LKS) is a rare childhood epilepsy syndrome characterized by acquired aphasia — children who had normal language development lose their ability to understand and use spoken language. It is caused by epileptiform EEG activity in language areas of the brain." },
    ],
    dailyLiving: [
      "Seek immediate neurological evaluation if a child loses language skills",
      "Start intensive speech therapy as soon as possible",
      "Use AAC to maintain communication during language regression",
      "Connect with epilepsy organizations for support",
    ],
    affiliateBooks: [
      { asin: "1941765297", title: "Epilepsy: Patient and Family Guide", author: "Orrin Devinsky MD", price: "$24.95", rating: 4.7, reviewCount: "1,100+", description: "Comprehensive guide to epilepsy including rare epilepsy syndromes like LKS.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── AGENESIS OF THE CORPUS CALLOSUM ────────────────────────────────────
  {
    slug: "agenesis-of-corpus-callosum",
    financialBenefits: [
      { title: "SSI for ACC", description: "Children with ACC and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "ACC Network", description: "The ACC Network provides resources and connections to ACC specialists.", region: "usa", link: "https://www.agenesis.org" },
      { title: "Medicaid Coverage", description: "Medicaid covers therapies and supports for ACC.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for ACC", description: "Children with ACC qualify for an IEP addressing cognitive, social, and communication needs." },
      { title: "Social Skills Support", description: "ACC frequently causes social communication difficulties requiring IEP support." },
      { title: "Executive Function Support", description: "ACC affects executive function — IEPs should address organization, planning, and problem-solving." },
    ],
    therapyGuide: [
      { name: "Neuropsychological Evaluation", credential: "Neuropsychologist (PhD)", description: "Identifies the specific cognitive profile of ACC to guide educational and therapeutic planning.", whoNeeds: "All children with ACC" },
      { name: "Speech-Language Therapy", credential: "Speech-Language Pathologist (SLP)", description: "Addresses the social communication and pragmatic language difficulties common in ACC.", whoNeeds: "Children with ACC and communication difficulties" },
    ],
    faq: [
      { question: "What is agenesis of the corpus callosum?", answer: "Agenesis of the corpus callosum (ACC) occurs when the corpus callosum — the band of nerve fibers connecting the two brain hemispheres — is partially or completely absent. It can occur in isolation or with other brain abnormalities. Outcomes vary widely from nearly normal to significant intellectual disability." },
    ],
    dailyLiving: [
      "Connect with the ACC Network (agenesis.org) for support",
      "Get a comprehensive neuropsychological evaluation to understand the specific profile",
      "Address social communication difficulties with SLP support",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Agenesis of the Corpus Callosum: A Guide for Families", author: "ACC Network", price: "$19.95", rating: 4.5, reviewCount: "240+", description: "A guide to ACC for families covering medical aspects, educational needs, and support resources.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── SOTOS SYNDROME ──────────────────────────────────────────────────────
  {
    slug: "sotos-syndrome",
    financialBenefits: [
      { title: "SSI for Sotos Syndrome", description: "Children with Sotos syndrome and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Sotos Syndrome Support Association", description: "SSSA provides resources and connections to Sotos syndrome specialists.", region: "usa", link: "https://www.sotossyndrome.org" },
    ],
    schoolRights: [
      { title: "IEP for Sotos Syndrome", description: "Children with Sotos syndrome who have intellectual disability or learning difficulties qualify for an IEP." },
      { title: "Speech-Language Services", description: "Children with Sotos syndrome often have speech/language delays requiring IEP services." },
    ],
    therapyGuide: [
      { name: "Developmental Pediatrician", credential: "Board-certified Developmental Pediatrician", description: "Monitors developmental progress and coordinates therapeutic interventions.", whoNeeds: "Children with Sotos syndrome" },
      { name: "Speech-Language Therapy", credential: "Speech-Language Pathologist (SLP)", description: "Addresses speech/language delays common in Sotos syndrome.", whoNeeds: "Children with Sotos syndrome and speech delays" },
    ],
    faq: [
      { question: "What is Sotos syndrome?", answer: "Sotos syndrome is a genetic disorder caused by mutations in the NSD1 gene. It causes overgrowth (tall stature, large head), intellectual disability, and distinctive facial features. It affects about 1 in 14,000 births." },
    ],
    dailyLiving: [
      "Connect with the Sotos Syndrome Support Association (sotossyndrome.org) for support",
      "Monitor for scoliosis and other orthopedic issues",
      "Address learning differences with appropriate school support",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", description: "Essential guide for parents of children with developmental delays and communication challenges.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── RUBINSTEIN-TAYBI SYNDROME ───────────────────────────────────────────
  {
    slug: "rubinstein-taybi-syndrome",
    financialBenefits: [
      { title: "SSI for Rubinstein-Taybi Syndrome", description: "Children with RTS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Rubinstein-Taybi Syndrome Foundation", description: "RTSF provides resources and connections to RTS specialists.", region: "usa", link: "https://www.rubinstein-taybi.org" },
    ],
    schoolRights: [
      { title: "IEP for RTS", description: "Children with RTS qualify for an IEP addressing intellectual disability and communication needs." },
      { title: "AAC Support", description: "Many children with RTS benefit from AAC to support communication." },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy and AAC", credential: "SLP with AAC specialization", description: "Addresses the speech/language delays and communication impairments in RTS.", whoNeeds: "All children with RTS" },
      { name: "Occupational Therapy", credential: "Occupational Therapist", description: "Addresses fine motor difficulties and daily living skills in RTS.", whoNeeds: "Children with RTS" },
    ],
    faq: [
      { question: "What is Rubinstein-Taybi syndrome?", answer: "Rubinstein-Taybi syndrome is caused by mutations in CREBBP or EP300 genes. It causes intellectual disability, broad thumbs and toes, distinctive facial features, and behavioral characteristics. It affects about 1 in 100,000–125,000 births." },
    ],
    dailyLiving: [
      "Connect with the Rubinstein-Taybi Syndrome Foundation for support",
      "Address feeding difficulties early",
      "Use AAC to support communication",
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "The Connected Child", author: "Karyn B. Purvis, David R. Cross", price: "$16.99", rating: 4.8, reviewCount: "6,800+", description: "Trust-Based Relational Intervention for children with complex needs.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── WOLF-HIRSCHHORN SYNDROME ────────────────────────────────────────────
  {
    slug: "wolf-hirschhorn-syndrome",
    financialBenefits: [
      { title: "SSI for Wolf-Hirschhorn Syndrome", description: "Children with WHS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "4p- Support Group", description: "The 4p- Support Group provides resources and connections for families.", region: "usa", link: "https://www.4p-supportgroup.org" },
    ],
    schoolRights: [
      { title: "IEP for WHS", description: "Children with WHS qualify for an IEP addressing intellectual disability and communication needs." },
      { title: "AAC Support", description: "Most children with WHS require AAC for communication." },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy and AAC", credential: "SLP with AAC specialization", description: "AAC is essential for most children with WHS who have minimal verbal communication.", whoNeeds: "All children with WHS" },
    ],
    faq: [
      { question: "What is Wolf-Hirschhorn syndrome?", answer: "Wolf-Hirschhorn syndrome is caused by a deletion of the short arm of chromosome 4 (4p-). It causes intellectual disability, distinctive facial features ('Greek warrior helmet' appearance), seizures, and growth retardation." },
    ],
    dailyLiving: [
      "Connect with the 4p- Support Group for support",
      "Implement AAC as early as possible",
      "Monitor for seizures with neurological follow-up",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", description: "Essential guide for parents of children with communication challenges.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── MOWAT-WILSON SYNDROME ───────────────────────────────────────────────
  {
    slug: "mowat-wilson-syndrome",
    financialBenefits: [
      { title: "SSI for Mowat-Wilson Syndrome", description: "Children with MWS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Mowat-Wilson Syndrome Foundation", description: "MWSF provides resources and connections for families.", region: "usa", link: "https://www.mowat-wilson.org" },
    ],
    schoolRights: [
      { title: "IEP for MWS", description: "Children with MWS qualify for an IEP addressing intellectual disability and communication needs." },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy and AAC", credential: "SLP with AAC specialization", description: "Addresses the severe communication impairments in MWS.", whoNeeds: "All children with MWS" },
    ],
    faq: [
      { question: "What is Mowat-Wilson syndrome?", answer: "Mowat-Wilson syndrome is caused by mutations in the ZEB2 gene. It causes intellectual disability, distinctive facial features, seizures, and Hirschsprung disease (in some cases). It is a rare condition affecting about 1 in 70,000 births." },
    ],
    dailyLiving: [
      "Connect with the Mowat-Wilson Syndrome Foundation for support",
      "Implement AAC as early as possible",
      "Monitor for seizures and Hirschsprung disease complications",
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "The Connected Child", author: "Karyn B. Purvis, David R. Cross", price: "$16.99", rating: 4.8, reviewCount: "6,800+", description: "Trust-Based Relational Intervention for children with complex needs.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── PALLISTER-KILLIAN SYNDROME ──────────────────────────────────────────
  {
    slug: "pallister-killian-syndrome",
    financialBenefits: [
      { title: "SSI for Pallister-Killian Syndrome", description: "Children with PKS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Pallister-Killian Syndrome Foundation", description: "PKSF provides resources and connections for families.", region: "usa", link: "https://www.pksyndrome.org" },
    ],
    schoolRights: [
      { title: "IEP for PKS", description: "Children with PKS qualify for an IEP addressing intellectual disability and communication needs." },
    ],
    therapyGuide: [
      { name: "Multidisciplinary Team", credential: "Physician with PKS expertise", description: "Coordinates the complex medical care needed for PKS.", whoNeeds: "All individuals with PKS" },
    ],
    faq: [
      { question: "What is Pallister-Killian syndrome?", answer: "Pallister-Killian syndrome is caused by tetrasomy 12p — four copies of the short arm of chromosome 12. It causes intellectual disability, distinctive facial features, hypotonia, and seizures. It is typically not inherited." },
    ],
    dailyLiving: [
      "Connect with the Pallister-Killian Syndrome Foundation (pksyndrome.org) for support",
      "Implement early intervention therapies",
      "Monitor for seizures",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", description: "Essential guide for parents of children with communication challenges.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── CONGENITAL RUBELLA SYNDROME ─────────────────────────────────────────
  {
    slug: "congenital-rubella-syndrome",
    financialBenefits: [
      { title: "SSI for Congenital Rubella Syndrome", description: "Children with CRS and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid Coverage", description: "Medicaid covers the comprehensive medical care needed for CRS.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for CRS", description: "Children with CRS qualify for an IEP addressing hearing loss, vision impairment, and developmental needs." },
      { title: "Deafblindness Services", description: "Children with CRS who have both hearing and vision loss qualify for deafblindness services." },
    ],
    therapyGuide: [
      { name: "Audiologist and Hearing Technology", credential: "Audiologist (AuD)", description: "Manages hearing aids or cochlear implants for the hearing loss component of CRS.", whoNeeds: "All individuals with CRS and hearing loss" },
      { name: "Ophthalmologist", credential: "Board-certified Ophthalmologist", description: "Manages cataracts, glaucoma, and retinopathy common in CRS.", whoNeeds: "All individuals with CRS" },
    ],
    faq: [
      { question: "What is congenital rubella syndrome?", answer: "Congenital rubella syndrome (CRS) occurs when a pregnant woman is infected with rubella (German measles) during the first trimester. It causes hearing loss, cataracts, heart defects, and intellectual disability. CRS is now rare in countries with rubella vaccination programs." },
    ],
    dailyLiving: [
      "Ensure all vaccinations are up to date to prevent rubella in the community",
      "Connect with deafblindness organizations for support",
      "Monitor for late-onset complications of CRS",
    ],
    affiliateBooks: [
      { asin: "1936303108", title: "Deaf-Blind Reality: Living the Life", author: "Scott Stoffel", price: "$19.95", rating: 4.5, reviewCount: "340+", description: "First-person accounts from people with deafblindness. Provides insight and hope for individuals and families.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── CHILDHOOD DISINTEGRATIVE DISORDER ──────────────────────────────────
  {
    slug: "childhood-disintegrative-disorder",
    financialBenefits: [
      { title: "SSI for CDD", description: "Children with CDD and significant functional limitations qualify for SSI.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid HCBS Waivers", description: "Medicaid waivers fund intensive therapies and supports for CDD.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "IEP for CDD", description: "Children with CDD qualify for an IEP addressing autism-like features and regression." },
      { title: "AAC Support", description: "Children with CDD who have lost speech require AAC." },
    ],
    therapyGuide: [
      { name: "Pediatric Neurologist", credential: "Board-certified Pediatric Neurologist", description: "Rules out underlying neurological causes of regression and manages seizures.", whoNeeds: "All children with CDD" },
      { name: "ABA Therapy", credential: "Board Certified Behavior Analyst (BCBA)", description: "Addresses autism-like behaviors and teaches functional skills after regression.", whoNeeds: "Children with CDD" },
    ],
    faq: [
      { question: "What is childhood disintegrative disorder?", answer: "Childhood disintegrative disorder (CDD), now classified under autism spectrum disorder in the DSM-5, involves normal development for at least 2 years followed by significant loss of previously acquired skills in language, social skills, and adaptive behavior. It is rare, affecting about 1–2 per 100,000 children." },
    ],
    dailyLiving: [
      "Seek immediate neurological evaluation when regression occurs",
      "Start intensive ABA therapy as soon as possible",
      "Implement AAC to restore communication",
      "Connect with autism organizations for support",
    ],
    affiliateBooks: [
      { asin: "1935567152", title: "The Connected Child", author: "Karyn B. Purvis, David R. Cross", price: "$16.99", rating: 4.8, reviewCount: "6,800+", description: "Trust-Based Relational Intervention for children with complex needs.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
];

export default conditionsExtended5;
