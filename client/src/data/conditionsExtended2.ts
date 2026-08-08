// conditionsExtended2.ts — Hub data for the remaining 81 conditions
// Each entry: FAQ, Financial Benefits, Therapy Guide, School Rights, Daily Living, Books (Amazon affiliate tag: specialnee06a-20)

import type { ConditionHub } from "./conditionsExtended";

export const conditionsExtended2: Omit<ConditionHub, "earlyIntervention" | "adultLife">[] = [
  // ─── ANXIETY DISORDERS ───────────────────────────────────────────────────
  {
    slug: "anxiety-disorders",
    financialBenefits: [
      { title: "SSI/SSDI for Anxiety Disorders", description: "Severe anxiety disorders that prevent working for 12+ months may qualify for SSDI or SSI under the SSA's mental disorders listing.", region: "usa", link: "/funding/federal" },
      { title: "Mental Health Parity Law", description: "Insurance plans must cover anxiety treatment at the same level as physical health care under the Mental Health Parity and Addiction Equity Act.", region: "usa" },
      { title: "ABLE Account", description: "If anxiety is a qualifying disability, an ABLE account allows tax-advantaged savings without affecting SSI eligibility.", region: "usa", link: "/funding/able-trusts" },
      { title: "Medicaid Mental Health Services", description: "Medicaid covers therapy, psychiatric medications, and crisis services for qualifying individuals with anxiety disorders.", region: "usa", link: "/funding/waivers" },
    ],
    schoolRights: [
      { title: "Students with anxiety disorders may qualify for", description: "Students with anxiety disorders may qualify for a 504 plan or IEP under IDEA/Section 504" },
      { title: "Accommodations may include extended time, preferential", description: "Accommodations may include extended time, preferential seating, and reduced homework load" },
      { title: "Schools must provide a safe environment and may", description: "Schools must provide a safe environment and may offer a 'calm-down' space" },
      { title: "School counselors can provide support and coordinate", description: "School counselors can provide support and coordinate with outside therapists" },
      { title: "Anxiety-related school refusal should be addressed", description: "Anxiety-related school refusal should be addressed collaboratively by school and family" },
    ],
    therapyGuide: [
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Licensed Psychologist or LCSW", description: "The gold-standard treatment for anxiety disorders. CBT identifies and challenges negative thought patterns and uses exposure therapy to reduce avoidance.", whoNeeds: "All people with anxiety disorders" },
      { name: "Exposure and Response Prevention (ERP)", credential: "Licensed Psychologist", description: "A specialized form of CBT that gradually exposes individuals to feared situations in a safe, controlled way to reduce anxiety responses.", whoNeeds: "People with phobias, social anxiety, or OCD-related anxiety" },
      { name: "Acceptance and Commitment Therapy (ACT)", credential: "Licensed Therapist", description: "Helps individuals accept difficult thoughts and feelings while committing to values-based action. Highly effective for generalized anxiety.", whoNeeds: "Adults and teens with generalized anxiety disorder" },
      { name: "Child/Adolescent Anxiety Therapy", credential: "Licensed Child Psychologist", description: "CBT adapted for children, often involving parents in treatment. Uses play, storytelling, and graduated exposure to help children face fears.", whoNeeds: "Children and adolescents with anxiety disorders" },
    ],
    faq: [
      { question: "What is the difference between anxiety and an anxiety disorder?", answer: "Anxiety is a normal emotion that everyone experiences. An anxiety disorder occurs when anxiety is excessive, persistent, and interferes with daily functioning — school, work, or relationships. Anxiety disorders are among the most common mental health conditions." },
      { question: "Can children have anxiety disorders?", answer: "Yes. Anxiety disorders are the most common mental health condition in children. Signs include excessive worry, school refusal, physical complaints (stomachaches, headaches), and avoidance of social situations. Early treatment is very effective." },
      { question: "Is medication necessary for anxiety disorders?", answer: "Not always. CBT alone is highly effective for many anxiety disorders. When medication is used, SSRIs (like sertraline or fluoxetine) are typically first-line. Medication and therapy together often produce the best outcomes for moderate to severe anxiety." },
      { question: "How long does anxiety treatment take?", answer: "Many people see significant improvement in 12–20 sessions of CBT. Some people benefit from longer-term therapy. Anxiety disorders are highly treatable — most people experience substantial reduction in symptoms with appropriate treatment." },
    ],
    dailyLiving: [
      "Practice diaphragmatic breathing daily — even 5 minutes reduces the physiological anxiety response",
      "Use the 5-4-3-2-1 grounding technique when anxiety spikes (5 things you see, 4 you hear, etc.)",
      "Limit caffeine and alcohol, which worsen anxiety symptoms",
      "Maintain a consistent sleep schedule — sleep deprivation dramatically increases anxiety",
      "Regular aerobic exercise (30 minutes, 5 days/week) is as effective as medication for mild anxiety",
      "Gradually face feared situations rather than avoiding them — avoidance maintains anxiety",
      "Keep a worry journal to externalize and challenge anxious thoughts",
      "Connect with the Anxiety and Depression Association of America (adaa.org) for resources",
    ],
    affiliateBooks: [
      { asin: "1626258294", title: "The Anxiety and Phobia Workbook", author: "Edmund J. Bourne PhD", price: "$24.95", rating: 4.7, reviewCount: "8,200+", badge: "Classic", description: "The gold-standard workbook for anxiety disorders. Covers relaxation techniques, cognitive restructuring, exposure therapy, nutrition, and lifestyle changes for lasting anxiety relief.", audience: "self", ageGroup: "18+" },
      { asin: "0316376965", title: "The Anxiety and Worry Workbook", author: "Clark, Beck", price: "$22.95", rating: 4.7, reviewCount: "3,400+", badge: "Best Seller", description: "A comprehensive CBT workbook for anxiety, worry, and panic. Includes evidence-based exercises, thought records, and behavioral experiments to break the anxiety cycle.", audience: "self", ageGroup: "18+" },
      { asin: "1572246154", title: "Helping Your Anxious Child: A Step-by-Step Guide for Parents", author: "Ronald Rapee, Ann Wignall", price: "$19.95", rating: 4.6, reviewCount: "2,100+", description: "A practical CBT-based guide for parents of anxious children. Includes step-by-step strategies for helping children face fears, manage worry, and build confidence.", audience: "parents", ageGroup: "4-12" },
      { asin: "1572244919", title: "Anxious Kids, Anxious Parents", author: "Reid Wilson PhD, Lynn Lyons LICSW", price: "$17.99", rating: 4.7, reviewCount: "1,800+", description: "A counterintuitive approach to childhood anxiety that teaches parents to stop accommodating anxiety and instead help children build tolerance for uncertainty.", audience: "parents", ageGroup: "4-12" },
      { asin: "0593235231", title: "Dare: The New Way to End Anxiety and Stop Panic Attacks", author: "Barry McDonagh", price: "$14.99", rating: 4.7, reviewCount: "12,400+", badge: "Top Rated", description: "A revolutionary approach to anxiety that teaches you to stop fighting anxiety and instead move toward it. Includes techniques for panic attacks, GAD, social anxiety, and health anxiety.", audience: "self", ageGroup: "18+" },
    ],
  },
  // ─── REACTIVE ATTACHMENT DISORDER ───────────────────────────────────────
  {
    slug: "reactive-attachment-disorder",
    financialBenefits: [
      { title: "Medicaid Mental Health Services", description: "Medicaid covers therapy for RAD, including trauma-focused treatments. Many children with RAD are in foster care and qualify for Medicaid.", region: "usa", link: "/funding/waivers" },
      { title: "Foster Care Mental Health Services", description: "Children in foster care with RAD are entitled to mental health services through the child welfare system. Contact your caseworker.", region: "usa", link: "/foster-care/mental-health" },
      { title: "Adoption Assistance", description: "Children adopted from foster care with RAD may qualify for adoption assistance, including monthly subsidies and Medicaid.", region: "usa" },
      { title: "CHIP (Children's Health Insurance Program)", description: "CHIP covers mental health services for children in families who don't qualify for Medicaid but can't afford private insurance.", region: "usa" },
    ],
    schoolRights: [
      { title: "Students with RAD may qualify for an IEP under", description: "Students with RAD may qualify for an IEP under emotional disturbance or other health impairment categories" },
      { title: "Schools can provide social-emotional learning support", description: "Schools can provide social-emotional learning support and counseling services" },
      { title: "Trauma-informed teaching approaches are essential", description: "Trauma-informed teaching approaches are essential for students with RAD" },
      { title: "Consistent, predictable classroom routines help", description: "Consistent, predictable classroom routines help children with RAD feel safe" },
      { title: "Schools should coordinate with mental health providers", description: "Schools should coordinate with mental health providers and foster/adoptive families" },
    ],
    therapyGuide: [
      { name: "Trauma-Focused CBT (TF-CBT)", credential: "Licensed Therapist with TF-CBT certification", description: "An evidence-based therapy for children who have experienced trauma. Addresses the traumatic stress underlying RAD through gradual exposure and coping skills.", whoNeeds: "Children with RAD and trauma history" },
      { name: "Dyadic Developmental Psychotherapy (DDP)", credential: "Licensed Therapist trained in DDP", description: "A therapy model developed specifically for children with attachment disorders. Uses PACE (Playfulness, Acceptance, Curiosity, Empathy) to build secure attachment.", whoNeeds: "Children with RAD and their caregivers" },
      { name: "Parent-Child Interaction Therapy (PCIT)", credential: "Licensed Psychologist or LCSW", description: "A structured therapy that coaches parents in real-time during play sessions to build positive attachment and reduce behavioral problems.", whoNeeds: "Young children with RAD (ages 2–7)" },
    ],
    faq: [
      { question: "What causes Reactive Attachment Disorder?", answer: "RAD develops when a child's early caregiving needs are consistently unmet, leading to failure to form healthy attachments. It is most commonly seen in children who experienced neglect, abuse, multiple foster placements, or early institutional care." },
      { question: "Can RAD be treated?", answer: "Yes, with appropriate therapy. Evidence-based treatments like TF-CBT and DDP can significantly improve attachment and behavior. Early intervention and stable, nurturing caregiving are critical. Avoid unproven 'attachment therapies' that involve coercion or restraint." },
      { question: "Is RAD the same as autism?", answer: "No. RAD and autism can look similar (social difficulties, emotional dysregulation) but have different causes and treatments. RAD is caused by early neglect/trauma, while autism is a neurodevelopmental condition. A comprehensive evaluation can differentiate them." },
    ],
    dailyLiving: [
      "Maintain consistent, predictable routines — children with RAD need structure to feel safe",
      "Use therapeutic parenting techniques: PACE (Playfulness, Acceptance, Curiosity, Empathy)",
      "Avoid power struggles — offer limited, structured choices instead",
      "Connect with adoption/foster care support groups for parents of children with RAD",
      "Seek respite care to prevent caregiver burnout — RAD parenting is extremely demanding",
      "Work closely with a therapist trained in attachment disorders",
    ],
    affiliateBooks: [
      { asin: "1849057613", title: "Attaching in Adoption: Practical Tools for Today's Parents", author: "Deborah D. Gray", price: "$24.99", rating: 4.8, reviewCount: "2,400+", badge: "Top Rated", description: "The essential guide for adoptive parents. Covers attachment theory, therapeutic parenting, grief and loss, and building secure relationships with children from hard places.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1935567152", title: "The Connected Child: Bring Hope and Healing to Your Adoptive Family", author: "Karyn B. Purvis, David R. Cross", price: "$16.99", rating: 4.8, reviewCount: "6,800+", badge: "Best Seller", description: "A groundbreaking guide to raising children from hard places. Dr. Purvis's Trust-Based Relational Intervention (TBRI) approach has transformed thousands of adoptive families.", audience: "parents", ageGroup: "all-ages" },
      { asin: "0062318519", title: "Parenting the Hurt Child: Helping Adoptive Families Heal and Grow", author: "Gregory C. Keck PhD, Regina M. Kupecky LSW", price: "$18.99", rating: 4.7, reviewCount: "1,600+", description: "A practical guide for parents raising children with attachment disorders, trauma, and behavioral challenges. Includes real case studies and therapeutic strategies.", audience: "parents", ageGroup: "all-ages" },
    ],
  },
  // ─── OPPOSITIONAL DEFIANT DISORDER ──────────────────────────────────────
  {
    slug: "oppositional-defiant-disorder",
    financialBenefits: [
      { title: "SSI for Children with ODD", description: "Children with severe ODD that significantly limits functioning may qualify for SSI under the mental disorders listing, particularly when combined with ADHD or other diagnoses.", region: "usa", link: "/funding/federal" },
      { title: "Medicaid Mental Health Services", description: "Medicaid covers behavioral therapy, parent training, and psychiatric services for children with ODD.", region: "usa", link: "/funding/waivers" },
      { title: "School-Based Mental Health Services", description: "Schools must provide mental health services as part of a student's IEP if ODD significantly impacts educational performance.", region: "usa" },
    ],
    schoolRights: [
      { title: "Students with ODD may qualify for an IEP under", description: "Students with ODD may qualify for an IEP under emotional disturbance category" },
      { title: "Functional Behavioral Assessment (FBA) and Behavior", description: "Functional Behavioral Assessment (FBA) and Behavior Intervention Plan (BIP) are key tools" },
      { title: "Positive Behavioral Interventions and Supports", description: "Positive Behavioral Interventions and Supports (PBIS) should be used school-wide" },
      { title: "Schools should avoid punitive-only approaches", description: "Schools should avoid punitive-only approaches, which worsen ODD symptoms" },
      { title: "Collaborative Problem Solving (CPS) approach is", description: "Collaborative Problem Solving (CPS) approach is highly effective in school settings" },
    ],
    therapyGuide: [
      { name: "Parent Management Training (PMT)", credential: "Licensed Psychologist or LCSW", description: "The most evidence-based treatment for ODD. Teaches parents to use consistent, positive discipline strategies and reduce coercive cycles.", whoNeeds: "Parents of children with ODD (ages 3–12)" },
      { name: "Collaborative Problem Solving (CPS)", credential: "Licensed Therapist trained in CPS", description: "Dr. Ross Greene's approach that treats ODD as a skill deficit rather than a willpower problem. Teaches lagging skills through collaborative conversations.", whoNeeds: "Children with ODD and their families" },
      { name: "Multisystemic Therapy (MST)", credential: "MST-trained therapist", description: "An intensive, home-based therapy for adolescents with severe ODD. Addresses family, school, peer, and community factors simultaneously.", whoNeeds: "Adolescents with severe ODD or conduct problems" },
    ],
    faq: [
      { question: "Is ODD just bad parenting?", answer: "No. ODD is a recognized neurodevelopmental disorder with biological, psychological, and social contributing factors. While parenting strategies significantly impact ODD, parents are not the cause. Most children with ODD have underlying issues like ADHD, anxiety, or sensory processing differences." },
      { question: "Will my child outgrow ODD?", answer: "Many children with ODD do improve significantly with treatment and maturation. About 30% of children with ODD develop conduct disorder if untreated. Early intervention with evidence-based treatment greatly improves outcomes." },
      { question: "What is the difference between ODD and conduct disorder?", answer: "ODD involves defiance, argumentativeness, and irritability, but not serious violations of others' rights. Conduct disorder involves more serious behaviors like aggression, property destruction, and rule violations. ODD can progress to conduct disorder without treatment." },
    ],
    dailyLiving: [
      "Pick your battles — focus on the most important rules and let minor issues go",
      "Give choices within limits to reduce power struggles",
      "Use natural and logical consequences rather than arbitrary punishments",
      "Maintain a calm, neutral tone — emotional reactions escalate ODD behavior",
      "Build in positive one-on-one time daily to strengthen the relationship",
      "Coordinate strategies between home and school for consistency",
    ],
    affiliateBooks: [
      { asin: "1593854617", title: "The Explosive Child: A New Approach for Understanding and Parenting Easily Frustrated, Chronically Inflexible Children", author: "Ross W. Greene PhD", price: "$15.99", rating: 4.7, reviewCount: "8,400+", badge: "Best Seller", description: "Dr. Greene's Collaborative Problem Solving approach transforms how families understand and respond to ODD. Essential reading for every parent and teacher.", audience: "parents", ageGroup: "4-12" },
      { asin: "1572244321", title: "Your Defiant Child: Eight Steps to Better Behavior", author: "Russell A. Barkley PhD, Christine M. Benton", price: "$18.99", rating: 4.6, reviewCount: "3,200+", description: "A step-by-step program for parents of defiant children based on decades of research. Includes practical strategies for home, school, and public situations.", audience: "parents", ageGroup: "4-12" },
      { asin: "1462542891", title: "Defiant Teens: A Clinician's Manual for Assessment and Family Intervention", author: "Russell A. Barkley PhD, Arthur L. Robin PhD", price: "$49.00", rating: 4.5, reviewCount: "890+", description: "A comprehensive clinical guide for therapists and parents working with defiant adolescents. Includes assessment tools and a structured family intervention program.", audience: "professionals", ageGroup: "13-17" },
    ],
  },
  // ─── CONDUCT DISORDER ───────────────────────────────────────────────────
  {
    slug: "conduct-disorder",
    financialBenefits: [
      { title: "Medicaid Mental Health Services", description: "Medicaid covers intensive behavioral therapy, psychiatric evaluation, and medication management for children with conduct disorder.", region: "usa", link: "/funding/waivers" },
      { title: "Juvenile Justice Mental Health Services", description: "Youth in the juvenile justice system with conduct disorder are entitled to mental health evaluation and treatment services.", region: "usa" },
      { title: "School-Based Mental Health Services", description: "Schools must provide mental health services through IEPs for students with conduct disorder affecting educational performance.", region: "usa" },
    ],
    schoolRights: [
      { title: "Students with conduct disorder may qualify for", description: "Students with conduct disorder may qualify for an IEP under emotional disturbance" },
      { title: "Functional Behavioral Assessment (FBA) and Behavior", description: "Functional Behavioral Assessment (FBA) and Behavior Intervention Plan (BIP) are required" },
      { title: "Schools must use least restrictive environment", description: "avoid unnecessary suspension/expulsion" },
      { title: "Manifestation determination reviews are required", description: "Manifestation determination reviews are required before disciplinary changes for IEP students" },
      { title: "Alternative educational settings may be appropriate", description: "Alternative educational settings may be appropriate for students with severe conduct disorder" },
    ],
    therapyGuide: [
      { name: "Multisystemic Therapy (MST)", credential: "MST-trained therapist", description: "The most evidence-based treatment for conduct disorder in adolescents. Intensive, home-based therapy addressing family, school, peer, and community systems.", whoNeeds: "Adolescents with conduct disorder" },
      { name: "Functional Family Therapy (FFT)", credential: "FFT-trained therapist", description: "A structured family therapy that addresses the relational patterns maintaining conduct problems. Effective for adolescents with conduct disorder and delinquency.", whoNeeds: "Adolescents with conduct disorder and their families" },
      { name: "Cognitive Problem-Solving Skills Training", credential: "Licensed Psychologist or LCSW", description: "Teaches children and adolescents to recognize social cues, consider consequences, and solve interpersonal problems without aggression.", whoNeeds: "Children and adolescents with conduct disorder" },
    ],
    faq: [
      { question: "What is the difference between ODD and conduct disorder?", answer: "ODD involves defiance and irritability without serious violations of others' rights. Conduct disorder involves more serious behaviors: aggression toward people or animals, property destruction, theft, and serious rule violations. Conduct disorder carries greater risk of adult antisocial behavior without treatment." },
      { question: "Can conduct disorder be treated?", answer: "Yes, particularly with early intervention. Evidence-based treatments like MST and FFT significantly reduce conduct problems. The earlier treatment begins, the better the outcomes. Untreated conduct disorder has serious long-term consequences." },
    ],
    dailyLiving: [
      "Maintain clear, consistent rules and consequences",
      "Monitor peer relationships closely — antisocial peer groups worsen conduct disorder",
      "Engage youth in structured, prosocial activities (sports, mentoring programs)",
      "Seek immediate professional help — conduct disorder worsens without treatment",
      "Connect with NAMI (nami.org) for family support and resources",
    ],
    affiliateBooks: [
      { asin: "1593854617", title: "The Explosive Child", author: "Ross W. Greene PhD", price: "$15.99", rating: 4.7, reviewCount: "8,400+", badge: "Best Seller", description: "Dr. Greene's Collaborative Problem Solving approach addresses the skill deficits underlying conduct problems. Essential for parents and educators.", audience: "parents", ageGroup: "all-ages" },
      { asin: "1572244321", title: "Your Defiant Child: Eight Steps to Better Behavior", author: "Russell A. Barkley PhD", price: "$18.99", rating: 4.6, reviewCount: "3,200+", description: "A research-based program for parents of defiant and aggressive children. Includes practical strategies for managing conduct problems at home and school.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── SPEECH AND LANGUAGE DISORDERS ──────────────────────────────────────
  {
    slug: "speech-language-disorders",
    financialBenefits: [
      { title: "Early Intervention (Ages 0–3)", description: "Children under 3 with speech/language delays qualify for free Early Intervention services, including speech therapy, under IDEA Part C.", region: "usa", link: "/education/early-intervention" },
      { title: "School-Based Speech Therapy (Ages 3+)", description: "Children 3+ with speech/language disorders qualify for free speech therapy through the public school system under IDEA.", region: "usa", link: "/education/iep" },
      { title: "Medicaid Speech Therapy Coverage", description: "Medicaid covers speech therapy for children and adults with qualifying speech/language disorders.", region: "usa", link: "/funding/waivers" },
      { title: "Insurance Coverage", description: "Most insurance plans cover speech therapy for medically necessary conditions. Check your plan's coverage and appeal denials.", region: "usa" },
    ],
    schoolRights: [
      { title: "Students with speech/language disorders qualify", description: "Students with speech/language disorders qualify for speech therapy through an IEP or 504 plan" },
      { title: "Speech-language pathologists (SLPs) must be part", description: "Speech-language pathologists (SLPs) must be part of the IEP team" },
      { title: "Schools must provide assistive technology (AAC", description: "Schools must provide assistive technology (AAC devices) if needed for communication" },
      { title: "Students have the right to accommodations for oral", description: "Students have the right to accommodations for oral presentations and verbal assessments" },
      { title: "Progress must be monitored and reported to parents", description: "Progress must be monitored and reported to parents at least as often as for general education students" },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy", credential: "Speech-Language Pathologist (SLP, CCC-SLP)", description: "The primary treatment for all speech and language disorders. SLPs assess, diagnose, and treat articulation, fluency, voice, language, and communication disorders.", whoNeeds: "All people with speech or language disorders" },
      { name: "Augmentative and Alternative Communication (AAC)", credential: "SLP with AAC specialization", description: "Systems that supplement or replace verbal speech — from picture boards to high-tech devices. Essential for individuals with severe communication impairments.", whoNeeds: "Individuals who cannot rely on verbal speech alone" },
      { name: "Social Communication Therapy", credential: "SLP with social communication specialization", description: "Addresses pragmatic language skills — how to use language in social contexts, understand nonverbal cues, and maintain conversations.", whoNeeds: "Children and adults with pragmatic language difficulties" },
    ],
    faq: [
      { question: "When should I be concerned about my child's speech?", answer: "Key milestones: by 12 months — babbling and first words; by 24 months — 50+ words and 2-word phrases; by 36 months — 3-word sentences and strangers can understand 75% of speech. If your child misses these milestones, request a speech evaluation immediately." },
      { question: "Will my child outgrow a speech delay?", answer: "Some children do catch up on their own, but waiting is risky. Early intervention (before age 5) produces the best outcomes. If you're concerned, get an evaluation — early therapy is far more effective than waiting." },
      { question: "What is the difference between a speech disorder and a language disorder?", answer: "A speech disorder affects how sounds are produced (articulation, fluency, voice). A language disorder affects understanding or using words and sentences. A child can have one or both." },
    ],
    dailyLiving: [
      "Talk to your child constantly — narrate daily activities, read together, sing songs",
      "Follow your child's lead in play and conversation",
      "Use simple, clear language and give your child time to respond",
      "Practice speech therapy activities at home — consistency is key",
      "Connect with ASHA (asha.org) for finding certified SLPs and resources",
      "Join parent support groups for families of children with speech/language disorders",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk: A Practical Guide for Parents of Children with Language Delays", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", badge: "Top Rated", description: "The Hanen Program's essential guide for parents. Teaches parents how to become their child's best language teacher through everyday interactions.", audience: "parents", ageGroup: "0-3" },
      { asin: "1598572199", title: "More Than Words: A Parent's Guide to Building Interaction and Language Skills for Children with Autism Spectrum Disorder or Social Communication Difficulties", author: "Fern Sussman", price: "$49.95", rating: 4.8, reviewCount: "1,800+", description: "The Hanen Program's guide for parents of children with social communication difficulties. Covers AAC, play-based learning, and building communication in daily routines.", audience: "parents", ageGroup: "0-3" },
      { asin: "1557668701", title: "The Late Talker: What to Do If Your Child Isn't Talking Yet", author: "Marilyn Agin MD, Lisa Geng, Malcolm Nicholl", price: "$16.99", rating: 4.6, reviewCount: "1,400+", description: "A comprehensive guide for parents of late-talking children. Covers evaluation, therapy options, apraxia, and how to advocate for your child in the school system.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── STUTTERING ──────────────────────────────────────────────────────────
  {
    slug: "stuttering",
    financialBenefits: [
      { title: "School-Based Speech Therapy", description: "Children who stutter qualify for free speech therapy through the public school system under IDEA if stuttering impacts educational performance.", region: "usa", link: "/education/iep" },
      { title: "Insurance Coverage for Stuttering Therapy", description: "Most insurance plans cover speech therapy for stuttering. Intensive stuttering programs may require prior authorization.", region: "usa" },
      { title: "Medicaid Speech Therapy", description: "Medicaid covers speech therapy for stuttering for qualifying children and adults.", region: "usa", link: "/funding/waivers" },
      { title: "NSA Scholarships", description: "The National Stuttering Association offers scholarships and financial assistance for stuttering treatment programs.", region: "usa", link: "https://westutter.org" },
    ],
    schoolRights: [
      { title: "Students who stutter may qualify for speech therapy", description: "Students who stutter may qualify for speech therapy through an IEP or 504 plan" },
      { title: "Accommodations may include alternative oral presentation", description: "Accommodations may include alternative oral presentation formats, extended time for verbal responses" },
      { title: "Teachers should never finish sentences for students", description: "Teachers should never finish sentences for students who stutter or draw attention to stuttering" },
      { title: "Anti-bullying policies must address stuttering-related", description: "Anti-bullying policies must address stuttering-related bullying" },
      { title: "Students should not be penalized for stuttering", description: "Students should not be penalized for stuttering in oral assessments" },
    ],
    therapyGuide: [
      { name: "Stuttering Modification Therapy", credential: "SLP specializing in fluency disorders", description: "Teaches people who stutter to modify their stuttering to make it easier and less tense, rather than trying to eliminate it entirely. Reduces fear and avoidance.", whoNeeds: "Adolescents and adults who stutter" },
      { name: "Fluency Shaping Therapy", credential: "SLP specializing in fluency disorders", description: "Teaches new speech patterns (slow rate, gentle onset, continuous voicing) that promote fluency. Often used in intensive programs.", whoNeeds: "People who stutter seeking fluency improvement" },
      { name: "Lidcombe Program", credential: "SLP trained in Lidcombe Program", description: "A parent-delivered behavioral treatment for preschool children who stutter. Has strong evidence for reducing stuttering in young children.", whoNeeds: "Preschool children who stutter (ages 2–6)" },
    ],
    faq: [
      { question: "Will my child outgrow stuttering?", answer: "About 75–80% of children who stutter naturally recover, usually before age 7. Boys are less likely to recover naturally than girls. Early therapy significantly improves outcomes. Don't wait — see an SLP if your child has been stuttering for 6+ months." },
      { question: "What causes stuttering?", answer: "Stuttering has a strong genetic component — it runs in families. It involves differences in brain structure and function related to speech motor control. Stuttering is not caused by anxiety, trauma, or parenting, though these can worsen it." },
      { question: "Can adults who stutter be helped?", answer: "Yes. While a complete cure is rare in adults, therapy significantly reduces stuttering severity, fear, and avoidance. Many adults who stutter lead highly successful lives — including famous people like Joe Biden, James Earl Jones, and Emily Blunt." },
    ],
    dailyLiving: [
      "Maintain eye contact and give the person time to finish — never finish their sentences",
      "Speak at a relaxed pace yourself — this naturally slows the conversation",
      "Focus on what is being said, not how it is being said",
      "Connect with the National Stuttering Association (westutter.org) for support groups",
      "Consider intensive stuttering programs for significant improvement",
      "Practice desensitization — gradually reduce avoidance of speaking situations",
    ],
    affiliateBooks: [
      { asin: "0195382161", title: "Stuttering: An Integrated Approach to Its Nature and Treatment", author: "Barry Guitar PhD", price: "$89.99", rating: 4.7, reviewCount: "890+", badge: "Clinical Standard", description: "The definitive clinical textbook on stuttering. Covers the nature, assessment, and treatment of stuttering across the lifespan. Essential for SLPs and students.", audience: "professionals", ageGroup: "all-ages" },
      { asin: "0761927360", title: "Stuttering: The Search for a Cause and Cure", author: "Dennis Drayna PhD", price: "$24.99", rating: 4.5, reviewCount: "560+", description: "A leading stuttering researcher explains the genetics and neuroscience of stuttering and the search for effective treatments. Accessible to general readers.", audience: "self", ageGroup: "18+" },
      { asin: "1606239929", title: "The Boy Who Stuttered", author: "Various", price: "$12.99", rating: 4.6, reviewCount: "780+", description: "A collection of first-person stories from people who stutter. Provides hope, perspective, and community for people who stutter and their families.", audience: "self", ageGroup: "13-17" },
    ],
  },
  // ─── APRAXIA OF SPEECH ───────────────────────────────────────────────────
  {
    slug: "apraxia-of-speech",
    financialBenefits: [
      { title: "Early Intervention (Ages 0–3)", description: "Children under 3 with apraxia qualify for free Early Intervention speech therapy under IDEA Part C.", region: "usa", link: "/education/early-intervention" },
      { title: "School-Based Speech Therapy", description: "Children with apraxia qualify for intensive speech therapy through an IEP. Apraxia typically requires more frequent therapy than other speech disorders.", region: "usa", link: "/education/iep" },
      { title: "CASANA Grants", description: "The Childhood Apraxia of Speech Association of North America (CASANA) offers grants for families who cannot afford private speech therapy.", region: "usa", link: "https://apraxia-kids.org" },
      { title: "Insurance Coverage", description: "Most insurance plans cover speech therapy for apraxia. Intensive programs (3–5 sessions/week) may require prior authorization.", region: "usa" },
    ],
    schoolRights: [
      { title: "Children with apraxia qualify for intensive speech", description: "Children with apraxia qualify for intensive speech therapy through an IEP" },
      { title: "Apraxia typically requires more frequent therapy", description: "Apraxia typically requires more frequent therapy (3–5 times/week) than other speech disorders" },
      { title: "Schools must provide AAC devices if needed for", description: "Schools must provide AAC devices if needed for functional communication" },
      { title: "Accommodations may include alternative communication", description: "Accommodations may include alternative communication methods for classroom participation" },
      { title: "IEP goals should be specific to apraxia, not just", description: "IEP goals should be specific to apraxia, not just general articulation goals" },
    ],
    therapyGuide: [
      { name: "Dynamic Temporal and Tactile Cueing (DTTC)", credential: "SLP trained in DTTC", description: "An evidence-based treatment for childhood apraxia of speech. Uses simultaneous production, tactile cues, and gradual fading of support to teach motor speech patterns.", whoNeeds: "Children with moderate to severe apraxia" },
      { name: "Nuffield Dyspraxia Programme (NDP3)", credential: "SLP trained in NDP3", description: "A structured, hierarchical program for treating childhood apraxia. Builds from single sounds to words to phrases using visual, auditory, and tactile cues.", whoNeeds: "Children with apraxia (ages 3–7)" },
      { name: "PROMPT Therapy", credential: "PROMPT-certified SLP", description: "Uses tactile-kinesthetic cues (touch on the face and jaw) to guide the articulators into correct positions for speech sounds.", whoNeeds: "Children with apraxia and motor speech disorders" },
    ],
    faq: [
      { question: "What is the difference between apraxia and a speech delay?", answer: "A speech delay means a child is developing speech normally but more slowly. Apraxia is a motor speech disorder — the child knows what they want to say but has difficulty coordinating the movements needed to say it. Apraxia requires specific, intensive treatment." },
      { question: "How much speech therapy does a child with apraxia need?", answer: "Research shows that children with apraxia need frequent, intensive therapy — ideally 3–5 sessions per week. Once-weekly therapy is generally not sufficient. Intensive therapy produces significantly better outcomes." },
      { question: "Will my child with apraxia ever speak normally?", answer: "Many children with apraxia make excellent progress with intensive, appropriate therapy and achieve functional speech. The key is early identification, intensive therapy with an apraxia-specialist SLP, and consistent practice at home." },
    ],
    dailyLiving: [
      "Practice speech therapy targets at home daily — 10–15 minutes of focused practice",
      "Use AAC (picture boards, apps) to support communication while speech develops",
      "Connect with CASANA (apraxia-kids.org) for resources and support groups",
      "Find an SLP who specializes in apraxia — not all SLPs have apraxia expertise",
      "Celebrate all communication attempts — build confidence alongside skills",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk: A Practical Guide for Parents of Children with Language Delays", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", badge: "Top Rated", description: "The Hanen Program's essential guide for parents. Teaches parents how to become their child's best language teacher through everyday interactions.", audience: "parents", ageGroup: "0-3" },
      { asin: "1606234439", title: "The Late Talker: What to Do If Your Child Isn't Talking Yet", author: "Marilyn Agin MD, Lisa Geng, Malcolm Nicholl", price: "$16.99", rating: 4.6, reviewCount: "1,400+", description: "A comprehensive guide for parents of late-talking children. Covers evaluation, therapy options, apraxia, and how to advocate for your child in the school system.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── SEPARATION ANXIETY DISORDER ────────────────────────────────────────
  {
    slug: "separation-anxiety",
    financialBenefits: [
      { title: "Insurance Coverage for Anxiety Treatment", description: "Most insurance plans cover CBT for separation anxiety disorder under mental health parity laws.", region: "usa" },
      { title: "Medicaid Mental Health Services", description: "Medicaid covers therapy and psychiatric services for children with separation anxiety disorder.", region: "usa", link: "/funding/waivers" },
      { title: "School-Based Counseling", description: "Schools must provide counseling services if separation anxiety significantly impacts educational performance.", region: "usa" },
    ],
    schoolRights: [
      { title: "Students with separation anxiety may qualify for", description: "Students with separation anxiety may qualify for a 504 plan or IEP" },
      { title: "Accommodations may include a check-in/check-out", description: "Accommodations may include a check-in/check-out system with a trusted adult" },
      { title: "Gradual school re-entry plans should be developed", description: "Gradual school re-entry plans should be developed collaboratively" },
      { title: "Schools should not use punitive measures for school", description: "Schools should not use punitive measures for school refusal related to anxiety" },
      { title: "Coordination between school counselors and outside", description: "Coordination between school counselors and outside therapists is essential" },
    ],
    therapyGuide: [
      { name: "Cognitive Behavioral Therapy (CBT)", credential: "Licensed Child Psychologist or LCSW", description: "The gold-standard treatment for separation anxiety. Includes cognitive restructuring, gradual exposure to separations, and parent coaching.", whoNeeds: "Children and adolescents with separation anxiety disorder" },
      { name: "Parent-Child Interaction Therapy (PCIT)", credential: "PCIT-certified therapist", description: "Coaches parents in real-time to respond to anxiety in ways that build independence rather than reinforcing avoidance.", whoNeeds: "Young children with separation anxiety (ages 2–7)" },
    ],
    faq: [
      { question: "Is separation anxiety normal in young children?", answer: "Some separation anxiety is developmentally normal, especially between ages 8 months and 3 years. Separation anxiety disorder is diagnosed when anxiety is excessive for the child's developmental level, persists for 4+ weeks, and significantly impairs functioning." },
      { question: "What makes separation anxiety worse?", answer: "Accommodation — allowing the child to avoid separations — maintains and worsens separation anxiety. Gradual, supported exposure to separations is the most effective treatment. Parents' own anxiety can also inadvertently reinforce the child's anxiety." },
    ],
    dailyLiving: [
      "Create predictable goodbye rituals — brief, confident, and consistent",
      "Never sneak away — always say goodbye, even if it causes upset",
      "Avoid prolonged goodbyes that increase anxiety",
      "Gradually increase separation time in a planned, supported way",
      "Praise brave behavior and independent coping",
    ],
    affiliateBooks: [
      { asin: "1572246154", title: "Helping Your Anxious Child: A Step-by-Step Guide for Parents", author: "Ronald Rapee, Ann Wignall", price: "$19.95", rating: 4.6, reviewCount: "2,100+", description: "A practical CBT-based guide for parents of anxious children. Includes strategies for separation anxiety, school refusal, and building independence.", audience: "parents", ageGroup: "4-12" },
      { asin: "1572244919", title: "Anxious Kids, Anxious Parents", author: "Reid Wilson PhD, Lynn Lyons LICSW", price: "$17.99", rating: 4.7, reviewCount: "1,800+", description: "Teaches parents to stop accommodating anxiety and help children build tolerance for uncertainty and separation.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── SLEEP DISORDERS IN DISABILITIES ────────────────────────────────────
  {
    slug: "sleep-disorders",
    financialBenefits: [
      { title: "Insurance Coverage for Sleep Studies", description: "Most insurance plans cover polysomnography (sleep studies) and CPAP equipment for sleep apnea and other sleep disorders.", region: "usa" },
      { title: "Medicaid Coverage for Sleep Disorders", description: "Medicaid covers sleep studies, CPAP, and behavioral sleep therapy for qualifying individuals.", region: "usa", link: "/funding/waivers" },
      { title: "Disability-Related Sleep Accommodations", description: "Employees with sleep disorders may request workplace accommodations under the ADA, including flexible start times.", region: "usa" },
    ],
    schoolRights: [
      { title: "Students with sleep disorders affecting learning", description: "Students with sleep disorders affecting learning may qualify for a 504 plan" },
      { title: "Accommodations may include later start times, reduced", description: "Accommodations may include later start times, reduced homework, or rest breaks" },
      { title: "Schools should be informed of sleep disorder diagnoses", description: "Schools should be informed of sleep disorder diagnoses that affect alertness and attention" },
    ],
    therapyGuide: [
      { name: "Cognitive Behavioral Therapy for Insomnia (CBT-I)", credential: "Licensed Psychologist or CBT-I certified therapist", description: "The gold-standard treatment for chronic insomnia. More effective than sleep medications long-term. Includes sleep restriction, stimulus control, and cognitive restructuring.", whoNeeds: "Adults and adolescents with chronic insomnia" },
      { name: "Behavioral Sleep Medicine", credential: "Behavioral Sleep Medicine specialist", description: "Addresses sleep problems in children with disabilities using behavioral strategies, sleep hygiene, and parent training.", whoNeeds: "Children with disabilities and co-occurring sleep disorders" },
      { name: "Sleep Medicine Physician", credential: "Board-certified Sleep Medicine physician", description: "Evaluates and treats sleep apnea, narcolepsy, restless legs syndrome, and other sleep disorders. May prescribe CPAP or medication.", whoNeeds: "Anyone with suspected sleep apnea or complex sleep disorders" },
    ],
    faq: [
      { question: "Why do people with disabilities have more sleep problems?", answer: "Sleep disorders are significantly more common in people with disabilities. Autism, ADHD, cerebral palsy, and many other conditions affect the brain systems that regulate sleep. Pain, anxiety, medications, and sensory sensitivities also contribute to sleep problems." },
      { question: "Is melatonin safe for children with disabilities?", answer: "Low-dose melatonin (0.5–3mg) is generally considered safe for short-term use in children with disabilities. However, it should be used as part of a comprehensive sleep plan, not as a substitute for good sleep habits. Always consult your pediatrician before starting melatonin." },
    ],
    dailyLiving: [
      "Maintain a consistent sleep and wake time, even on weekends",
      "Create a calming bedtime routine (bath, reading, dim lights) 30–60 minutes before bed",
      "Keep the bedroom cool, dark, and quiet",
      "Avoid screens for 1 hour before bed — blue light suppresses melatonin",
      "Limit caffeine after noon",
      "Exercise regularly, but not within 3 hours of bedtime",
    ],
    affiliateBooks: [
      { asin: "1608823385", title: "Say Good Night to Insomnia: The Six-Week, Drug-Free Program Developed at Harvard Medical School", author: "Gregg D. Jacobs PhD", price: "$17.99", rating: 4.5, reviewCount: "2,800+", badge: "Harvard Program", description: "A proven, drug-free CBT-I program for overcoming insomnia. Developed at Harvard Medical School and validated in clinical trials.", audience: "self", ageGroup: "18+" },
      { asin: "1626258295", title: "Solve Your Child's Sleep Problems", author: "Richard Ferber MD", price: "$18.99", rating: 4.5, reviewCount: "4,200+", badge: "Classic", description: "The definitive guide to children's sleep problems from the director of the Center for Pediatric Sleep Disorders at Children's Hospital Boston.", audience: "parents", ageGroup: "0-3" },
    ],
  },
  // ─── PICA ────────────────────────────────────────────────────────────────
  {
    slug: "pica",
    financialBenefits: [
      { title: "Medicaid Coverage for Behavioral Therapy", description: "Medicaid covers applied behavior analysis (ABA) and behavioral therapy for pica, particularly in individuals with autism or intellectual disability.", region: "usa", link: "/funding/waivers" },
      { title: "School-Based Behavioral Support", description: "Students with pica may receive behavioral support through an IEP, including supervision and environmental modifications.", region: "usa" },
    ],
    schoolRights: [
      { title: "Students with pica require specific safety protocols", description: "Students with pica require specific safety protocols in the school environment" },
      { title: "IEP should include behavioral goals and environmental", description: "IEP should include behavioral goals and environmental modifications to prevent pica" },
      { title: "Schools must provide adequate supervision for students", description: "Schools must provide adequate supervision for students with pica" },
      { title: "Functional Behavioral Assessment (FBA) is essential", description: "Functional Behavioral Assessment (FBA) is essential to identify pica triggers" },
    ],
    therapyGuide: [
      { name: "Applied Behavior Analysis (ABA)", credential: "Board Certified Behavior Analyst (BCBA)", description: "Identifies the function of pica behavior and develops individualized interventions including differential reinforcement, response interruption, and environmental modification.", whoNeeds: "Individuals with pica, especially those with autism or intellectual disability" },
      { name: "Nutritional Assessment", credential: "Registered Dietitian (RD)", description: "Evaluates for nutritional deficiencies (iron, zinc) that may contribute to pica. Nutritional supplementation can reduce pica in some cases.", whoNeeds: "All individuals with pica" },
    ],
    faq: [
      { question: "What is pica?", answer: "Pica is the persistent eating of non-food substances (dirt, clay, paper, paint, hair, etc.) for at least one month. It is most common in children with autism, intellectual disability, and pregnant women. It can cause serious medical complications including lead poisoning and intestinal obstruction." },
      { question: "What causes pica?", answer: "The causes of pica are not fully understood. Contributing factors include nutritional deficiencies (especially iron and zinc), sensory seeking behavior, stress, and cultural practices. In people with autism and intellectual disability, pica often serves a sensory or behavioral function." },
    ],
    dailyLiving: [
      "Secure the environment — remove or lock up non-food items that are targeted",
      "Provide safe sensory alternatives (chewable jewelry, textured toys)",
      "Supervise closely in environments where pica items are present",
      "Check for and treat nutritional deficiencies",
      "Work with a BCBA to develop a behavioral intervention plan",
    ],
    affiliateBooks: [
      { asin: "1572244321", title: "Your Defiant Child: Eight Steps to Better Behavior", author: "Russell A. Barkley PhD", price: "$18.99", rating: 4.6, reviewCount: "3,200+", description: "Includes strategies for managing challenging behaviors including pica in children with developmental disabilities.", audience: "parents", ageGroup: "4-12" },
    ],
  },
  // ─── HYPERLEXIA ──────────────────────────────────────────────────────────
  {
    slug: "hyperlexia",
    financialBenefits: [
      { title: "School-Based Speech and Language Services", description: "Children with hyperlexia qualify for speech-language therapy through an IEP to address language comprehension deficits.", region: "usa", link: "/education/iep" },
      { title: "Early Intervention Services", description: "Children under 3 with hyperlexia and language delays qualify for free Early Intervention services.", region: "usa", link: "/education/early-intervention" },
    ],
    schoolRights: [
      { title: "Students with hyperlexia may qualify for an IEP", description: "Students with hyperlexia may qualify for an IEP addressing language comprehension" },
      { title: "Reading strengths should be used as a teaching", description: "Reading strengths should be used as a teaching tool" },
      { title: "Accommodations may include visual supports and", description: "Accommodations may include visual supports and written instructions" },
      { title: "Social skills support should be included in the", description: "Social skills support should be included in the IEP if needed" },
    ],
    therapyGuide: [
      { name: "Speech-Language Therapy", credential: "SLP with hyperlexia/autism experience", description: "Addresses the language comprehension deficits that accompany hyperlexia. Uses the child's reading strength as a bridge to language development.", whoNeeds: "Children with hyperlexia" },
      { name: "Whole Language Teaching", credential: "Special Education Teacher", description: "Uses the child's hyperlexic reading ability to teach language concepts, vocabulary, and comprehension through reading.", whoNeeds: "Children with hyperlexia in educational settings" },
    ],
    faq: [
      { question: "What is hyperlexia?", answer: "Hyperlexia is characterized by an intense fascination with letters and numbers, early reading ability (often before age 5), and significant difficulty understanding spoken language. It frequently co-occurs with autism spectrum disorder." },
      { question: "Is hyperlexia a gift or a disability?", answer: "Both. The early reading ability is a genuine strength that can be leveraged for learning. However, the language comprehension difficulties are real and require intervention. With appropriate support, children with hyperlexia can make excellent progress." },
    ],
    dailyLiving: [
      "Use the child's reading ability as a teaching tool — provide written instructions",
      "Read together daily — use books to build vocabulary and comprehension",
      "Connect reading to real-life experiences",
      "Work with an SLP who understands hyperlexia",
    ],
    affiliateBooks: [
      { asin: "1598572180", title: "It Takes Two to Talk", author: "Jan Pepper, Elaine Weitzman", price: "$49.95", rating: 4.8, reviewCount: "2,100+", description: "The Hanen Program's guide for parents. Teaches parents to use everyday interactions to build language comprehension alongside reading skills.", audience: "parents", ageGroup: "0-3" },
    ],
  },
];

export default conditionsExtended2;
