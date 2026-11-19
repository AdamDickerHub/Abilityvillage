export const VETERAN_BUSINESS_ROOT = "/veterans/entrepreneurship";
export const VETERAN_BUSINESS_TITLE = "Veteran Entrepreneurship & Business Development";
export const VETERAN_BUSINESS_TAGLINE = "From Service to Startup — Building Your Next Mission.";
export type VeteranBusinessStage = { id: string; title: string; summary: string; steps: string[]; questions: string[]; resourceIds: string[] };
export type VeteranBusinessResource = { id: string; title: string; url: string; organization: string; jurisdiction: string; cost: string; description: string; checkedAt: string };
export type VeteranBusinessDownload = { id: string; title: string; description: string; href: string; format: string; filename: string };
export const VETERAN_BUSINESS_STAGES: VeteranBusinessStage[] = [
  {
    "id": "business-planning-startup",
    "title": "Business Planning & Startup",
    "summary": "Turn experience from service or civilian life into a customer-focused business idea. Leave this stage with a draft plan, a realistic budget, and a location-specific launch checklist.",
    "steps": [
      "Translate skills such as logistics, technical work, teamwork, or leadership into a service or product someone needs. Describe the customer benefit in civilian language.",
      "Test one idea with potential customers. Ask how they solve the problem now, compare alternatives and prices, and record what you learned before making a large commitment.",
      "Draft a one-page business plan covering your offer, customers, delivery, pricing, costs, and revenue. Expand it when a lender, partner, or your business needs more detail.",
      "Separate one-time startup costs from monthly expenses. Build a 12-month cash-flow estimate, include owner living needs separately, and test what happens if sales start slowly.",
      "Compare structures with qualified legal or tax help as needed. Check required state or territorial registration, local licenses, industry permits, home-business zoning, taxes, insurance, and banking. A business name or EIN is not permission to operate; an EIN obtained directly from the IRS is free.",
      "Choose a manageable pace: work in short sessions, keep a written next-step list, and pause or revisit any stage. Ask a VBOC or training organizer about remote formats, accessible materials, breaks, and access arrangements before participating."
    ],
    "questions": [
      "Which skill can I turn into an offer, and whose specific problem would it solve?",
      "What did potential customers say, what do they use now, and what evidence suggests they would pay?",
      "What will I sell, at what price, and how will I deliver it within my available time?",
      "What are my one-time costs, monthly costs, and cash needs if sales arrive later than expected?",
      "Which agencies must I check with, and what pace, communication format, or access arrangements would help me complete my next step?"
    ],
    "resourceIds": [
      "sba-business-guide",
      "irs-starting-business",
      "sba-vboc",
      "sba-boots-to-business"
    ]
  },
  {
    "id": "branding-business-identity",
    "title": "Branding & Business Identity",
    "summary": "Make your business easy to understand and recognize. Leave this stage with a clear message, a checked name shortlist, and a small set of consistent, readable materials.",
    "steps": [
      "Write a plain-language value statement: who you help, what you provide, and why it matters. Include your veteran experience only where it is relevant and you want to share it.",
      "Shortlist business names and check state naming rules, required trade-name registration, the official trademark database, and domain availability. A domain, DBA, and trademark serve different purposes; one does not replace the others.",
      "Create a simple visual identity with a readable logo, a small color palette, and consistent type. Keep the first version affordable and usable in print and on a phone.",
      "Draft a basic website or business profile that explains your offer, service area, contact method, and next step. Use meaningful headings, readable contrast, descriptive image text, and clear form labels; test with keyboard navigation.",
      "Prepare a short introduction and a reusable business-card or digital-contact layout. Ask a potential customer to explain your offer back to you, then revise anything unclear."
    ],
    "questions": [
      "Complete this sentence: I help ___ solve ___ by providing ___.",
      "Which two or three qualities should customers associate with my business, and how will my materials show them?",
      "Which names have I checked, where did I check them, and what legal naming questions remain?",
      "What must someone know before contacting me, and can they find it without relying on images alone?",
      "Which website, profile, or print material do I need first, and what is my budget limit?"
    ],
    "resourceIds": [
      "sba-business-guide",
      "score-mentoring-learning"
    ]
  },
  {
    "id": "marketing-networking",
    "title": "Marketing & Networking",
    "summary": "Reach the right people without trying every channel at once. Leave this stage with a small marketing calendar, a relationship plan, and a way to measure useful results.",
    "steps": [
      "Choose a specific customer group and define one outreach goal, such as qualified inquiries, booked consultations, or repeat purchases.",
      "Select one or two channels your customers use. Consider a local community network, email, LinkedIn, or another social platform based on audience fit rather than popularity.",
      "Build a four-week calendar with a useful message, a clear next step, an owner, and a time or spending limit for each activity. Batch tasks or use written outreach if that fits your working style.",
      "Prepare a short introduction and a focused question for a business mentor. Explore free SCORE mentoring or VBOC guidance independently; check training fees and available meeting formats. This hub does not arrange matches.",
      "List potential partners, referral sources, and veteran entrepreneur communities. Start with a small conversation, identify mutual value, and agree how to follow up without pressuring people to buy.",
      "Track inquiries, sales, repeat customers, and outreach costs. Ask customers how they found you and revise your calendar based on results, not follower counts alone."
    ],
    "questions": [
      "Who is my first customer group, and where do they already look for help?",
      "What result am I aiming for, and which one or two channels can I maintain?",
      "What useful message and next step will I share each week within my time and spending limits?",
      "Who could offer mentoring, a referral, or a partnership, and what specific question or mutual benefit will I bring?",
      "How will I record inquiries, sales, and costs, and when will I decide what to keep or change?"
    ],
    "resourceIds": [
      "sba-business-guide",
      "score-mentoring-learning",
      "sba-vboc"
    ]
  },
  {
    "id": "funding-business-growth",
    "title": "Funding & Business Growth",
    "summary": "Choose a growth step your operations and cash flow can support. Financing and contracting are options to evaluate, not promised outcomes or required paths for every business.",
    "steps": [
      "Choose one growth goal and check demand, delivery capacity, profit margins, and cash flow before adding equipment, staff, or a new market.",
      "Calculate the amount and timing of any funding gap. Compare a smaller launch, reinvested revenue, personal funds you can afford to risk, and external financing without treating any option as automatic.",
      "Use SBA guidance to compare loan purposes and eligibility, then prepare a plan, financial projections, and the records a lender requests. Compare interest, fees, collateral or guarantees, monthly payments, and repayment risk. Approval is not guaranteed.",
      "Do not budget around a promised veteran startup grant. SBA does not provide general grants to start or expand a business; limited purpose-specific programs have their own rules. SCORE and VBOCs provide guidance, not guaranteed funding.",
      "If federal sales fit your offer, research agency buyers and readiness first. Treat required business registration, full SAM registration and its Unique Entity ID, and VetCert as separate tasks. Review VetCert ownership, control, and size rules; VOSB and SDVOSB contracting scopes differ. Certification is free through SBA and does not guarantee a contract award.",
      "Set a regular review of cash, sales, expenses, and workload. Record what would trigger a slower pace, a revised plan, or qualified legal, tax, or financial advice before signing a commitment."
    ],
    "questions": [
      "Which growth goal is supported by customer demand, and can I deliver it reliably?",
      "How much funding do I need, for what purpose, and when will the money be needed?",
      "What payment can my cash flow support if sales are lower or customers pay later than expected?",
      "If I want federal customers, what do agencies buy, what registrations do I need, and might VOSB or SDVOSB certification fit my actual ownership and control?",
      "Which measures and workload limits will I review, and what would make me pause or change course?"
    ],
    "resourceIds": [
      "sba-financing",
      "sba-vetcert",
      "sba-contracting-basics",
      "sba-vboc",
      "score-mentoring-learning"
    ]
  }
];
export const VETERAN_BUSINESS_RESOURCES: VeteranBusinessResource[] = [
  {
    "id": "sba-business-guide",
    "title": "SBA Business Guide",
    "url": "https://www.sba.gov/business-guide",
    "organization": "U.S. Small Business Administration",
    "jurisdiction": "United States; state, territorial, and local requirements vary",
    "cost": "$0 to read the guide and use its educational resources. Business filings, permits, insurance, and other startup expenses have separate, variable costs.",
    "description": "Build a plan, research customers, estimate startup costs, check launch requirements, and develop marketing and growth strategies. Confirm current legal requirements with the agencies responsible for your location and industry.",
    "checkedAt": "2026-11-19"
  },
  {
    "id": "sba-vboc",
    "title": "Veterans Business Outreach Centers",
    "url": "https://www.sba.gov/counseling/local-assistance/resource-partners/",
    "organization": "U.S. Small Business Administration and its VBOC partners",
    "jurisdiction": "United States and covered territories; centers serve designated geographic areas",
    "cost": "$0 for VBOC business counseling. Check the selected center's event page for any training fees or participation costs.",
    "description": "Find your regional VBOC for business-plan guidance, training, and referrals. The program supports veterans, service members, National Guard and Reserve members, military spouses, and family members interested in starting or growing a business.",
    "checkedAt": "2026-11-19"
  },
  {
    "id": "sba-boots-to-business",
    "title": "Boots to Business and Reboot",
    "url": "https://www.sba.gov/counseling/boots-to-business/",
    "organization": "U.S. Small Business Administration",
    "jurisdiction": "United States and participating military installations abroad; course access and formats vary",
    "cost": "Boots to Business: $0 for eligible service members and military spouses at participating installations. Optional online Revenue Readiness: $0 for eligible participants who complete an introductory course. Confirm the selected Reboot session's fee and any travel costs before registering.",
    "description": "Explore business ownership through foundational entrepreneurship training. Reboot extends access off installations to veterans of all eras, National Guard and Reserve members, and military spouses. Check the official course calendar for online, in-person, or hybrid options and ask early about access arrangements.",
    "checkedAt": "2026-11-19"
  },
  {
    "id": "score-mentoring-learning",
    "title": "SCORE Mentoring and Business Learning",
    "url": "https://www.score.org/score-faqs-business-mentoring-resources-support/",
    "organization": "SCORE, a 501(c)(3) nonprofit and SBA resource partner",
    "jurisdiction": "United States and its territories; aspiring and established owners of U.S.-based businesses",
    "cost": "Mentoring: $0, including repeat sessions. Many webinars, templates, recordings, and self-guided courses: $0. Some workshops, advanced programs, and premium learning charge variable fees displayed on the event or program page.",
    "description": "Learn how free volunteer mentoring works and explore free and paid educational options. Sessions may use email, phone, video, or in-person meetings, depending on availability. SCORE does not provide funding or guarantee financing, and mentoring does not replace licensed professional advice.",
    "checkedAt": "2026-11-19"
  },
  {
    "id": "irs-starting-business",
    "title": "IRS Starting a Business",
    "url": "https://www.irs.gov/businesses/small-businesses-self-employed/starting-a-business",
    "organization": "Internal Revenue Service",
    "jurisdiction": "United States federal taxation; check state and local tax requirements separately",
    "cost": "$0 to access IRS guidance. An EIN obtained directly from the IRS costs $0. Tax liabilities and any professional service fees are separate.",
    "description": "Review federal startup tax topics, business-structure considerations, records, and employer identification numbers. If forming an LLC or corporation, the IRS says to form the entity with the state before applying for an EIN. This is not a complete registration or tax checklist.",
    "checkedAt": "2026-11-19"
  },
  {
    "id": "sba-financing",
    "title": "SBA Loan Programs",
    "url": "https://www.sba.gov/loans/",
    "organization": "U.S. Small Business Administration",
    "jurisdiction": "United States; eligibility varies by loan program and participating lender",
    "cost": "$0 to read program information. Borrowing involves repayment, interest, and applicable fees; terms vary by program and lender. Financing is not guaranteed.",
    "description": "Compare 7(a), 504, and intermediary microloan programs with your funding purpose and repayment capacity. Review current lender requirements and total borrowing costs. SBA does not provide general grants to start or expand a business; limited purpose-specific grant programs are not guaranteed startup funding.",
    "checkedAt": "2026-11-19"
  },
  {
    "id": "sba-vetcert",
    "title": "SBA Veteran Small Business Certification",
    "url": "https://www.sba.gov/veterans/",
    "organization": "U.S. Small Business Administration",
    "jurisdiction": "United States federal contracting; VOSB opportunities at VA and SDVOSB opportunities across the federal government",
    "cost": "$0 to apply directly through SBA Certifications. Preparing business records or purchasing optional professional help may have separate costs.",
    "description": "Review VetCert eligibility and the official application route. Qualifying veteran ownership and control and small-business status matter. Certified VOSBs may compete for VA Vets First set-aside and sole-source opportunities; certified SDVOSBs may compete for these opportunities government-wide. Certification is separate from business registration, SAM registration, and a contract award.",
    "checkedAt": "2026-11-19"
  },
  {
    "id": "sba-contracting-basics",
    "title": "Federal Contracting: Basic Requirements",
    "url": "https://www.sba.gov/federal-contracting/contracting-guide/basic-requirements",
    "organization": "U.S. Small Business Administration",
    "jurisdiction": "United States federal procurement",
    "cost": "$0 to read SBA guidance. Preparing bids, maintaining compliance, and delivering contracts can involve substantial business costs; there is no guaranteed award.",
    "description": "Assess whether agencies buy what you offer, check applicable NAICS size standards, and understand SAM registration and the Unique Entity ID. A Unique Entity ID alone is not a full SAM registration. Certification only permits competition for qualifying opportunities; it does not secure a contract.",
    "checkedAt": "2026-11-19"
  }
];
export const VETERAN_BUSINESS_DOWNLOADS: VeteranBusinessDownload[] = [
  {
    "id": "tool-1",
    "title": "Business plan",
    "description": "Editable guided business plan with mission, customer validation, offer, operations, startup costs, revenue assumptions, risks, and next actions.",
    "format": "Word DOCX",
    "href": "/manus-storage/Veteran_Business_Plan_80ece168.docx",
    "filename": "Veteran_Business_Plan.docx"
  },
  {
    "id": "tool-2",
    "title": "Startup, branding & networking workbook",
    "description": "Editable startup checklist, brand worksheet, online presence/privacy plan, mentoring/referral outreach templates, and privacy-safe networking log.",
    "format": "Word DOCX",
    "href": "/manus-storage/Veteran_Startup_Branding_Networking_Workbook_f9578122.docx",
    "filename": "Veteran_Startup_Branding_Networking_Workbook.docx"
  },
  {
    "id": "tool-3",
    "title": "Marketing calendar",
    "description": "Reusable 12-week marketing calendar with three optional actions per week, blank campaign inputs/results, dropdowns, date validation, and frozen headings.",
    "format": "Excel XLSX",
    "href": "/manus-storage/Veteran_Marketing_Calendar_5ed2fef3.xlsx",
    "filename": "Veteran_Marketing_Calendar.xlsx"
  },
  {
    "id": "tool-4",
    "title": "Financial planning spreadsheet",
    "description": "Blank USD input-based startup costs, 12-period monthly cash planning, and single-offer pricing/break-even formulas with assumption and financing cautions.",
    "format": "Excel XLSX",
    "href": "/manus-storage/Veteran_Financial_Planning_f96adae4.xlsx",
    "filename": "Veteran_Financial_Planning.xlsx"
  },
  {
    "id": "tool-5",
    "title": "Printable startup checklist",
    "description": "Two-page printable original educational startup checklist; no certification or eligibility claims.",
    "format": "Printable PDF",
    "href": "/manus-storage/Veteran_Startup_Checklist_cfe39109.pdf",
    "filename": "Veteran_Startup_Checklist.pdf"
  },
  {
    "id": "tool-6",
    "title": "Complete business toolkit",
    "description": "All five editable/printable tools in one ZIP with safe, flat filenames.",
    "format": "ZIP bundle",
    "href": "/manus-storage/Veteran_Entrepreneurship_Toolkit_e4a7901b.zip",
    "filename": "Veteran_Entrepreneurship_Toolkit.zip"
  }
];
export function veteranBusinessWorksheetText(stage: VeteranBusinessStage, answers: string[]): string {
  return [VETERAN_BUSINESS_TITLE, stage.title, "Personal working notes — not a submitted business plan or funding application.", ...stage.questions.flatMap((question, index) => ["", question, (answers[index] || "").slice(0, 2000)]), "", "Educational planning only. Entries are not saved by Ability Village. Copies and printouts remain wherever you store or share them."].join("\n");
}
export function getVeteranBusinessMetadata(path: string) {
  if (path !== VETERAN_BUSINESS_ROOT) return null;
  return { title: `${VETERAN_BUSINESS_TITLE} | Ability Village`, description: "Free veteran entrepreneurship roadmap, editable business-planning tools and source-reviewed startup, branding, marketing, mentoring and financing resources. U.S. educational guidance, no enrollment or sales funnel.", image: "", canonicalPath: VETERAN_BUSINESS_ROOT };
}
