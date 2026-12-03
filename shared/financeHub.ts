export const FINANCE_HUB = {
  rootPath: "/finance",
  name: "Finance Hub",
  seoTitle:
    "Financial Education, Budgeting & Family Money Support | Ability Village",
  description:
    "Practical financial education for disabled people, families and caregivers. Make a private monthly plan, prepare questions and explore clearly labeled learning sessions and official resources.",
  tagline: "One month. One conversation. A clearer next step.",
  accentColor: "#614127",
  shareImage: "/manus-storage/ability-village-link-preview_aa85d366.jpg",
  badge: "/manus-storage/public/finance-badge_b2f2edf1.webp",
  badgeAlt:
    "Ability Village Finance Hub badge with household budgeting artwork.",
  lead: "Gabe Self",
  reviewedAt: "2026-12-03",
  reviewLabel: "December 3, 2026",
} as const;

export const FINANCE_STARTING_POINTS = [
  {
    title: "See one month clearly",
    description:
      "Put expected money, bills and care-related costs in one place. Start with estimates; you do not need every answer today.",
    href: "/finance#monthly-planner",
    action: "Build a private monthly plan",
  },
  {
    title: "Learn with your family",
    description:
      "Choose a question about budgeting, debt or future planning. Explore the provider-described education sessions and confirm what works for you.",
    href: "/finance#education-sessions",
    action: "Explore education sessions",
  },
  {
    title: "Find benefits information",
    description:
      "For disability benefits, grants, ABLE accounts or trusts, use our separate Funding & Benefits Hub. Confirm program rules with the agency where you live.",
    href: "/funding",
    action: "Visit Funding & Benefits",
  },
] as const;

export const FINANCE_TOPICS = [
  {
    title: "Everyday budgeting",
    description:
      "Income timing, bill due dates and a manageable routine for reviewing the month.",
  },
  {
    title: "Debt & medical bills",
    description:
      "Understanding balances, repayment options and questions to ask a creditor or care provider.",
  },
  {
    title: "Savings & unexpected costs",
    description:
      "Preparing for repairs, transport, equipment and other costs without assuming a one-size-fits-all savings target.",
  },
  {
    title: "Disability & caregiving costs",
    description:
      "Making access needs and care costs visible, and preparing for changes in work or support.",
  },
  {
    title: "Retirement & job transitions",
    description:
      "Comparing account options, fees, risks and timing; asking for qualified tax review before changing an account.",
  },
  {
    title: "Legacy & a child’s future",
    description:
      "Preparing questions about education savings, wills, trusts and continuity of care. Legal documents need qualified local advice.",
  },
] as const;

export const FINANCE_PROVIDERS = [
  {
    id: "gabe",
    name: "Gabe Self",
    role: "Finance Hub lead",
    sessionTitle: "Fresh Perspective",
    duration: "45 minutes",
    calendar: "https://calendly.com/gabeself-gfi/45min",
    businessCard: "https://digitalbusinesscards.ai/gabe-self",
    description:
      "Gabe’s calendar lists a general conversation about family financial topics. His public card describes complimentary financial education.",
    note: "Confirm the topics, access arrangements and any follow-up costs directly with Gabe.",
  },
  {
    id: "sarah",
    name: "Sarah Castillo",
    role: "Education contact · Money Ministry",
    sessionTitle: "Wealth Accumulation Education",
    duration: "1 hour",
    calendar:
      "https://calendly.com/sarahcastillo-gfi/wealth-accumulation-education",
    businessCard: "https://digitalbusinesscards.ai/sarah-castillo",
    description:
      "Sarah’s public card describes complimentary financial education. Her calendar lists a one-hour education session with conferencing details after confirmation.",
    note: "The calendar limits rescheduling to once. Confirm current terms and flexibility for caregiving before choosing a time.",
  },
] as const;

export const FINANCE_IN_PERSON_EMAIL =
  "mailto:gabeself.moneyministry@gmail.com?subject=In%20person%20financial%20education%20request";

