/* Generated from the source-reviewed research pool on 2026-08-16.
 * Each answer is general information, must remain visible to readers, and links to its cited source. */

export type HubFaq = {
  id: string;
  question: string;
  answer: string;
  sourceHref: string;
  sourceLabel: string;
  highStakes: boolean;
};

export type HubFaqCollection = {
  path: string;
  sourceSummary: string;
  limitations: string;
  entries: HubFaq[];
};

export const HUB_FAQ_COLLECTIONS: HubFaqCollection[] = [
  {
    "path": "/parents",
    "sourceSummary": "sites.ed.gov; ed.gov; cdc.gov; ssa.gov; medicaid.gov; parentcenterhub.org",
    "limitations": "Information is focused on United States federal disability resources and parent advocacy programs.",
    "entries": [
      {
        "id": "parents-1",
        "question": "What is an Individualized Education Program (IEP) and who qualifies?",
        "answer": "An Individualized Education Program is a written legal document developed for a public school child who is eligible for special education. Qualification requires a comprehensive evaluation showing the child has a recognized disability that adversely impacts educational performance, necessitating specialized instruction and related services under federal law.",
        "sourceHref": "https://sites.ed.gov/idea/",
        "sourceLabel": "sites.ed.gov",
        "highStakes": true
      },
      {
        "id": "parents-2",
        "question": "What is the difference between an IEP and a Section 504 plan?",
        "answer": "An IEP provides specialized instruction and related services under the Individuals with Disabilities Education Act for students needing tailored educational programming. A Section 504 plan falls under civil rights legislation, providing accommodations and equal access to learning environments for students with disabilities without requiring specialized instruction.",
        "sourceHref": "https://www.ed.gov/laws-and-policy/individuals-disabilities/section-504",
        "sourceLabel": "ed.gov",
        "highStakes": true
      },
      {
        "id": "parents-3",
        "question": "How does Early Intervention (Part C of IDEA) work for infants and toddlers?",
        "answer": "Early Intervention provides federally supported services and family-centered supports for infants and toddlers from birth up to age three who exhibit developmental delays or diagnosed physical conditions. Services are coordinated through a multidisciplinary team to create an Individualized Family Service Plan tailored to unique developmental needs.",
        "sourceHref": "https://www.cdc.gov/act-early/early-intervention/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "parents-4",
        "question": "Can my child with a disability qualify for Supplemental Security Income (SSI)?",
        "answer": "Supplemental Security Income provides monthly financial assistance to children under age eighteen who have severe physical or mental impairments meeting strict Social Security Administration disability criteria. Eligibility also depends on household income and resource limits established by federal regulations to support low-income families.",
        "sourceHref": "https://www.ssa.gov/ssi/text-child-ussi.htm",
        "sourceLabel": "ssa.gov",
        "highStakes": true
      },
      {
        "id": "parents-5",
        "question": "What are procedural safeguards under IDEA for parents?",
        "answer": "Procedural safeguards are statutory protections designed to safeguard the educational rights of children with disabilities and their parents. These provisions guarantee parents written notice of proposed actions, independent educational evaluations, access to educational records, and structured mechanisms to resolve disputes with school districts.",
        "sourceHref": "https://sites.ed.gov/idea/parents-families/",
        "sourceLabel": "sites.ed.gov",
        "highStakes": true
      },
      {
        "id": "parents-6",
        "question": "What are Medicaid Home and Community-Based Services (HCBS) waivers?",
        "answer": "Medicaid HCBS waivers permit states to bypass traditional institutional care rules, allowing eligible individuals with disabilities to receive specialized long-term care and support services directly within their homes and communities. Each state establishes specific enrollment criteria, waiver types, and service packages through federal approval.",
        "sourceHref": "https://www.medicaid.gov/medicaid/home-community-based-services/",
        "sourceLabel": "medicaid.gov",
        "highStakes": true
      },
      {
        "id": "parents-7",
        "question": "How are assistive technology devices and services provided under IDEA?",
        "answer": "Under federal special education law, school IEP teams must consider whether a student requires assistive technology devices or related services to access their education. When determined necessary, schools must provide equipment, device acquisition, customization, and staff training at no cost to the family.",
        "sourceHref": "https://sites.ed.gov/idea/idea-files/at-guidance/",
        "sourceLabel": "sites.ed.gov",
        "highStakes": false
      },
      {
        "id": "parents-8",
        "question": "What is secondary transition planning in an IEP?",
        "answer": "Secondary transition planning is a coordinated set of activities within an IEP designed to prepare students with disabilities for post-secondary education, vocational training, employment, and independent living. Federal law mandates that transition goals begin no later than age sixteen, focusing on measurable post-school outcomes.",
        "sourceHref": "https://www.parentcenterhub.org/transition-adult/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "parents-9",
        "question": "How can parents request an evaluation for special education services?",
        "answer": "Parents can submit a formal written request to their local school district or principal asking for a comprehensive educational evaluation to determine special education eligibility. Submitting the request in writing establishes a formal timeline mandated by federal and state regulations for school response.",
        "sourceHref": "https://www.parentcenterhub.org/evaluation/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "parents-10",
        "question": "What is a Parent Training and Information (PTI) Center?",
        "answer": "Parent Training and Information Centers are federally funded community organizations that provide families of infants, toddlers, children, and youth with disabilities free guidance, informative workshops, and essential resources. They actively empower parents to effectively navigate complex special education systems and collaborate successfully with professionals.",
        "sourceHref": "https://www.parentcenterhub.org/find-your-center/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": false
      },
      {
        "id": "parents-11",
        "question": "How do parental income and resources affect child SSI eligibility?",
        "answer": "When evaluating a child for Supplemental Security Income, the Social Security Administration applies a process called deeming. A portion of the parents' income and financial resources living in the same household is added to the child's assets to determine whether total household resources meet eligibility limits.",
        "sourceHref": "https://www.ssa.gov/ssi/spotlights/spot-deeming.htm",
        "sourceLabel": "ssa.gov",
        "highStakes": true
      },
      {
        "id": "parents-12",
        "question": "What dispute resolution options are available under IDEA when disagreements occur?",
        "answer": "When parents and school districts disagree regarding special education identification, evaluation, placement, or service provision, federal law provides formal dispute resolution mechanisms. These options include state mediation, formal written state complaints, and impartial due process hearings overseen by administrative law judges.",
        "sourceHref": "https://sites.ed.gov/idea/",
        "sourceLabel": "sites.ed.gov",
        "highStakes": true
      },
      {
        "id": "parents-13",
        "question": "How does Section 504 protect students from disability-based discrimination?",
        "answer": "Section 504 prohibits discrimination against individuals with physical or mental impairments that substantially limit major life activities in programs receiving federal financial assistance. Public schools must provide equal access, necessary accommodations, and barrier-free environments to ensure students with disabilities are not excluded.",
        "sourceHref": "https://www.ed.gov/laws-and-policy/individuals-disabilities/section-504",
        "sourceLabel": "ed.gov",
        "highStakes": true
      }
    ]
  },
  {
    "path": "/caregivers",
    "sourceSummary": "acl.gov; nia.nih.gov; medicare.gov; medicaid.gov; caregiver.org; ssa.gov",
    "limitations": "Research reflects United States federal and state caregiver support programs and resources.",
    "entries": [
      {
        "id": "caregivers-1",
        "question": "What is the National Family Caregiver Support Program?",
        "answer": "The National Family Caregiver Support Program, administered by the Administration for Community Living, provides grants to states and territories. It funds a range of essential supports to assist family caregivers, including information services, individual counseling, support groups, caregiver training, respite care, and supplemental services to help maintain caregiving responsibilities safely.",
        "sourceHref": "https://acl.gov/programs/support-caregivers/national-family-caregiver-support-program",
        "sourceLabel": "acl.gov",
        "highStakes": false
      },
      {
        "id": "caregivers-2",
        "question": "How can caregivers access temporary respite care?",
        "answer": "Caregivers can access temporary respite care through various local, state, and federal programs, including the Eldercare Locator, Area Agencies on Aging, and Medicaid home and community-based services. Respite care provides temporary relief from caregiving duties, allowing family members to rest, manage personal matters, and reduce stress while ensuring continuous care.",
        "sourceHref": "https://www.nia.nih.gov/health/alzheimers-caregiving/getting-help-alzheimers-caregiving",
        "sourceLabel": "nia.nih.gov",
        "highStakes": false
      },
      {
        "id": "caregivers-3",
        "question": "What is the Eldercare Locator and how does it help caregivers?",
        "answer": "The Eldercare Locator is a nationwide service funded by the Administration for Community Living that helps older adults and their family caregivers find local support resources. By connecting users with community agencies, it assists in locating in-home help, transportation, adult day care, legal assistance, and caregiver training programs.",
        "sourceHref": "https://go.medicare.gov/46v7MZC",
        "sourceLabel": "go.medicare.gov",
        "highStakes": false
      },
      {
        "id": "caregivers-4",
        "question": "Does Medicare cover caregiver training services?",
        "answer": "Medicare covers certain caregiver training services when ordered by a physician or healthcare provider as part of an individualized treatment plan. This training teaches family caregivers essential clinical and practical skills required to safely manage a patient's medical condition, administer treatments, and comply with prescribed care plans at home.",
        "sourceHref": "https://www.medicare.gov/coverage/caregiver-training-services",
        "sourceLabel": "medicare.gov",
        "highStakes": false
      },
      {
        "id": "caregivers-5",
        "question": "Can family caregivers get paid through Medicaid programs?",
        "answer": "Certain Medicaid home and community-based service waivers and state programs permit participating states to compensate family members or legal guardians as direct care workers. Eligibility, compensation rates, and program rules vary significantly by state, and applicants must meet specific state Medicaid financial and functional requirements to qualify.",
        "sourceHref": "https://www.medicaid.gov/medicaid/long-term-services-supports/downloads/cms-leadershiip-summit.pdf",
        "sourceLabel": "medicaid.gov",
        "highStakes": true
      },
      {
        "id": "caregivers-6",
        "question": "Where can caregivers find support for emotional stress and mental health?",
        "answer": "Caregivers experiencing emotional stress or burnout can access support through national organizations such as the Family Caregiver Alliance, local support groups, community mental health centers, and healthcare providers. Professional counseling, peer support networks, and stress-management resources help caregivers cope with emotional challenges and maintain personal well-being.",
        "sourceHref": "https://www.caregiver.org/caregiver-resources/",
        "sourceLabel": "caregiver.org",
        "highStakes": false
      },
      {
        "id": "caregivers-7",
        "question": "What specialized resources exist for Alzheimer's and dementia caregivers?",
        "answer": "The National Institute on Aging and specialized health organizations offer comprehensive toolkits, educational materials, and practical guides for Alzheimer's and dementia caregivers. These resources provide strategies for managing behavioral changes, establishing daily routines, ensuring home safety, communicating effectively, and accessing local respite and support services.",
        "sourceHref": "https://www.nia.nih.gov/toolkits/caregiving",
        "sourceLabel": "nia.nih.gov",
        "highStakes": false
      },
      {
        "id": "caregivers-8",
        "question": "How can I find state-specific caregiver support programs?",
        "answer": "The Family Caregiver Alliance provides a comprehensive online services-by-state tool that helps family caregivers locate public, nonprofit, and private programs. This database connects users with government health and disability resources, respite providers, legal assistance, and local support organizations tailored to specific geographic regions and care recipient conditions.",
        "sourceHref": "https://www.caregiver.org/connecting-caregivers/services-by-state/",
        "sourceLabel": "caregiver.org",
        "highStakes": false
      },
      {
        "id": "caregivers-9",
        "question": "What home health services are available for individuals needing care?",
        "answer": "Medicare-certified home health agencies provide skilled nursing care, physical therapy, occupational therapy, speech-language pathology, and part-time home health aide services for individuals who are homebound and require intermittent skilled care. Services must be ordered by a physician and meet strict federal coverage criteria.",
        "sourceHref": "https://www.medicare.gov/coverage/home-health-services",
        "sourceLabel": "medicare.gov",
        "highStakes": false
      },
      {
        "id": "caregivers-10",
        "question": "What support does hospice care provide to family caregivers?",
        "answer": "Medicare-certified hospice programs offer comprehensive support to patients and their family caregivers, including professional medical care, social work services, spiritual counseling, volunteer assistance, and bereavement support. Hospices provide caregiver education on pain management, symptom control, and practical patient care techniques during end-of-life transitions.",
        "sourceHref": "https://www.medicare.gov/care-compare/details/hospice/751689/view-all?state=CA",
        "sourceLabel": "medicare.gov",
        "highStakes": false
      },
      {
        "id": "caregivers-11",
        "question": "Are family members eligible for Social Security benefits when a relative has a disability?",
        "answer": "Certain family members of workers who are eligible for Social Security disability or retirement benefits may qualify for monthly family benefits. Eligibility depends on familial relationships, age, and whether the family member is caring for a dependent child who meets specific statutory age or disability criteria.",
        "sourceHref": "https://www.ssa.gov/family",
        "sourceLabel": "ssa.gov",
        "highStakes": true
      },
      {
        "id": "caregivers-12",
        "question": "How can caregivers organize their daily care responsibilities?",
        "answer": "Caregivers can utilize downloadable worksheets and organizational tools provided by health agencies to coordinate care and track daily responsibilities. These tools help manage medication schedules, medical appointments, emergency contacts, legal documents, and personal self-care goals, reducing administrative burden and improving overall care management efficiency.",
        "sourceHref": "https://www.nia.nih.gov/health/caregiving/caregiver-worksheets",
        "sourceLabel": "nia.nih.gov",
        "highStakes": false
      },
      {
        "id": "caregivers-13",
        "question": "Why is physical self-care important for family caregivers?",
        "answer": "Maintaining physical health through regular medical checkups, balanced nutrition, physical activity, and adequate sleep is vital for family caregivers to prevent chronic exhaustion and burnout. Public health guidelines encourage caregivers to monitor their own health indicators and seek preventive care to sustain long-term caregiving capacity.",
        "sourceHref": "https://www.nia.nih.gov/health/caregiving/taking-care-yourself-tips-caregivers",
        "sourceLabel": "nia.nih.gov",
        "highStakes": false
      }
    ]
  },
  {
    "path": "/education",
    "sourceSummary": "ed.gov; parentcenterhub.org; ada.gov",
    "limitations": "United States federal education laws and general guidelines apply.",
    "entries": [
      {
        "id": "education-1",
        "question": "What is the Individuals with Disabilities Education Act (IDEA)?",
        "answer": "The Individuals with Disabilities Education Act is a federal statute ensuring that eligible children with disabilities receive a free appropriate public education tailored to their unique needs. IDEA governs how public agencies provide early intervention, special education, and related services to millions of eligible infants, toddlers, children, and youth with disabilities across the nation.",
        "sourceHref": "https://sites.ed.gov/idea/",
        "sourceLabel": "sites.ed.gov",
        "highStakes": true
      },
      {
        "id": "education-2",
        "question": "What is an Individualized Education Program (IEP)?",
        "answer": "An Individualized Education Program is a written legal document developed for each public school child who is eligible for special education. Created by a multidisciplinary team including parents and educators, the IEP outlines specific educational goals, specially designed instruction, accommodations, and related support services tailored to the student's unique learning requirements.",
        "sourceHref": "https://www.parentcenterhub.org/iep/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "education-3",
        "question": "What is the difference between an IEP and a Section 504 plan?",
        "answer": "Both plans support students with disabilities, but they operate under different laws. An IEP falls under IDEA and provides specialized instruction and related services for students needing rigorous specialized education. A Section 504 plan falls under the Rehabilitation Act, providing accommodations and barrier removal for students to access general education classrooms.",
        "sourceHref": "https://www.parentcenterhub.org/section504/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "education-4",
        "question": "How can parents request a special education evaluation?",
        "answer": "Parents can request an initial special education evaluation by submitting a formal written letter to the school principal, special education director, or teacher. Under federal law, school districts must review the request, obtain parental consent, and complete a comprehensive, free evaluation within established state timelines to determine eligibility.",
        "sourceHref": "https://www.parentcenterhub.org/evaluation-2/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "education-5",
        "question": "What are procedural safeguards and parent rights under IDEA?",
        "answer": "Procedural safeguards are statutory guarantees under IDEA designed to protect the rights of children with disabilities and their parents. They ensure parental participation in decision-making, access to educational records, written prior notice for proposed actions, independent educational evaluations, and formal dispute resolution options including mediation and due process hearings.",
        "sourceHref": "https://www.parentcenterhub.org/parental-rights/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "education-6",
        "question": "What does Least Restrictive Environment (LRE) mean in special education?",
        "answer": "Least Restrictive Environment is a core requirement of IDEA mandating that students with disabilities must be educated with non-disabled peers to the maximum extent appropriate. Schools must provide supplementary aids and services, ensuring removal from regular educational environments only occurs when education in regular classes with accommodations cannot be achieved satisfactorily.",
        "sourceHref": "https://sites.ed.gov/idea/",
        "sourceLabel": "sites.ed.gov",
        "highStakes": true
      },
      {
        "id": "education-7",
        "question": "What are transition services and when do they begin in an IEP?",
        "answer": "Transition services are a coordinated set of activities designed within an IEP to facilitate a student's movement from secondary school to postsecondary education, employment, and independent living. Under federal IDEA regulations, transition planning must be initiated no later than when the student reaches sixteen years of age, or younger if determined appropriate.",
        "sourceHref": "https://www.parentcenterhub.org/iep-transition/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "education-8",
        "question": "How do disability accommodations work in colleges and universities?",
        "answer": "In higher education, IDEA no longer applies; instead, students are protected by the Americans with Disabilities Act and Section 504. Colleges do not automatically provide IEPs or proactive monitoring. Students must self-identify, register with the campus disability resource office, provide supporting documentation, and request specific academic accommodations each semester.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "education-9",
        "question": "What is assistive technology and how is it provided under IDEA?",
        "answer": "Assistive technology includes any item, piece of equipment, or product system used to increase, maintain, or improve the functional capabilities of a child with a disability. Under IDEA, the IEP team must consider whether the student requires assistive technology devices and services, and the school district must provide them at no cost when required for FAPE.",
        "sourceHref": "https://www.parentcenterhub.org/assistive-technology/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "education-10",
        "question": "What is Extended School Year (ESY) service?",
        "answer": "Extended School Year services refer to special education and related services provided to a child with a disability beyond the normal school year, in accordance with their IEP, at no cost to parents. ESY is determined individually by the IEP team when necessary to prevent significant regression during school breaks and maintain acquired developmental skills.",
        "sourceHref": "https://www.parentcenterhub.org/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "education-11",
        "question": "What is early intervention under IDEA Part C?",
        "answer": "IDEA Part C is a federal grant program that assists states in operating a comprehensive system of early intervention services for infants and toddlers with disabilities, from birth up to age three. Services include family training, speech pathology, physical therapy, and service coordination designed to enhance development and minimize developmental delays.",
        "sourceHref": "https://sites.ed.gov/idea/",
        "sourceLabel": "sites.ed.gov",
        "highStakes": true
      },
      {
        "id": "education-12",
        "question": "What is a Manifestation Determination Review (MDR)?",
        "answer": "A Manifestation Determination Review is a meeting held under IDEA when a student with a disability faces disciplinary exclusion exceeding ten consecutive school days. The IEP team examines whether the misconduct was caused by, or had a direct and substantial relationship to, the student's disability, or resulted from the school's failure to implement the IEP.",
        "sourceHref": "https://www.parentcenterhub.org/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      },
      {
        "id": "education-13",
        "question": "What dispute resolution options are available under IDEA?",
        "answer": "IDEA provides formal dispute resolution mechanisms to resolve disagreements between parents and school districts regarding special education. These options include state complaints, voluntary mediation facilitated by impartial professionals, and formal due process hearings conducted by administrative law judges to ensure binding legal resolutions.",
        "sourceHref": "https://www.parentcenterhub.org/",
        "sourceLabel": "parentcenterhub.org",
        "highStakes": true
      }
    ]
  },
  {
    "path": "/funding",
    "sourceSummary": "ssa.gov; ablenrc.org; medicaid.gov; dol.gov; gov.uk; va.gov; hud.gov; acl.gov",
    "limitations": "Focused primarily on established federal and national disability funding programs in the United States and United Kingdom.",
    "entries": [
      {
        "id": "funding-1",
        "question": "What is Social Security Disability Insurance (SSDI) and how is it funded?",
        "answer": "Social Security Insurance is a major federal social insurance program funded directly through mandatory payroll FICA taxes. It provides critical monthly financial benefit payments to individuals who have worked long enough, contributed sufficient payroll taxes, and subsequently developed a severe, long-term medical disability that prevents substantial gainful activity.",
        "sourceHref": "https://www.ssa.gov/disability",
        "sourceLabel": "ssa.gov",
        "highStakes": true
      },
      {
        "id": "funding-2",
        "question": "Who is eligible for Supplemental Security Income (SSI) financial assistance?",
        "answer": "Supplemental Security Income is a federally administered means-tested income supplement program funded through general tax revenues. It delivers essential monthly cash assistance payments specifically to disabled, blind, or aged adults and children who demonstrate severely limited personal income and financial resource levels while meeting strict federal eligibility criteria.",
        "sourceHref": "https://www.ssa.gov/ssi",
        "sourceLabel": "ssa.gov",
        "highStakes": true
      },
      {
        "id": "funding-3",
        "question": "What are ABLE accounts and how do they help individuals with disabilities save money?",
        "answer": "ABLE accounts represent specialized tax-advantaged savings accounts established specifically for individuals with eligible disabilities manifesting before the age of twenty-six. Eligible beneficiaries and their families can accumulate savings for qualified disability expenses such as housing, transportation, and education without risking critical federal benefit eligibility.",
        "sourceHref": "https://www.ablenrc.org/what-is-able/what-are-able-accounts/",
        "sourceLabel": "ablenrc.org",
        "highStakes": false
      },
      {
        "id": "funding-4",
        "question": "How do Medicaid Home and Community-Based Services waivers assist with funding?",
        "answer": "Medicaid waiver programs empower state governments to utilize federal Medicaid funding streams to deliver home and community-based support services directly to eligible individuals with disabilities. This critical funding mechanism enables participants to receive comprehensive long-term care and essential daily living support within residential community settings rather than institutional facilities.",
        "sourceHref": "https://www.medicaid.gov/medicaid/home-community-based-services/index.html",
        "sourceLabel": "medicaid.gov",
        "highStakes": true
      },
      {
        "id": "funding-5",
        "question": "What financial support does Vocational Rehabilitation provide for job seekers?",
        "answer": "Vocational Rehabilitation operates as a joint federal and state-funded public program offering comprehensive employment-related financial assistance, professional career counseling, assistive technology grants, and targeted job training services designed to empower individuals with physical or mental disabilities to successfully prepare for, secure, and retain competitive integrated employment.",
        "sourceHref": "https://www.dol.gov/agencies/odep/program-areas/individuals/disabilities",
        "sourceLabel": "dol.gov",
        "highStakes": false
      },
      {
        "id": "funding-6",
        "question": "What is the Personal Independence Payment (PIP) and who can claim it?",
        "answer": "Personal Independence Payment is a prominent UK government financial support benefit established to help individuals cover extra living costs resulting from a long-term physical condition, mental health condition, or disability that significantly impacts daily mobility or personal self-care activities, regardless of their current employment or earnings status.",
        "sourceHref": "https://www.gov.uk/pip",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "funding-7",
        "question": "How can the Access to Work scheme help fund workplace accommodations?",
        "answer": "Access to Work is a specialized UK government grant program that provides vital financial funding covering specialized adaptive equipment, modified vehicles, dedicated support workers, and necessary travel expenses to help disabled employees effectively overcome practical workplace barriers and sustain meaningful, long-term employment.",
        "sourceHref": "https://www.gov.uk/access-to-work",
        "sourceLabel": "gov.uk",
        "highStakes": false
      },
      {
        "id": "funding-8",
        "question": "What is a Disabled Facilities Grant and how is home modification funded?",
        "answer": "The Disabled Facilities Grant is a vital local council-administered financial grant available across England, Wales, and Northern Ireland that provides essential funding to help disabled residents adapt their homes, construct ramps, widen doorways, or improve overall household accessibility for safe, independent living.",
        "sourceHref": "https://www.gov.uk/disabled-facilities-grants",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "funding-9",
        "question": "How does Department of Veterans Affairs (VA) disability compensation work?",
        "answer": "VA disability compensation is a tax-free monthly financial benefit provided directly to military veterans who suffered service-connected physical injuries, psychological illnesses, or chronic medical conditions during active military service, with exact monthly payment amounts determined by the evaluated severity percentage of the established disability rating.",
        "sourceHref": "https://www.va.gov/disability/",
        "sourceLabel": "va.gov",
        "highStakes": true
      },
      {
        "id": "funding-10",
        "question": "What financial assistance does the Ticket to Work program offer beneficiaries?",
        "answer": "The Ticket to Work program is a free, voluntary Social Security Administration initiative that connects disability benefit recipients with approved employment networks, vocational rehabilitation providers, and career support services to help participants transition toward economic self-sufficiency and financial independence through gainful employment.",
        "sourceHref": "https://www.ssa.gov/work/",
        "sourceLabel": "ssa.gov",
        "highStakes": false
      },
      {
        "id": "funding-11",
        "question": "What are qualified disability expenses when utilizing an ABLE account?",
        "answer": "Qualified disability expenses encompass any broad investment or savings expenditure incurred that relates directly to the designated account beneficiary maintaining or improving their health, independence, and overall quality of life, including housing acquisition, healthcare services, transportation costs, employment training, and personal support services.",
        "sourceHref": "https://www.ablenrc.org/what-is-able/what-are-able-accounts/",
        "sourceLabel": "ablenrc.org",
        "highStakes": false
      },
      {
        "id": "funding-12",
        "question": "How does the Section 811 Supportive Housing Program assist with housing costs?",
        "answer": "The Section 811 Supportive Housing Program is a federal housing initiative that provides capital development grants and project-based rental assistance to nonprofit housing developers, enabling them to create affordable, accessible rental housing units coupled with supportive services for low-income adults living with severe disabilities.",
        "sourceHref": "https://www.hud.gov/program_offices/housing/mfh/progdesc/disabilities",
        "sourceLabel": "hud.gov",
        "highStakes": true
      },
      {
        "id": "funding-13",
        "question": "What funding is available through the Assistive Technology Act state programs?",
        "answer": "State programs funded under the federal Assistive Technology Act provide comprehensive device demonstration services, low-cost device loan libraries, financial loan programs, and device reutilization networks to help individuals with disabilities acquire necessary technological tools, communication devices, and specialized daily living equipment.",
        "sourceHref": "https://acl.gov/programs/assistive-technology/assistive-technology-act-programs",
        "sourceLabel": "acl.gov",
        "highStakes": false
      }
    ]
  },
  {
    "path": "/advocates",
    "sourceSummary": "ada.gov; section508.gov; eeoc.gov; adata.org; hud.gov; ed.gov; access-board.gov; transportation.gov; dol.gov",
    "limitations": "Covers US federal disability rights laws, accessibility standards, and advocacy resources under the ADA, EEOC, Section 508, and related federal agencies.",
    "entries": [
      {
        "id": "advocates-1",
        "question": "What is the role of an ADA Coordinator under Title II?",
        "answer": "An ADA Coordinator oversees compliance with Title II requirements for state and local governments. They coordinate efforts to implement policies, investigate grievances regarding accessibility or discrimination, and ensure that public programs, services, and activities are fully accessible to individuals with disabilities in compliance with federal civil rights mandates.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "advocates-2",
        "question": "How can advocates report violations of the Americans with Disabilities Act?",
        "answer": "Advocates can report ADA violations by filing a formal complaint with the U.S. Department of Justice or relevant federal agencies depending on the specific title. Complaints regarding public accommodations or state and local governments should include detailed descriptions of the discrimination incident, supporting evidence, and contact information.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "advocates-3",
        "question": "What protections do federal employees have under Section 508 regarding IT accessibility?",
        "answer": "Section 508 requires federal agencies to develop, procure, maintain, and use electronic and information technology that is accessible to people with disabilities. This ensures federal employees and members of the public have comparable access to information and data, regardless of physical or cognitive impairments, matching non-disabled user capabilities.",
        "sourceHref": "https://www.section508.gov/",
        "sourceLabel": "section508.gov",
        "highStakes": false
      },
      {
        "id": "advocates-4",
        "question": "How does the EEOC define a disability under the Americans with Disabilities Act?",
        "answer": "The Equal Employment Opportunity Commission defines a disability under the ADA as a physical or mental impairment that substantially limits one or more major life activities. This statutory definition includes a record of such impairment or being regarded as having such impairment, protecting qualified individuals from discrimination.",
        "sourceHref": "https://www.eeoc.gov/",
        "sourceLabel": "eeoc.gov",
        "highStakes": true
      },
      {
        "id": "advocates-5",
        "question": "What reasonable accommodations must employers provide under ADA Title I?",
        "answer": "Employers must provide reasonable accommodations to qualified applicants and employees with disabilities unless doing so causes an undue hardship. Accommodations may include job restructuring, modified work schedules, acquiring or modifying equipment, providing qualified readers or interpreters, and making existing facilities readily accessible and usable.",
        "sourceHref": "https://www.eeoc.gov/",
        "sourceLabel": "eeoc.gov",
        "highStakes": true
      },
      {
        "id": "advocates-6",
        "question": "How can advocates access technical assistance through the ADA National Network?",
        "answer": "Advocates can access free, confidential technical assistance, guidance, and training through the ADA National Network by contacting their regional center. The network provides expert information regarding ADA compliance, employment rights, architectural standards, and local resources via telephone helplines, online publications, and specialized regional workshops.",
        "sourceHref": "https://adata.org/",
        "sourceLabel": "adata.org",
        "highStakes": false
      },
      {
        "id": "advocates-7",
        "question": "What are the core accessibility requirements for state and local government websites under Title II?",
        "answer": "Title II regulations require state and local governments to ensure that their web content and mobile applications conform to specific technical accessibility standards. Public entities must provide equal access to digital services, programs, and activities, ensuring individuals with disabilities can perceive, operate, understand, and interact with online government resources.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": false
      },
      {
        "id": "advocates-8",
        "question": "How does the Fair Housing Act protect individuals with disabilities seeking housing?",
        "answer": "The Fair Housing Act prohibits discrimination in housing sales, rentals, and financing based on disability. It requires housing providers to make reasonable accommodations in rules, policies, or services, and allows tenants with disabilities to make reasonable modifications to physical premises at their own expense when necessary.",
        "sourceHref": "https://www.hud.gov/",
        "sourceLabel": "hud.gov",
        "highStakes": true
      },
      {
        "id": "advocates-9",
        "question": "What rights do students with disabilities have under Section 504 of the Rehabilitation Act?",
        "answer": "Section 504 prohibits discrimination against individuals with disabilities in programs receiving federal financial assistance, including public schools. Eligible students are entitled to a free appropriate public education, regular or special education services, and necessary accommodations designed to meet their individual educational needs as adequately as non-disabled peers.",
        "sourceHref": "https://www2.ed.gov/",
        "sourceLabel": "www2.ed.gov",
        "highStakes": true
      },
      {
        "id": "advocates-10",
        "question": "How can advocates assist individuals with requesting service animals in public accommodations?",
        "answer": "Advocates can guide individuals by explaining that under ADA titles II and III, public accommodations must permit service animals trained to do work or perform tasks for persons with disabilities. Businesses may only ask two questions: whether the animal is required because of a disability and what work or task the animal has been trained to perform.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": false
      },
      {
        "id": "advocates-11",
        "question": "What are the construction and architectural standards required by the U.S. Access Board?",
        "answer": "The U.S. Access Board develops and maintains design criteria for the built environment under the ADA and architectural barriers acts. These enforceable standards establish precise physical dimensions for ramps, doorways, elevators, parking spaces, and restrooms, ensuring newly constructed or altered commercial and government facilities remain fully accessible to individuals with mobility impairments.",
        "sourceHref": "https://www.access-board.gov/",
        "sourceLabel": "access-board.gov",
        "highStakes": false
      },
      {
        "id": "advocates-12",
        "question": "How does the Air Carrier Access Act protect travelers with disabilities?",
        "answer": "The Air Carrier Access Act prohibits commercial airlines from discriminating against passengers with disabilities in air transportation. Carriers must provide assistance with boarding, deplaning, and baggage handling, accommodate wheelchair users, ensure aircraft accessibility, and provide timely accommodations for individuals traveling with medical equipment or assistive service animals.",
        "sourceHref": "https://www.transportation.gov/",
        "sourceLabel": "transportation.gov",
        "highStakes": true
      },
      {
        "id": "advocates-13",
        "question": "What is the process for filing an employment discrimination charge with the EEOC?",
        "answer": "Filing an employment discrimination charge with the EEOC involves submitting an inquiry or formal charge within strict statutory deadlines, typically 180 or 300 days of the incident. The EEOC investigates the allegations, offers mediation services, and determines whether there is reasonable cause to believe discrimination occurred before issuing right-to-sue notices.",
        "sourceHref": "https://www.eeoc.gov/",
        "sourceLabel": "eeoc.gov",
        "highStakes": true
      }
    ]
  },
  {
    "path": "/veterans",
    "sourceSummary": "va.gov; disabilitydischarge.com",
    "limitations": "Focuses primarily on United States Department of Veterans Affairs federal benefits and programs.",
    "entries": [
      {
        "id": "veterans-1",
        "question": "What are the basic eligibility requirements for VA disability compensation?",
        "answer": "You may be eligible for VA disability compensation if you have a service-connected condition resulting from disease or injury incurred or aggravated during active military service. Additionally, your discharge status must not be dishonorable, and you must submit a formal claim with medical evidence supporting your service connection.",
        "sourceHref": "https://www.va.gov/disability/eligibility/",
        "sourceLabel": "va.gov",
        "highStakes": true
      },
      {
        "id": "veterans-2",
        "question": "How does the Veteran Readiness and Employment program help disabled veterans?",
        "answer": "Veteran Readiness and Employment, known as Chapter 31, assists veterans with service-connected disabilities to prepare for, find, and maintain suitable employment. The program offers services including vocational counseling, job training, resume building, and education assistance, as well as employment accommodations and independent living support for eligible participants.",
        "sourceHref": "https://www.va.gov/careers-employment/vocational-rehabilitation/",
        "sourceLabel": "va.gov",
        "highStakes": false
      },
      {
        "id": "veterans-3",
        "question": "Who qualifies for the VA Program of Comprehensive Assistance for Family Caregivers?",
        "answer": "To qualify, the veteran must have a service-connected disability rating of 70 percent or higher, incurred or aggravated on or after September 11, 2001, or on or before May 7, 1975. The veteran must also require personal care services for at least six continuous months due to specific daily living needs.",
        "sourceHref": "https://www.va.gov/family-and-caregiver-benefits/health-and-disability/comprehensive-assistance-for-family-caregivers/",
        "sourceLabel": "va.gov",
        "highStakes": true
      },
      {
        "id": "veterans-4",
        "question": "Can disabled veterans receive financial assistance for vehicle modifications?",
        "answer": "Yes, eligible veterans with specific service-connected disabilities can receive a one-time monetary allowance toward purchasing a vehicle. Additionally, they are entitled to adaptive equipment grants to install specialized driving controls, power steering, brakes, windows, or wheelchair lifts, helping ensure safe and independent transportation across multiple vehicles.",
        "sourceHref": "https://www.va.gov/disability/eligibility/special-claims/automobile-allowance-adaptive-equipment/",
        "sourceLabel": "va.gov",
        "highStakes": false
      },
      {
        "id": "veterans-5",
        "question": "What housing grants are available for veterans with severe disabilities?",
        "answer": "The Department of Veterans Affairs offers Specially Adapted Housing and Special Home Adaptation grants to help veterans buy, build, or modify a permanent home. These grants accommodate service-connected disabilities such as the loss of use of limbs, blindness, or severe respiratory injuries, promoting safe and independent daily living.",
        "sourceHref": "https://www.va.gov/housing-assistance/disability-housing-grants/",
        "sourceLabel": "va.gov",
        "highStakes": true
      },
      {
        "id": "veterans-6",
        "question": "How do VA health care priority groups determine medical benefits eligibility?",
        "answer": "When you apply for VA health care, you are assigned to one of eight priority groups. This system ensures that veterans with service-connected disabilities, low incomes, or other special statuses receive priority access to medical services, hospital care, and outpatient treatments based on resource availability and clinical needs.",
        "sourceHref": "https://www.va.gov/health-care/eligibility/",
        "sourceLabel": "va.gov",
        "highStakes": true
      },
      {
        "id": "veterans-7",
        "question": "What is the difference between a VA disability pension and a survivors pension?",
        "answer": "A VA disability pension provides monthly tax-free payments to wartime veterans with limited income and permanent, non-service-connected disabilities. Conversely, a survivors pension offers monthly financial support to qualified surviving spouses and unmarried dependent children of deceased wartime veterans who meet specific financial and service criteria.",
        "sourceHref": "https://www.va.gov/family-and-caregiver-benefits/survivor-compensation/survivors-pension/",
        "sourceLabel": "va.gov",
        "highStakes": true
      },
      {
        "id": "veterans-8",
        "question": "What health benefits does the PACT Act provide for toxic-exposed veterans?",
        "answer": "The PACT Act expands VA health care and benefits for veterans exposed to burn pits, radiation, Agent Orange, and other toxic substances during military service. It adds numerous presumptive conditions, making it easier for eligible veterans and their survivors to qualify for disability compensation and specialized medical care.",
        "sourceHref": "https://www.va.gov/resources/the-pact-act-and-your-future/",
        "sourceLabel": "va.gov",
        "highStakes": true
      },
      {
        "id": "veterans-9",
        "question": "Can disabled veterans have their federal student loans discharged?",
        "answer": "Yes, veterans who have been rated as totally and permanently disabled due to service-connected conditions, or who receive a total disability rating based on individual unemployability from the Department of Veterans Affairs, can have their federal student loans and Perkins loans completely discharged.",
        "sourceHref": "https://disabilitydischarge.com/",
        "sourceLabel": "disabilitydischarge.com",
        "highStakes": true
      },
      {
        "id": "veterans-10",
        "question": "How can veterans check the progress of their disability compensation claim?",
        "answer": "Veterans can check the status of their disability claims, decision reviews, or appeals online through their VA.gov account. The online tracking tool provides real-time updates regarding evidence gathering, review stages, and final decisions, helping applicants monitor their case progression without needing to call support lines.",
        "sourceHref": "https://www.va.gov/claim-or-appeal-status/",
        "sourceLabel": "va.gov",
        "highStakes": false
      },
      {
        "id": "veterans-11",
        "question": "What support is available for caregivers of veterans outside the comprehensive program?",
        "answer": "The Program of General Caregiver Support Services is available to family caregivers of veterans enrolled in VA health care who served in any era. It offers education, training, peer support mentoring, general coaching, and telephone support lines to help caregivers manage their vital support roles effectively.",
        "sourceHref": "https://www.caregiver.va.gov/",
        "sourceLabel": "caregiver.va.gov",
        "highStakes": false
      },
      {
        "id": "veterans-12",
        "question": "What is the Temporary Residence Adaptation grant for disabled veterans?",
        "answer": "The Temporary Residence Adaptation grant helps eligible service members and veterans make temporary accessibility modifications to a family member's home where they currently live or intend to live temporarily. This funding covers vital adaptations like ramps and widened doorways without requiring permanent homeownership.",
        "sourceHref": "https://www.va.gov/housing-assistance/disability-housing-grants/",
        "sourceLabel": "va.gov",
        "highStakes": false
      },
      {
        "id": "veterans-13",
        "question": "What specialized medical services does the VA offer for traumatic brain injuries?",
        "answer": "The Department of Veterans Affairs provides comprehensive polytrauma and traumatic brain injury care across nationwide medical centers. Services include specialized neurological rehabilitation, cognitive therapy, mental health counseling, and community reintegration programs designed to assist veterans recovering from mild to severe brain injuries sustained during military service.",
        "sourceHref": "https://www.prosthetics.va.gov/",
        "sourceLabel": "prosthetics.va.gov",
        "highStakes": true
      }
    ]
  },
  {
    "path": "/foster-care",
    "sourceSummary": "acf.hhs.gov; childwelfare.gov; ncdhhs.gov; adata.org",
    "limitations": "Child welfare policies, licensing standards, and foster care regulations vary significantly by US state and local jurisdiction.",
    "entries": [
      {
        "id": "foster-care-1",
        "question": "What is foster care and what are its primary goals?",
        "answer": "Foster care is a temporary protective service providing safe, nurturing substitute family care for children who cannot safely remain with their biological parents. The primary statutory goals are ensuring child safety, promoting family reunification whenever possible, and establishing permanent homes through adoption or guardianship when reunification fails.",
        "sourceHref": "https://www.acf.hhs.gov/cb/focus-areas/foster-care",
        "sourceLabel": "acf.hhs.gov",
        "highStakes": false
      },
      {
        "id": "foster-care-2",
        "question": "Who is eligible to become a licensed foster parent?",
        "answer": "Eligibility requirements vary by jurisdiction but generally mandate that applicants be at least twenty-one years old, possess stable housing and adequate income, pass comprehensive criminal background checks and fingerprinting, and complete required pre-service training to ensure they can provide a safe, supportive environment for vulnerable children.",
        "sourceHref": "https://www.ncdhhs.gov/divisions/social-services/child-welfare-services/foster-care",
        "sourceLabel": "ncdhhs.gov",
        "highStakes": true
      },
      {
        "id": "foster-care-3",
        "question": "How are children with disabilities supported within the foster care system?",
        "answer": "Child welfare agencies provide specialized resources, specialized foster home licensing, and multidisciplinary assessments to support children with physical, developmental, or emotional disabilities. Federal and state laws ensure these children receive appropriate educational accommodations, specialized healthcare services, and targeted intervention supports tailored to their unique needs.",
        "sourceHref": "https://www.childwelfare.gov/resources/supporting-well-being-children-disabilities/",
        "sourceLabel": "childwelfare.gov",
        "highStakes": false
      },
      {
        "id": "foster-care-4",
        "question": "What financial assistance or subsidies are available for foster parents?",
        "answer": "State child welfare agencies provide monthly maintenance payments to licensed foster parents to cover daily living expenses such as food, clothing, shelter, and routine transportation. Additional specialized stipends are often provided for children with high medical, behavioral, or educational needs requiring elevated levels of care.",
        "sourceHref": "https://www.childwelfare.gov/",
        "sourceLabel": "childwelfare.gov",
        "highStakes": true
      },
      {
        "id": "foster-care-5",
        "question": "What are the legal rights of parents with disabilities involved with child welfare agencies?",
        "answer": "Parents with disabilities are protected against discrimination under federal civil rights laws, including the Americans with Disabilities Act and Section 504. Child welfare agencies must provide accessible communication, reasonable program modifications, and appropriate evaluations to ensure parents can fully participate in family reunification services.",
        "sourceHref": "https://adata.org/factsheet/child-welfare/",
        "sourceLabel": "adata.org",
        "highStakes": true
      },
      {
        "id": "foster-care-6",
        "question": "How does the foster care placement process work for children entering care?",
        "answer": "When children are removed from unsafe home environments through court action or emergency protective custody, social workers assess immediate needs and seek appropriate temporary placements. Agencies prioritize kinship placements with relatives or family friends before considering licensed foster family homes matching the child's specific requirements.",
        "sourceHref": "https://www.acf.hhs.gov/cb/focus-areas/foster-care",
        "sourceLabel": "acf.hhs.gov",
        "highStakes": false
      },
      {
        "id": "foster-care-7",
        "question": "What training is required before a foster home can be licensed?",
        "answer": "Prospective foster parents must successfully complete mandatory pre-service training programs established by state child welfare agencies. These comprehensive educational courses cover trauma-informed care, behavior management, child development, cultural competency, safety protocols, and working collaboratively with biological families and social service professionals.",
        "sourceHref": "https://www.childwelfare.gov/",
        "sourceLabel": "childwelfare.gov",
        "highStakes": false
      },
      {
        "id": "foster-care-8",
        "question": "What role do caseworkers play in supporting foster children and families?",
        "answer": "Caseworkers serve as the primary coordinators between the child, biological parents, foster parents, courts, and service providers. They conduct regular home visits, monitor child safety and well-being, facilitate family time, coordinate medical and educational services, and prepare court reports regarding case progress and permanency plans.",
        "sourceHref": "https://www.childwelfare.gov/",
        "sourceLabel": "childwelfare.gov",
        "highStakes": false
      },
      {
        "id": "foster-care-9",
        "question": "Can foster parents adopt the children in their care?",
        "answer": "Foster parents can adopt foster children in their care if parental rights have been legally terminated by the court and the child's permanency plan has changed to adoption. While reunification with biological parents remains the primary initial goal, foster parents often receive priority consideration for adoption when reunification is no longer possible.",
        "sourceHref": "https://www.childwelfare.gov/",
        "sourceLabel": "childwelfare.gov",
        "highStakes": true
      },
      {
        "id": "foster-care-10",
        "question": "What medical and mental health services are provided to children in foster care?",
        "answer": "Children entering foster care are legally entitled to comprehensive health assessments, routine preventive care, and necessary medical, dental, and mental health treatments. In the United States, children placed in foster care automatically qualify for Medicaid coverage, ensuring access to required specialized healthcare services.",
        "sourceHref": "https://www.childwelfare.gov/",
        "sourceLabel": "childwelfare.gov",
        "highStakes": false
      },
      {
        "id": "foster-care-11",
        "question": "How are relative placements (kinship care) evaluated and supported?",
        "answer": "Kinship care involves placing children with grandparents, aunts, uncles, or close family friends. Agencies evaluate relative homes through safety assessments and background checks while often offering provisional licensing options. Relative caregivers may access financial assistance, support groups, and relative caregiver support programs.",
        "sourceHref": "https://www.childwelfare.gov/",
        "sourceLabel": "childwelfare.gov",
        "highStakes": false
      },
      {
        "id": "foster-care-12",
        "question": "What educational rights and stability protections exist for foster youth?",
        "answer": "Federal laws, including the Every Student Succeeds Act, protect foster youth by ensuring educational stability, allowing children to remain in their school of origin whenever feasible. Agencies must coordinate immediately with school districts to streamline enrollment, transfer academic records, and provide necessary transportation supports.",
        "sourceHref": "https://www.childwelfare.gov/",
        "sourceLabel": "childwelfare.gov",
        "highStakes": false
      },
      {
        "id": "foster-care-13",
        "question": "What is the process for transitioning youth out of foster care at adulthood?",
        "answer": "Youth aging out of foster care receive transition planning services under federal independent living programs. Agencies help older youth secure stable housing, continue education or vocational training, obtain healthcare coverage, manage finances, and build supportive community connections before exiting the formal foster care system.",
        "sourceHref": "https://www.acf.hhs.gov/cb/focus-areas/foster-care",
        "sourceLabel": "acf.hhs.gov",
        "highStakes": true
      }
    ]
  },
  {
    "path": "/self-advocates",
    "sourceSummary": "askjan.org; sabeusa.com; ssa.gov; hud.gov; acl.gov; ed.gov; ada.gov; medicaid.gov; eeoc.gov",
    "limitations": "Research focuses primarily on U.S. federal disability laws, rights, and federally funded advocacy and support programs.",
    "entries": [
      {
        "id": "self-advocates-1",
        "question": "What is a reasonable accommodation in the workplace?",
        "answer": "A reasonable accommodation is a modification or adjustment to a job, the work environment, or the way things are usually done that enables a qualified individual with a disability to apply for a job, perform job duties, and enjoy equal employment opportunities. Employers are legally required to provide these unless doing so causes undue hardship.",
        "sourceHref": "https://askjan.org/",
        "sourceLabel": "askjan.org",
        "highStakes": true
      },
      {
        "id": "self-advocates-2",
        "question": "What is Self-Advocates Becoming Empowered (SABE)?",
        "answer": "Self-Advocates Becoming Empowered is the national self-advocacy organization for people with developmental and intellectual disabilities. Its mission is to ensure that individuals with disabilities are treated as equals, empowered to make their own choices, and supported in speaking up for their civil rights and community inclusion.",
        "sourceHref": "https://sabeusa.com/",
        "sourceLabel": "sabeusa.com",
        "highStakes": false
      },
      {
        "id": "self-advocates-3",
        "question": "How does the Social Security Ticket to Work program work?",
        "answer": "The Ticket to Work program is a free, voluntary initiative for Social Security disability beneficiaries aged 18 through 64. It supports career development by connecting participants with employment networks and vocational rehabilitation providers, allowing them to test their ability to work while keeping cash benefits and healthcare coverage.",
        "sourceHref": "https://www.ssa.gov/work/",
        "sourceLabel": "ssa.gov",
        "highStakes": true
      },
      {
        "id": "self-advocates-4",
        "question": "What housing accommodations are protected under the Fair Housing Act?",
        "answer": "The Fair Housing Act requires housing providers to make reasonable accommodations and modifications in rules, policies, practices, or services when necessary to afford individuals with disabilities an equal opportunity to use and enjoy a dwelling. Landlords must generally approve requests unless they impose undue financial or administrative burdens.",
        "sourceHref": "https://www.hud.gov/helping-americans/fair-housing-act-overview",
        "sourceLabel": "hud.gov",
        "highStakes": true
      },
      {
        "id": "self-advocates-5",
        "question": "What services do Centers for Independent Living provide?",
        "answer": "Centers for Independent Living are community-based, non-residential organizations designed and operated by individuals with disabilities. They provide peer counseling, independent living skills training, individual and systems advocacy, and transition services to help people with disabilities live independently and fully participate in community life.",
        "sourceHref": "http://acl.gov/programs/aging-and-disability-networks/centers-independent-living",
        "sourceLabel": "acl.gov",
        "highStakes": false
      },
      {
        "id": "self-advocates-6",
        "question": "What assistance does state vocational rehabilitation offer?",
        "answer": "State vocational rehabilitation agencies provide publicly funded employment services and training to eligible individuals with physical or mental impairments. Services typically include vocational counseling, job training, assistive technology, education, and placement assistance designed to help participants prepare for, secure, or retain competitive integrated employment.",
        "sourceHref": "http://acl.gov/",
        "sourceLabel": "acl.gov",
        "highStakes": true
      },
      {
        "id": "self-advocates-7",
        "question": "How do college students request disability accommodations?",
        "answer": "College students seeking academic adjustments or auxiliary aids must self-identify to their institution's campus disability support office and provide appropriate documentation of their disability. Colleges are legally obligated under federal law to provide reasonable modifications and accessible materials to ensure equal educational access.",
        "sourceHref": "https://www2.ed.gov/about/offices/list/ocr/docs/hq5269.html",
        "sourceLabel": "www2.ed.gov",
        "highStakes": true
      },
      {
        "id": "self-advocates-8",
        "question": "What is the role of Protection and Advocacy systems?",
        "answer": "Protection and Advocacy systems are federally mandated independent legal advocacy agencies operating in every U.S. state and territory. They protect and advocate for the human, civil, and legal rights of individuals with developmental, mental, and physical disabilities through legal representation, monitoring, and investigation.",
        "sourceHref": "https://acl.gov/",
        "sourceLabel": "acl.gov",
        "highStakes": true
      },
      {
        "id": "self-advocates-9",
        "question": "What voting rights protect voters with disabilities?",
        "answer": "Federal laws, including the Americans with Disabilities Act and the Help America Vote Act, require polling places to be physically accessible and provide accessible voting machines with private ballot marking capabilities. Voters with disabilities also have the right to receive personal assistance from a person of their choice.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "self-advocates-10",
        "question": "What is self-direction in Medicaid home-based services?",
        "answer": "Medicaid self-direction allows participants receiving home and community-based services to act as employers or budget managers, giving them direct control over choosing, hiring, training, and managing their own personal care attendants and support workers rather than relying on traditional agency-directed service models.",
        "sourceHref": "https://www.medicaid.gov/",
        "sourceLabel": "medicaid.gov",
        "highStakes": true
      },
      {
        "id": "self-advocates-11",
        "question": "What businesses must follow ADA public accommodation rules?",
        "answer": "Title III of the ADA applies to private entities that are considered places of public accommodation, such as restaurants, hotels, retail stores, theaters, and medical offices. These businesses must ensure equal enjoyment of goods and services by removing architectural barriers and making reasonable policy modifications.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": false
      },
      {
        "id": "self-advocates-12",
        "question": "What defines a service animal under the Americans with Disabilities Act?",
        "answer": "Under the ADA, a service animal is exclusively defined as a dog that has been individually trained to do work or perform tasks for the benefit of an individual with a disability, including physical, sensory, psychiatric, or intellectual disabilities. Miniature horses are also recognized under specific facility assessment criteria.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": false
      },
      {
        "id": "self-advocates-13",
        "question": "Where can individuals get free guidance on workplace accommodations?",
        "answer": "The Job Accommodation Network is a leading free, expert, and confidential service funded by the U.S. Department of Labor. It offers personalized guidance on workplace accommodations, practical accommodation solutions, and clarification of the Americans with Disabilities Act for employees, job seekers, and employers.",
        "sourceHref": "https://askjan.org/",
        "sourceLabel": "askjan.org",
        "highStakes": false
      }
    ]
  },
  {
    "path": "/housing",
    "sourceSummary": "hud.gov; justice.gov; ada.gov; hudexchange.info; va.gov",
    "limitations": "Information primarily reflects federal United States housing regulations and programs.",
    "entries": [
      {
        "id": "housing-1",
        "question": "How can people with disabilities qualify for the Housing Choice Voucher program?",
        "answer": "The Housing Choice Voucher program helps low-income individuals, seniors, and people with disabilities afford rental housing in the private market. Local public housing agencies administer vouchers, determining eligibility based on household income and family size. Individuals with disabilities may qualify for specific local preferences or specialized voucher allocations.",
        "sourceHref": "https://www.hud.gov/helping-americans/housing-choice-vouchers-tenants",
        "sourceLabel": "hud.gov",
        "highStakes": true
      },
      {
        "id": "housing-2",
        "question": "What protection does the Fair Housing Act provide against disability discrimination?",
        "answer": "The Fair Housing Act prohibits discrimination in housing and related transactions based on disability. Landlords and property managers cannot refuse to rent, impose different terms, or discriminate in advertising. The law applies to most housing types, ensuring equal access for individuals seeking homes or housing assistance nationwide.",
        "sourceHref": "https://www.justice.gov/crt/fair-housing-act-1",
        "sourceLabel": "justice.gov",
        "highStakes": true
      },
      {
        "id": "housing-3",
        "question": "What is a reasonable accommodation under federal housing laws?",
        "answer": "A reasonable accommodation is a change, exception, or adjustment to rules, policies, practices, or services that may be necessary to afford a person with a disability an equal opportunity to use and enjoy a dwelling. Housing providers must grant these accommodations unless they impose an undue financial burden.",
        "sourceHref": "https://www.hud.gov/helping-americans/disabilities",
        "sourceLabel": "hud.gov",
        "highStakes": true
      },
      {
        "id": "housing-4",
        "question": "Who pays for physical modifications in a rented home for a tenant with a disability?",
        "answer": "Under the Fair Housing Act, tenants with disabilities generally pay for reasonable physical modifications to their private living space. Landlords must permit these structural changes if necessary for accessibility. However, landlords may require tenants to restore the property to its original condition upon moving out if reasonable.",
        "sourceHref": "https://www.ada.gov/resources/disability-rights-guide/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "housing-5",
        "question": "What is Section 811 supportive housing for persons with disabilities?",
        "answer": "The Section 811 program provides funding to develop and subsidize affordable rental housing combined with supportive services for very low-income adults with disabilities. This federal initiative allows adults with significant disabilities to live independently in the community by connecting them with stable housing and necessary community-based support services.",
        "sourceHref": "https://www.hudexchange.info/programs/section-811/",
        "sourceLabel": "hudexchange.info",
        "highStakes": false
      },
      {
        "id": "housing-6",
        "question": "How do assistance animals and service animals fit into rental housing rules?",
        "answer": "Housing providers must modify strict no-pet policies to permit assistance animals, including service animals and emotional support animals, as a reasonable accommodation for individuals with disabilities. Tenants must provide reliable documentation of disability-related need when the disability is not readily apparent, ensuring equal enjoyment of the housing.",
        "sourceHref": "https://www.hud.gov/helping-americans/disabilities",
        "sourceLabel": "hud.gov",
        "highStakes": true
      },
      {
        "id": "housing-7",
        "question": "What housing grants are available for veterans with service-connected disabilities?",
        "answer": "The Department of Veterans Affairs offers specialized housing grants to eligible veterans and service members with certain service-connected disabilities. These grants help veterans buy or adapt a home to accommodate specific physical accessibility needs, enabling them to live more independently through adapted bathrooms, ramps, and specialized equipment.",
        "sourceHref": "https://www.va.gov/housing-assistance/disability-housing-grants/",
        "sourceLabel": "va.gov",
        "highStakes": false
      },
      {
        "id": "housing-8",
        "question": "What accessibility standards apply to public housing and federally assisted buildings?",
        "answer": "Federally assisted housing must comply with strict accessibility standards, such as the Uniform Federal Accessibility Standards and Section 504 of the Rehabilitation Act. These standards ensure that a designated percentage of units are fully accessible for individuals with mobility, hearing, or visual impairments across public housing developments.",
        "sourceHref": "https://www.hud.gov/helping-americans/disabilities",
        "sourceLabel": "hud.gov",
        "highStakes": false
      },
      {
        "id": "housing-9",
        "question": "What are HUD Mainstream Vouchers for non-elderly people with disabilities?",
        "answer": "HUD Mainstream Vouchers assist non-elderly persons with disabilities in transitioning from institutional settings into the community or preventing homelessness. These vouchers function similarly to traditional housing choice vouchers, helping households secure affordable private-market rental housing paired with voluntary supportive services tailored to individual needs and community integration.",
        "sourceHref": "https://www.hud.gov/helping-americans/housing-choice-vouchers-tenants",
        "sourceLabel": "hud.gov",
        "highStakes": false
      },
      {
        "id": "housing-10",
        "question": "How can someone file a housing discrimination complaint based on disability?",
        "answer": "Individuals who believe they have faced housing discrimination based on disability can file a formal complaint with the Department of Housing and Urban Development. Complaints can be submitted online, by mail, or by phone. HUD investigates allegations to determine whether discrimination occurred under federal law.",
        "sourceHref": "https://www.hud.gov/helping-americans/fair-housing-act-overview",
        "sourceLabel": "hud.gov",
        "highStakes": true
      },
      {
        "id": "housing-11",
        "question": "What design rules apply to newly constructed multifamily housing for accessibility?",
        "answer": "The Fair Housing Act requires all newly constructed multifamily buildings with four or more units and an elevator to meet basic accessibility requirements. Ground-floor units and common areas must feature accessible routes, reinforced bathroom walls for grab bars, and adaptable switches for residents with disabilities.",
        "sourceHref": "https://www.ada.gov/resources/disability-rights-guide/",
        "sourceLabel": "ada.gov",
        "highStakes": false
      },
      {
        "id": "housing-12",
        "question": "Can a housing provider charge extra fees for a tenant with a disability?",
        "answer": "Housing providers cannot charge extra fees or security deposits solely because a tenant has a disability. However, tenants remain responsible for standard security deposits required of all renters or for the cost of repairing actual property damage beyond normal wear and tear during their tenancy.",
        "sourceHref": "https://www.justice.gov/crt/fair-housing-act-1",
        "sourceLabel": "justice.gov",
        "highStakes": true
      },
      {
        "id": "housing-13",
        "question": "What homeownership programs exist for people with disabilities in the US?",
        "answer": "Certain federal and local programs assist individuals with disabilities in achieving homeownership. For instance, some housing choice voucher programs allow participants to use vouchers toward monthly homeownership expenses rather than rent. Various state agencies and non-profit organizations also offer specialized mortgage financing and down payment assistance.",
        "sourceHref": "https://www.hud.gov/helping-americans/housing-choice-vouchers-tenants",
        "sourceLabel": "hud.gov",
        "highStakes": false
      }
    ]
  },
  {
    "path": "/technology",
    "sourceSummary": "who.int; w3.org; medicare.gov; access-board.gov; cms.gov; ada.gov; gov.uk; adapacific.org; drri.org",
    "limitations": "None",
    "entries": [
      {
        "id": "technology-1",
        "question": "What is assistive technology under federal and international frameworks?",
        "answer": "Assistive technology encompasses items, equipment, software programs, or systems designed to maintain or improve functional capabilities for individuals with disabilities. According to the World Health Organization, it enables people to live independently, participate in community life, and engage in education, work, and social activities safely and productively.",
        "sourceHref": "https://www.who.int/news-room/fact-sheets/detail/assistive-technology",
        "sourceLabel": "who.int",
        "highStakes": false
      },
      {
        "id": "technology-2",
        "question": "What are the Web Content Accessibility Guidelines (WCAG) and why do they matter?",
        "answer": "The Web Content Accessibility Guidelines are internationally recognized technical standards developed by the World Wide Web Consortium. They provide concrete recommendations for making digital content accessible to individuals with diverse disabilities, including visual, auditory, physical, and cognitive impairments, ensuring equitable web navigation and interaction for all users.",
        "sourceHref": "https://www.w3.org/WAI/standards-guidelines/wcag/",
        "sourceLabel": "w3.org",
        "highStakes": false
      },
      {
        "id": "technology-3",
        "question": "Does Medicare cover durable medical equipment and assistive devices?",
        "answer": "Medicare Part B covers certain durable medical equipment prescribed by a treating physician for home use, including wheelchairs, walkers, and hospital beds. To qualify, suppliers must be enrolled in Medicare, and equipment must meet specific statutory criteria for medical necessity, durability, and standard medical utility for individuals with qualifying conditions.",
        "sourceHref": "https://www.medicare.gov/coverage/durable-medical-equipment-dme-coverage",
        "sourceLabel": "medicare.gov",
        "highStakes": true
      },
      {
        "id": "technology-4",
        "question": "What are the ADA accessibility standards for state and local government facilities?",
        "answer": "The Americans with Disabilities Act standards establish minimum design requirements for newly constructed or altered state and local government facilities, public accommodations, and commercial buildings. Administered by the Access Board, these regulations govern structural elements like ramps, elevators, doors, and restrooms to ensure physical accessibility for people with mobility disabilities.",
        "sourceHref": "https://www.access-board.gov/ada/",
        "sourceLabel": "access-board.gov",
        "highStakes": true
      },
      {
        "id": "technology-5",
        "question": "How does Medicaid cover assistive technology devices and services?",
        "answer": "State Medicaid programs provide coverage for assistive technology and durable medical equipment through mandatory federal benefit categories and optional home and community-based service waivers. Coverage rules, prior authorization requirements, and eligible device categories vary significantly by state, requiring beneficiaries to consult their specific state Medicaid agency guidelines.",
        "sourceHref": "https://www.cms.gov/medicare-coverage-database/view/ncacal-decision-memo.aspx?NCAId",
        "sourceLabel": "cms.gov",
        "highStakes": true
      },
      {
        "id": "technology-6",
        "question": "What is electronic and information technology accessibility under Section 508?",
        "answer": "Section 508 requires federal agencies to develop, procure, maintain, and use electronic and information technology that is accessible to people with disabilities. This ensures that federal employees and members of the public have comparable access to information, software applications, websites, and telecommunications equipment as individuals without disabilities.",
        "sourceHref": "https://www.ada.gov/law-and-regs/regulations/title-ii-2010-regulations/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "technology-7",
        "question": "How do screen readers and magnification software assist visually impaired users?",
        "answer": "Screen readers parse digital text and structural markup, converting them into synthesized speech or refreshable braille output for blind individuals. Screen magnifiers enlarge computer display content and adjust contrast settings for users with low vision. Both technologies rely on proper semantic coding in websites and software to function effectively.",
        "sourceHref": "https://www.w3.org/TR/WCAG21/",
        "sourceLabel": "w3.org",
        "highStakes": false
      },
      {
        "id": "technology-8",
        "question": "What are alternative text requirements for images on accessible websites?",
        "answer": "Alternative text provides a textual equivalent for non-text content, such as photographs, charts, and icons, on web pages. Under accessibility standards, informative images require concise descriptions conveying their purpose, while purely decorative images should be hidden from assistive technologies using empty alt attributes, ensuring equitable understanding for screen reader users.",
        "sourceHref": "https://www.w3.org/WAI/standards-guidelines/wcag/",
        "sourceLabel": "w3.org",
        "highStakes": false
      },
      {
        "id": "technology-9",
        "question": "How can public sector websites ensure compliance with digital accessibility laws?",
        "answer": "Public sector bodies must publish accessibility statements and ensure their websites and mobile applications meet recognized technical standards, such as WCAG 2.1 AA. Organizations achieve compliance by conducting automated and manual audits, fixing code barriers, providing accessible document formats, and training content creators on inclusive digital publishing practices.",
        "sourceHref": "https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "technology-10",
        "question": "What role do augmentative and alternative communication (AAC) devices play?",
        "answer": "Augmentative and alternative communication devices help individuals with severe speech or language impairments express thoughts, needs, and ideas. These tools range from low-tech communication boards to sophisticated speech-generating electronic tablets equipped with symbol or text input systems, empowering users to participate fully in daily conversations and educational settings.",
        "sourceHref": "https://www.who.int/news-room/fact-sheets/detail/assistive-technology",
        "sourceLabel": "who.int",
        "highStakes": false
      },
      {
        "id": "technology-11",
        "question": "How do mobility assistive technologies improve independence for individuals with physical impairments?",
        "answer": "Mobility assistive technologies, including manual wheelchairs, power scooters, crutches, and specialized prosthetics, enable individuals with physical disabilities to navigate indoor and outdoor environments safely. Proper clinical evaluation and fitting ensure that equipment matches user anthropometrics and functional needs, reducing secondary health complications and maximizing personal autonomy.",
        "sourceHref": "https://www.cms.gov/medicare-coverage-database/view/ncacal-decision-memo.aspx?NCAId",
        "sourceLabel": "cms.gov",
        "highStakes": false
      },
      {
        "id": "technology-12",
        "question": "What are cognitive assistive technologies and who benefits from them?",
        "answer": "Cognitive assistive technologies include specialized software, reminder applications, smart home systems, and portable organizers designed to assist individuals with memory, attention, or learning challenges. These digital tools help users manage daily schedules, execute multi-step tasks, navigate unfamiliar locations, and enhance independent functioning across educational, workplace, and community environments.",
        "sourceHref": "https://www.who.int/news-room/fact-sheets/detail/assistive-technology",
        "sourceLabel": "who.int",
        "highStakes": false
      },
      {
        "id": "technology-13",
        "question": "How do telecommunications relay services facilitate communication for deaf and hard-of-hearing individuals?",
        "answer": "Telecommunications relay services connect individuals who are deaf, hard of hearing, or speech-disabled with standard telephone users via specialized operators or video relay interpreters. These federally mandated services translate typed messages into spoken voice or facilitate sign language communication, ensuring equal access to telephone networks and emergency services.",
        "sourceHref": "https://www.adapacific.org/assistive-technology-and-telecommunications/",
        "sourceLabel": "adapacific.org",
        "highStakes": false
      }
    ]
  },
  {
    "path": "/dentistry",
    "sourceSummary": "nidcr.nih.gov; ada.gov; medicaid.gov; cms.gov; mouthhealthy.org",
    "limitations": "Medicaid adult dental benefits and accessibility regulations vary by state and jurisdiction.",
    "entries": [
      {
        "id": "dentistry-1",
        "question": "How can I find a dentist experienced in treating patients with disabilities?",
        "answer": "The National Institute of Dental and Craniofacial Research offers guidance and resources to help locate dental professionals who specialize in treating individuals with developmental, physical, or cognitive disabilities. Additionally, local dental societies and hospital-affiliated dental clinics often maintain directories of practitioners trained in accommodating patients with specialized healthcare needs.",
        "sourceHref": "https://www.nidcr.nih.gov/health-info/finding-dental-care",
        "sourceLabel": "nidcr.nih.gov",
        "highStakes": false
      },
      {
        "id": "dentistry-2",
        "question": "Are dental offices required to provide accessible facilities under the Americans with Disabilities Act?",
        "answer": "Under Title III of the Americans with Disabilities Act, private dental practices are considered places of public accommodation. They must ensure physical accessibility, provide auxiliary aids for effective communication, and make reasonable modifications to policies, practices, or procedures to ensure individuals with disabilities have full and equal enjoyment of dental services.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "dentistry-3",
        "question": "Does Medicaid cover dental care for adults with disabilities?",
        "answer": "Medicaid dental coverage for adults varies significantly by state, as federal law does not mandate minimum dental benefits for adult enrollees. While some states offer comprehensive dental services or enhanced coverage for adults with disabilities, others provide very limited emergency-only care. Beneficiaries should consult their specific state Medicaid agency for detailed coverage rules.",
        "sourceHref": "https://www.medicaid.gov/medicaid/benefits/dental-care",
        "sourceLabel": "medicaid.gov",
        "highStakes": true
      },
      {
        "id": "dentistry-4",
        "question": "What special considerations are involved in dental care for patients with developmental disabilities?",
        "answer": "Patients with developmental disabilities often require individualized behavioral management techniques, sensory adaptations, and tailored communication strategies during dental visits. Dental professionals may utilize desensitization sessions, nitrous oxide, or hospital-based general anesthesia to ensure safe and comfortable treatment while minimizing patient anxiety and behavioral challenges.",
        "sourceHref": "https://www.nidcr.nih.gov/health-info/developmental-disabilities",
        "sourceLabel": "nidcr.nih.gov",
        "highStakes": true
      },
      {
        "id": "dentistry-5",
        "question": "How does Medicare handle dental services for individuals with disabilities?",
        "answer": "Original Medicare does not cover routine dental care, cleanings, fillings, or extractions for beneficiaries, regardless of disability status, unless it is inextricably linked to specific covered medical procedures. Individuals who qualify for both Medicare and Medicaid may receive additional dental benefits depending on state-specific Medicaid provisions.",
        "sourceHref": "https://www.cms.gov/medicare/coverage/dental",
        "sourceLabel": "cms.gov",
        "highStakes": true
      },
      {
        "id": "dentistry-6",
        "question": "What daily oral hygiene practices are recommended for individuals with physical or cognitive limitations?",
        "answer": "Caregivers and individuals with physical or cognitive impairments can utilize adapted oral hygiene tools, such as electric toothbrushes with modified grips, floss holders, and specialized mouth rinses. Establishing a consistent daily routine and breaking brushing tasks into manageable steps help maintain optimal oral health and prevent periodontal disease.",
        "sourceHref": "https://www.mouthhealthy.org/all-topics-a-z/dental-patients-with-a-disability",
        "sourceLabel": "mouthhealthy.org",
        "highStakes": false
      },
      {
        "id": "dentistry-7",
        "question": "Are dental schools a good option for affordable special needs dental care?",
        "answer": "Dental school clinics often provide comprehensive oral health services, including specialized care for patients with disabilities, at reduced fees. These clinics are supervised by experienced faculty members and dental specialists, making them valuable community resources for individuals seeking affordable, high-quality dental treatment in an educational setting.",
        "sourceHref": "https://www.nidcr.nih.gov/health-info/finding-dental-care",
        "sourceLabel": "nidcr.nih.gov",
        "highStakes": false
      },
      {
        "id": "dentistry-8",
        "question": "How can dental offices accommodate patients who use wheelchairs?",
        "answer": "Dental practices must maintain accessible parking spaces, ramps, and wide entryways complying with ADA standards to accommodate patients using wheelchairs. Furthermore, dentists should offer wheelchair-accessible treatment rooms or utilize specialized transfer devices and adjustable dental chairs that allow patients to remain securely seated during examinations.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": false
      },
      {
        "id": "dentistry-9",
        "question": "What are the main barriers to dental care for individuals with intellectual disabilities?",
        "answer": "Individuals with intellectual disabilities frequently encounter significant barriers to dental care, including a shortage of trained special needs dental providers, financial constraints, transportation difficulties, and communication challenges. Overcoming these barriers requires coordinated community outreach, specialized provider training, and expanded public health insurance coverage.",
        "sourceHref": "https://www.nidcr.nih.gov/health-info/developmental-disabilities",
        "sourceLabel": "nidcr.nih.gov",
        "highStakes": false
      },
      {
        "id": "dentistry-10",
        "question": "Are sign language interpreters required in dental offices for deaf or hard-of-hearing patients?",
        "answer": "Under the Americans with Disabilities Act, dental practices must provide effective communication, which may include qualified sign language interpreters, notetakers, or assistive listening devices, at no cost to the patient. Dentists must determine the appropriate auxiliary aid based on the patient's communication needs and the complexity of the dental procedure.",
        "sourceHref": "https://www.ada.gov/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "dentistry-11",
        "question": "Can sedation or general anesthesia be used for patients with severe dental anxiety or behavioral conditions?",
        "answer": "Sedation dentistry and general anesthesia are frequently utilized for patients with severe dental anxiety, sensory sensitivities, or cognitive conditions that prevent cooperation during routine procedures. These interventions must be administered by qualified dental anesthesiologists or in hospital operating rooms equipped with comprehensive emergency monitoring systems.",
        "sourceHref": "https://www.mouthhealthy.org/all-topics-a-z/dental-patients-with-a-disability",
        "sourceLabel": "mouthhealthy.org",
        "highStakes": true
      },
      {
        "id": "dentistry-12",
        "question": "What federal resources are available for dental research concerning special needs populations?",
        "answer": "The National Institute of Dental and Craniofacial Research leads federal scientific investigations into oral health disparities, craniofacial development, and specialized treatments for vulnerable populations, including individuals with developmental and physical disabilities. Its research programs aim to improve clinical guidelines and promote inclusive oral health care practices nationwide.",
        "sourceHref": "https://www.nidcr.nih.gov/",
        "sourceLabel": "nidcr.nih.gov",
        "highStakes": false
      },
      {
        "id": "dentistry-13",
        "question": "How do Federally Qualified Health Centers assist patients with disabilities needing dental care?",
        "answer": "Federally Qualified Health Centers provide comprehensive primary and preventative dental care to underserved communities, often operating on sliding-fee scales based on income. Many of these community health centers employ multidisciplinary care teams equipped to handle patients with physical or cognitive disabilities who lack commercial dental insurance.",
        "sourceHref": "https://www.nidcr.nih.gov/health-info/finding-dental-care",
        "sourceLabel": "nidcr.nih.gov",
        "highStakes": false
      },
      {
        "id": "dentistry-14",
        "question": "What steps can parents take to prepare a child with autism for a dental visit?",
        "answer": "Parents can prepare children with autism for dental visits by reading social stories, watching educational videos about dental exams, and scheduling preliminary familiarization visits to tour the office and meet the dentist. Practicing oral hygiene steps at home and communicating sensory preferences to the dental team significantly reduce anxiety.",
        "sourceHref": "https://www.nidcr.nih.gov/health-info/developmental-disabilities",
        "sourceLabel": "nidcr.nih.gov",
        "highStakes": false
      }
    ]
  },
  {
    "path": "/medical-tourism",
    "sourceSummary": "cdc.gov; jointcommission.org; travel.state.gov; pmc.ncbi.nlm.nih.gov; gov.uk; ncbi.nlm.nih.gov",
    "limitations": "Research focuses primarily on general medical travel guidelines, facility accreditations, and accessibility considerations for international patients.",
    "entries": [
      {
        "id": "medical-tourism-1",
        "question": "What is medical tourism and why do people with disabilities consider it?",
        "answer": "Medical tourism involves traveling internationally to receive medical, surgical, or rehabilitative care. Individuals with disabilities often explore this option to access specialized treatments, reduce substantial out-of-pocket costs, or bypass lengthy domestic wait times for necessary interventions, provided they carefully weigh associated travel risks and accessibility requirements.",
        "sourceHref": "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "medical-tourism-2",
        "question": "How do I verify international hospital accreditations like Joint Commission International (JCI)?",
        "answer": "You can verify international hospital accreditations by searching the official Joint Commission International online quality directory or checking facility credentials directly against recognized global standards. Accredited hospitals undergo rigorous multi-day on-site evaluations covering patient safety, infection control, and surgical care quality to ensure rigorous operational compliance.",
        "sourceHref": "https://www.jointcommission.org/en",
        "sourceLabel": "jointcommission.org",
        "highStakes": true
      },
      {
        "id": "medical-tourism-3",
        "question": "Does standard domestic health insurance cover medical procedures performed abroad?",
        "answer": "Standard domestic health insurance plans typically do not cover elective medical procedures performed outside your home country. Most commercial policies and public healthcare systems exclude overseas treatments unless emergency stabilization is required. Patients must verify specific international coverage terms and secure specialized medical travel insurance beforehand.",
        "sourceHref": "https://travel.state.gov/en/international-travel/planning/guidance/insurance.html",
        "sourceLabel": "travel.state.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-4",
        "question": "What role does a pre-travel medical consultation play in safe medical tourism?",
        "answer": "A comprehensive pre-travel consultation with your primary healthcare provider evaluates whether your current medical condition and physical stamina safely permit international travel. Your physician can assess surgical risks, review medication management plans, and coordinate continuity of care strategies before you embark on overseas medical procedures.",
        "sourceHref": "https://www.cdc.gov/yellow-book/hcp/preparing-international-travelers/the-pre-travel-consultation.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-5",
        "question": "How can travelers with mobility impairments ensure accessible transportation and lodging abroad?",
        "answer": "Travelers with mobility impairments should thoroughly research destination infrastructure, request verified accessible hotel accommodations, and pre-book specialized ground transportation equipped with wheelchair lifts. Consulting official public health guidance on traveling with disabilities helps identify potential transit barriers and ensures adequate on-the-ground support.",
        "sourceHref": "https://wwwnc.cdc.gov/travel/page/disability",
        "sourceLabel": "wwwnc.cdc.gov",
        "highStakes": false
      },
      {
        "id": "medical-tourism-6",
        "question": "Are medical tourism facilitators and brokers regulated by government health agencies?",
        "answer": "Medical tourism facilitators and brokers operate largely as private commercial businesses and are frequently unregulated by government health agencies. Because oversight varies significantly by jurisdiction, patients must independently vet intermediary agencies, verify their industry credentials, and carefully review contractual obligations and financial protections.",
        "sourceHref": "https://wwwnc.cdc.gov/travel/page/medical-tourism",
        "sourceLabel": "wwwnc.cdc.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-7",
        "question": "How should patients manage prescription medications and medical devices during international travel?",
        "answer": "Patients must carry sufficient prescription medications and essential medical supplies in their original labeled packaging, accompanied by official doctor's letters and generic drug names. Always research destination customs regulations regarding restricted pharmaceuticals, and pack critical medical equipment in carry-on luggage to prevent loss.",
        "sourceHref": "https://travel.state.gov/en/international-travel/planning/guidance/medicine-health.html",
        "sourceLabel": "travel.state.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-8",
        "question": "What legal and compensation rights exist if medical malpractice occurs in a foreign hospital?",
        "answer": "If medical malpractice occurs abroad, seeking legal recourse is highly complex due to differing international judicial systems, foreign tort laws, and local statute limitations. Patients usually must pursue legal claims within the destination country under local legal frameworks, making comprehensive malpractice insurance and thorough contract review essential.",
        "sourceHref": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11057838/",
        "sourceLabel": "pmc.ncbi.nlm.nih.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-9",
        "question": "Does travel insurance cover complications arising from planned medical procedures abroad?",
        "answer": "Standard travel insurance policies routinely exclude coverage for complications arising directly from planned medical procedures abroad. Specialized medical tourism insurance policies or riders must be purchased specifically to cover post-operative complications, emergency medical evacuations, and extended hospital stays resulting from elective treatments.",
        "sourceHref": "https://www.gov.uk/guidance/foreign-travel-insurance",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "medical-tourism-10",
        "question": "How can patients ensure continuity of care and share medical records with local doctors post-procedure?",
        "answer": "Patients must obtain complete, translated copies of all surgical reports, imaging scans, and discharge summaries before departing the overseas facility. Providing these comprehensive medical records to your domestic primary care physician ensures safe postoperative monitoring, seamless rehabilitation management, and proper ongoing follow-up care.",
        "sourceHref": "https://www.ncbi.nlm.nih.gov/books/NBK620889/",
        "sourceLabel": "ncbi.nlm.nih.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-11",
        "question": "What infection control and sanitation standards should international patients look for in foreign facilities?",
        "answer": "International patients should verify that foreign medical facilities adhere to recognized sterilization protocols, strict hand hygiene compliance, and advanced air filtration standards. Reviewing independent facility audits and accreditation reports helps ensure that operating rooms and inpatient wards minimize healthcare-associated infection risks effectively.",
        "sourceHref": "https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-12",
        "question": "How do language barriers impact informed consent and patient safety during international treatments?",
        "answer": "Language barriers can severely compromise informed consent by preventing patients from fully understanding surgical risks, treatment alternatives, and post-operative instructions. Utilizing certified medical interpreters rather than family members or facility staff ensures accurate clinical communication and safeguards patient autonomy throughout the medical process.",
        "sourceHref": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7119335/",
        "sourceLabel": "pmc.ncbi.nlm.nih.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-13",
        "question": "What precautions should travelers take regarding post-operative recovery and air travel safety?",
        "answer": "Travelers must follow surgeon-approved recovery timelines before boarding commercial flights, as cabin pressure changes and immobility significantly increase blood clot and deep vein thrombosis risks. Consulting your surgical team about required waiting periods, necessary seating accommodations, and in-flight thrombosis prevention is crucial.",
        "sourceHref": "https://www.cdc.gov/yellow-book/hcp/travelers-with-additional-considerations/travelers-with-disabilities.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "medical-tourism-14",
        "question": "How can individuals with chronic illnesses or complex medical needs assess destination emergency care capacity?",
        "answer": "Individuals with chronic illnesses should evaluate destination hospitals for advanced intensive care unit capabilities, 24-hour physician coverage, and emergency medical response reliability. Reviewing local emergency infrastructure and confirming that treating facilities can manage acute exacerbations of underlying conditions protects against unforeseen health emergencies.",
        "sourceHref": "https://travel.state.gov/en/international-travel/planning/guidance/medicine-health.html",
        "sourceLabel": "travel.state.gov",
        "highStakes": true
      }
    ]
  },
  {
    "path": "/mens-health",
    "sourceSummary": "cdc.gov; nimh.nih.gov; nia.nih.gov; menshealthforum.org.uk",
    "limitations": "Focuses on general men's health and disability resources primarily from US and UK public health authorities.",
    "entries": [
      {
        "id": "mens-health-1",
        "question": "Why is routine preventive care important for men with disabilities?",
        "answer": "Routine preventive health screenings and regular checkups help detect chronic conditions, hypertension, and diabetes early, when treatments are most effective. For men living with disabilities, maintaining consistent preventive care supports overall well-being, reduces secondary health complications, and promotes long-term independence through proactive management.",
        "sourceHref": "https://www.cdc.gov/chronic-disease/prevention/preventive-care.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "mens-health-2",
        "question": "How does depression affect men differently, and where can they find support?",
        "answer": "Men experiencing depression often exhibit symptoms such as irritability, extreme fatigue, anger, or behavioral changes rather than overt sadness. Because men frequently hesitate to discuss emotional distress, recognizing these unique warning signs is vital. Official guidance and support resources are available through established public health institutes.",
        "sourceHref": "https://www.nimh.nih.gov/health/topics/men-and-mental-health",
        "sourceLabel": "nimh.nih.gov",
        "highStakes": true
      },
      {
        "id": "mens-health-3",
        "question": "What are the primary risk factors for heart disease in adult men?",
        "answer": "Heart disease remains a leading cause of death among adult males. Major risk factors include high blood pressure, high blood cholesterol, cigarette smoking, physical inactivity, and heavy alcohol consumption. Managing these modifiable factors through regular medical monitoring and healthy lifestyle choices significantly reduces cardiovascular events.",
        "sourceHref": "https://www.cdc.gov/heart-disease/risk-factors/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "mens-health-4",
        "question": "When should men discuss prostate cancer screening with their doctor?",
        "answer": "Men aged 55 to 69 should make informed, individual decisions about prostate cancer screening with their healthcare provider, considering potential benefits and risks of the prostate-specific antigen blood test. Younger men with specific risk factors, such as family history, should consult clinicians earlier for personalized guidance.",
        "sourceHref": "https://www.cdc.gov/prostate-cancer/screening/get-screened.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "mens-health-5",
        "question": "How can men with physical disabilities incorporate regular exercise safely?",
        "answer": "Regular physical activity enhances mobility, strengthens cardiovascular health, and reduces secondary complications for men with disabilities. Engaging in adaptive sports, swimming, or tailored resistance routines under professional guidance ensures safety. Individuals should consult qualified therapists or physicians to design suitable workout regimens aligned with their functional capacity.",
        "sourceHref": "https://www.cdc.gov/disability-and-health/health-well-being/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "mens-health-6",
        "question": "What is the connection between chronic health conditions and disability in men?",
        "answer": "Chronic conditions such as musculoskeletal disorders, cardiovascular disease, and diabetes significantly contribute to long-term mobility limitations and functional impairments among aging men. Early management of chronic illnesses through structured medical interventions and lifestyle modifications helps mitigate disability progression and preserves overall quality of life.",
        "sourceHref": "https://www.nia.nih.gov/about/budget/reducing-chronic-disease-and-disability-0",
        "sourceLabel": "nia.nih.gov",
        "highStakes": false
      },
      {
        "id": "mens-health-7",
        "question": "How do workplace health programs support men managing long-term conditions?",
        "answer": "Workplace health initiatives and self-management support programs provide men with practical tools, education, and peer networks to manage chronic illnesses effectively on the job. Employers offering ergonomic accommodations and flexible working arrangements empower male employees to sustain productivity while addressing personal health needs safely.",
        "sourceHref": "https://www.menshealthforum.org.uk/news/nice-develop-new-guideline-workplace-health",
        "sourceLabel": "menshealthforum.org.uk",
        "highStakes": false
      },
      {
        "id": "mens-health-8",
        "question": "What are the specific health impacts of tobacco use on men?",
        "answer": "Tobacco use significantly increases the risk of developing cardiovascular disease, lung cancer, chronic obstructive pulmonary disease, and peripheral vascular disorders. Smoking also impairs circulation and wound healing, exacerbating mobility and health challenges for individuals with existing physical disabilities. Quitting smoking yields immediate health benefits.",
        "sourceHref": "https://www.cdc.gov/heart-disease/risk-factors/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "mens-health-9",
        "question": "What are the recommended alcohol consumption limits for adult men?",
        "answer": "Health authorities recommend that adult men consume no more than two standard drinks per day to minimize health risks. Excessive alcohol intake contributes to liver disease, hypertension, mental health disorders, and cognitive decline, while negatively interacting with prescription medications commonly used for chronic health conditions.",
        "sourceHref": "https://www.cdc.gov/heart-disease/risk-factors/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "mens-health-10",
        "question": "What are the FAST warning signs of a stroke that men should know?",
        "answer": "Stroke is a medical emergency where rapid response saves lives and reduces long-term disability. Use the FAST mnemonic: Face drooping, Arm weakness, Speech difficulty, and Time to call emergency services. Recognizing these critical warning signs immediately ensures prompt medical intervention and improves recovery outcomes for patients.",
        "sourceHref": "https://www.cdc.gov/stroke/signs-symptoms/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "mens-health-11",
        "question": "How does obesity impact overall health and mobility in men?",
        "answer": "Excess body weight places increased mechanical stress on joints, aggravating mobility limitations and musculoskeletal pain. Furthermore, obesity elevates the risk of developing type 2 diabetes, hypertension, and cardiovascular disorders. Adopting balanced nutritional practices and engaging in suitable physical activity help manage weight and improve metabolic function.",
        "sourceHref": "https://www.cdc.gov/disability-and-health/health-well-being/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "mens-health-12",
        "question": "Why is adequate sleep essential for men's physical and mental health?",
        "answer": "Quality sleep is vital for cellular repair, immune function, cognitive performance, and emotional regulation. Chronic sleep deprivation increases the risk of cardiovascular disease, depression, and metabolic dysfunction. Establishing consistent sleep routines and addressing sleep disorders like apnea support overall health and daily functioning for men.",
        "sourceHref": "https://www.cdc.gov/sleep/about/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "mens-health-13",
        "question": "What barriers do men with disabilities face when accessing healthcare services?",
        "answer": "Men with disabilities frequently encounter physical barriers in clinic design, inaccessible diagnostic equipment, communication hurdles, and provider attitudinal biases. Overcoming these systemic obstacles requires implementing inclusive healthcare practices, ensuring accessible facilities, and training medical professionals to deliver equitable, patient-centered care for individuals with diverse functional needs.",
        "sourceHref": "https://www.cdc.gov/disability-inclusion/strategies/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "mens-health-14",
        "question": "How does social isolation affect the health and longevity of older men?",
        "answer": "Social isolation and loneliness significantly increase the risk of premature mortality, cardiovascular disease, and depression among older men. Cultivating strong community ties, participating in peer support groups, and engaging in social activities promote emotional resilience, mental well-being, and healthier aging trajectories across diverse populations.",
        "sourceHref": "https://www.nia.nih.gov/health/loneliness-and-social-isolation/loneliness-and-social-isolation-tips-connection",
        "sourceLabel": "nia.nih.gov",
        "highStakes": false
      }
    ]
  },
  {
    "path": "/womens-health",
    "sourceSummary": "ada.gov; cdc.gov; eeoc.gov; niams.nih.gov; acl.gov; womenshealth.gov; nih.gov",
    "limitations": "Focuses primarily on United States federal health and civil rights guidelines.",
    "entries": [
      {
        "id": "womens-health-1",
        "question": "Are healthcare facilities required by federal law to provide accessible medical diagnostic equipment like adjustable exam tables?",
        "answer": "Under federal regulations implementing the Americans with Disabilities Act, covered healthcare facilities must ensure that medical diagnostic equipment, including examination tables and weight scales, is accessible to individuals with disabilities. These standards ensure equal access to routine healthcare examinations and preventive screenings for patients with mobility limitations.",
        "sourceHref": "https://www.ada.gov/resources/2024-08-08-mde-fact-sheet/",
        "sourceLabel": "ada.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-2",
        "question": "Do cervical cancer screening guidelines differ for women who have physical or intellectual disabilities?",
        "answer": "Professional organizations such as the American College of Obstetricians and Gynecologists state that cervical cancer screening guidelines do not differ based on disability status. Individuals with disabilities, regardless of type or severity, should undergo regular age-appropriate cervical cancer screenings starting at age twenty-one following standard clinical recommendations.",
        "sourceHref": "https://www.cdc.gov/womens-health/features/women-disabilities.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-3",
        "question": "What resources does the CDC provide regarding reproductive health for women with disabilities?",
        "answer": "The Centers for Disease Control and Prevention provides comprehensive information addressing sexuality, reproductive health, self-esteem, and stress management for women with disabilities. Their public health initiatives work to raise visibility on health risk factors, eliminate clinical disparities, and support optimal reproductive care access across diverse populations.",
        "sourceHref": "https://www.cdc.gov/disability-and-health/about/information-for-women.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "womens-health-4",
        "question": "What workplace accommodations are available for pregnant workers under federal law?",
        "answer": "The Pregnant Workers Fairness Act requires covered employers to provide reasonable accommodations to a worker's known limitations related to pregnancy, childbirth, or related medical conditions, absent undue hardship. These accommodations help pregnant employees maintain safe and healthy working conditions without facing discrimination or losing employment benefits.",
        "sourceHref": "https://www.eeoc.gov/wysk/what-you-should-know-about-pregnant-workers-fairness-act",
        "sourceLabel": "eeoc.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-5",
        "question": "Why are women with mobility limitations at higher risk for osteoporosis?",
        "answer": "Women with physical and mobility disabilities face an elevated risk of developing osteoporosis and related bone fractures due to reduced weight-bearing physical activity and altered bone mineral density. The National Institute of Arthritis and Musculoskeletal and Skin Diseases emphasizes early assessment, proper nutrition, and targeted exercises to protect skeletal health.",
        "sourceHref": "https://www.niams.nih.gov/health-topics/osteoporosis",
        "sourceLabel": "niams.nih.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-6",
        "question": "How can women with physical disabilities access accessible mammography screening?",
        "answer": "Accessible mammography equipment is essential for early breast cancer detection. Federal accessibility standards require healthcare providers to offer diagnostic imaging devices that accommodate individuals who use wheelchairs or have limited mobility. Patients can inquire directly with facilities regarding adjustable imaging platforms and trained staff assistance prior to scheduling.",
        "sourceHref": "https://acl.gov/ada/standards-accessible-medical-diagnostic-equipment",
        "sourceLabel": "acl.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-7",
        "question": "What are the clinical recommendations for reproductive healthcare access for individuals with intellectual disabilities?",
        "answer": "Leading medical guidelines stress that all individuals have a fundamental right to respectful, comprehensive reproductive healthcare regardless of intellectual or developmental disability. Clinical frameworks promote person-centered communication, supported decision-making, and full patient autonomy during gynecological examinations, contraception counseling, and family planning discussions.",
        "sourceHref": "https://www.cdc.gov/womens-health/features/women-disabilities.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-8",
        "question": "Where can women with disabilities find guidance on contraception choices and family planning?",
        "answer": "Federal health agencies provide educational resources detailing various contraceptive methods, effectiveness rates, and considerations for women with chronic conditions or physical disabilities. Consulting with qualified healthcare providers ensures that chosen contraceptive options align safely with individual medical profiles, lifestyle needs, and personal reproductive goals.",
        "sourceHref": "https://www.womenshealth.gov/",
        "sourceLabel": "womenshealth.gov",
        "highStakes": false
      },
      {
        "id": "womens-health-9",
        "question": "How do healthcare providers approach menstrual management for adolescents with developmental disabilities?",
        "answer": "Comprehensive gynecologic care for adolescents with developmental disabilities focuses on maintaining dignity, confidentiality, and comfort. Professional clinical guidelines recommend individualized management strategies, careful counseling, and empathetic discussions involving patients and caregivers to address hygiene, pain management, and menstrual suppression when clinically indicated.",
        "sourceHref": "https://www.cdc.gov/womens-health/features/women-disabilities.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-10",
        "question": "What cardiovascular health risks impact women living with chronic disabilities?",
        "answer": "Cardiovascular disease remains a primary health concern for women, and individuals living with certain physical or chronic disabilities may encounter compounded cardiovascular risk factors. Public health guidance encourages regular cardiovascular evaluations, heart-healthy lifestyle modifications, and proactive management of blood pressure and cholesterol levels with clinical support.",
        "sourceHref": "https://www.cdc.gov/womens-health/index.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-11",
        "question": "What mental health and psychosocial support resources exist for women managing chronic conditions?",
        "answer": "Managing chronic disabilities and health conditions can present emotional and psychological challenges. Public health organizations offer mental health directories, crisis support resources, and community-based programs designed to foster coping strategies, reduce stress, and connect women with professional counseling and peer support networks.",
        "sourceHref": "https://www.cdc.gov/womens-health/features/women-disabilities.html",
        "sourceLabel": "cdc.gov",
        "highStakes": false
      },
      {
        "id": "womens-health-12",
        "question": "How is urinary tract health managed for women with spinal cord injuries or mobility impairments?",
        "answer": "Women with spinal cord injuries or mobility impairments require specialized urinary tract management to prevent recurrent infections and maintain bladder health. Medical guidelines recommend structured fluid intake, proper catheterization techniques, regular urological checkups, and prompt evaluation of infection symptoms under the guidance of healthcare specialists.",
        "sourceHref": "https://www.nih.gov/",
        "sourceLabel": "nih.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-13",
        "question": "Why is early prenatal care initiation especially critical for pregnant women with disabilities?",
        "answer": "Data shows that women with disabilities may experience delays in initiating prenatal care. Early and continuous prenatal visits allow obstetric specialists to monitor fetal development, manage pre-existing health conditions, coordinate specialized support services, and ensure optimal maternal and infant health outcomes throughout pregnancy.",
        "sourceHref": "https://www.cdc.gov/womens-health/features/women-disabilities.html",
        "sourceLabel": "cdc.gov",
        "highStakes": true
      },
      {
        "id": "womens-health-14",
        "question": "What federal protections guard against pregnancy discrimination in the workplace?",
        "answer": "Federal employment laws prohibit discrimination against workers based on pregnancy, childbirth, or related medical conditions. Employers must treat affected workers equally regarding hiring, promotions, and fringe benefits while providing necessary reasonable accommodations so employees can safely continue working during and after pregnancy.",
        "sourceHref": "https://www.eeoc.gov/pregnancy-discrimination-and-pregnancy-related-disability",
        "sourceLabel": "eeoc.gov",
        "highStakes": false
      }
    ]
  },
  {
    "path": "/volunteers",
    "sourceSummary": "gov.uk; hse.gov.uk; ncvo.org.uk; unv.org; corpsnetwork.org; accessinsurance.co.uk",
    "limitations": "General guidance is primarily aligned with UK and international volunteering standards and regulatory frameworks.",
    "entries": [
      {
        "id": "volunteers-1",
        "question": "What is the legal definition and status of a volunteer?",
        "answer": "A volunteer is an individual who freely undertakes tasks for a not-for-profit organization or public body without receiving formal financial compensation or wages. Unlike employees or workers, volunteers generally do not possess an employment contract, statutory employment rights, or obligations to perform continuous service, maintaining a strictly voluntary relationship.",
        "sourceHref": "https://www.gov.uk/volunteering/volunteers-rights",
        "sourceLabel": "gov.uk",
        "highStakes": false
      },
      {
        "id": "volunteers-2",
        "question": "Can volunteering affect my UK state benefits?",
        "answer": "Generally, volunteering does not affect UK state benefits as long as you continue to meet the main conditions of your benefit entitlement, such as actively looking for work if claiming Jobseeker's Allowance. You must only receive reimbursement for reasonable out-of-pocket expenses and must continue to be available for paid employment.",
        "sourceHref": "https://www.gov.uk/volunteering/volunteers-rights",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "volunteers-3",
        "question": "Do volunteers have legal employment rights?",
        "answer": "Volunteers do not have the same statutory employment rights as workers or employees because they lack an employment contract. They are not entitled to the National Minimum Wage, paid annual leave, redundancy payments, or statutory sick pay, although organizations must still provide a safe working environment and duty of care.",
        "sourceHref": "https://www.gov.uk/volunteering/volunteers-rights",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "volunteers-4",
        "question": "Can organizations reimburse volunteer expenses?",
        "answer": "Organizations can and should reimburse volunteers for reasonable out-of-pocket expenses incurred while volunteering, such as travel costs or specialized clothing. These payments must strictly reflect actual costs incurred and not constitute disguised remuneration or profit, ensuring benefit entitlement and volunteer status remain fully protected under law.",
        "sourceHref": "https://www.gov.uk/volunteering/pay-and-expenses",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "volunteers-5",
        "question": "Are volunteer organizations required to have health and safety policies?",
        "answer": "Organizations involving volunteers must manage health and safety risks effectively to protect everyone involved. While civil health and safety law applies differently depending on whether the organization employs paid staff, employers and volunteer managers retain a moral and legal duty of care to ensure safe premises and operations.",
        "sourceHref": "https://www.hse.gov.uk/voluntary/employer/index.htm",
        "sourceLabel": "hse.gov.uk",
        "highStakes": true
      },
      {
        "id": "volunteers-6",
        "question": "What is a volunteer agreement and is it legally binding?",
        "answer": "A volunteer agreement is a practical document outlining the mutual expectations, values, and commitments between an organization and its volunteer. It clarifies roles and boundaries without creating an intended legal contract or employment relationship, ensuring that neither party treats the arrangement as legally binding or enforceable in court.",
        "sourceHref": "https://www.ncvo.org.uk/help-and-guidance/involving-volunteers/planning-for-volunteers/safeguarding-and-volunteers/",
        "sourceLabel": "ncvo.org.uk",
        "highStakes": false
      },
      {
        "id": "volunteers-7",
        "question": "Do volunteers need criminal record checks before starting?",
        "answer": "Criminal record checks, such as Disclosure and Barring Service checks, are only required for volunteers engaging in specific regulated activities involving vulnerable adults or children. Organizations cannot request standard or enhanced checks for roles that fall outside government eligibility criteria defined by law.",
        "sourceHref": "https://www.gov.uk/guidance/reveal-criminal-history-for-volunteers-and-applicants",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "volunteers-8",
        "question": "What are the age limits for volunteering?",
        "answer": "There is no fixed statutory minimum or maximum age limit for volunteering across general organizations. However, individual charities, public bodies, and community groups set their own age policies based on insurance requirements, safeguarding risk assessments, and the specific nature of the activities and tasks involved.",
        "sourceHref": "https://www.gov.uk/volunteering",
        "sourceLabel": "gov.uk",
        "highStakes": false
      },
      {
        "id": "volunteers-9",
        "question": "How does health and safety law apply to volunteers compared to employees?",
        "answer": "Health and safety law applies to volunteers primarily where an organization employs paid staff or operates commercial premises. Where volunteers carry out similar activities and face identical risks as employees, organizations must provide the same high level of health and safety protection and risk mitigation.",
        "sourceHref": "https://www.hse.gov.uk/voluntary/employer/health-and-safety-law.htm",
        "sourceLabel": "hse.gov.uk",
        "highStakes": true
      },
      {
        "id": "volunteers-10",
        "question": "Can international volunteers apply for UN Volunteer assignments?",
        "answer": "International candidates aged twenty-five and above are eligible to apply for international UN Volunteer assignments worldwide. Applicants generally require a university degree or technical diploma, several years of relevant professional work experience, and proficiency in at least one of the official United Nations working languages.",
        "sourceHref": "https://www.unv.org/become-volunteer/volunteer-abroad/requirements",
        "sourceLabel": "unv.org",
        "highStakes": false
      },
      {
        "id": "volunteers-11",
        "question": "What protections do volunteers have against discrimination or harassment?",
        "answer": "Government programs and recognized volunteering bodies enforce strict non-harassment and civil rights policies. While statutory employment discrimination legislation may not cover all unpaid volunteers universally, established organizations maintain robust codes of conduct and grievance procedures to protect every volunteer from unfair treatment or discrimination.",
        "sourceHref": "https://corpsnetwork.org/knowledge-base/policy-americorps-non-harassment-and-civil-rights/",
        "sourceLabel": "corpsnetwork.org",
        "highStakes": true
      },
      {
        "id": "volunteers-12",
        "question": "Can volunteers be paid a salary or hourly wage?",
        "answer": "Volunteers cannot receive a salary, hourly wage, or regular financial compensation for their service. Offering regular pay or contractual remuneration transforms the volunteer status into an employment relationship, making the individual a worker and legally entitling them to the National Minimum Wage and statutory rights.",
        "sourceHref": "https://www.gov.uk/volunteering/volunteers-rights",
        "sourceLabel": "gov.uk",
        "highStakes": true
      },
      {
        "id": "volunteers-13",
        "question": "What is the duty of care that organizations owe to volunteers?",
        "answer": "Volunteer-involving organizations owe a common law duty of care to take reasonable steps to ensure the health, safety, and general wellbeing of their volunteers. This includes conducting thorough risk assessments, providing adequate training, maintaining appropriate insurance coverage, and addressing hazards promptly within the working environment.",
        "sourceHref": "https://www.accessinsurance.co.uk/blog/volunteers-and-your-duty-of-care",
        "sourceLabel": "accessinsurance.co.uk",
        "highStakes": true
      },
      {
        "id": "volunteers-14",
        "question": "How should organizations handle safeguarding risks when working with vulnerable groups?",
        "answer": "Organizations working with vulnerable groups must implement rigorous safeguarding policies, robust recruitment processes, and comprehensive risk assessments. This proactive approach protects vulnerable participants, safeguards volunteers and staff from compromising situations, and ensures adherence to national legal frameworks and regulatory compliance standards.",
        "sourceHref": "https://www.ncvo.org.uk/help-and-guidance/safeguarding/certain-roles/volunteer-managers/recruiting-safely/creating-advertising-role/",
        "sourceLabel": "ncvo.org.uk",
        "highStakes": true
      }
    ]
  }
] as const;

export const HUB_FAQ_BY_PATH = Object.fromEntries(HUB_FAQ_COLLECTIONS.map(collection => [collection.path, collection])) as Record<string, HubFaqCollection>;

export const HUB_FAQ_TOTAL = 200;
