/**
 * Planning Ahead for Your Child With a Disability — /planning-ahead
 * Comprehensive guide for families of individuals with disabilities
 * covering immediate steps, legal planning, guardianship, housing,
 * financial continuity, and emotional support.
 */
import { useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  AlertTriangle, FileText, Home, DollarSign, Heart, Users,
  Shield, Phone, ChevronRight, ChevronDown, BookOpen,
  Clipboard, Scale, Building2, Handshake, Baby, Globe,
  Clock, CheckCircle, Info, ExternalLink, Lightbulb,
  UserCheck, Accessibility, Brain, Download, Gavel, UserPlus
} from "lucide-react";
import SEO from "@/components/SEO";
import ProtectedDownloadButton from "@/components/ProtectedDownloadButton";

// ── Types ─────────────────────────────────────────────────────────────────────

interface AccordionItem {
  question: string;
  answer: string;
}

interface Step {
  number: number;
  title: string;
  desc: string;
  urgent?: boolean;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const IMMEDIATE_STEPS: Step[] = [
  {
    number: 1,
    title: "Notify the care team",
    desc: "Contact all current service providers — therapists, group home staff, day program coordinators, and support workers — to inform them of the situation and ensure continuity of care.",
    urgent: true,
  },
  {
    number: 2,
    title: "Locate the Special Needs Trust",
    desc: "Find the Special Needs Trust (SNT) documents. If one exists, contact the trustee immediately. If no SNT was established, consult a disability attorney before distributing any inheritance, as direct assets can disqualify your loved one from Medicaid and SSI.",
    urgent: true,
  },
  {
    number: 3,
    title: "Contact the Social Security Administration",
    desc: "Report the death to the SSA. If your loved one receives SSI or SSDI, notify them promptly. A representative payee may need to be appointed or changed.",
    urgent: true,
  },
  {
    number: 4,
    title: "Identify the legal guardian or conservator",
    desc: "If guardianship was established, the named successor guardian should be activated. If no successor was named, the court will need to appoint one — contact a disability attorney immediately.",
    urgent: true,
  },
  {
    number: 5,
    title: "Secure housing arrangements",
    desc: "If your loved one lived with the deceased parent, identify immediate housing. Contact your state's developmental disability agency for emergency placement options if needed.",
    urgent: true,
  },
  {
    number: 6,
    title: "Notify Medicaid and benefits agencies",
    desc: "Report the change in household circumstances to Medicaid, your state's DD agency, and any waiver programs. Benefits may need to be transferred or re-evaluated.",
    urgent: false,
  },
  {
    number: 7,
    title: "Locate the Letter of Intent",
    desc: "Many families prepare a Letter of Intent — a non-legal document describing the person's daily routines, preferences, medical needs, and wishes. Find it and share with all caregivers.",
    urgent: false,
  },
  {
    number: 8,
    title: "Review all financial accounts",
    desc: "Identify bank accounts, ABLE accounts, pension benefits, life insurance policies, and any assets. Work with an estate attorney to ensure proper handling that preserves benefits eligibility.",
    urgent: false,
  },
];

const PLANNING_SECTIONS = [
  {
    id: "planning-ahead",
    icon: Clipboard,
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-200",
    title: "Plan Ahead — Before It's Too Late",
    summary: "The most important gift you can give your child. Start at any age.",
    content: [
      {
        heading: "Stage 1 — Early Childhood (Ages 0–5): Build the Foundation",
        body: "As soon as your child receives a diagnosis, start the planning process. Apply for SSI (Supplemental Security Income) if your child qualifies — benefits can begin immediately and establish a record. Register with your state's developmental disability (DD) agency and ask to be placed on all relevant waitlists, even if services aren't needed yet. Waitlists for residential programs and Medicaid waivers can be 5–15 years long in many states. Open an ABLE account to begin tax-advantaged savings for disability expenses. Begin drafting your Letter of Intent — a living document describing your child's personality, preferences, medical needs, and daily routines. Start researching Special Needs Trusts with a disability-focused estate attorney.",
      },
      {
        heading: "Stage 2 — School Age (Ages 6–12): Establish Legal and Financial Structures",
        body: "Establish a Third-Party Special Needs Trust (SNT) with a disability-focused estate attorney. Update your will to direct all bequests through the trust — never leave assets directly to your child. Name the SNT as the beneficiary on all life insurance policies and retirement accounts. Review and update your will to name a successor guardian for your child. Educate family members (grandparents, aunts, uncles) about the SNT — gifts and inheritances should always go through the trust, never directly to your child. Continue building your Letter of Intent with school information, IEP details, therapy schedules, and emerging preferences. Contribute to the ABLE account regularly.",
      },
      {
        heading: "Stage 3 — Transition to Adulthood (Ages 13–21): Prepare for the 18th Birthday",
        body: "The 18th birthday is a legal turning point — your child becomes an adult in the eyes of the law, and your parental authority ends. Begin the guardianship process at least 6–12 months before your child turns 18. Work with a disability attorney to determine whether full guardianship, limited guardianship, or a Supported Decision-Making (SDM) agreement is most appropriate. If your child has any capacity to make decisions, explore SDM as a less restrictive alternative. Apply for adult Medicaid and transition your child off the CHIP/children's Medicaid program. Notify the SSA of the upcoming birthday — SSI eligibility rules change at 18. Begin the transition planning process through your child's school (IEP transition plan, vocational goals, post-secondary options). Explore adult day programs, supported employment, and college programs for students with disabilities.",
      },
      {
        heading: "Stage 4 — Young Adulthood (Ages 21–35): Activate Services and Secure Housing",
        body: "At 21, school-based services end. Ensure your child is enrolled in adult services before this transition — do not wait until the last minute. Activate Medicaid Home and Community-Based Services (HCBS) waiver services if your child is on the waitlist. Explore supported employment, vocational rehabilitation, and day program options. If your child will eventually live outside the family home, begin researching residential options now: group homes, supported living, intentional communities. Visit facilities, build relationships with providers, and understand the funding mechanisms. Review and update your Letter of Intent to reflect your child's adult life, preferences, and goals. Ensure your SNT is funded and the trustee is prepared. Consider whether your child should apply for Disabled Adult Child (DAC) benefits based on your Social Security record — this can be significantly higher than SSI.",
      },
      {
        heading: "Stage 5 — Mid-Life Planning (Ages 35–55): Stress-Test Your Plan",
        body: "Review your entire plan with a disability-focused estate attorney and financial planner every 3–5 years. Ensure your SNT is still properly funded — calculate the lifetime care cost for your child and compare it to current trust assets and life insurance coverage. Update all beneficiary designations. Review your will and guardianship succession plan — is your named successor guardian still willing and able? Have your circumstances changed (divorce, remarriage, death of named trustee)? Build a formal 'circle of support' — a group of 5–8 trusted people who know your child and can step in. Facilitate a meeting to discuss roles and responsibilities. If your child's housing situation is not yet secured, escalate this — residential options are limited and waitlists are long. Consider a disability-focused financial planner to coordinate SNT, ABLE, insurance, and government benefits holistically.",
      },
      {
        heading: "Stage 6 — Late-Stage Planning (Ages 55+): Finalize and Communicate",
        body: "Ensure your Letter of Intent is current, comprehensive, and accessible to all key people. Store copies with your attorney, the SNT trustee, your successor guardian, and all current service providers. Review your SNT trust document — is the trustee still appropriate? Consider naming a corporate trustee or a pooled trust as backup. Confirm your life insurance policies are in force and the SNT is named as beneficiary. Discuss your plans openly with your successor guardian — walk them through every aspect of your child's life, introduce them to the care team, and ensure they know where all documents are stored. Consider a 'transition rehearsal' — have the successor guardian spend time with your child and their care team while you are still alive and can guide the process. Prepare a comprehensive emergency contact binder with every provider, agency, benefit, and document your child's future caregivers will need.",
      },
      {
        heading: "The Letter of Intent — Your Most Important Document",
        body: "No legal document can capture who your child truly is. The Letter of Intent fills that gap. It should describe: daily routines (wake-up, meals, bedtime, hygiene), food preferences and allergies, communication style and AAC devices, sensory sensitivities and triggers, favorite activities, music, and comfort items, medical history, current medications, and providers, behavioral patterns and de-escalation strategies, social relationships and important people in your child's life, religious or cultural practices, and your child's dreams, preferences, and wishes for the future. Write it in plain language — imagine explaining your child to a kind stranger who has never met them. Include photos. Review and update it at least once a year and after any major change.",
      },
      {
        heading: "Special Needs Trust — The Financial Cornerstone",
        body: "A Special Needs Trust (SNT) is the single most important financial planning tool for your child's future. It holds assets on your child's behalf without counting toward the $2,000 SSI asset limit. Fund it through: your will (testamentary SNT), life insurance (name the trust as beneficiary), direct gifts, and retirement account beneficiary designations. Never leave assets directly to your child — always route through the SNT. If setting up an individual SNT is cost-prohibitive, a pooled trust managed by a nonprofit is an excellent alternative. Work with a Special Needs Alliance attorney to establish and maintain your trust.",
      },
      {
        heading: "Guardianship and Decision-Making — Plan the Succession",
        body: "Name a successor guardian in your will and in your guardianship documents. Name both a primary and at least one alternate. Discuss this with each person before naming them — guardianship is a profound commitment. Prepare your successor guardian: share the Letter of Intent, introduce them to the care team, walk them through the benefits system and the SNT. For adults with some capacity, consider Supported Decision-Making (SDM) agreements as a less restrictive alternative to full guardianship. SDM is recognized in most states and allows your child to choose trusted helpers without losing legal rights.",
      },
      {
        heading: "Housing — Start Planning Decades Early",
        body: "Register for your state's DD waiver waitlist as early as possible — the clock starts the day you register. Research all residential options: group homes (24-hour support), supported living (own apartment with scheduled visits), intentional communities, and family caregiver arrangements. Visit facilities and build relationships with providers before you need them. If you own your home and want your child to continue living there, work with an attorney to transfer it into the SNT. Explore HUD Section 811 vouchers and Section 8 Housing Choice Vouchers — both have long waitlists, apply early.",
      },
      {
        heading: "Build Your Circle of Support — No Single Point of Failure",
        body: "The most resilient care plans involve multiple people. Identify 5–8 people — family, friends, neighbors, faith community members, and professionals — who are committed to your child's wellbeing. Facilitate a planning meeting to discuss your child's future, share the Letter of Intent, and assign specific roles. Avoid making any single person the sole caregiver or decision-maker. Ensure multiple people know where all documents are stored. Consider a professional support coordinator (funded through Medicaid waivers in many states) who can navigate the system and advocate for your child independently of family.",
      },
    ],
    resources: [
      { label: "Special Needs Alliance — Find an Attorney", url: "https://www.specialneedsalliance.org/find-an-attorney" },
      { label: "ABLE National Resource Center", url: "https://www.ablenrc.org" },
      { label: "Future Planning (The Arc)", url: "https://thearc.org/our-initiatives/future-planning" },
      { label: "Future Planning Guide (Ability Village)", url: "/future-planning" },
      { label: "Letter of Intent Template (The Arc)", url: "https://thearc.org/resources/letter-of-intent" },
      { label: "HUD Disability Housing", url: "https://www.hud.gov/program_offices/fair_housing_equal_opp/disability_main" },
    ],
  },
  {
    id: "guardianship",
    icon: Scale,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    title: "Guardianship & Decision-Making",
    summary: "Who will make legal decisions for your loved one?",
    content: [
      {
        heading: "Successor Guardian",
        body: "If the deceased parent was the legal guardian, the successor guardian named in the guardianship order automatically steps in. If no successor was named, the probate court must appoint a new guardian — this process can take weeks or months, so act quickly.",
      },
      {
        heading: "Supported Decision-Making Agreements",
        body: "For adults with disabilities who have capacity to make some decisions, Supported Decision-Making (SDM) agreements allow them to choose trusted people to help — without full guardianship. These are recognized in most states and are less restrictive than guardianship.",
      },
      {
        heading: "Power of Attorney vs. Guardianship",
        body: "If your loved one has capacity, a Durable Power of Attorney for healthcare and finances may be sufficient. Guardianship is only appropriate when the person truly cannot make decisions independently.",
      },
      {
        heading: "Emergency Guardianship",
        body: "If there is no guardian and your loved one is in immediate danger or needs urgent medical decisions, courts can grant emergency temporary guardianship within 24–72 hours. Contact a disability attorney immediately.",
      },
    ],
    resources: [
      { label: "National Guardianship Association", url: "https://www.guardianship.org" },
      { label: "Supported Decision-Making (ACLU)", url: "https://www.aclu.org/supported-decision-making" },
      { label: "Disability Rights Advocates", url: "https://dralegal.org" },
    ],
  },
  {
    id: "financial",
    icon: DollarSign,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    title: "Financial & Benefits Continuity",
    summary: "Protecting SSI, Medicaid, and inherited assets.",
    content: [
      {
        heading: "Special Needs Trust (SNT)",
        body: "Assets inherited directly by a person receiving SSI or Medicaid can disqualify them from benefits. A properly structured Special Needs Trust holds assets for the benefit of your loved one without counting toward benefit limits. If no SNT exists, consult an attorney before distributing any inheritance.",
      },
      {
        heading: "ABLE Accounts",
        body: "ABLE accounts allow individuals with disabilities to save up to $18,000/year (2024) without affecting SSI or Medicaid eligibility. Funds can be used for qualified disability expenses including housing, education, transportation, and health. The ABLE account remains active after a parent's death.",
      },
      {
        heading: "SSI & SSDI After Parent's Death",
        body: "If your loved one receives SSI, notify the SSA immediately. A change in household composition or income can affect the benefit amount. If the parent was receiving SSDI, your loved one may be eligible for Disabled Adult Child (DAC) benefits based on the parent's work record — often higher than SSI.",
      },
      {
        heading: "Representative Payee",
        body: "If the deceased parent was the SSA representative payee, a new payee must be appointed. Contact your local SSA office. The new payee manages Social Security funds on behalf of your loved one.",
      },
      {
        heading: "Life Insurance & Inheritance",
        body: "Life insurance proceeds paid directly to a person with disabilities can affect benefits. Proceeds should ideally be directed into a Special Needs Trust. Consult a disability-focused estate attorney before any funds are distributed.",
      },
    ],
    resources: [
      { label: "ABLE National Resource Center", url: "https://www.ablenrc.org" },
      { label: "SSA Representative Payee", url: "https://www.ssa.gov/payee" },
      { label: "Special Needs Alliance", url: "https://www.specialneedsalliance.org" },
    ],
  },
  {
    id: "housing",
    icon: Home,
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-200",
    title: "Housing & Living Arrangements",
    summary: "Finding safe, appropriate housing after losing a caregiver.",
    content: [
      {
        heading: "If Your Loved One Lived at Home",
        body: "Contact your state's developmental disability (DD) agency immediately. Explain the situation and ask about emergency placement, crisis housing, and residential waiver programs. Waiting lists can be long — getting on them early is critical.",
      },
      {
        heading: "Group Homes & Residential Programs",
        body: "Group homes provide 24-hour support in a community setting. They are typically funded through Medicaid Home and Community-Based Services (HCBS) waivers. Your state DD agency manages placements. Ask specifically about 'crisis placement' or 'emergency residential' options.",
      },
      {
        heading: "Supported Living",
        body: "Supported living allows individuals to live in their own home or apartment with scheduled support visits. This model promotes independence and is often preferred by self-advocates. Funding varies by state.",
      },
      {
        heading: "Family Caregiver Transition",
        body: "A sibling, relative, or close family friend may take on the caregiving role. They may be eligible for compensation through Medicaid waiver programs as a paid family caregiver. Contact your state's Medicaid agency to learn about this option.",
      },
      {
        heading: "The Family Home",
        body: "If the family home is being inherited, it may be possible to transfer it into a Special Needs Trust so your loved one can continue living there without affecting benefits. Consult an estate attorney specializing in disability law.",
      },
    ],
    resources: [
      { label: "ANCOR (Community Providers)", url: "https://www.ancor.org" },
      { label: "Housing for People with Disabilities (HUD)", url: "https://www.hud.gov/program_offices/fair_housing_equal_opp/disability_main" },
      { label: "National Council on Disability", url: "https://ncd.gov" },
    ],
  },
  {
    id: "legal",
    icon: FileText,
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    title: "Legal Documents to Locate",
    summary: "Critical paperwork every family should have in order.",
    content: [
      {
        heading: "Will and Estate Documents",
        body: "Locate the deceased parent's will. If a Special Needs Trust was established, it may be a standalone trust or a testamentary trust created within the will. An estate attorney should review all documents before any assets are distributed.",
      },
      {
        heading: "Guardianship or Conservatorship Order",
        body: "Find the court order establishing guardianship. It will name any successor guardians. Keep certified copies — you will need them to make medical, legal, and financial decisions on behalf of your loved one.",
      },
      {
        heading: "Letter of Intent",
        body: "A Letter of Intent (also called a 'road map' or 'memorandum of intent') is a non-legal document that describes your loved one's daily life, preferences, medical history, routines, and wishes. It is invaluable for new caregivers and service providers.",
      },
      {
        heading: "ABLE Account Information",
        body: "Locate ABLE account statements and login credentials. The account remains active and should continue to be used for qualified disability expenses.",
      },
      {
        heading: "Benefits Records",
        body: "Gather SSI/SSDI award letters, Medicaid cards, waiver program approvals, and any state benefit documentation. These will be needed to update records with each agency.",
      },
      {
        heading: "Medical and Therapy Records",
        body: "Collect current diagnoses, medication lists, therapy records, IEP or transition plans, and contact information for all current providers. Share with the new primary caregiver immediately.",
      },
    ],
    resources: [
      { label: "Special Needs Alliance — Find an Attorney", url: "https://www.specialneedsalliance.org/find-an-attorney" },
      { label: "NAELA (Elder & Disability Law)", url: "https://www.naela.org" },
      { label: "Letter of Intent Template (The Arc)", url: "https://thearc.org/resources/letter-of-intent" },
    ],
  },
  {
    id: "emotional",
    icon: Heart,
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-200",
    title: "Emotional Support & Grief",
    summary: "Supporting your loved one through loss — and yourself.",
    content: [
      {
        heading: "Your Loved One's Grief",
        body: "People with intellectual and developmental disabilities grieve deeply, but may express it differently. They may not fully understand death, or may show grief through behavioral changes, regression, or physical symptoms. Be patient, use clear and honest language, and maintain routines as much as possible.",
      },
      {
        heading: "Explaining Death",
        body: "Use simple, concrete language. Avoid euphemisms like 'passed away' or 'went to sleep' — these can cause confusion and fear. Books and social stories designed for people with IDD can help explain death and grief in accessible ways.",
      },
      {
        heading: "Grief Counseling",
        body: "Look for therapists who specialize in grief counseling for people with intellectual and developmental disabilities. Many disability service providers also offer grief support groups. The Autism Society and The Arc can help connect you with local resources.",
      },
      {
        heading: "Caregiver Grief",
        body: "Siblings, relatives, and new caregivers are also grieving while managing enormous practical responsibilities. Seek your own support — grief counseling, sibling support groups, and respite care are all important for your wellbeing.",
      },
      {
        heading: "Sibling Caregivers",
        body: "Siblings who step into the caregiver role often experience a complex mix of love, grief, obligation, and fear. The Sibling Leadership Network and SELN offer resources specifically for adult siblings navigating this transition.",
      },
    ],
    resources: [
      { label: "The Compassionate Friends", url: "https://www.compassionatefriends.org" },
      { label: "Sibling Leadership Network", url: "https://siblingleadership.org" },
      { label: "The Arc — Grief Resources", url: "https://thearc.org" },
    ],
  },
  {
    id: "sibling-planning",
    icon: Users,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-200",
    title: "Sibling Planning — Preparing Your Other Children",
    summary: "Helping siblings step into the successor caregiver role with confidence.",
    content: [
      {
        heading: "Why Sibling Planning Is Different",
        body: "Preparing a sibling to become a successor caregiver is not the same as general estate planning. It involves emotional preparation, role clarity, legal designation, and ongoing relationship-building — ideally starting years before it is needed. Siblings who are thrust into the caregiver role without preparation often experience grief, burnout, and resentment. Those who are prepared often find it deeply meaningful.",
      },
      {
        heading: "Start the Conversation Early",
        body: "Do not wait until a crisis. Have honest, ongoing conversations with your other children about your loved one's needs, your wishes, and what you hope for the future. Ask — do not assume — whether a sibling wants to take on this role. Some siblings will step up willingly; others may not be able to, and that is okay. The goal is clarity, not obligation.",
      },
      {
        heading: "Separate the Roles: Guardian, Trustee, and Care Coordinator",
        body: "One sibling does not need to do everything. Consider separating responsibilities: one sibling as the legal guardian (personal care decisions), another as the SNT trustee (financial decisions), and a third as the day-to-day care coordinator. This prevents any one person from being overwhelmed and creates a system of checks and balances. Document these role assignments clearly in your will and Letter of Intent.",
      },
      {
        heading: "Legal Designation",
        body: "Name the sibling(s) explicitly in your will as successor guardian and/or SNT trustee. If guardianship is already established, update the guardianship documents to name the sibling as successor. Ensure the sibling has a copy of the Letter of Intent, the SNT documents, and all key contacts. Consider a 'guardianship committee' structure if multiple siblings will share responsibility.",
      },
      {
        heading: "Financial Fairness",
        body: "Caregiving has real financial costs — time, travel, lost career opportunities. Consider whether the SNT or estate plan should compensate the sibling caregiver for their time and expenses. This is a legal and ethical question worth discussing with your attorney. Unaddressed financial inequity is one of the most common sources of sibling conflict after a parent dies.",
      },
      {
        heading: "Emotional Preparation",
        body: "Siblings often carry a complex emotional load: love for their brother or sister, grief for their parents, fear of the responsibility, and sometimes guilt about their own independence. Normalize these feelings. Sibling support groups, therapy, and respite care are not luxuries — they are essential tools for sustainable caregiving. The Sibling Leadership Network (siblingleadership.org) offers resources specifically for adult siblings of people with disabilities.",
      },
      {
        heading: "Build a Circle of Support — Not a Single Point of Failure",
        body: "Even the most dedicated sibling should not be the sole caregiver or decision-maker. Build a team: a care coordinator, a disability attorney, a financial advisor familiar with SNTs, trusted family friends, and professional support staff. The goal is a system that can function even if the sibling becomes ill, moves away, or needs a break. Document this circle of support in the Letter of Intent.",
      },
      {
        heading: "What If No Sibling Can Take On the Role?",
        body: "Not every family has a sibling who is willing or able to serve as successor caregiver. This is more common than people think, and it is not a failure. In this case, focus on: (1) a corporate or pooled SNT trustee, (2) a professional guardian or guardianship organization, (3) a strong circle of support with a paid care coordinator, and (4) a residential placement that provides continuity of care. The Arc, Easterseals, and your state's DD agency can help identify these resources.",
      },
    ],
    resources: [
      { label: "Sibling Leadership Network", url: "https://siblingleadership.org" },
      { label: "SELN — Sibling Support Project", url: "https://www.siblingsupport.org" },
      { label: "Special Needs Alliance — Find an Attorney", url: "https://www.specialneedsalliance.org/find-an-attorney" },
      { label: "The Arc — Future Planning", url: "https://thearc.org/our-initiatives/future-planning" },
    ],
  },
  {
    id: "planning-ahead",
    icon: Clipboard,
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-200",
    title: "Planning Ahead (Before It Happens)",
    summary: "The most important gift you can give your family.",
    content: [
      {
        heading: "Create a Special Needs Trust Now",
        body: "A Special Needs Trust (SNT) is the cornerstone of disability estate planning. It allows you to leave assets to your loved one without disqualifying them from government benefits. Work with a disability-focused estate attorney to establish one.",
      },
      {
        heading: "Write a Letter of Intent",
        body: "This non-legal document is often more valuable than any legal document. Describe your loved one's daily routines, food preferences, medical needs, communication style, fears, joys, and wishes. Update it annually. Share copies with all key people.",
      },
      {
        heading: "Name a Successor Guardian",
        body: "If you are the legal guardian, name a successor guardian in your guardianship documents and in your will. Discuss this with the person you are naming — make sure they are willing and prepared.",
      },
      {
        heading: "Establish an ABLE Account",
        body: "If your loved one is eligible, open an ABLE account now. It provides a tax-advantaged way to save for disability expenses and can hold up to $100,000 without affecting SSI eligibility.",
      },
      {
        heading: "Get on Waiting Lists Early",
        body: "Residential and waiver program waiting lists in many states are years long. Register your loved one now — even if you don't need services immediately. Being on the list does not obligate you to accept services.",
      },
      {
        heading: "Build a Support Network",
        body: "No single person should be the sole caregiver or decision-maker. Build a team of trusted family members, friends, and professionals who know your loved one and can step in. Consider a 'circle of support' facilitated by a disability service provider.",
      },
    ],
    resources: [
      { label: "Special Needs Alliance", url: "https://www.specialneedsalliance.org" },
      { label: "ABLE National Resource Center", url: "https://www.ablenrc.org" },
      { label: "Future Planning (The Arc)", url: "https://thearc.org/our-initiatives/future-planning" },
    ],
  },
];

const FAQ_ITEMS: AccordionItem[] = [
  {
    question: "Will my loved one lose SSI or Medicaid if they inherit money?",
    answer: "Yes — if assets are inherited directly by a person receiving SSI or Medicaid, they can be disqualified from benefits once assets exceed $2,000 (SSI limit). This is why a Special Needs Trust is critical. Assets held in an SNT do not count toward this limit. If your loved one has already received an inheritance, consult a disability attorney immediately — there may still be options such as a 'self-settled' or 'd4A' trust.",
  },
  {
    question: "What happens if there is no guardian when the parent dies?",
    answer: "If no successor guardian was named and no guardianship order exists, the court must appoint a new guardian through a probate proceeding. This can take weeks. In an emergency — if your loved one needs immediate medical decisions — courts can grant emergency temporary guardianship within 24–72 hours. Contact a disability attorney or your local legal aid office immediately.",
  },
  {
    question: "Can a sibling become the legal guardian?",
    answer: "Yes. An adult sibling can petition the court to become the legal guardian of a person with a disability. The court will evaluate whether the sibling is willing, able, and in the best interests of the person with a disability. The process varies by state but typically involves filing a petition, a court hearing, and a background check.",
  },
  {
    question: "What is a Disabled Adult Child (DAC) benefit?",
    answer: "If the deceased parent paid into Social Security, their adult child with a disability may be eligible for Disabled Adult Child (DAC) benefits based on the parent's work record. DAC benefits are often significantly higher than SSI. To qualify, the disability must have begun before age 22. Contact the SSA to apply.",
  },
  {
    question: "What if there is no Special Needs Trust and no estate plan?",
    answer: "This is unfortunately common. If your loved one receives a direct inheritance and has no SNT, consult a disability attorney immediately. Options may include establishing a 'self-settled' Special Needs Trust (also called a d4A trust) using the inherited funds, or spending down assets on exempt items (like a home or vehicle). Acting quickly is essential — do not deposit inherited funds into your loved one's personal account without legal advice.",
  },
  {
    question: "How do I find emergency housing if my loved one can no longer live at home?",
    answer: "Contact your state's developmental disability (DD) agency immediately and explain it is an emergency. Ask specifically about 'crisis placement,' 'emergency residential,' or 'crisis stabilization' programs. Your state's Protection & Advocacy organization can also help advocate for emergency placement. The Arc and Easterseals may have local resources as well.",
  },
  {
    question: "How do I talk to my loved one about the death of their parent?",
    answer: "Use simple, honest, and concrete language. Avoid euphemisms like 'passed away,' 'went to sleep,' or 'is in a better place' — these can cause confusion or fear. Say clearly: '[Name] died. That means their body stopped working and they will not come back. It is okay to feel sad.' Maintain routines as much as possible. Social stories, picture books, and grief counselors who specialize in IDD can be very helpful.",
  },
  {
    question: "What is a Letter of Intent and why does it matter?",
    answer: "A Letter of Intent (LOI) is a non-legal document written by a parent or caregiver that describes everything important about their loved one — daily routines, food preferences, medical needs, communication style, fears, joys, relationships, and wishes for the future. It is not legally binding but is invaluable for new caregivers, guardians, and service providers who did not know the person before. Every family should have one, and it should be updated regularly.",
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function AccordionSection({ item }: { item: AccordionItem }) {
  const [open, setOpen] = useState(false);
  return (
    <>
    <SEO title="Planning Ahead for Your Child" description="Comprehensive guide for parents planning for their special needs child's future — SNT, guardianship, ABLE accounts, Letter of Intent, and housing." url="/planning-ahead" jsonLd={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_ITEMS.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }} />
<div className={`border rounded-xl overflow-hidden transition-all duration-200 ${open ? "border-teal-300 shadow-sm" : "border-gray-200"}`}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 text-sm leading-snug">{item.question}</span>
        <ChevronDown className={`h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-gray-700 leading-relaxed border-t border-gray-100 pt-4">
          {item.answer}
        </div>
      )}
    </div>
    </>
  );
}

function SectionCard({
  section,
  expanded,
  onToggle,
}: {
  section: typeof PLANNING_SECTIONS[0];
  expanded: boolean;
  onToggle: () => void;
}) {
  const Icon = section.icon;
  return (
    <div className={`rounded-2xl border transition-all duration-200 overflow-hidden ${expanded ? `${section.border} shadow-md` : "border-gray-200 hover:border-gray-300"}`}>
      {/* Header */}
      <button
        onClick={onToggle}
        className={`w-full flex items-center gap-4 p-6 text-left transition-colors ${expanded ? section.bg : "bg-white hover:bg-gray-50"}`}
      >
        <div className={`w-12 h-12 rounded-xl ${section.bg} flex items-center justify-center shrink-0 ${expanded ? "bg-white/60" : ""}`}>
          <Icon className={`h-6 w-6 ${section.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-lg leading-snug">{section.title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{section.summary}</p>
        </div>
        <ChevronDown className={`h-5 w-5 text-gray-400 shrink-0 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="bg-white border-t border-gray-100 p-6">
          <div className="space-y-6">
            {section.content.map(item => (
              <div key={item.heading}>
                <h4 className="font-semibold text-gray-900 mb-1.5 flex items-center gap-2">
                  <CheckCircle className={`h-4 w-4 ${section.color} shrink-0`} />
                  {item.heading}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed ml-6">{item.body}</p>
              </div>
            ))}
          </div>

          {/* Resources */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Helpful Resources</p>
            <div className="flex flex-wrap gap-2">
              {section.resources.map(r => (
                <a
                  key={r.label}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg ${section.bg} ${section.color} hover:opacity-80 transition-opacity`}
                >
                  {r.label} <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ── DD Waitlist Directory ──────────────────────────────────────────────────────

const DD_WAITLIST_STATES = [
  { state: "Alabama", abbr: "AL", agency: "Alabama Department of Mental Health", url: "https://mh.alabama.gov/divisions/developmental-disabilities/", waitlistYears: "5-8" },
  { state: "Alaska", abbr: "AK", agency: "Alaska DHSS Developmental Disabilities", url: "https://health.alaska.gov/dsds/Pages/dd/default.aspx", waitlistYears: "3-5" },
  { state: "Arizona", abbr: "AZ", agency: "Arizona Division of Developmental Disabilities", url: "https://des.az.gov/services/developmental-disabilities", waitlistYears: "2-4" },
  { state: "Arkansas", abbr: "AR", agency: "Arkansas DDS", url: "https://humanservices.arkansas.gov/divisions-shared-services/developmental-disabilities-services/", waitlistYears: "5-10" },
  { state: "California", abbr: "CA", agency: "California Department of Developmental Services", url: "https://www.dds.ca.gov", waitlistYears: "1-3" },
  { state: "Colorado", abbr: "CO", agency: "Colorado HCBS Developmental Disabilities", url: "https://hcpf.colorado.gov/long-term-services-and-supports", waitlistYears: "3-7" },
  { state: "Connecticut", abbr: "CT", agency: "CT Department of Developmental Services", url: "https://portal.ct.gov/DDS", waitlistYears: "5-10" },
  { state: "Delaware", abbr: "DE", agency: "Delaware Division of Developmental Disabilities Services", url: "https://dhss.delaware.gov/dhss/ddds/", waitlistYears: "3-6" },
  { state: "Florida", abbr: "FL", agency: "Agency for Persons with Disabilities", url: "https://apd.myflorida.com", waitlistYears: "10-15" },
  { state: "Georgia", abbr: "GA", agency: "Georgia DBHDD Developmental Disabilities", url: "https://dbhdd.georgia.gov/individuals-families/developmental-disabilities", waitlistYears: "5-10" },
  { state: "Hawaii", abbr: "HI", agency: "Hawaii DDD", url: "https://health.hawaii.gov/ddd/", waitlistYears: "3-5" },
  { state: "Idaho", abbr: "ID", agency: "Idaho Division of Medicaid DD Waiver", url: "https://healthandwelfare.idaho.gov/services-programs/disabilities-aging/developmental-disabilities", waitlistYears: "5-8" },
  { state: "Illinois", abbr: "IL", agency: "Illinois DHS Division of DD", url: "https://www.dhs.state.il.us/page.aspx?item=29764", waitlistYears: "5-10" },
  { state: "Indiana", abbr: "IN", agency: "Indiana BDDS", url: "https://www.in.gov/fssa/bdds/", waitlistYears: "5-8" },
  { state: "Iowa", abbr: "IA", agency: "Iowa Medicaid DD Waiver", url: "https://hhs.iowa.gov/programs/programs-and-services/disability-services", waitlistYears: "3-6" },
  { state: "Kansas", abbr: "KS", agency: "Kansas DADS DD Services", url: "https://www.kdads.ks.gov/services-for-kansans/intellectual-and-developmental-disabilities", waitlistYears: "5-10" },
  { state: "Kentucky", abbr: "KY", agency: "Kentucky DBHDID", url: "https://dbhdid.ky.gov/dd/", waitlistYears: "5-10" },
  { state: "Louisiana", abbr: "LA", agency: "Louisiana OCDD", url: "https://ldh.la.gov/page/ocdd", waitlistYears: "5-10" },
  { state: "Maine", abbr: "ME", agency: "Maine OADS Developmental Services", url: "https://www.maine.gov/dhhs/oads/disability-services/developmental-services", waitlistYears: "3-6" },
  { state: "Maryland", abbr: "MD", agency: "Maryland DDA", url: "https://dda.health.maryland.gov", waitlistYears: "5-10" },
  { state: "Massachusetts", abbr: "MA", agency: "Massachusetts DDS", url: "https://www.mass.gov/orgs/department-of-developmental-services", waitlistYears: "5-10" },
  { state: "Michigan", abbr: "MI", agency: "Michigan MDHHS DD Services", url: "https://www.michigan.gov/mdhhs/adult-child-serv/disability-services/developmental-disabilities", waitlistYears: "5-8" },
  { state: "Minnesota", abbr: "MN", agency: "Minnesota DHS DD Waiver", url: "https://mn.gov/dhs/people-we-serve/people-with-disabilities/services/home-community/programs-and-services/", waitlistYears: "3-7" },
  { state: "Mississippi", abbr: "MS", agency: "Mississippi DMH DD Services", url: "https://www.dmh.ms.gov/service-options/intellectual-disabilities/", waitlistYears: "5-10" },
  { state: "Missouri", abbr: "MO", agency: "Missouri DMH DD Services", url: "https://dmh.mo.gov/dev-disabilities", waitlistYears: "5-10" },
  { state: "Montana", abbr: "MT", agency: "Montana DPHHS DD Services", url: "https://dphhs.mt.gov/dsd/DevelopmentalDisabilities", waitlistYears: "3-6" },
  { state: "Nebraska", abbr: "NE", agency: "Nebraska DHHS DD Services", url: "https://dhhs.ne.gov/Pages/Developmental-Disabilities.aspx", waitlistYears: "3-6" },
  { state: "Nevada", abbr: "NV", agency: "Nevada ADSD", url: "https://adsd.nv.gov/Programs/DD/DDHome/", waitlistYears: "5-8" },
  { state: "New Hampshire", abbr: "NH", agency: "NH Bureau of DD Services", url: "https://www.dhhs.nh.gov/programs-services/developmental-disabilities", waitlistYears: "3-6" },
  { state: "New Jersey", abbr: "NJ", agency: "NJ Division of Developmental Disabilities", url: "https://www.nj.gov/humanservices/ddd/home/", waitlistYears: "5-10" },
  { state: "New Mexico", abbr: "NM", agency: "New Mexico DDSD", url: "https://www.nmhealth.org/about/ddsd/", waitlistYears: "5-8" },
  { state: "New York", abbr: "NY", agency: "NYSOPWDD", url: "https://opwdd.ny.gov", waitlistYears: "5-10" },
  { state: "North Carolina", abbr: "NC", agency: "NC DHHS DD Services", url: "https://www.ncdhhs.gov/divisions/mental-health-developmental-disabilities-and-substance-use-services/developmental-disabilities", waitlistYears: "5-10" },
  { state: "North Dakota", abbr: "ND", agency: "ND DHS DD Division", url: "https://www.hhs.nd.gov/disability-services/developmental-disabilities", waitlistYears: "3-5" },
  { state: "Ohio", abbr: "OH", agency: "Ohio DODD", url: "https://dodd.ohio.gov", waitlistYears: "5-10" },
  { state: "Oklahoma", abbr: "OK", agency: "Oklahoma DDS", url: "https://oklahoma.gov/okdhs/services/developmental-disabilities.html", waitlistYears: "5-10" },
  { state: "Oregon", abbr: "OR", agency: "Oregon DHS DD Services", url: "https://www.oregon.gov/dhs/SENIORS-DISABILITIES/DD/Pages/index.aspx", waitlistYears: "3-6" },
  { state: "Pennsylvania", abbr: "PA", agency: "PA ODP", url: "https://www.dhs.pa.gov/Services/Disabilities-Aging/Pages/ODP.aspx", waitlistYears: "5-10" },
  { state: "Rhode Island", abbr: "RI", agency: "RI BHDDH", url: "https://bhddh.ri.gov/developmental-disabilities", waitlistYears: "3-6" },
  { state: "South Carolina", abbr: "SC", agency: "SC DDSN", url: "https://ddsn.sc.gov", waitlistYears: "5-10" },
  { state: "South Dakota", abbr: "SD", agency: "SD DHS DD Services", url: "https://dhs.sd.gov/developmentaldisabilities/", waitlistYears: "3-5" },
  {
    state: "Tennessee",
    abbr: "TN",
    agency: "Tennessee Disability & Aging / TennCare",
    url: "https://www.tn.gov/disability-and-aging/disability-aging-programs/ecf-choices.html",
    statusNote: "Current IDD pathway: ECF CHOICES. Ask about enrollment, priority status, and provider availability.",
  },
  { state: "Texas", abbr: "TX", agency: "Texas HHS IDD Services", url: "https://www.hhs.texas.gov/services/disability/intellectual-developmental-disability", waitlistYears: "10-15" },
  { state: "Utah", abbr: "UT", agency: "Utah DSPD", url: "https://dspd.utah.gov", waitlistYears: "5-10" },
  { state: "Vermont", abbr: "VT", agency: "Vermont DAIL DD Services", url: "https://dail.vermont.gov/developmental-services", waitlistYears: "3-5" },
  { state: "Virginia", abbr: "VA", agency: "Virginia DBHDS DD Services", url: "https://dbhds.virginia.gov/developmental-services/", waitlistYears: "5-10" },
  { state: "Washington", abbr: "WA", agency: "Washington DDA", url: "https://www.dshs.wa.gov/dda", waitlistYears: "3-7" },
  { state: "West Virginia", abbr: "WV", agency: "WV DHHR DD Services", url: "https://dhhr.wv.gov/bhhf/Sections/programs/ProgramsSection/Pages/Developmental-Disabilities-Services.aspx", waitlistYears: "5-10" },
  { state: "Wisconsin", abbr: "WI", agency: "Wisconsin DHS DD Services", url: "https://www.dhs.wisconsin.gov/disabilities/intellectual/index.htm", waitlistYears: "3-6" },
  { state: "Wyoming", abbr: "WY", agency: "Wyoming DDD", url: "https://health.wyo.gov/healthcarefin/dd/", waitlistYears: "3-5" },
  { state: "Washington D.C.", abbr: "DC", agency: "DC DDA", url: "https://dda.dc.gov", waitlistYears: "5-10" },
];

function DDWaitlistDirectory() {
  const [search, setSearch] = useState("");
  const filtered = DD_WAITLIST_STATES.filter(s =>
    s.state.toLowerCase().includes(search.toLowerCase()) ||
    s.abbr.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search by state name or abbreviation..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map(s => (
          <a
            key={s.abbr}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-indigo-300 hover:shadow-sm transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0 text-indigo-700 font-bold text-sm">
              {s.abbr}
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-gray-900 text-sm group-hover:text-indigo-700 transition-colors">{s.state}</div>
              <div className="text-xs text-gray-500 leading-tight mt-0.5 truncate">{s.agency}</div>
              <div className="flex items-center gap-1 mt-1.5">
                {"statusNote" in s ? (
                  <>
                    <CheckCircle className="h-3 w-3 text-teal-600 shrink-0" />
                    <span className="text-xs text-teal-800 font-medium leading-tight">{s.statusNote}</span>
                  </>
                ) : (
                  <>
                    <Clock className="h-3 w-3 text-amber-500" />
                    <span className="text-xs text-amber-700 font-medium">Avg wait: {s.waitlistYears} yrs</span>
                  </>
                )}
                <ExternalLink className="h-3 w-3 text-gray-400 ml-auto shrink-0" />
              </div>
            </div>
          </a>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-gray-500 py-8">No states found matching "{search}"</p>
      )}
      {(search.trim() === "" || "tennessee".includes(search.trim().toLowerCase()) || search.trim().toLowerCase() === "tn") && (
        <section className="mt-6 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6" aria-labelledby="tn-waiver-title">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-sm font-bold text-white">TN</div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">Tennessee update</p>
              <h3 id="tn-waiver-title" className="mt-1 text-xl font-bold text-slate-900">Use the current Tennessee pathways—not the old DIDD waitlist listing.</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">New IDD enrollment is through TennCare’s Employment and Community First CHOICES (ECF CHOICES). Tennessee families may need to discuss both program eligibility and real-world provider availability; this page no longer assigns Tennessee a generic 5–10 year wait estimate.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-teal-100">
              <h4 className="font-semibold text-slate-900">ECF CHOICES and urgent situations</h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">ECF CHOICES is the current IDD pathway. Groups 4–6 provide ongoing supports, while Groups 7–8 are short-term stabilization pathways. Group 6 includes distinct levels such as low, moderate, high, exceptional medical, and exceptional behavioral support; confirm the current service details in the state benefit table.</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Review the official Green Sheet when a family believes priority or emergent status may apply. The separate TennCare <a href="https://www.tn.gov/tenncare/long-term-services-supports/choices.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-2">CHOICES</a> pathway serves its own long-term-services-and-supports population and is not the new IDD enrollment track.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="https://www.tn.gov/disability-and-aging/disability-aging-programs/ecf-choices.html" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-teal-700 underline underline-offset-2">ECF CHOICES</a>
                <a href="https://www.tn.gov/content/dam/tn/tenncare/documents/EmploymentCommunityFirstCHOICESNewGreenPage.pdf" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-teal-700 underline underline-offset-2">ECF Green Sheet</a>
                <a href="https://www.tn.gov/content/dam/tn/tenncare/documents/MemberBenefitTable.pdf" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-teal-700 underline underline-offset-2">Member benefit table</a>
              </div>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-teal-100">
              <h4 className="font-semibold text-slate-900">Which Tennessee referral fits?</h4>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-600">
                <li><strong>Urgent/emergent ECF support:</strong> National Council on Severe Autism Tennessee Chapter at <a href="mailto:tn@ncsautism.net" className="font-semibold text-teal-700 underline underline-offset-2">tn@ncsautism.net</a>.</li>
                <li><strong>Katie Beckett questions:</strong> <a href="https://familyvoicestn.org/" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-2">Family Voices of Tennessee</a> for family navigation support.</li>
                <li><strong>Other IDD navigation and advocacy:</strong> <a href="https://www.thearctn.org/our-programs/pass/" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-2">The Arc Tennessee PASS</a>.</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-relaxed text-amber-950">
            <strong>Also check the right program:</strong> Katie Beckett supports eligible children under 18 whose parent income or assets can make them ineligible for Medicaid, while MAPs is a transition-and-skills program for eligible people with IDD who are graduating high school or within three years of graduation and are not concurrently enrolled in another long-term-services-and-supports program.
          </div>
        </section>
      )}
    </div>
  );
}


// ── Main Page ─────────────────────────────────────────────────────────────────

export default function AfterParentDiesPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>("planning-ahead");

  const toggleSection = (id: string) => {
    setExpandedSection(prev => prev === id ? null : id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 pt-[88px]">

        {/* ── Hero ── */}
        <section className="bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 py-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, oklch(0.6 0.15 192), transparent 60%), radial-gradient(circle at 80% 20%, oklch(0.7 0.12 55), transparent 50%)" }} />
          <div className="container relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-1 w-8 rounded-full bg-orange-400" />
                <span className="text-sm font-semibold uppercase tracking-widest text-slate-300">Future Planning</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Planning Ahead for Your<br />
                <span style={{ color: "oklch(0.88 0.12 55)" }}>Child or Adult With a Disability</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Whether your loved one is a toddler or an adult — planning now is the greatest gift you can give them. This guide covers everything families need to know about legal protection, financial security, housing, and what happens when a parent can no longer provide care.
              </p>

              {/* Two-path CTA */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <a
                  href="#planning-ahead"
                  className="flex items-start gap-4 bg-teal-600/30 hover:bg-teal-600/50 border border-teal-400/40 rounded-xl p-5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-500/30 flex items-center justify-center shrink-0">
                    <Clipboard className="h-5 w-5 text-teal-300" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-base mb-1">Planning Ahead</div>
                    <p className="text-teal-200 text-sm leading-relaxed">Still have time? Start here. Build the legal and financial foundation that protects your child for life.</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-300 mt-2 group-hover:gap-2 transition-all">Start Planning <ChevronRight className="h-3 w-3" /></span>
                  </div>
                </a>
                <a
                  href="#immediate"
                  className="flex items-start gap-4 bg-red-600/20 hover:bg-red-600/35 border border-red-400/40 rounded-xl p-5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-500/30 flex items-center justify-center shrink-0">
                    <AlertTriangle className="h-5 w-5 text-red-300" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-base mb-1">In Crisis Now</div>
                    <p className="text-red-200 text-sm leading-relaxed">A parent just died. Get the time-sensitive steps to protect your loved one's care, benefits, and housing immediately.</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-300 mt-2 group-hover:gap-2 transition-all">Immediate Steps <ChevronRight className="h-3 w-3" /></span>
                  </div>
                </a>
              </div>

              <div className="flex items-start gap-3 bg-amber-500/20 border border-amber-400/40 rounded-xl p-4">
                <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-200 leading-relaxed">
                  <strong className="text-amber-300">Important:</strong> This guide provides general information only and is not legal advice. Every family's situation is unique. Consult a disability-focused estate attorney and your state's developmental disability agency for guidance specific to your circumstances.
                </p>
              </div>
            </div>{/* end left column */}

            {/* ── Right column: hero image ── */}
            <div className="hidden lg:flex items-stretch">
              <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl" style={{ minHeight: "320px" }}>
                <img
                  src="/manus-storage/planning-ahead-autism-hero_b452a54e.webp"
                  alt="Family with autistic child reviewing plans together — planning ahead for your child's future"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,23,42,0.75) 0%, transparent 50%)" }} />
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/60 backdrop-blur-sm rounded-xl px-4 py-3">
                  <p className="text-white text-sm font-medium text-center">&ldquo;Planning now is the greatest gift you can give them.&rdquo;</p>
                </div>
              </div>
            </div>

          </div>{/* end grid */}
          </div>
        </section>

        {/* ── Quick Navigation ── */}
        <div className="bg-white border-b border-gray-200 sticky top-[88px] z-30 shadow-sm">
          <div className="container py-3 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {[
                { label: "Plan Ahead", href: "#planning-ahead" },
                { label: "Immediate Steps", href: "#immediate" },
                { label: "Guardianship", href: "#guardianship" },
                { label: "Financial & Benefits", href: "#financial" },
                { label: "Housing", href: "#housing" },
                { label: "Legal Documents", href: "#legal" },
                { label: "Grief Support", href: "#emotional" },
                { label: "FAQ", href: "#faq" },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 hover:bg-teal-100 hover:text-teal-700 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container py-12">

          {/* ── PART 1: PLAN AHEAD (proactive) ── */}
          <section id="planning-ahead" className="mb-16 scroll-mt-32">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-8 rounded-full bg-teal-500" />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Part 1 — Plan Ahead: Protect Your Child Now
              </h2>
            </div>
            <p className="text-gray-600 mb-6 ml-11">
              The best time to plan is today — no matter how old your child is. Every step you take now prevents a crisis later.
            </p>

            {/* Attorney CTA + Download PDF */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <a
                href="https://www.specialneedsalliance.org/find-an-attorney"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-teal-700 hover:bg-teal-800 text-white rounded-xl p-5 transition-all duration-200 group shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Gavel className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-base mb-0.5">Find a Disability Attorney</div>
                  <p className="text-teal-100 text-sm leading-relaxed">Search the Special Needs Alliance directory for a disability-focused estate attorney near you.</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-200 mt-2 group-hover:gap-2 transition-all">specialneedsalliance.org <ExternalLink className="h-3 w-3" /></span>
                </div>
              </a>
              <ProtectedDownloadButton
                resourceKey="planning-checklist"
                sourcePath="/planning/after-parent-dies"
                hideStateIcon
                className="flex items-center gap-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl p-5 transition-all duration-200 group shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Download className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-base mb-0.5">Download Planning Checklist</div>
                  <p className="text-orange-100 text-sm leading-relaxed">Free printable PDF — bring this to your attorney meeting. Covers SNT, Letter of Intent, guardianship, ABLE, housing waitlists.</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-200 mt-2 group-hover:gap-2 transition-all">Download PDF <Download className="h-3 w-3" /></span>
                </div>
              </ProtectedDownloadButton>
            </div>

            <div className="space-y-4">
              {PLANNING_SECTIONS.filter(s => s.id === "planning-ahead").map(section => (
                <div key={section.id} id={section.id} className="scroll-mt-32">
                  <SectionCard
                    section={section}
                    expanded={expandedSection === section.id}
                    onToggle={() => toggleSection(section.id)}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* ── DD WAITLIST DIRECTORY ── */}
          <section id="dd-waitlist" className="mb-16 scroll-mt-32">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-8 rounded-full bg-indigo-500" />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                State-by-State DD Waitlist Directory
              </h2>
            </div>
            <p className="text-gray-600 mb-2 ml-11">
              Developmental Disability (DD) waiver waitlists can be 5–10+ years long. Register as early as possible — even if your child is young. Find your state's agency and waitlist registration link below.
            </p>
            <div className="ml-11 mb-6 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
              <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800"><strong>Register now, even if you don't need services yet.</strong> Many states have waitlists of 5–15 years. Your child's place in line starts the day you register.</p>
            </div>
            <DDWaitlistDirectory />
          </section>

          {/* ── Divider ── */}
          <div className="relative mb-16">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t-2 border-dashed border-gray-200" /></div>
            <div className="relative flex justify-center">
              <span className="bg-gray-50 px-6 py-2 text-sm font-semibold text-gray-500 rounded-full border border-gray-200">
                If a parent has already passed away — continue below
              </span>
            </div>
          </div>

          {/* ── PART 2: IMMEDIATE STEPS (crisis) ── */}
          <section id="immediate" className="mb-16 scroll-mt-32">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-8 rounded-full bg-red-500" />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Part 2 — In Crisis: Immediate Steps (First 72 Hours)
              </h2>
            </div>
            <p className="text-gray-600 mb-8 ml-11">
              These actions are time-sensitive. The first few days after a parent's death are critical for protecting your loved one's care, benefits, and legal status.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {IMMEDIATE_STEPS.map(step => (
                <div
                  key={step.number}
                  className={`bg-white rounded-xl border p-5 flex gap-4 ${step.urgent ? "border-red-200 hover:border-red-300" : "border-gray-200 hover:border-gray-300"} transition-colors`}
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${step.urgent ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-600"}`}>
                    {step.number}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{step.title}</h3>
                      {step.urgent && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-700 uppercase tracking-wide">Urgent</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── PART 3: ONGOING GUIDANCE (accordion — all except planning-ahead) ── */}
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-8 rounded-full bg-blue-500" />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Part 3 — Key Areas to Address After a Death
              </h2>
            </div>
            <p className="text-gray-600 mb-8 ml-11">
              Detailed guidance on the most important aspects of transitioning care after a parent's death. Click each section to expand.
            </p>

            <div className="space-y-4">
              {PLANNING_SECTIONS.filter(s => s.id !== "planning-ahead").map(section => (
                <div key={section.id} id={section.id} className="scroll-mt-32">
                  <SectionCard
                    section={section}
                    expanded={expandedSection === section.id}
                    onToggle={() => toggleSection(section.id)}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* ── FAQ ── */}
          <section id="faq" className="mb-16 scroll-mt-32">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-1 w-8 rounded-full bg-purple-500" />
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Frequently Asked Questions
              </h2>
            </div>
            <p className="text-gray-600 mb-8 ml-11">
              Answers to the most common questions families face when a parent of an individual with a disability passes away.
            </p>
            <div className="space-y-3">
              {FAQ_ITEMS.map(item => (
                <AccordionSection key={item.question} item={item} />
              ))}
            </div>
          </section>

          {/* ── Get Help Now ── */}
          <section className="mb-16">
            <div className="bg-gradient-to-br from-teal-700 to-emerald-700 rounded-2xl p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="h-6 w-6 text-teal-200" />
                <h2 className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Get Help Right Now
                </h2>
              </div>
              <p className="text-teal-100 mb-6 leading-relaxed">
                If you are in crisis — your loved one has no housing, no guardian, or no immediate care — these organizations can help you navigate emergency resources.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    name: "The Arc",
                    desc: "National network with local chapters. Call your local Arc for emergency planning support.",
                    url: "https://thearc.org",
                    phone: "1-800-433-5255",
                  },
                  {
                    name: "Disability Rights Network",
                    desc: "Every state has a Protection & Advocacy (P&A) organization that can help with emergency legal issues.",
                    url: "https://www.ndrn.org",
                    phone: "Find your state P&A",
                  },
                  {
                    name: "Special Needs Alliance",
                    desc: "Directory of disability-focused estate attorneys who can help with trusts, guardianship, and benefits.",
                    url: "https://www.specialneedsalliance.org",
                    phone: "Find an attorney",
                  },
                  {
                    name: "NAELA",
                    desc: "National Academy of Elder Law Attorneys — specialists in disability and elder law.",
                    url: "https://www.naela.org",
                    phone: "Find an attorney",
                  },
                  {
                    name: "SSA (Social Security)",
                    desc: "Report the death and ask about Disabled Adult Child (DAC) benefits and representative payee changes.",
                    url: "https://www.ssa.gov",
                    phone: "1-800-772-1213",
                  },
                  {
                    name: "211 Helpline",
                    desc: "Dial 2-1-1 for local social services, emergency housing, food, and crisis support in your community.",
                    url: "https://www.211.org",
                    phone: "Dial 2-1-1",
                  },
                ].map(org => (
                  <div key={org.name} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <h3 className="font-bold text-white mb-1">{org.name}</h3>
                    <p className="text-teal-100 text-xs leading-relaxed mb-3">{org.desc}</p>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold text-teal-200">{org.phone}</span>
                      <a
                        href={org.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Visit Website <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── Related Resources ── */}
          <section>
            <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-2xl border border-gray-200 p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Related Resources on Ability Village
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { label: "Grants & Financial Assistance", href: "/grants", icon: DollarSign },
                  { label: "Advocates & Legal Aid", href: "/advocates", icon: Scale },
                  { label: "Parents & Families Resources", href: "/parents", icon: Baby },
                  { label: "Caregivers Support", href: "/caregivers", icon: Heart },
                  { label: "Assistive Technology", href: "/technology", icon: Accessibility },
                  { label: "Find a Specialist", href: "/directory", icon: UserCheck },
                ].map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    className="flex items-center gap-3 bg-white rounded-xl border border-gray-200 p-3 hover:border-teal-300 hover:shadow-sm transition-all group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4 text-teal-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-800 group-hover:text-teal-700 transition-colors">{label}</span>
                    <ChevronRight className="h-4 w-4 text-gray-400 ml-auto shrink-0 group-hover:text-teal-500 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