export const FINANCE_RESOURCES = [
  {
    id: "cfpb",
    publisher: "Consumer Financial Protection Bureau",
    title: "Your Money, Your Goals toolkit",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    scope: "United States · Public, no-cost educational downloads",
    description:
      "Tools for tracking income and bills, making a cash-flow budget, talking about debt and reviewing credit. Choose the worksheet that fits your question.",
    note: "The full toolkit is labeled updated June 2020; the webpage was updated April 2026. Worksheets may contain dated rules. Confirm current benefits, tax and legal details with the responsible agency.",
  },
  {
    id: "finra",
    publisher: "FINRA",
    title: "Check Registration: Sellers and Investments",
    url: "https://www.finra.org/investors/protect-your-money/check-registration",
    scope: "United States · Public, no-cost investor guidance",
    description:
      "Learn which questions to ask about a professional’s role and registration. Follow the guidance to BrokerCheck, investment adviser records and state regulators when relevant.",
    note: "A financial-professional title is not proof of a particular license. Securities registration checks do not replace checking an insurance license with the relevant state regulator.",
  },
  {
    id: "naic",
    publisher: "National Association of Insurance Commissioners",
    title: "Find your state insurance department",
    url: "https://content.naic.org/state-insurance-departments",
    scope: "U.S. states and jurisdictions · Public, no-cost directory",
    description:
      "Find insurance department contacts and links to insurance-agent searches for your state or jurisdiction. Ask the regulator about the license and product involved.",
    note: "This directory is a route to independent checks, not a verification of the education contacts listed here. It does not establish authorization outside the United States.",
  },
] as const;

export const FINANCE_CURRENCIES = [
  "USD",
  "CAD",
  "GBP",
  "EUR",
  "AUD",
  "NZD",
] as const;
export type FinanceCurrency = (typeof FINANCE_CURRENCIES)[number];

export const FINANCE_PLANNER_FIELDS = [
  {
    id: "inflow",
    label: "Expected money in",
    detailLabel: "Expected money and arrival dates",
    hint: "For example: pay or benefits expected this month and when they arrive. Do not include account numbers.",
  },
  {
    id: "fixed",
    label: "Fixed bills",
    detailLabel: "Fixed bills and due dates",
    hint: "For example: rent, utilities or regular payments. List amounts and due dates if useful.",
  },
  {
    id: "flexible",
    label: "Flexible expenses",
    detailLabel: "Flexible expenses and estimates",
    hint: "For example: food, household supplies or travel. Use an estimate that fits your month.",
  },
  {
    id: "care",
    label: "Disability, accessibility or caregiving costs",
    detailLabel: "Disability, accessibility or caregiving cost notes",
    hint: "For example: support, equipment or accessible transport. No diagnosis or medical details are needed.",
  },
  {
    id: "occasional",
    label: "Occasional costs",
    detailLabel: "Occasional costs coming up",
    hint: "For example: a repair, an annual bill or a school expense. Avoid counting a cost twice.",
  },
] as const;
export type FinancePlannerField = (typeof FINANCE_PLANNER_FIELDS)[number]["id"];
export type FinancePlannerAmounts = Record<FinancePlannerField, string>;
export type FinancePlannerNotes = Record<FinancePlannerField, string>;
export type FinancePlanner = {
  month: string;
  currency: FinanceCurrency;
  amounts: FinancePlannerAmounts;
  notes: FinancePlannerNotes;
  nextStep: string;
  contact: string;
};

export function createFinancePlanner(): FinancePlanner {
  return {
    month: "",
    currency: "USD",
    amounts: { inflow: "", fixed: "", flexible: "", care: "", occasional: "" },
    notes: { inflow: "", fixed: "", flexible: "", care: "", occasional: "" },
    nextStep: "",
    contact: "",
  };
}

