/**
 * Crisis Playbook — /crisis-playbook
 * 50 detailed crisis scenarios for special needs families with proactive measures,
 * early warning signs, prevention tips, and authoritative resources.
 */
import { useState, useMemo } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import {
  AlertTriangle, Search, ChevronDown, ChevronUp, ExternalLink,
  Phone, Shield, Heart, Brain, Users, Home, Scale, Baby,
  Stethoscope, BookOpen, X, ChevronRight
} from "lucide-react";
import SEO from "@/components/SEO";

type CrisisGroup =
  | "Behavioral & Mental Health Crises"
  | "Medical & Physical Health Crises"
  | "Safety & Environmental Crises"
  | "Legal & Systems Crises"
  | "Caregiver & Family Crises"
  | "Transition & Life Stage Crises";

interface CrisisScenario {
  n: number;
  slug: string;
  title: string;
  group: CrisisGroup;
  intro: string;
  earlyWarnings: string[];
  preventionTips: string[];
  resources: { label: string; url: string; org: string }[];
}

const SCENARIOS: CrisisScenario[] = [
  // ── Behavioral & Mental Health ─────────────────────────────────────────────
  { n: 1, slug: "aggressive-behavior", title: "Aggressive behavior (hitting, biting, throwing)", group: "Behavioral & Mental Health Crises",
    intro: "Aggression is almost always a form of communication — it means something is wrong and the person cannot express it another way.",
    earlyWarnings: ["Increased pacing or rocking", "Clenched fists or jaw", "Louder vocalizations", "Flushed face or rapid breathing", "Covering ears or eyes"],
    preventionTips: ["Request a Functional Behavior Assessment (FBA) from a BCBA", "Build a Behavior Intervention Plan (BIP)", "Keep a daily behavior log", "Teach replacement communication (AAC, PECS)", "Schedule sensory breaks before frustration peaks"],
    resources: [{ label: "PBIS Family Guide", url: "https://www.pbis.org/resource/family-guide-to-positive-behavioral-interventions-and-supports", org: "PBIS.org" }, { label: "CPI Nonviolent Crisis Intervention", url: "https://www.crisisprevention.com", org: "Crisis Prevention Institute" }] },
  { n: 2, slug: "self-harm", title: "Self-harm (head banging, cutting)", group: "Behavioral & Mental Health Crises",
    intro: "Self-injurious behavior is a way the person regulates overwhelming emotions or communicates pain they cannot put into words.",
    earlyWarnings: ["Increased agitation without clear cause", "Rubbing or touching a body part repeatedly", "Withdrawal from preferred activities", "Changes in sleep or appetite", "Visible marks or bruising"],
    preventionTips: ["Rule out pain and illness first", "Request an FBA from a BCBA", "Introduce safe sensory alternatives (chewies, weighted items)", "Build a sensory diet with an OT", "Teach emotional identification and regulation skills"],
    resources: [{ label: "Crisis Text Line", url: "https://www.crisistextline.org", org: "Crisis Text Line" }, { label: "Self-Harm — NAMI", url: "https://www.nami.org/About-Mental-Illness/Common-with-Mental-Illness/Self-harm", org: "NAMI" }] },
  { n: 3, slug: "severe-anxiety", title: "Severe anxiety or panic attack", group: "Behavioral & Mental Health Crises",
    intro: "A panic attack feels like a medical emergency. For individuals with special needs, anxiety is extremely common and often under-recognized.",
    earlyWarnings: ["Rapid breathing or shallow breaths", "Sweating or flushing", "Clinging or seeking reassurance", "Avoidance of specific places", "Somatic complaints (stomach aches, headaches)"],
    preventionTips: ["Work with a CBT/DBT therapist", "Build a written calm plan", "Practice grounding techniques daily (5-4-3-2-1, box breathing)", "Use visual schedules to increase predictability", "Consider medication evaluation"],
    resources: [{ label: "Anxiety Disorders — NIMH", url: "https://www.nimh.nih.gov/health/topics/anxiety-disorders", org: "NIMH" }, { label: "ADAA Professional Resources", url: "https://adaa.org/resources-professionals", org: "ADAA" }] },
  { n: 4, slug: "suicidal-thoughts", title: "Suicidal thoughts or statements", group: "Behavioral & Mental Health Crises",
    intro: "Every statement about suicide must be taken seriously. Individuals with disabilities are at elevated risk. Asking directly does not plant the idea — it opens a door that can save a life.",
    earlyWarnings: ["Talking about death or wanting to disappear", "Giving away prized possessions", "Sudden calmness after depression", "Increased social withdrawal", "Saying goodbye or expressing hopelessness"],
    preventionTips: ["Create a written Safety Plan with a mental health provider", "Restrict access to lethal means — this is the most effective prevention step", "Know the 988 Suicide and Crisis Lifeline", "Build a trusted support network", "Complete the free VA S.A.V.E. training (11 min)"],
    resources: [{ label: "988 Suicide & Crisis Lifeline", url: "https://988lifeline.org", org: "SAMHSA" }, { label: "Suicide Risk in Autism — AFSP", url: "https://afsp.org/autism-and-suicide/", org: "AFSP" }, { label: "Safety Planning Intervention", url: "https://suicidesafetyplan.com", org: "Stanley-Brown" }] },
  { n: 5, slug: "psychotic-episode", title: "Psychotic episode or break from reality", group: "Behavioral & Mental Health Crises",
    intro: "A psychotic episode requires immediate professional attention. Stay calm, keep the environment safe, and do not argue with delusions.",
    earlyWarnings: ["Talking to people who aren't there", "Expressing beliefs that are clearly false", "Sudden personality change", "Extreme paranoia or suspicion", "Disorganized speech or behavior"],
    preventionTips: ["Maintain consistent medication schedule", "Reduce stress and sleep disruption", "Know early warning signs specific to your person", "Have a crisis plan with the psychiatrist", "Keep emergency contacts updated"],
    resources: [{ label: "NAMI Psychosis Resources", url: "https://www.nami.org/About-Mental-Illness/Mental-Health-Conditions/Schizophrenia", org: "NAMI" }, { label: "SAMHSA Treatment Locator", url: "https://findtreatment.gov", org: "SAMHSA" }] },
  { n: 6, slug: "elopement", title: "Elopement / wandering / running away", group: "Behavioral & Mental Health Crises",
    intro: "Elopement is one of the most dangerous behaviors associated with autism and intellectual disability. Prevention and preparation are essential.",
    earlyWarnings: ["Increased interest in exits or doors", "Attempts to leave during transitions", "Fascination with specific destinations", "Agitation before known triggers", "History of previous elopement"],
    preventionTips: ["Install door alarms and safety locks", "Register with local police Safe Return program", "Enroll in GPS tracking (AngelSense, Tile, Apple Watch)", "Create a visual boundary system", "Teach 'stop' and 'wait' commands with reinforcement"],
    resources: [{ label: "National Autism Association — Big Red Safety Box", url: "https://nationalautismassociation.org/resources/big-red-safety-box/", org: "NAA" }, { label: "AngelSense GPS Tracker", url: "https://www.angelsense.com", org: "AngelSense" }] },
  { n: 7, slug: "meltdown-shutdown", title: "Severe meltdown or shutdown", group: "Behavioral & Mental Health Crises",
    intro: "A meltdown is an involuntary response to overwhelming sensory or emotional input — not a tantrum. A shutdown is the opposite: withdrawal and non-responsiveness.",
    earlyWarnings: ["Increased stimming", "Covering ears or eyes", "Repetitive questioning or scripting", "Refusal to engage", "Physical tension or rocking"],
    preventionTips: ["Identify and track triggers in a log", "Build a sensory diet with an OT", "Create a calm-down kit with preferred sensory items", "Reduce demands during high-stress periods", "Teach and practice self-regulation strategies"],
    resources: [{ label: "Autism Speaks — Meltdowns", url: "https://www.autismspeaks.org/expert-opinion/meltdowns-what-they-are-and-how-help", org: "Autism Speaks" }] },
  { n: 8, slug: "eating-refusal", title: "Extreme food refusal or eating crisis", group: "Behavioral & Mental Health Crises",
    intro: "Feeding disorders are common in autism and developmental disabilities. Extreme food refusal can lead to malnutrition and medical complications.",
    earlyWarnings: ["Dramatic reduction in accepted foods", "Gagging or vomiting at mealtimes", "Weight loss or failure to gain", "Extreme distress around food", "Eating only one or two foods"],
    preventionTips: ["Consult a feeding therapist (SLP or OT with feeding specialty)", "Rule out medical causes (GERD, oral motor issues)", "Use systematic food chaining techniques", "Keep mealtimes calm and low-pressure", "Work with a dietitian for nutritional support"],
    resources: [{ label: "ASHA — Feeding and Swallowing", url: "https://www.asha.org/public/speech/swallowing/", org: "ASHA" }, { label: "Feeding Matters", url: "https://www.feedingmatters.org", org: "Feeding Matters" }] },
  { n: 9, slug: "sleep-crisis", title: "Severe sleep disruption or insomnia", group: "Behavioral & Mental Health Crises",
    intro: "Sleep problems affect up to 80% of children with autism. Chronic sleep deprivation worsens behavior, learning, and caregiver wellbeing.",
    earlyWarnings: ["Taking more than 30 min to fall asleep consistently", "Waking multiple times per night", "Early morning waking before 5am", "Daytime sleepiness affecting function", "Increased behavioral challenges correlating with poor sleep"],
    preventionTips: ["Establish a consistent bedtime routine", "Reduce screen time 1 hour before bed", "Consult a developmental pediatrician about melatonin", "Address sensory issues (weighted blanket, white noise, blackout curtains)", "Rule out sleep apnea"],
    resources: [{ label: "Autism Speaks — Sleep Tool Kit", url: "https://www.autismspeaks.org/tool-kit/autism-and-sleep", org: "Autism Speaks" }] },
  { n: 10, slug: "substance-use", title: "Substance use or addiction crisis", group: "Behavioral & Mental Health Crises",
    intro: "Individuals with disabilities, particularly those with ADHD or trauma histories, face elevated risk of substance use disorders.",
    earlyWarnings: ["Sudden behavioral changes", "Unexplained money disappearing", "New peer group with risky behavior", "Withdrawal from family and activities", "Physical signs (dilated pupils, slurred speech)"],
    preventionTips: ["Build strong communication and trust early", "Teach refusal skills and peer pressure resistance", "Address underlying mental health conditions", "Secure medications in the home", "Know the SAMHSA helpline: 1-800-662-4357"],
    resources: [{ label: "SAMHSA National Helpline", url: "https://www.samhsa.gov/find-help/national-helpline", org: "SAMHSA" }, { label: "NIDA for Teens", url: "https://teens.drugabuse.gov", org: "NIDA" }] },
  // ── Medical & Physical Health ──────────────────────────────────────────────
  { n: 11, slug: "seizure-emergency", title: "Seizure emergency", group: "Medical & Physical Health Crises",
    intro: "Seizures are a medical emergency. Most last 1–3 minutes and stop on their own, but prolonged seizures (over 5 minutes) require 911.",
    earlyWarnings: ["Staring spells", "Unusual repetitive movements", "Sudden falls without cause", "Brief loss of awareness", "Post-ictal confusion"],
    preventionTips: ["Work with a neurologist on seizure management", "Ensure consistent medication compliance", "Keep a seizure diary", "Wear medical ID jewelry", "Inform school and caregivers of seizure action plan"],
    resources: [{ label: "Epilepsy Foundation — First Aid", url: "https://www.epilepsy.com/recognition/first-aid", org: "Epilepsy Foundation" }, { label: "Seizure Action Plan Template", url: "https://www.epilepsy.com/sites/default/files/atoms/files/Seizure%20Action%20Plan.pdf", org: "Epilepsy Foundation" }] },
  { n: 12, slug: "medication-crisis", title: "Medication error or adverse reaction", group: "Medical & Physical Health Crises",
    intro: "Medication errors are a leading cause of preventable harm. Many individuals with special needs take multiple medications with complex interactions.",
    earlyWarnings: ["Sudden behavioral change after medication change", "New physical symptoms after starting medication", "Confusion about dosing schedule", "Missed doses going unnoticed", "Multiple prescribers not communicating"],
    preventionTips: ["Maintain a single medication list with doses and prescribers", "Use a pill organizer or app", "Have all prescriptions at one pharmacy", "Know Poison Control: 1-800-222-1222", "Review medications annually with all prescribers"],
    resources: [{ label: "Poison Control", url: "https://www.poison.org", org: "American Association of Poison Control Centers" }, { label: "FDA MedWatch", url: "https://www.fda.gov/safety/medwatch", org: "FDA" }] },
  { n: 13, slug: "dental-emergency", title: "Dental emergency or oral health crisis", group: "Medical & Physical Health Crises",
    intro: "Dental pain is a leading cause of behavioral crises in nonverbal individuals. Regular preventive care is essential.",
    earlyWarnings: ["Increased face touching or jaw rubbing", "Refusal to eat hard foods", "Drooling more than usual", "Behavioral changes without other explanation", "Visible swelling or redness in mouth"],
    preventionTips: ["Establish dental care early with a special needs dentist", "Practice tooth brushing as a daily routine", "Use desensitization techniques before dental visits", "Consider sedation dentistry for severe dental anxiety", "Maintain regular 6-month checkups"],
    resources: [{ label: "Ability Village Inclusive Dentistry", url: "/dentistry", org: "Ability Village" }, { label: "AAPD Special Needs Dentistry", url: "https://www.aapd.org/research/oral-health-policies--recommendations/management-of-dental-patients-with-special-health-care-needs/", org: "AAPD" }] },
  { n: 14, slug: "gi-crisis", title: "GI crisis (severe constipation, bowel obstruction)", group: "Medical & Physical Health Crises",
    intro: "GI problems affect up to 70% of autistic individuals and are a leading hidden cause of behavioral crises.",
    earlyWarnings: ["Bloating or distended abdomen", "Decreased appetite", "Behavioral changes without other explanation", "Fewer than 3 bowel movements per week", "Straining or pain during bowel movements"],
    preventionTips: ["Maintain adequate hydration and fiber intake", "Establish a regular toilet routine", "Work with a GI specialist familiar with developmental disabilities", "Track bowel movements in a log", "Address sensory issues around toileting"],
    resources: [{ label: "Autism Research Institute — GI Issues", url: "https://www.autism.org/gastrointestinal-issues/", org: "ARI" }] },
  { n: 15, slug: "pain-undetected", title: "Undetected pain causing behavioral crisis", group: "Medical & Physical Health Crises",
    intro: "Nonverbal individuals cannot say 'I hurt.' Undetected pain — from ear infections, dental issues, GI problems, or injuries — is one of the most common hidden causes of behavioral crises.",
    earlyWarnings: ["Sudden unexplained behavioral change", "Increased self-injury", "Refusal of previously enjoyed activities", "Changes in sleep or appetite", "Increased agitation or crying"],
    preventionTips: ["Use the Pain Assessment in Advanced Dementia (PAINAD) scale adapted for nonverbal individuals", "Schedule regular medical checkups", "Learn your person's baseline behavior to detect changes", "Check ears, teeth, GI, and skin first when behavior changes", "Keep a health-behavior log"],
    resources: [{ label: "Non-Communicating Children's Pain Checklist", url: "https://www.pediatric-pain.ca/wp-content/uploads/2013/03/NCCPC-PV.pdf", org: "Pediatric Pain Research" }] },
  // ── Safety & Environmental ─────────────────────────────────────────────────
  { n: 16, slug: "abuse-neglect", title: "Abuse or neglect (suspected or disclosed)", group: "Safety & Environmental Crises",
    intro: "Individuals with disabilities are 2–10 times more likely to experience abuse than their non-disabled peers. Every disclosure must be taken seriously.",
    earlyWarnings: ["Unexplained injuries", "Sudden behavioral regression", "Fear of specific people or places", "Sexualized behavior inappropriate for age", "Withdrawal from previously trusted caregivers"],
    preventionTips: ["Teach body safety and consent from an early age", "Ensure multiple trusted adults in the person's life", "Know your mandated reporter obligations", "Create an open communication environment", "Report to Child Protective Services or Adult Protective Services immediately"],
    resources: [{ label: "Childhelp National Child Abuse Hotline", url: "https://www.childhelp.org/hotline/", org: "Childhelp" }, { label: "RAINN Hotline", url: "https://www.rainn.org", org: "RAINN" }] },
  { n: 17, slug: "fire-disaster", title: "Fire or natural disaster evacuation", group: "Safety & Environmental Crises",
    intro: "Individuals with disabilities face disproportionate risk during disasters. A written emergency plan is not optional — it is life-saving.",
    earlyWarnings: ["No written emergency plan in place", "Person unfamiliar with evacuation routes", "No emergency bag prepared", "Neighbors and first responders unaware of disability", "No backup power for medical equipment"],
    preventionTips: ["Create and practice a written emergency plan", "Register with local emergency management for special needs registry", "Prepare a go-bag with medications, ID, comfort items", "Practice fire drills regularly", "Inform neighbors and first responders"],
    resources: [{ label: "FEMA Ready.gov — People with Disabilities", url: "https://www.ready.gov/disability", org: "FEMA" }, { label: "Red Cross Emergency Preparedness", url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/disability-access-and-functional-needs.html", org: "Red Cross" }] },
  { n: 18, slug: "drowning-water-safety", title: "Drowning risk / water safety", group: "Safety & Environmental Crises",
    intro: "Drowning is the leading cause of accidental death in autistic children ages 5–14. Water safety is a critical life skill.",
    earlyWarnings: ["Fascination with water without safety awareness", "History of elopement toward water", "No swimming ability", "No pool fence or door alarm", "Unsupervised access to water"],
    preventionTips: ["Enroll in adaptive swimming lessons as early as possible", "Install pool fences with self-latching gates", "Use door and window alarms", "Teach 'stop at water' as a non-negotiable rule", "Ensure all caregivers know CPR"],
    resources: [{ label: "National Autism Association — Drowning Prevention", url: "https://nationalautismassociation.org/resources/drowning-prevention/", org: "NAA" }, { label: "Autism Swim", url: "https://autismswim.com.au", org: "Autism Swim" }] },
  { n: 19, slug: "bullying", title: "Bullying, cyberbullying, or exploitation", group: "Safety & Environmental Crises",
    intro: "Children with disabilities are bullied at 2–3 times the rate of their peers. Online exploitation is a growing risk for teens and adults.",
    earlyWarnings: ["Reluctance to go to school", "Unexplained injuries or damaged belongings", "Withdrawal from social activities", "Anxiety around devices or social media", "Unexplained gifts or money"],
    preventionTips: ["Teach body safety and online safety explicitly", "Build a trusted adult network the person can report to", "Monitor online activity with age-appropriate tools", "Work with school on anti-bullying protocols", "Document incidents in writing"],
    resources: [{ label: "StopBullying.gov", url: "https://www.stopbullying.gov", org: "U.S. Dept. of Health & Human Services" }, { label: "Autism Speaks — Bullying", url: "https://www.autismspeaks.org/bullying", org: "Autism Speaks" }] },
  { n: 20, slug: "police-encounter", title: "Police encounter or arrest", group: "Safety & Environmental Crises",
    intro: "Individuals with disabilities are disproportionately involved in police encounters. Preparation and education can save lives.",
    earlyWarnings: ["Person does not understand police authority", "Behaviors that could be misread as threatening", "No ID card explaining disability", "History of elopement in public", "Lack of communication skills for high-stress situations"],
    preventionTips: ["Create a disability ID card with emergency contacts", "Register with local police department's special needs registry", "Teach 'hands visible, stay calm' as a practiced response", "Inform local police about your family member proactively", "Consider a medical alert bracelet"],
    resources: [{ label: "Autism Speaks — First Responder Resources", url: "https://www.autismspeaks.org/first-responders", org: "Autism Speaks" }, { label: "NADD — Disability & Criminal Justice", url: "https://www.thenadd.org", org: "NADD" }] },
  // ── Legal & Systems Crises ─────────────────────────────────────────────────
  { n: 21, slug: "iep-dispute", title: "IEP dispute or school placement crisis", group: "Legal & Systems Crises",
    intro: "IEP disputes are among the most stressful experiences for families. You have legal rights — and you do not have to navigate them alone.",
    earlyWarnings: ["School proposing to reduce services", "Placement change without parent agreement", "IEP goals not being implemented", "Repeated school refusal or regression", "Communication breakdown with the IEP team"],
    preventionTips: ["Keep copies of all IEP documents and correspondence", "Attend all IEP meetings with a written agenda", "Bring an advocate or attorney to contentious meetings", "Request all decisions in writing", "Know your right to mediation and due process"],
    resources: [{ label: "Wrightslaw — Special Education Law", url: "https://www.wrightslaw.com", org: "Wrightslaw" }, { label: "Parent Training & Information Centers", url: "https://www.parentcenterhub.org/find-your-center/", org: "PACER" }] },
  { n: 22, slug: "loss-of-services", title: "Loss of services or benefits", group: "Legal & Systems Crises",
    intro: "Losing Medicaid, SSI, or waiver services can be catastrophic. Knowing your rights and appeal process is essential.",
    earlyWarnings: ["Notice of benefit reduction or termination", "Missed recertification deadlines", "Change in income or household composition", "Transition from children's to adult services", "Aging out of school-based services"],
    preventionTips: ["Track all recertification dates in a calendar", "Respond to all notices within the deadline", "Appeal any adverse decision within 30 days", "Work with a benefits counselor (WIPA program)", "Keep all documentation organized"],
    resources: [{ label: "Benefits.gov", url: "https://www.benefits.gov", org: "U.S. Government" }, { label: "WIPA — Work Incentives Planning", url: "https://choosework.ssa.gov/findhelp/", org: "Social Security Administration" }] },
  { n: 23, slug: "guardianship-crisis", title: "Guardianship or legal decision-making crisis", group: "Legal & Systems Crises",
    intro: "Guardianship decisions are irreversible without court action. Consider less restrictive alternatives before pursuing full guardianship.",
    earlyWarnings: ["Approaching age 18 without a legal plan", "Financial exploitation risk", "Medical decision-making gaps", "Person unable to manage daily affairs safely", "No advance directive or power of attorney"],
    preventionTips: ["Consult a special needs attorney before age 17", "Explore supported decision-making as an alternative", "Complete a Letter of Intent", "Establish a special needs trust if assets are involved", "Review guardianship annually"],
    resources: [{ label: "NDRN — Supported Decision-Making", url: "https://www.ndrn.org/resource/supported-decision-making/", org: "NDRN" }, { label: "NAELA — Special Needs Attorneys", url: "https://www.naela.org", org: "NAELA" }] },
  { n: 24, slug: "housing-crisis", title: "Housing crisis or homelessness risk", group: "Legal & Systems Crises",
    intro: "Adults with disabilities face severe housing shortages. Planning must begin years in advance.",
    earlyWarnings: ["Aging out of family home without a plan", "Caregiver illness or death without backup", "Eviction notice", "Waitlist for residential services not started", "No emergency housing contacts"],
    preventionTips: ["Get on housing waitlists as early as possible (some are 10+ years)", "Explore supported living, group homes, and HUD Section 8", "Build a Circle of Support", "Create a future care plan", "Work with a housing specialist"],
    resources: [{ label: "HUD Housing for People with Disabilities", url: "https://www.hud.gov/program_offices/fair_housing_equal_opp/disability_main", org: "HUD" }, { label: "Ability Village Future Care Plan", url: "/future-care-plan", org: "Ability Village" }] },
  { n: 25, slug: "financial-exploitation", title: "Financial exploitation or fraud", group: "Legal & Systems Crises",
    intro: "People with intellectual disabilities are disproportionately targeted for financial exploitation, often by people they know.",
    earlyWarnings: ["Unexplained withdrawals from accounts", "New 'friends' showing unusual interest in finances", "Bills going unpaid despite adequate income", "Confusion about money management", "Signing documents without understanding them"],
    preventionTips: ["Set up a representative payee or financial power of attorney", "Use a special needs trust for assets", "Teach basic money safety", "Review bank statements monthly", "Report exploitation to Adult Protective Services"],
    resources: [{ label: "Consumer Financial Protection Bureau — Disability Resources", url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/adult-financial-education/resources-for-people-with-disabilities/", org: "CFPB" }] },
  // ── Caregiver & Family Crises ──────────────────────────────────────────────
  { n: 26, slug: "caregiver-burnout", title: "Caregiver burnout or breakdown", group: "Caregiver & Family Crises",
    intro: "Caregiver burnout is not weakness — it is a predictable result of chronic stress without adequate support. It requires the same urgency as any medical emergency.",
    earlyWarnings: ["Persistent exhaustion that sleep doesn't fix", "Emotional numbness or detachment", "Resentment toward the person being cared for", "Neglecting own health appointments", "Social isolation"],
    preventionTips: ["Schedule respite care before reaching crisis point", "Join a caregiver support group", "Accept help when offered", "Maintain at least one personal interest or activity", "Know the ARCH National Respite Network"],
    resources: [{ label: "ARCH National Respite Network", url: "https://archrespite.org", org: "ARCH" }, { label: "Caregiver Action Network", url: "https://www.caregiveraction.org", org: "CAN" }] },
  { n: 27, slug: "respite-emergency", title: "Respite care emergency or caregiver absence", group: "Caregiver & Family Crises",
    intro: "When a caregiver is suddenly unavailable, having a backup plan in place is the difference between a crisis and a managed transition.",
    earlyWarnings: ["No backup caregiver identified", "Caregiver illness or hospitalization", "Single-caregiver household with no support network", "No emergency contact list for the person", "No one else trained in the person's care needs"],
    preventionTips: ["Identify and train at least two backup caregivers", "Create a care manual with routines, medications, and preferences", "Connect with a respite care agency", "Build a Circle of Support", "Keep emergency contacts updated"],
    resources: [{ label: "ARCH Respite Locator", url: "https://archrespite.org/respitelocator", org: "ARCH" }, { label: "Ability Village Caregivers Hub", url: "/caregivers", org: "Ability Village" }] },
  { n: 28, slug: "sibling-impact", title: "Sibling mental health crisis", group: "Caregiver & Family Crises",
    intro: "Siblings of individuals with disabilities often experience anxiety, depression, and guilt that goes unrecognized. Their needs matter too.",
    earlyWarnings: ["Withdrawal from family activities", "Academic decline", "Expressed resentment or guilt", "Anxiety or depression symptoms", "Feeling overlooked or invisible"],
    preventionTips: ["Schedule one-on-one time with each sibling regularly", "Connect with Sibshops or sibling support groups", "Validate sibling feelings without minimizing them", "Include siblings in age-appropriate education about the disability", "Consider family therapy"],
    resources: [{ label: "Sibshops — Sibling Support Project", url: "https://www.siblingsupport.org", org: "Sibling Support Project" }] },
  { n: 29, slug: "marital-family-breakdown", title: "Marital or family breakdown", group: "Caregiver & Family Crises",
    intro: "Families of children with disabilities face significantly higher divorce rates. Proactive support can protect the family unit.",
    earlyWarnings: ["Persistent disagreements about care decisions", "One parent carrying disproportionate burden", "Reduced communication and intimacy", "Financial strain from care costs", "Social isolation as a couple"],
    preventionTips: ["Seek couples therapy before reaching crisis point", "Divide care responsibilities explicitly", "Maintain date nights and couple time", "Connect with other special needs families", "Address financial planning proactively"],
    resources: [{ label: "Psychology Today — Find a Therapist", url: "https://www.psychologytoday.com/us/therapists", org: "Psychology Today" }] },
  { n: 30, slug: "isolation-no-support", title: "Isolation or no support network", group: "Caregiver & Family Crises",
    intro: "Social isolation is one of the most dangerous risk factors for both individuals with special needs and their caregivers.",
    earlyWarnings: ["No regular social contact outside the immediate family", "Caregiver declining invitations consistently", "Individual with no peer relationships", "No case manager or service coordinator"],
    preventionTips: ["Join a parent-led group early — online groups count", "Attend at least one local event monthly", "Build online peer connections through disability-specific communities", "Ask the case manager for a family-to-family mentor"],
    resources: [{ label: "Family Voices", url: "https://familyvoices.org", org: "Family Voices" }, { label: "NAMI Support Groups", url: "https://www.nami.org/Support-Education/Support-Groups", org: "NAMI" }] },
  // ── Transition & Life Stage ────────────────────────────────────────────────
  { n: 31, slug: "aging-out-school", title: "Aging out of school services (age 21/22)", group: "Transition & Life Stage Crises",
    intro: "The 'services cliff' at age 21 is one of the most devastating transitions families face. Planning must begin by age 14.",
    earlyWarnings: ["No transition plan in the IEP", "No adult services applications filed", "Waitlists not started", "No vocational evaluation completed", "Family unaware of adult service options"],
    preventionTips: ["Begin transition planning at age 14 (required by IDEA)", "Apply for adult services 2–3 years before aging out", "Explore vocational rehabilitation services", "Visit potential adult day programs and residential options", "Connect with a transition specialist"],
    resources: [{ label: "PACER — Transition to Adulthood", url: "https://www.pacer.org/transition/", org: "PACER" }, { label: "NTACT — National Technical Assistance Center on Transition", url: "https://transitionta.org", org: "NTACT" }] },
  { n: 32, slug: "college-transition", title: "College or vocational transition crisis", group: "Transition & Life Stage Crises",
    intro: "The shift from high school to college or vocational training removes many supports that students relied on. Preparation is essential.",
    earlyWarnings: ["No disability services application filed at college", "No self-advocacy skills developed", "Relying entirely on parents for scheduling and communication", "No understanding of 504 vs IEP in college", "Social isolation in new environment"],
    preventionTips: ["Register with the college disability services office before arrival", "Teach self-advocacy skills in high school", "Visit the campus and practice routines before starting", "Connect with peer mentors", "Establish mental health support before transition"],
    resources: [{ label: "AHEAD — Association on Higher Education and Disability", url: "https://www.ahead.org", org: "AHEAD" }, { label: "Think College", url: "https://thinkcollege.net", org: "Think College" }] },
  { n: 33, slug: "employment-crisis", title: "Employment crisis or job loss", group: "Transition & Life Stage Crises",
    intro: "Adults with disabilities face 70%+ unemployment rates. Job loss can trigger mental health crises and loss of benefits.",
    earlyWarnings: ["Workplace conflicts escalating", "Performance issues related to disability", "Benefits cliff risk from earning too much", "No job coach or supported employment", "Sudden job loss without backup plan"],
    preventionTips: ["Work with a vocational rehabilitation counselor", "Explore supported employment programs", "Understand the benefits cliff before earning more", "Build workplace accommodations proactively", "Connect with the Job Accommodation Network (JAN)"],
    resources: [{ label: "Job Accommodation Network", url: "https://askjan.org", org: "JAN" }, { label: "Vocational Rehabilitation Services", url: "https://rsa.ed.gov/about/states", org: "RSA" }] },
  { n: 34, slug: "aging-caregiver", title: "Aging caregiver crisis (parent aging or dying)", group: "Transition & Life Stage Crises",
    intro: "When the primary caregiver ages or dies, the person with a disability faces a profound crisis. Planning must happen while the caregiver is still healthy.",
    earlyWarnings: ["Primary caregiver over 60 with no succession plan", "No Letter of Intent completed", "No special needs trust established", "No backup caregiver trained", "Person unaware of their own care needs"],
    preventionTips: ["Complete a Letter of Intent now", "Establish a special needs trust", "Identify and train successor caregivers", "Build a Circle of Support", "Explore residential options before they are needed"],
    resources: [{ label: "Ability Village Planning Ahead", url: "/planning-ahead", org: "Ability Village" }, { label: "Ability Village Letter of Intent", url: "/letter-of-intent", org: "Ability Village" }] },
  { n: 35, slug: "grief-loss", title: "Grief and loss crisis", group: "Transition & Life Stage Crises",
    intro: "Individuals with disabilities experience grief but may lack the communication skills to express it. Behavioral changes after a loss may be grief.",
    earlyWarnings: ["Behavioral regression after a death or loss", "Asking repeatedly about a deceased person", "Withdrawal and reduced engagement", "Sleep or appetite changes", "Increased anxiety or agitation"],
    preventionTips: ["Prepare for anticipated losses with social stories", "Use concrete, honest language about death", "Maintain routines during grief", "Connect with a therapist experienced in grief and disability", "Allow time and space for the grief process"],
    resources: [{ label: "The Dougy Center — Grief Resources", url: "https://www.dougy.org", org: "The Dougy Center" }] },
  // ── Additional scenarios 36–50 ─────────────────────────────────────────────
  { n: 36, slug: "communication-breakdown", title: "Communication breakdown or AAC failure", group: "Behavioral & Mental Health Crises",
    intro: "When a nonverbal person's AAC device breaks or is lost, it is equivalent to taking away someone's voice. This is a crisis that requires immediate response.",
    earlyWarnings: ["Device battery failing without backup", "No low-tech backup system in place", "Device damage or loss", "Increased frustration and behavioral challenges", "Communication partner unfamiliar with backup system"],
    preventionTips: ["Always have a low-tech backup (communication board, PECS book)", "Keep device charged and have a backup charger", "Ensure all communication partners know the backup system", "Register device with manufacturer for priority repair", "Have a loaner device plan with the SLP"],
    resources: [{ label: "ASHA — AAC Resources", url: "https://www.asha.org/public/speech/disorders/aac/", org: "ASHA" }, { label: "ISAAC — International AAC", url: "https://www.isaac-online.org", org: "ISAAC" }] },
  { n: 37, slug: "school-refusal", title: "School refusal or school avoidance", group: "Behavioral & Mental Health Crises",
    intro: "School refusal is a symptom, not a behavior problem. It signals significant anxiety, sensory overload, or an unsafe school environment.",
    earlyWarnings: ["Morning complaints of stomachaches or headaches", "Crying or meltdowns before school", "Frequent requests to stay home", "Reports of bullying or social difficulties", "Anxiety escalating on Sunday evenings"],
    preventionTips: ["Identify the specific trigger (academic, social, sensory)", "Work with school on accommodations", "Gradual exposure with support", "Address underlying anxiety with a therapist", "Ensure IEP addresses emotional support needs"],
    resources: [{ label: "Child Mind Institute — School Refusal", url: "https://childmind.org/article/school-refusal-anxiety/", org: "Child Mind Institute" }] },
  { n: 38, slug: "residential-placement-crisis", title: "Residential placement breakdown", group: "Transition & Life Stage Crises",
    intro: "When a residential placement fails, it can trigger a cascade of crises. Having a backup plan and strong advocacy is essential.",
    earlyWarnings: ["Facility reporting escalating behaviors", "Staff turnover affecting care quality", "Person expressing distress about placement", "Unexplained injuries or weight loss", "Communication from facility becoming less frequent"],
    preventionTips: ["Visit regularly and unannounced", "Build relationships with direct care staff", "Know the state's residential facility complaint process", "Have a backup placement identified", "Document all concerns in writing"],
    resources: [{ label: "Disability Rights Advocates", url: "https://dralegal.org", org: "DRA" }, { label: "NDRN — Disability Rights Network", url: "https://www.ndrn.org", org: "NDRN" }] },
  { n: 39, slug: "insurance-denial", title: "Insurance denial or coverage crisis", group: "Legal & Systems Crises",
    intro: "Insurance denials for medically necessary services are common and often successfully appealed. Never accept a denial without appealing.",
    earlyWarnings: ["Denial of ABA, speech, OT, or other therapies", "Prior authorization rejected", "Out-of-network provider issues", "Coverage gap during plan transition", "Lifetime or annual benefit limits reached"],
    preventionTips: ["Always appeal denials — most are overturned", "Request the specific denial reason in writing", "Get a letter of medical necessity from the prescribing physician", "Know your state's insurance commissioner complaint process", "Contact your state's insurance ombudsman"],
    resources: [{ label: "Patient Advocate Foundation", url: "https://www.patientadvocate.org", org: "PAF" }, { label: "Healthcare.gov — Appeals", url: "https://www.healthcare.gov/appeal-insurance-company-decision/your-right-to-appeal/", org: "HHS" }] },
  { n: 40, slug: "natural-disaster-disability", title: "Natural disaster impact on disability services", group: "Safety & Environmental Crises",
    intro: "Disasters disproportionately affect people with disabilities. Pre-registration with emergency management and a detailed emergency plan are essential.",
    earlyWarnings: ["No emergency plan that accounts for disability-specific needs", "Medications not stocked for 72+ hours", "Medical equipment dependent on power without backup", "No transportation plan for evacuation", "Service providers not in emergency contact list"],
    preventionTips: ["Register with local emergency management special needs registry", "Stock 72-hour supply of medications and supplies", "Have a backup power plan for medical equipment", "Identify accessible evacuation routes and shelters", "Practice the emergency plan regularly"],
    resources: [{ label: "FEMA Ready.gov", url: "https://www.ready.gov/disability", org: "FEMA" }, { label: "Red Cross", url: "https://www.redcross.org", org: "Red Cross" }] },
  { n: 41, slug: "technology-dependence", title: "Assistive technology failure or loss", group: "Safety & Environmental Crises",
    intro: "When critical assistive technology fails — hearing aids, communication devices, mobility equipment — it can create immediate safety and communication crises.",
    earlyWarnings: ["No backup device or manual alternative", "Device warranty expired without replacement plan", "Funding for replacement not secured", "Person unable to function without device", "No repair plan or loaner program"],
    preventionTips: ["Maintain warranties and service agreements", "Know the repair timeline and have a loaner plan", "Keep backup batteries and chargers", "Document device needs for insurance and funding", "Connect with AT lending libraries"],
    resources: [{ label: "ATIA — Assistive Technology Industry Association", url: "https://www.atia.org", org: "ATIA" }, { label: "Ability Village Assistive Technology", url: "/technology", org: "Ability Village" }] },
  { n: 42, slug: "mental-health-hospitalization", title: "Psychiatric hospitalization crisis", group: "Behavioral & Mental Health Crises",
    intro: "Psychiatric hospitalization can be traumatic for individuals with disabilities. Preparation and strong advocacy during hospitalization are essential.",
    earlyWarnings: ["Escalating mental health symptoms not responding to outpatient treatment", "Safety concerns requiring 24-hour supervision", "Medication crisis requiring inpatient stabilization", "Suicidal ideation with plan or intent"],
    preventionTips: ["Have a psychiatric advance directive in place", "Know which hospitals have disability-competent psychiatric units", "Bring a communication board and sensory supports to the hospital", "Designate an advocate to be present during hospitalization", "Request a disability accommodation plan from the hospital"],
    resources: [{ label: "NAMI — Psychiatric Hospitalization", url: "https://www.nami.org/Support-Education/Publications-Reports/Guides/Navigating-a-Mental-Health-Crisis", org: "NAMI" }] },
  { n: 43, slug: "foster-care-crisis", title: "Foster care placement crisis", group: "Caregiver & Family Crises",
    intro: "Children with disabilities in foster care face unique vulnerabilities. Foster parents and caseworkers need disability-specific training and support.",
    earlyWarnings: ["Placement instability (multiple moves)", "Foster parent not trained in disability-specific needs", "IEP not being implemented in foster placement", "Medical appointments being missed", "Behavioral escalation in new placement"],
    preventionTips: ["Request disability-competent foster placement", "Ensure IEP transfers to new school immediately", "Maintain continuity of therapists when possible", "Build relationship with the assigned caseworker", "Know the foster care complaint process"],
    resources: [{ label: "Ability Village Foster Care Resources", url: "/foster-care", org: "Ability Village" }, { label: "NFPA — National Foster Parent Association", url: "https://nfpaonline.org", org: "NFPA" }] },
  { n: 44, slug: "veteran-disability-crisis", title: "Veteran disability crisis (PTSD, TBI, MST)", group: "Behavioral & Mental Health Crises",
    intro: "Veterans with service-connected disabilities face unique mental health crises. The Veterans Crisis Line is available 24/7.",
    earlyWarnings: ["Increased isolation and withdrawal", "Nightmares or hypervigilance", "Substance use escalation", "Expressions of hopelessness", "Disconnection from VA services"],
    preventionTips: ["Connect with VA mental health services", "Call the Veterans Crisis Line: 988 then press 1", "Engage with Vet Centers for community-based support", "Build peer support connections with other veterans", "Address TBI and PTSD simultaneously — they often co-occur"],
    resources: [{ label: "Veterans Crisis Line", url: "https://www.veteranscrisisline.net", org: "VA" }, { label: "Ability Village Veterans Resources", url: "/veterans", org: "Ability Village" }] },
  { n: 45, slug: "cultural-language-barrier", title: "Cultural or language barrier in accessing services", group: "Caregiver & Family Crises",
    intro: "Families from non-English-speaking backgrounds face significant barriers to accessing disability services. You have a legal right to interpretation services.",
    earlyWarnings: ["IEP meetings conducted without interpreter", "Consent forms signed without full understanding", "Services not accessed due to language barriers", "Cultural stigma preventing help-seeking", "Lack of culturally competent providers"],
    preventionTips: ["Request a qualified interpreter for all meetings (you have this right)", "Find culturally competent providers through community organizations", "Connect with community health workers who share your background", "Know that schools must provide translation of key documents", "Seek out disability organizations in your language community"],
    resources: [{ label: "Parent Training & Information Centers", url: "https://www.parentcenterhub.org/find-your-center/", org: "PACER" }] },
  { n: 46, slug: "online-safety-exploitation", title: "Online exploitation or predatory contact", group: "Safety & Environmental Crises",
    intro: "Individuals with intellectual disabilities are disproportionately targeted for online exploitation. Digital safety education is a critical life skill.",
    earlyWarnings: ["New online 'friends' the person has never met in person", "Secretive device use", "Receiving gifts from unknown people", "Distress or withdrawal after online interactions", "Sharing personal information or photos"],
    preventionTips: ["Teach online safety explicitly and repeatedly", "Use parental controls appropriate to the person's needs", "Establish open communication about online experiences", "Know the signs of grooming", "Report concerns to the National Center for Missing & Exploited Children"],
    resources: [{ label: "NCMEC CyberTipline", url: "https://www.missingkids.org/gethelpnow/cybertipline", org: "NCMEC" }, { label: "NetSmartz — Online Safety", url: "https://www.missingkids.org/netsmartz", org: "NCMEC" }] },
  { n: 47, slug: "incarceration-justice", title: "Arrest or incarceration of person with disability", group: "Legal & Systems Crises",
    intro: "People with intellectual and developmental disabilities are significantly overrepresented in the criminal justice system, often as victims of false confessions and inadequate representation.",
    earlyWarnings: ["Person does not understand Miranda rights", "History of being easily led or manipulated", "No legal advocate identified", "Involvement in situations with legal risk", "Lack of understanding of consequences"],
    preventionTips: ["Teach the right to remain silent and ask for a lawyer", "Create a disability ID card for police encounters", "Identify a disability-competent attorney in advance", "Connect with the Arc's Center for Future Planning", "Know your state's disability rights organization"],
    resources: [{ label: "The Arc — Criminal Justice", url: "https://thearc.org/our-initiatives/criminal-justice/", org: "The Arc" }, { label: "NDRN", url: "https://www.ndrn.org", org: "NDRN" }] },
  { n: 48, slug: "pandemic-service-disruption", title: "Service disruption (pandemic, strike, agency closure)", group: "Caregiver & Family Crises",
    intro: "Service disruptions — from pandemics, strikes, or agency closures — can eliminate critical supports overnight. Resilience requires backup plans.",
    earlyWarnings: ["Single provider for all services with no backup", "No emergency plan for service disruption", "Agency financial instability", "Staff turnover increasing", "No home-based skill maintenance program"],
    preventionTips: ["Diversify service providers when possible", "Build family and community capacity to fill gaps", "Maintain a home-based skill maintenance program", "Keep a list of backup providers", "Advocate for service continuity in your state"],
    resources: [{ label: "AUCD — Disability Policy Resources", url: "https://www.aucd.org", org: "AUCD" }] },
  { n: 49, slug: "diagnosis-crisis", title: "New diagnosis crisis or diagnostic odyssey", group: "Caregiver & Family Crises",
    intro: "Receiving a new diagnosis — or spending years without one — is a profound emotional and practical crisis for families.",
    earlyWarnings: ["Years of unexplained symptoms without diagnosis", "Multiple specialists with conflicting opinions", "Family in denial about diagnosis", "Grief and shock after receiving diagnosis", "Not knowing where to start after diagnosis"],
    preventionTips: ["Connect with a diagnosis-specific parent community immediately", "Request a comprehensive evaluation from a developmental pediatrician", "Seek a second opinion for rare conditions", "Contact the relevant condition foundation for guidance", "Give yourself time to grieve before making major decisions"],
    resources: [{ label: "NORD — Rare Disease Database", url: "https://rarediseases.org", org: "NORD" }, { label: "Ability Village Conditions A–Z", url: "/conditions", org: "Ability Village" }] },
  { n: 50, slug: "end-of-life-planning", title: "End-of-life planning and palliative care", group: "Transition & Life Stage Crises",
    intro: "End-of-life planning for individuals with disabilities requires specialized legal, medical, and emotional support. Starting early reduces crisis.",
    earlyWarnings: ["No advance directive or healthcare proxy in place", "Terminal diagnosis without palliative care plan", "Family disagreement about end-of-life wishes", "No hospice referral for eligible individuals", "Caregiver not prepared for the dying process"],
    preventionTips: ["Complete advance directives and healthcare proxy documents", "Connect with a palliative care team early", "Have explicit conversations about end-of-life wishes", "Contact a hospice for consultation — it does not mean giving up", "Ensure the person's comfort and dignity are prioritized"],
    resources: [{ label: "National Hospice and Palliative Care Organization", url: "https://www.nhpco.org", org: "NHPCO" }, { label: "CaringInfo — Advance Directives", url: "https://www.caringinfo.org/planning/advance-directives/", org: "NHPCO" }] },
];

const GROUP_ICONS: Record<CrisisGroup, React.ElementType> = {
  "Behavioral & Mental Health Crises": Brain,
  "Medical & Physical Health Crises": Stethoscope,
  "Safety & Environmental Crises": Shield,
  "Legal & Systems Crises": Scale,
  "Caregiver & Family Crises": Heart,
  "Transition & Life Stage Crises": Users,
};

const GROUP_COLORS: Record<CrisisGroup, string> = {
  "Behavioral & Mental Health Crises": "oklch(0.55 0.15 260)",
  "Medical & Physical Health Crises": "oklch(0.48 0.12 192)",
  "Safety & Environmental Crises": "oklch(0.65 0.15 10)",
  "Legal & Systems Crises": "oklch(0.45 0.12 260)",
  "Caregiver & Family Crises": "oklch(0.72 0.15 55)",
  "Transition & Life Stage Crises": "oklch(0.55 0.15 140)",
};

const ALL_GROUPS = Object.keys(GROUP_ICONS) as CrisisGroup[];

export default function CrisisPlaybookPage() {
  const [search, setSearch] = useState("");
  const [activeGroup, setActiveGroup] = useState<CrisisGroup | "all">("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return SCENARIOS.filter(s => {
      const matchGroup = activeGroup === "all" || s.group === activeGroup;
      const q = search.toLowerCase();
      const matchSearch = !q || s.title.toLowerCase().includes(q) || s.intro.toLowerCase().includes(q);
      return matchGroup && matchSearch;
    });
  }, [search, activeGroup]);

  return (
    <>
    <SEO title="Crisis Playbook — Ability Village" description="Step-by-step crisis response guides for families and caregivers of people with disabilities." url="/crisis-playbook" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.01 240)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <section className="py-12" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="h-5 w-5 text-orange-400" />
                <span className="text-orange-300 text-sm font-semibold uppercase tracking-widest">Crisis Playbook</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                50 Crisis Scenarios — Be Prepared
              </h1>
              <p className="text-gray-300 text-lg mb-2">
                Every family navigating disability will face a crisis. This playbook covers the 50 most common — with early warning signs, prevention steps, and authoritative resources for each.
              </p>
              <p className="text-orange-300 text-sm font-semibold">
                🆘 If you are in immediate danger, call 911. For mental health crisis, call or text 988.
              </p>
            </div>
          </div>
        </section>

        <div className="container py-8">
          {/* Search + filter */}
          <div className="flex flex-col md:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search crisis scenarios..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          {/* Group tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveGroup("all")}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${activeGroup === "all" ? "bg-gray-900 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
            >
              All 50 Scenarios
            </button>
            {ALL_GROUPS.map(g => {
              const Icon = GROUP_ICONS[g];
              return (
                <button
                  key={g}
                  onClick={() => setActiveGroup(g)}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${activeGroup === g ? "text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                  style={activeGroup === g ? { backgroundColor: GROUP_COLORS[g] } : {}}
                >
                  <Icon className="h-3 w-3" />
                  {g.replace(" Crises", "")}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-gray-500 mb-4">{filtered.length} scenario{filtered.length !== 1 ? "s" : ""}</p>

          {/* Scenario cards */}
          <div className="space-y-3">
            {filtered.map(scenario => {
              const Icon = GROUP_ICONS[scenario.group];
              const color = GROUP_COLORS[scenario.group];
              const isOpen = expandedSlug === scenario.slug;
              return (
                <div key={scenario.slug} className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                  <button
                    onClick={() => setExpandedSlug(isOpen ? null : scenario.slug)}
                    className="w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white text-sm font-bold"
                      style={{ backgroundColor: color }}>
                      {scenario.n}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-medium" style={{ color }}>{scenario.group}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-sm">{scenario.title}</h3>
                      {!isOpen && <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{scenario.intro}</p>}
                    </div>
                    {isOpen ? <ChevronUp className="h-4 w-4 text-gray-400 shrink-0" /> : <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 border-t border-gray-50">
                      <p className="text-sm text-gray-700 mt-3 mb-4 leading-relaxed">{scenario.intro}</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-xs font-semibold text-red-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                            <AlertTriangle className="h-3 w-3" /> Early Warning Signs
                          </h4>
                          <ul className="space-y-1">
                            {scenario.earlyWarnings.map(w => (
                              <li key={w} className="flex items-start gap-2 text-xs text-gray-600">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                                {w}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                            <Shield className="h-3 w-3" /> Prevention Steps
                          </h4>
                          <ul className="space-y-1">
                            {scenario.preventionTips.map(t => (
                              <li key={t} className="flex items-start gap-2 text-xs text-gray-600">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      {scenario.resources.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-gray-100">
                          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Resources</h4>
                          <div className="flex flex-wrap gap-2">
                            {scenario.resources.map(r => (
                              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-1 text-xs text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full hover:bg-teal-100 transition-colors">
                                <ExternalLink className="h-3 w-3" />
                                {r.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Emergency footer */}
        <section className="py-8 border-t border-orange-100" style={{ backgroundColor: "oklch(0.98 0.03 55)" }}>
          <div className="container text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-3">In an immediate crisis?</h2>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:911" className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-semibold" style={{ backgroundColor: "oklch(0.65 0.15 10)" }}>
                <Phone className="h-4 w-4" /> Call 911
              </a>
              <a href="tel:988" className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-semibold" style={{ backgroundColor: "oklch(0.55 0.15 260)" }}>
                <Phone className="h-4 w-4" /> Call or Text 988
              </a>
              <Link href="/crisis" className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold bg-white hover:bg-gray-50 transition-colors">
                <ExternalLink className="h-4 w-4" /> Crisis Lines Directory
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  );
}
