export type CanadaRegionalResource = {
  code: string;
  name: string;
  benefitsTitle: string;
  benefitsUrl: string;
  serviceTitle: string;
  serviceUrl: string;
};

/**
 * Official government and health-authority navigation links, researched for
 * the public Canada benefits pathway and the admin review-only source queue.
 * These are resource links only; they are not public provider listings.
 */
export const CANADA_REGIONAL_RESOURCES: CanadaRegionalResource[] = [
  { code: "AB", name: "Alberta", benefitsTitle: "Financial assistance for people with disabilities", benefitsUrl: "https://www.alberta.ca/financial-assistance-for-people-with-disabilities", serviceTitle: "Alberta Supports", serviceUrl: "https://www.alberta.ca/alberta-supports" },
  { code: "BC", name: "British Columbia", benefitsTitle: "Disability assistance", benefitsUrl: "https://www2.gov.bc.ca/gov/content/family-social-supports/services-for-people-with-disabilities/disability-assistance", serviceTitle: "Community Living BC", serviceUrl: "https://www.communitylivingbc.ca/" },
  { code: "MB", name: "Manitoba", benefitsTitle: "Manitoba Supports for Persons with Disabilities", benefitsUrl: "https://www.gov.mb.ca/fs/manitobasupports/index.html", serviceTitle: "Information for Manitobans with Disabilities", serviceUrl: "https://www.manitoba.ca/fs/imd/index.html" },
  { code: "NB", name: "New Brunswick", benefitsTitle: "Persons with Disabilities — Social Development", benefitsUrl: "https://www2.gnb.ca/content/gnb/en/departments/social_development/persons_disabilities.html", serviceTitle: "New Brunswick Government Contacts", serviceUrl: "https://www2.gnb.ca/content/gnb/en/contacts.html" },
  { code: "NL", name: "Newfoundland and Labrador", benefitsTitle: "Newfoundland and Labrador Disability Benefit", benefitsUrl: "https://www.gov.nl.ca/sswb/newfoundland-and-labrador-disability-benefit/", serviceTitle: "Services in Your Region", serviceUrl: "https://www.gov.nl.ca/hcs/findhealthservices/in-your-community/" },
  { code: "NS", name: "Nova Scotia", benefitsTitle: "Disability Support Program", benefitsUrl: "https://novascotia.ca/coms/disabilities/index.html", serviceTitle: "Contact Community Services", serviceUrl: "https://novascotia.ca/coms/department/contact/index.html" },
  { code: "NT", name: "Northwest Territories", benefitsTitle: "Income Assistance for Seniors and Persons with Disabilities", benefitsUrl: "https://www.ece.gov.nt.ca/en/services/income-security-programs/income-assistance-seniors-and-persons-disabilities", serviceTitle: "Services for Persons with Disabilities", serviceUrl: "https://www.hss.gov.nt.ca/en/services/services-persons-disabilities" },
  { code: "NU", name: "Nunavut", benefitsTitle: "Income Assistance Program", benefitsUrl: "https://www.gov.nu.ca/en/social-supports/income-assistance-program", serviceTitle: "Income Assistance office list", serviceUrl: "https://www.gov.nu.ca/en/social-supports/income-assistance-office-list" },
  { code: "ON", name: "Ontario", benefitsTitle: "Ontario Disability Support Program", benefitsUrl: "https://www.ontario.ca/page/ontario-disability-support-program", serviceTitle: "People with disabilities", serviceUrl: "https://www.ontario.ca/page/people-disabilities" },
  { code: "PE", name: "Prince Edward Island", benefitsTitle: "Support for People with Disabilities", benefitsUrl: "https://www.princeedwardisland.ca/en/topic/support-for-people-with-disabilities", serviceTitle: "211 PEI", serviceUrl: "https://www.princeedwardisland.ca/en/information/social-development-and-seniors/211-pei" },
  { code: "QC", name: "Quebec", benefitsTitle: "Social Assistance and Social Solidarity", benefitsUrl: "https://www.quebec.ca/en/family-and-support-for-individuals/social-assistance-social-solidarity", serviceTitle: "Local community services centre (CLSC)", serviceUrl: "https://www.quebec.ca/en/health/health-system-and-services/service-organization/clsc" },
  { code: "SK", name: "Saskatchewan", benefitsTitle: "Saskatchewan Assured Income for Disability (SAID)", benefitsUrl: "https://www.saskatchewan.ca/residents/family-and-social-support/people-with-disabilities/income-support-for-people-with-disabilities", serviceTitle: "Facilities & Locations", serviceUrl: "https://www.saskhealthauthority.ca/facilities-locations" },
  { code: "YT", name: "Yukon", benefitsTitle: "Get help with costs if you have a chronic disease or disability", benefitsUrl: "https://yukon.ca/en/health-and-wellness/care-services/get-help-costs-if-you-have-chronic-disease-or-disability", serviceTitle: "Find services if you have a disability", serviceUrl: "https://yukon.ca/en/health-and-wellness/care-services/find-services-if-you-have-disability" },
];

export const CANADA_RESOURCE_BY_CODE = Object.fromEntries(
  CANADA_REGIONAL_RESOURCES.map((resource) => [resource.code, resource]),
) as Record<string, CanadaRegionalResource>;