/** Blank optional amounts count as zero; malformed inputs never become partial numbers. */
export function parseFinanceAmount(raw: string): {
  cents: number | null;
  error: string | null;
} {
  const value = raw.trim();
  if (!value) return { cents: 0, error: null };
  if (!/^\d+(?:\.\d{1,2})?$/.test(value)) {
    return {
      cents: null,
      error:
        "Use a non-negative amount such as 1250.00, without commas or currency symbols (up to 2 decimal places).",
    };
  }
  const [whole, fraction = ""] = value.split(".");
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents) || cents > 99_999_999_999) {
    return {
      cents: null,
      error: "Use an amount no greater than 999999999.99.",
    };
  }
  return { cents, error: null };
}

export function calculateFinancePlan(amounts: FinancePlannerAmounts) {
  const parsed = Object.fromEntries(
    FINANCE_PLANNER_FIELDS.map(field => [
      field.id,
      parseFinanceAmount(amounts[field.id]),
    ])
  ) as Record<FinancePlannerField, ReturnType<typeof parseFinanceAmount>>;
  const errors = Object.fromEntries(
    FINANCE_PLANNER_FIELDS.filter(field => parsed[field.id].error).map(
      field => [field.id, parsed[field.id].error]
    )
  ) as Partial<Record<FinancePlannerField, string>>;
  const blankCount = FINANCE_PLANNER_FIELDS.filter(
    field => !amounts[field.id].trim()
  ).length;
  if (Object.keys(errors).length) {
    return {
      errors,
      blankCount,
      inflowCents: null,
      outflowCents: null,
      differenceCents: null,
    };
  }
  const inflowCents = parsed.inflow.cents!;
  const outflowCents =
    parsed.fixed.cents! +
    parsed.flexible.cents! +
    parsed.care.cents! +
    parsed.occasional.cents!;
  return {
    errors,
    blankCount,
    inflowCents,
    outflowCents,
    differenceCents: inflowCents - outflowCents,
  };
}

/** Uses the selected currency label only; no exchange rates or country-specific rules. */
export function formatFinanceAmount(
  cents: number | null,
  currency: FinanceCurrency
) {
  if (cents === null) return "Not calculated";
  return `${currency} ${(cents / 100).toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function financePlannerText(plan: FinancePlanner) {
  const totals = calculateFinancePlan(plan.amounts);
  const lines = [
    "Ability Village · Finance Hub · Monthly expense planner",
    `Month: ${plan.month || "Not entered"}`,
    `Currency: ${plan.currency} (no currency conversion or country rules applied)`,
    "",
  ];
  for (const field of FINANCE_PLANNER_FIELDS) {
    const parsed = parseFinanceAmount(plan.amounts[field.id]);
    lines.push(
      `${field.label}: ${parsed.error ? "Invalid amount — correct before calculating" : plan.amounts[field.id].trim() ? formatFinanceAmount(parsed.cents, plan.currency) : "Not entered (counted as 0)"}`,
      `${field.detailLabel}: ${plan.notes[field.id] || "Not entered"}`,
      ""
    );
  }
  lines.push(
    `Estimated money in: ${formatFinanceAmount(totals.inflowCents, plan.currency)}`,
    `Estimated money out: ${formatFinanceAmount(totals.outflowCents, plan.currency)}`,
    `Difference (in minus out): ${formatFinanceAmount(totals.differenceCents, plan.currency)}`,
    `Blank optional amount fields: ${totals.blankCount} (counted as 0)`,
    "Notes do not change totals. Totals do not account for payment timing or benefits eligibility.",
    "",
    `One thing to check this week: ${plan.nextStep || "Not entered"}`,
    `Person or organization to contact: ${plan.contact || "Not entered"}`,
    "",
    "Keep this copy private. It is general education, not financial, tax, legal or benefits advice.",
    "Planner entries are not submitted to Ability Village or education providers. Copies on your device or clipboard remain until you remove them.",
    "Do not include account numbers, bank details, Social Security numbers, passwords or other sensitive information."
  );
  return `${lines.join("\n")}\n`;
}
