export type CivilianGuidePathway = "fit" | "translate" | "work" | "training";

export type CivilianGuide = {
  slug: string;
  title: string;
  description: string;
  pathway: CivilianGuidePathway;
  downloadUrl: string;
  sourceLinks: { label: string; href: string }[];
};

export const CIVILIAN_GUIDE_PATHWAYS: { id: CivilianGuidePathway; label: string; description: string }[] = [
  { id: "fit", label: "Figure out what fits", description: "Identity, purpose, strengths, health, family, and workable next steps." },
  { id: "translate", label: "Translate and connect", description: "Skills, resume language, networking, referrals, and civilian communication." },
  { id: "work", label: "Choose and sustain work", description: "Interviews, offers, first-job fit, workplace support, and feeling on alert." },
  { id: "training", label: "Build the next chapter", description: "Federal employment, education, apprenticeships, trades, and entrepreneurship." },
];

export const VETERANS_CIVILIAN_GUIDES: CivilianGuide[] = [
  {
    slug: "what-do-i-want-to-do",
    title: "I’m Out. Now What Do I Want to Do?",
    description: "Use values, strengths, health, family, environment, and income needs to explore a realistic next career step.",
    pathway: "fit",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6A_What_Do_I_Want_To_Do_21ece243.docx",
    sourceLinks: [{ label: "My Next Move for Veterans", href: "https://www.mynextmove.org/vets/" }, { label: "VA Chapter 36 career counseling", href: "https://www.va.gov/careers-employment/education-and-career-counseling/" }],
  },
  {
    slug: "identity-outside-military",
    title: "Who Am I Outside the Military?",
    description: "Reflect on identity, belonging, confidence, and the strengths that remain after leaving a military role.",
    pathway: "fit",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6B_Who_Am_I_Outside_the_Military_ee623ed4.docx",
    sourceLinks: [{ label: "VA Vet Centers", href: "https://www.vetcenter.va.gov/" }, { label: "VA Whole Health", href: "https://www.va.gov/wholehealth/" }],
  },
  {
    slug: "finding-purpose",
    title: "Finding Purpose After Military Service",
    description: "Explore meaning, connection, service, and community without requiring one civilian job to replace every part of military life.",
    pathway: "fit",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6C_Finding_Purpose_After_Military_Service_b72ebb3e.docx",
    sourceLinks: [{ label: "Team RWB", href: "https://teamrwb.org/" }, { label: "The Mission Continues", href: "https://www.missioncontinues.org/" }],
  },
  {
    slug: "skills-actually-worth",
    title: "What Are My Skills Actually Worth?",
    description: "Identify transferable military skills and use documented career tools to explore civilian roles and training needs.",
    pathway: "fit",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6D_What_Are_My_Skills_Actually_Worth_07b8b843.docx",
    sourceLinks: [{ label: "Joint Services Transcript", href: "https://jst.doded.mil/" }, { label: "CareerOneStop skills matcher", href: "https://www.careeronestop.org/Toolkit/Skills/skills-matcher.aspx" }],
  },
  {
    slug: "civilian-resume",
    title: "Turn Military Experience Into a Civilian Résumé",
    description: "Translate military responsibilities into clear, civilian-facing résumé language without losing the scope of your experience.",
    pathway: "translate",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6E_Turn_Military_Experience_Into_a_Civilian_Resume_0372affe.docx",
    sourceLinks: [{ label: "CareerOneStop résumé samples", href: "https://www.careeronestop.org/Veterans/JobSearch/ResumesAndApplications/resume-samples.aspx" }, { label: "USAJOBS résumé guidance", href: "https://help.usajobs.gov/faq/application/documents/resume/what-to-include" }],
  },
  {
    slug: "building-network",
    title: "Building a Network When You Don’t Have One",
    description: "Start practical professional connections, mentorship, and civilian opportunities without pretending to be someone else.",
    pathway: "translate",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6F_Building_a_Network_When_You_Dont_Have_One_3151b0ed.docx",
    sourceLinks: [{ label: "American Corporate Partners", href: "https://www.acp-usa.org/" }, { label: "Hire Heroes USA", href: "https://www.hireheroesusa.org/" }],
  },
  {
    slug: "referrals",
    title: "How Referrals Really Work",
    description: "Understand how introductions, follow-up, and trust can support a job search without creating a guarantee of employment.",
    pathway: "translate",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6G_How_Referrals_Really_Work_fe1d12e3.docx",
    sourceLinks: [{ label: "Hiring Our Heroes career services", href: "https://www.hiringourheroes.org/career-services/" }, { label: "American Corporate Partners", href: "https://www.acp-usa.org/" }],
  },
  {
    slug: "linkedin-identity",
    title: "LinkedIn and Your Civilian Professional Identity",
    description: "Build a professional profile that communicates current strengths, goals, and civilian experience in your own words.",
    pathway: "translate",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6H_LinkedIn_and_Your_Civilian_Professional_Identity_6ee65592.docx",
    sourceLinks: [{ label: "LinkedIn profile help", href: "https://www.linkedin.com/help/linkedin/answer/a518653" }],
  },
  {
    slug: "talking-to-civilians",
    title: "Talking to Civilians About Your Military Service",
    description: "Practice explaining military experience clearly in conversations, interviews, and professional settings.",
    pathway: "translate",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6I_Talking_to_Civilians_About_Your_Military_Service(1)_9ca67924.docx",
    sourceLinks: [{ label: "CareerOneStop: translating military terms", href: "https://www.careeronestop.org/Veterans/JobSearch/ResumesAndApplications/translating-military-terms.aspx" }, { label: "CareerOneStop interviews", href: "https://www.careeronestop.org/Veterans/JobSearch/Interviews/" }],
  },
  {
    slug: "fitting-in",
    title: "I Don’t Feel Like I Fit In Here",
    description: "Consider connection, workplace culture, and when to reach out for veteran community or crisis support.",
    pathway: "work",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6L_I_Dont_Feel_Like_I_Fit_In_Here_22e0d73f.docx",
    sourceLinks: [{ label: "Team RWB", href: "https://teamrwb.org/" }, { label: "Veterans Crisis Line", href: "https://www.veteranscrisisline.net/" }],
  },
  {
    slug: "interviewing",
    title: "Interviewing in the Civilian World",
    description: "Prepare to communicate experience, ask useful questions, and assess a role without treating an interview as a military board.",
    pathway: "work",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6N_Interviewing_in_the_Civilian_World_fb4f820e.docx",
    sourceLinks: [{ label: "CareerOneStop interview guidance", href: "https://www.careeronestop.org/JobSearch/Interview/interview.aspx" }, { label: "Hiring Our Heroes career services", href: "https://www.hiringourheroes.org/career-services/" }],
  },
  {
    slug: "pay-benefits-offers",
    title: "Understanding Civilian Pay, Benefits and Job Offers",
    description: "Compare compensation, benefits, schedules, and work conditions thoughtfully before deciding what fits your household.",
    pathway: "work",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6O_Understanding_Civilian_Pay_Benefits_and_Job_Offers_e868eb70.docx",
    sourceLinks: [{ label: "BLS Occupational Outlook Handbook", href: "https://www.bls.gov/ooh/" }, { label: "CareerOneStop salary finder", href: "https://www.careeronestop.org/Toolkit/Wages/find-salary.aspx" }],
  },
  {
    slug: "first-job-fit",
    title: "My First Civilian Job Is Wrong for Me",
    description: "Recognize when a role may not fit and plan a measured next step rather than assuming you have failed the transition.",
    pathway: "work",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6P_My_First_Civilian_Job_Is_Wrong_for_Me_8cdce4db.docx",
    sourceLinks: [{ label: "CareerOneStop", href: "https://www.careeronestop.org/" }, { label: "Job Accommodation Network", href: "https://askjan.org/" }],
  },
  {
    slug: "disability-work-accommodations",
    title: "Disability, Work and Reasonable Accommodations",
    description: "Understand general workplace accommodation resources for veterans with disabilities and questions to take to an employer or qualified adviser.",
    pathway: "work",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6Q_Disability_Work_and_Reasonable_Accommodations_2b0c147d.docx",
    sourceLinks: [{ label: "EEOC: disability rights guide for veterans", href: "https://www.eeoc.gov/laws/guidance/understanding-your-employment-rights-under-americans-disabilities-act-guide-veterans" }, { label: "Job Accommodation Network", href: "https://askjan.org/" }],
  },
  {
    slug: "alert-at-work",
    title: "Always on Alert at Work",
    description: "Explore how workplace environment, noise, positioning, and support needs can affect focus and comfort without self-diagnosing.",
    pathway: "work",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6R_Always_on_Alert_at_Work_1a493e70.docx",
    sourceLinks: [{ label: "Job Accommodation Network", href: "https://askjan.org/" }, { label: "Veterans Crisis Line", href: "https://www.veteranscrisisline.net/" }],
  },
  {
    slug: "federal-employment",
    title: "Federal Employment for Veterans",
    description: "Explore documented federal hiring pathways and application preparation resources for veterans.",
    pathway: "training",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6S_Federal_Employment_for_Veterans_de6865e9.docx",
    sourceLinks: [{ label: "USAJOBS Veterans hiring path", href: "https://www.usajobs.gov/HiringPath/Veterans" }, { label: "OPM Feds Hire Vets", href: "https://www.opm.gov/fedshirevets/" }],
  },
  {
    slug: "college-training-trades",
    title: "College, Training, Apprenticeships or Skilled Trades?",
    description: "Compare education and training routes using documented planning tools before committing benefits or tuition dollars.",
    pathway: "training",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6T_College_Training_Apprenticeships_or_Skilled_Trades_0ad82b07.docx",
    sourceLinks: [{ label: "VA GI Bill Comparison Tool", href: "https://www.va.gov/education/gi-bill-comparison-tool/" }, { label: "Apprenticeship.gov", href: "https://www.apprenticeship.gov/" }],
  },
  {
    slug: "veteran-entrepreneurship",
    title: "Working for Yourself: Veteran Entrepreneurship",
    description: "Consider entrepreneurship, local counseling, and business-planning resources as one possible next chapter.",
    pathway: "training",
    downloadUrl: "/manus-storage/Ability_Village_Veterans_Guide_6U_Working_for_Yourself_Veteran_Entrepreneurship_3030287d.docx",
    sourceLinks: [{ label: "SBA Boots to Business", href: "https://www.sba.gov/counseling/boots-to-business/" }, { label: "SBA resource partners", href: "https://www.sba.gov/counseling/local-assistance/resource-partners/" }],
  },
];
