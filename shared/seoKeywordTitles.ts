// Keyword-focused titles and descriptions for priority pages (uranker plan,
// Dec 2026). Applied by the SEO component by path. Each one describes what the
// page actually covers; keep them under 60 / 155 characters.
export const SEO_KEYWORD_OVERRIDES: Record<string, { title: string; description: string }> = {
  "/caregivers/burnout": {
    title: "Caregiver Burnout: Signs, Stress & Self-Care",
    description: "Caregiver burnout symptoms and stress warning signs, plus practical self-care, respite and mental health support for family caregivers.",
  },
  "/caregivers": {
    title: "Caregiver Support & Respite Care for Families",
    description: "Family caregiver support in one place: respite care, burnout help, caregiver benefits and practical tools for caring for someone at home.",
  },
  "/caregivers/benefits-guide": {
    title: "Paid Family Caregiver & Caregiver Benefits Guide",
    description: "How to get paid as a family caregiver: Medicaid self-direction pay, FMLA leave, respite care and caregiver tax credits, explained step by step.",
  },
  "/housing": {
    title: "Disability Housing & Group Homes for Disabled Adults",
    description: "Housing for disabled adults: Section 8, supported living, group homes, home modifications and Fair Housing rights, with steps to apply.",
  },
  "/education/school-options-guide": {
    title: "Special Education Schools: A Parent's Guide",
    description: "Compare 19 school types for children with disabilities, including special education schools, with questions to ask, red flags and a decision plan.",
  },
  "/education/iep": {
    title: "What Is an IEP? How to Get an IEP for Your Child",
    description: "What an IEP is, how to get one for your child, your rights under IDEA, and how the IEP process and meetings work.",
  },
  "/iep": {
    title: "IEP Parent Rights & the IEP Process",
    description: "Know your IEP parent rights under IDEA, how the IEP process works, and how to prepare for IEP meetings with confidence.",
  },
  "/dentistry": {
    title: "Special Needs Dentist & Dentistry Guide",
    description: "Find a special needs dentist and prepare for visits: sensory and communication access, sedation questions and dental care for people with disabilities.",
  },
  "/support-groups": {
    title: "Autism & Disability Support Groups Near You",
    description: "Find autism support groups and disability and special needs support groups, in person and online, for parents, caregivers and self-advocates.",
  },
  "/funding/grants": {
    title: "Disability Grants for Adults, Children & Families",
    description: "Disability grants for people with disabilities and their families: equipment, therapy, education and housing grants, and how to apply.",
  },
  "/directory": {
    title: "Disability Services & Special Needs Directory",
    description: "Search disability professionals, organizations and support services by location, condition, specialty and service across the US, Canada and worldwide.",
  },
  "/professionals": {
    title: "Find Disability Professionals & Therapists",
    description: "Find disability and special needs professionals by specialty and location: therapists, developmental specialists, advocates and healthcare providers.",
  },
  "/planning-ahead": {
    title: "Guardianship for Disabled Adults & Future Planning",
    description: "Plan your child's future: guardianship and its alternatives, special needs trusts, letters of intent and ABLE accounts.",
  },
};

// Titles/descriptions for pages that don't render their own <SEO> component.
// Used by the server renderer (client/src/entry-server.tsx) as the page head.
export const SEO_PAGE_DEFAULTS: Record<string, { title: string; description: string }> = {
  "/podcasts": { title: "Disability & Caregiving Podcasts", description: "Source-linked podcast shows about disability, caregiving, family, rights and access, with links to each publisher's latest episodes." },
  "/give": { title: "Give to Ability Village", description: "Help build Ability Village: support free guides, tools and a directory that help people with disabilities, families and caregivers find help." },
  "/give/build-the-village": { title: "Help Build Ability Village", description: "Make a gift that helps keep Ability Village's free disability guides, tools and directory available to every family who needs them." },
  "/give/monthly": { title: "Become a Monthly Village Builder", description: "Give monthly to help make sure Ability Village is here for the next family looking for disability answers and support." },
  "/give/fundraise": { title: "Start an Ability Village Fundraiser", description: "Turn a birthday, event or cause you care about into a fundraiser that helps families find disability resources and support." },
  "/give/tribute": { title: "Give in Honor or Memory of Someone", description: "Make a tribute gift in honor or memory of someone special while supporting accessible disability resources for families." },
  "/give/corporate": { title: "Corporate Giving & Employee Engagement", description: "Ways companies can support Ability Village's free disability resources and engage employees, without buying advertising or influence." },
  "/give/impact": { title: "Ability Village Impact", description: "How Ability Village reports its impact. Verified figures are published here only from approved records." },
  "/give/village-wall": { title: "The Ability Village Village Wall", description: "A thank-you wall for the people and organizations helping build Ability Village, a free home for disability resources." },
  "/list-your-practice": { title: "List Your Practice or Organization", description: "Add your practice or organization to the Ability Village directory so families can find disability and special needs support near them." },
  "/tools/medication-change-tracker": { title: "Medication Change Tracker for Caregivers", description: "A private, printable tracker for caregivers to record medication changes, doses, effects and questions for the next appointment." },
};
