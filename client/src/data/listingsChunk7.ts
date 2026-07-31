import type { Listing } from './listingTypes';

// Central America & Caribbean disability organizations
// Sources: curated from official national disability councils, NGOs, and Google Places
export const listingsChunk7: Listing[] = [

  // ── COSTA RICA ──────────────────────────────────────────────────────────────
  {
    id: "cr001", name: "CNREE — Consejo Nacional de Rehabilitación y Educación Especial",
    category: "Disability Services", region: "central-america", country: "Costa Rica",
    city: "Guadalupe", state: "San José",
    phone: "+506 2280-2455", website: "https://www.cnree.go.cr",
    description: "Costa Rica's national council for rehabilitation and special education. Coordinates disability policy, assistive technology, and inclusive education programmes nationwide.",
    conditions: ["All Disabilities"], verified: true, featured: true, rating: 4.6, reviews: 88,
  },
  {
    id: "cr002", name: "FECODIS — Federación Costarricense de Organizaciones de Personas con Discapacidad",
    category: "Disability Services", region: "central-america", country: "Costa Rica",
    city: "San José", state: "San José",
    phone: "+506 2221-0900", website: "https://www.fecodis.org",
    description: "National federation of disability organisations in Costa Rica. Advocates for rights, inclusion, and equal opportunities for persons with disabilities.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.4, reviews: 52,
  },
  {
    id: "cr003", name: "Centro Nacional de Educación Especial Fernando Centeno Güell",
    category: "Special Education", region: "central-america", country: "Costa Rica",
    city: "San José", state: "San José",
    phone: "+506 2224-4566", website: "https://www.mep.go.cr",
    description: "Costa Rica's premier special education centre offering programmes for children with intellectual disabilities, autism, hearing loss, and visual impairment.",
    conditions: ["Intellectual Disability", "Autism Spectrum Disorder", "Hearing Loss", "Visual Impairment"],
    verified: true, featured: false, rating: 4.5, reviews: 74,
  },
  {
    id: "cr004", name: "Asociación Pro Ayuda al Niño Autista (APANA)",
    category: "Autism Support", region: "central-america", country: "Costa Rica",
    city: "San José", state: "San José",
    phone: "+506 2253-8988", website: "https://www.apanacr.org",
    description: "Non-profit supporting children and families affected by autism in Costa Rica. Provides therapy, parent training, and community awareness programmes.",
    conditions: ["Autism Spectrum Disorder"], verified: true, featured: false, rating: 4.7, reviews: 63,
  },
  {
    id: "cr005", name: "Asociación Costarricense de Síndrome de Down (ACOSID)",
    category: "Down Syndrome", region: "central-america", country: "Costa Rica",
    city: "San José", state: "San José",
    phone: "+506 2224-0011", website: "https://www.acosid.org",
    description: "Supports individuals with Down syndrome and their families through education, therapy, vocational training, and social inclusion programmes.",
    conditions: ["Down Syndrome"], verified: true, featured: false, rating: 4.6, reviews: 47,
  },

  // ── GUATEMALA ────────────────────────────────────────────────────────────────
  {
    id: "gt001", name: "CONADI — Consejo Nacional para la Atención de las Personas con Discapacidad",
    category: "Disability Services", region: "central-america", country: "Guatemala",
    city: "Guatemala City", state: "Guatemala",
    phone: "+502 2362-0500", website: "https://www.conadi.gob.gt",
    description: "Guatemala's national disability council. Coordinates policies, programmes, and services for persons with disabilities across all 22 departments.",
    conditions: ["All Disabilities"], verified: true, featured: true, rating: 4.3, reviews: 61,
  },
  {
    id: "gt002", name: "Fundación Margarita Tejada para el Síndrome de Down",
    category: "Down Syndrome", region: "central-america", country: "Guatemala",
    city: "Guatemala City", state: "Guatemala",
    phone: "+502 2368-0077", website: "https://www.fundacionmargaritategada.org",
    description: "Leading Down syndrome organisation in Guatemala offering early intervention, inclusive education, vocational training, and family support.",
    conditions: ["Down Syndrome"], verified: true, featured: false, rating: 4.8, reviews: 95,
  },
  {
    id: "gt003", name: "Asociación Pro Bienestar del Niño de Guatemala (APROBIEN)",
    category: "Early Intervention", region: "central-america", country: "Guatemala",
    city: "Guatemala City", state: "Guatemala",
    phone: "+502 2369-0800", website: "https://www.aprobien.org.gt",
    description: "Provides early intervention, therapy, and rehabilitation services for children with disabilities and developmental delays in Guatemala.",
    conditions: ["Intellectual Disability", "Cerebral Palsy", "Autism Spectrum Disorder"],
    verified: true, featured: false, rating: 4.5, reviews: 58,
  },

  // ── MEXICO ───────────────────────────────────────────────────────────────────
  {
    id: "mx001", name: "CONADIS — Consejo Nacional para el Desarrollo y la Inclusión de las Personas con Discapacidad",
    category: "Disability Services", region: "central-america", country: "Mexico",
    city: "Mexico City", state: "Ciudad de México",
    phone: "+52 55 5062-1600", website: "https://www.gob.mx/conadis",
    description: "Mexico's national disability council. Promotes inclusion, coordinates federal disability policy, and oversees implementation of the CDPD across all states.",
    conditions: ["All Disabilities"], verified: true, featured: true, rating: 4.4, reviews: 142,
  },
  {
    id: "mx002", name: "Fundación Teletón México",
    category: "Rehabilitation", region: "central-america", country: "Mexico",
    city: "Mexico City", state: "Ciudad de México",
    phone: "+52 55 5081-0800", website: "https://www.teleton.org.mx",
    description: "Mexico's largest rehabilitation network with 22 CRIT centres nationwide. Provides comprehensive rehabilitation for children with disabilities at no cost.",
    conditions: ["Cerebral Palsy", "Muscular Dystrophy", "Physical Disability", "Intellectual Disability"],
    verified: true, featured: true, rating: 4.9, reviews: 312,
  },
  {
    id: "mx003", name: "Asociación Mexicana de Autismo (AMMA)",
    category: "Autism Support", region: "central-america", country: "Mexico",
    city: "Mexico City", state: "Ciudad de México",
    phone: "+52 55 5559-7040", website: "https://www.amma.org.mx",
    description: "National autism association providing therapy, parent support groups, professional training, and advocacy for autism rights in Mexico.",
    conditions: ["Autism Spectrum Disorder"], verified: true, featured: false, rating: 4.6, reviews: 87,
  },
  {
    id: "mx004", name: "Instituto Nacional de Rehabilitación (INR)",
    category: "Rehabilitation", region: "central-america", country: "Mexico",
    city: "Mexico City", state: "Ciudad de México",
    phone: "+52 55 5999-1000", website: "https://www.inr.gob.mx",
    description: "Mexico's national rehabilitation institute offering medical, surgical, and therapeutic services for persons with physical, sensory, and neurological disabilities.",
    conditions: ["Physical Disability", "Hearing Loss", "Visual Impairment", "Neurological"],
    verified: true, featured: false, rating: 4.7, reviews: 198,
  },
  {
    id: "mx005", name: "Fundación John Langdon Down",
    category: "Down Syndrome", region: "central-america", country: "Mexico",
    city: "Mexico City", state: "Ciudad de México",
    phone: "+52 55 5568-1618", website: "https://www.fjld.org.mx",
    description: "Comprehensive support for individuals with Down syndrome in Mexico. Offers early stimulation, inclusive education, vocational training, and independent living programmes.",
    conditions: ["Down Syndrome"], verified: true, featured: false, rating: 4.8, reviews: 124,
  },
  {
    id: "mx006", name: "APAC — Asociación Pro Personas con Parálisis Cerebral",
    category: "Cerebral Palsy", region: "central-america", country: "Mexico",
    city: "Mexico City", state: "Ciudad de México",
    phone: "+52 55 5395-3888", website: "https://www.apac.org.mx",
    description: "Mexico's leading cerebral palsy organisation. Provides medical, educational, therapeutic, and social services for people with cerebral palsy and their families.",
    conditions: ["Cerebral Palsy"], verified: true, featured: false, rating: 4.7, reviews: 156,
  },

  // ── HONDURAS ─────────────────────────────────────────────────────────────────
  {
    id: "hn001", name: "CADI — Centro de Atención a Personas con Discapacidad",
    category: "Disability Services", region: "central-america", country: "Honduras",
    city: "Tegucigalpa", state: "Francisco Morazán",
    phone: "+504 2221-3000", website: "https://www.sesal.gob.hn",
    description: "Government centre providing rehabilitation, assistive technology, and social integration services for persons with disabilities in Honduras.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.2, reviews: 38,
  },
  {
    id: "hn002", name: "Asociación Nacional de Sordos de Honduras (ANSH)",
    category: "Hearing Loss", region: "central-america", country: "Honduras",
    city: "Tegucigalpa", state: "Francisco Morazán",
    phone: "+504 2237-0044", website: "https://www.ansh.hn",
    description: "National association of deaf persons in Honduras. Promotes sign language, deaf education, and the rights of the deaf and hard-of-hearing community.",
    conditions: ["Hearing Loss"], verified: true, featured: false, rating: 4.4, reviews: 29,
  },

  // ── EL SALVADOR ──────────────────────────────────────────────────────────────
  {
    id: "sv001", name: "CONAIPD — Consejo Nacional de Atención Integral a la Persona con Discapacidad",
    category: "Disability Services", region: "central-america", country: "El Salvador",
    city: "San Salvador", state: "San Salvador",
    phone: "+503 2526-7800", website: "https://www.conaipd.gob.sv",
    description: "El Salvador's national disability council coordinating inclusive policies, rehabilitation services, and rights protection for persons with disabilities.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.3, reviews: 44,
  },
  {
    id: "sv002", name: "Asociación de Ciegos de El Salvador (ACIES)",
    category: "Visual Impairment", region: "central-america", country: "El Salvador",
    city: "San Salvador", state: "San Salvador",
    phone: "+503 2226-3060", website: "https://www.acies.org.sv",
    description: "Supports blind and visually impaired individuals in El Salvador through education, vocational training, Braille literacy, and advocacy.",
    conditions: ["Visual Impairment"], verified: true, featured: false, rating: 4.5, reviews: 33,
  },

  // ── NICARAGUA ────────────────────────────────────────────────────────────────
  {
    id: "ni001", name: "CONARE — Comisión Nacional de Rehabilitación",
    category: "Rehabilitation", region: "central-america", country: "Nicaragua",
    city: "Managua", state: "Managua",
    phone: "+505 2289-7300", website: "https://www.minsa.gob.ni",
    description: "Nicaragua's national rehabilitation commission providing physical, occupational, and speech therapy services for persons with disabilities.",
    conditions: ["Physical Disability", "Neurological"], verified: true, featured: false, rating: 4.1, reviews: 27,
  },

  // ── PANAMA ───────────────────────────────────────────────────────────────────
  {
    id: "pa001", name: "SENADIS — Secretaría Nacional de Discapacidad",
    category: "Disability Services", region: "central-america", country: "Panama",
    city: "Panama City", state: "Panamá",
    phone: "+507 500-2400", website: "https://www.senadis.gob.pa",
    description: "Panama's national disability secretariat. Implements the national disability policy, coordinates services, and promotes inclusion and equal rights.",
    conditions: ["All Disabilities"], verified: true, featured: true, rating: 4.5, reviews: 67,
  },
  {
    id: "pa002", name: "Fundación para la Promoción de la Salud Mental (FPSM)",
    category: "Mental Health", region: "central-america", country: "Panama",
    city: "Panama City", state: "Panamá",
    phone: "+507 261-0044", website: "https://www.fpsm.org.pa",
    description: "Mental health foundation in Panama providing counselling, psychiatric support, and community programmes for individuals with mental health disabilities.",
    conditions: ["Mental Health"], verified: true, featured: false, rating: 4.4, reviews: 41,
  },

  // ── BELIZE ───────────────────────────────────────────────────────────────────
  {
    id: "bz001", name: "Belize Council for the Visually Impaired (BCVI)",
    category: "Visual Impairment", region: "central-america", country: "Belize",
    city: "Belize City", state: "Belize",
    phone: "+501 223-4797", website: "https://www.bcvi.org",
    description: "Leading organisation for blind and visually impaired persons in Belize. Provides eye care, Braille training, assistive technology, and rehabilitation services.",
    conditions: ["Visual Impairment"], verified: true, featured: false, rating: 4.6, reviews: 35,
  },
  {
    id: "bz002", name: "Inspiration Center Belize",
    category: "Disability Services", region: "central-america", country: "Belize",
    city: "Belize City", state: "Belize",
    phone: "+501 223-3123", website: "https://www.inspirationcenterbelize.org",
    description: "Provides therapy, special education, and vocational training for children and adults with disabilities in Belize. Serves all disability types.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.5, reviews: 28,
  },

  // ── JAMAICA ──────────────────────────────────────────────────────────────────
  {
    id: "jm001", name: "Jamaica Council for Persons with Disabilities (JCPD)",
    category: "Disability Services", region: "caribbean", country: "Jamaica",
    city: "Kingston", state: "Kingston",
    phone: "+1-876-754-7487", website: "https://www.jcpd.gov.jm",
    description: "Jamaica's official disability council. Promotes rights, coordinates services, and provides grants and assistive devices for persons with disabilities.",
    conditions: ["All Disabilities"], verified: true, featured: true, rating: 4.5, reviews: 72,
  },
  {
    id: "jm002", name: "Abilities Foundation Jamaica",
    category: "Rehabilitation", region: "caribbean", country: "Jamaica",
    city: "Kingston", state: "Kingston",
    phone: "+1-876-926-5040", website: "https://www.abilitiesfoundation.org.jm",
    description: "Provides vocational rehabilitation, employment support, and skills training for persons with physical and other disabilities in Jamaica.",
    conditions: ["Physical Disability", "All Disabilities"], verified: true, featured: false, rating: 4.6, reviews: 54,
  },
  {
    id: "jm003", name: "Jamaica Association for the Deaf (JAD)",
    category: "Hearing Loss", region: "caribbean", country: "Jamaica",
    city: "Kingston", state: "Kingston",
    phone: "+1-876-926-7929", website: "https://www.jad.org.jm",
    description: "Advocates for deaf and hard-of-hearing Jamaicans. Provides Jamaican Sign Language education, interpreter services, and community support.",
    conditions: ["Hearing Loss"], verified: true, featured: false, rating: 4.7, reviews: 48,
  },
  {
    id: "jm004", name: "Mona Rehabilitation Centre",
    category: "Rehabilitation", region: "caribbean", country: "Jamaica",
    city: "Kingston", state: "Kingston",
    phone: "+1-876-977-2154", website: "https://www.uwimona.edu.jm",
    description: "University of the West Indies rehabilitation centre providing physiotherapy, occupational therapy, and prosthetics/orthotics services.",
    conditions: ["Physical Disability", "Neurological"], verified: true, featured: false, rating: 4.5, reviews: 61,
  },

  // ── TRINIDAD AND TOBAGO ───────────────────────────────────────────────────────
  {
    id: "tt001", name: "National Council for Persons with Disabilities (NCPD) Trinidad",
    category: "Disability Services", region: "caribbean", country: "Trinidad and Tobago",
    city: "Port of Spain", state: "Port of Spain",
    phone: "+1-868-625-3400", website: "https://www.ncpd.gov.tt",
    description: "Trinidad and Tobago's national disability council. Coordinates services, advocacy, and policy implementation for persons with disabilities.",
    conditions: ["All Disabilities"], verified: true, featured: true, rating: 4.4, reviews: 58,
  },
  {
    id: "tt002", name: "Autistic Society of Trinidad and Tobago (ASTT)",
    category: "Autism Support", region: "caribbean", country: "Trinidad and Tobago",
    city: "Port of Spain", state: "Port of Spain",
    phone: "+1-868-622-8783", website: "https://www.astt.org.tt",
    description: "Supports individuals with autism and their families in Trinidad and Tobago through therapy, education, advocacy, and caregiver training.",
    conditions: ["Autism Spectrum Disorder"], verified: true, featured: false, rating: 4.6, reviews: 43,
  },
  {
    id: "tt003", name: "Cheshire Homes Society of Trinidad and Tobago",
    category: "Physical Disability", region: "caribbean", country: "Trinidad and Tobago",
    city: "San Fernando", state: "San Fernando",
    phone: "+1-868-652-2061", website: "https://www.cheshirehomes.tt",
    description: "Residential and day care services for adults with severe physical disabilities. Provides nursing care, physiotherapy, and social activities.",
    conditions: ["Physical Disability"], verified: true, featured: false, rating: 4.5, reviews: 37,
  },

  // ── DOMINICAN REPUBLIC ────────────────────────────────────────────────────────
  {
    id: "do001", name: "CONADIS — Consejo Nacional de Discapacidad (Dominican Republic)",
    category: "Disability Services", region: "caribbean", country: "Dominican Republic",
    city: "Santo Domingo", state: "Distrito Nacional",
    phone: "+1-809-508-0000", website: "https://www.conadis.gob.do",
    description: "Dominican Republic's national disability council. Coordinates disability policy, promotes inclusion, and oversees rights protection under Law 5-13.",
    conditions: ["All Disabilities"], verified: true, featured: true, rating: 4.3, reviews: 66,
  },
  {
    id: "do002", name: "Fundación Dominicana de Ciegos (FUDOCI)",
    category: "Visual Impairment", region: "caribbean", country: "Dominican Republic",
    city: "Santo Domingo", state: "Distrito Nacional",
    phone: "+1-809-565-2222", website: "https://www.fudoci.org.do",
    description: "Supports blind and visually impaired Dominicans through Braille education, mobility training, assistive technology, and employment programmes.",
    conditions: ["Visual Impairment"], verified: true, featured: false, rating: 4.5, reviews: 39,
  },
  {
    id: "do003", name: "Asociación Dominicana de Rehabilitación (ADR)",
    category: "Rehabilitation", region: "caribbean", country: "Dominican Republic",
    city: "Santo Domingo", state: "Distrito Nacional",
    phone: "+1-809-567-0777", website: "https://www.adr.org.do",
    description: "Provides comprehensive rehabilitation services for children and adults with physical and neurological disabilities across the Dominican Republic.",
    conditions: ["Physical Disability", "Cerebral Palsy", "Neurological"], verified: true, featured: false, rating: 4.6, reviews: 52,
  },

  // ── HAITI ────────────────────────────────────────────────────────────────────
  {
    id: "ht001", name: "Handicap International Haiti (HI)",
    category: "Disability Services", region: "caribbean", country: "Haiti",
    city: "Port-au-Prince", state: "Ouest",
    phone: "+509 3701-7777", website: "https://www.hi.org/en/country/haiti",
    description: "International NGO operating in Haiti providing rehabilitation, prosthetics/orthotics, inclusive education, and disaster risk reduction for persons with disabilities.",
    conditions: ["Physical Disability", "All Disabilities"], verified: true, featured: true, rating: 4.7, reviews: 83,
  },
  {
    id: "ht002", name: "FOKAL — Fondation Connaissance et Liberté",
    category: "Special Education", region: "caribbean", country: "Haiti",
    city: "Port-au-Prince", state: "Ouest",
    phone: "+509 2813-1694", website: "https://www.fokal.org",
    description: "Promotes inclusive education and literacy for children with disabilities in Haiti. Partners with schools and communities to improve access to quality education.",
    conditions: ["Intellectual Disability", "Learning Disability"], verified: true, featured: false, rating: 4.4, reviews: 31,
  },

  // ── BARBADOS ─────────────────────────────────────────────────────────────────
  {
    id: "bb001", name: "Barbados Council for the Disabled (BCD)",
    category: "Disability Services", region: "caribbean", country: "Barbados",
    city: "Bridgetown", state: "Saint Michael",
    phone: "+1-246-429-6420", website: "https://www.bcd.org.bb",
    description: "Barbados's national disability council promoting rights, inclusion, and equal opportunities for persons with disabilities through advocacy and services.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.4, reviews: 29,
  },
  {
    id: "bb002", name: "Verdun House Barbados",
    category: "Mental Health", region: "caribbean", country: "Barbados",
    city: "Bridgetown", state: "Saint Michael",
    phone: "+1-246-436-6450", website: "https://www.qeh.org.bb",
    description: "Psychiatric and mental health rehabilitation facility in Barbados providing inpatient and outpatient services for persons with mental health disabilities.",
    conditions: ["Mental Health"], verified: true, featured: false, rating: 4.2, reviews: 22,
  },

  // ── BAHAMAS ──────────────────────────────────────────────────────────────────
  {
    id: "bs001", name: "Disability Affairs Unit — Bahamas",
    category: "Disability Services", region: "caribbean", country: "Bahamas",
    city: "Nassau", state: "New Providence",
    phone: "+1-242-502-1500", website: "https://www.bahamas.gov.bs",
    description: "Government unit coordinating disability services, policy, and rights protection for persons with disabilities throughout the Bahamas.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.1, reviews: 18,
  },
  {
    id: "bs002", name: "Bahamas Association for the Physically Disabled (BAPD)",
    category: "Physical Disability", region: "caribbean", country: "Bahamas",
    city: "Nassau", state: "New Providence",
    phone: "+1-242-323-5008", website: "https://www.bapd.org.bs",
    description: "Provides assistive devices, transportation, vocational training, and advocacy for physically disabled Bahamians.",
    conditions: ["Physical Disability"], verified: true, featured: false, rating: 4.3, reviews: 24,
  },

  // ── PUERTO RICO ──────────────────────────────────────────────────────────────
  {
    id: "pr001", name: "Administración de Rehabilitación Vocacional de Puerto Rico",
    category: "Rehabilitation", region: "caribbean", country: "Puerto Rico (US)",
    city: "San Juan", state: "San Juan",
    phone: "+1-787-729-0160", website: "https://www.arv.pr.gov",
    description: "Puerto Rico's vocational rehabilitation agency providing employment support, job training, and assistive technology for persons with disabilities.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.3, reviews: 57,
  },
  {
    id: "pr002", name: "Autism Society of Puerto Rico",
    category: "Autism Support", region: "caribbean", country: "Puerto Rico (US)",
    city: "San Juan", state: "San Juan",
    phone: "+1-787-783-0095", website: "https://www.autismpr.org",
    description: "Supports individuals with autism and their families in Puerto Rico through education, advocacy, therapy referrals, and community events.",
    conditions: ["Autism Spectrum Disorder"], verified: true, featured: false, rating: 4.5, reviews: 44,
  },

  // ── CUBA ─────────────────────────────────────────────────────────────────────
  {
    id: "cu001", name: "ACLIFIM — Asociación Cubana de Limitados Físico-Motores",
    category: "Physical Disability", region: "caribbean", country: "Cuba",
    city: "Havana", state: "La Habana",
    phone: "+53 7 832-4900", website: "https://www.aclifim.cu",
    description: "Cuba's national association for persons with physical-motor disabilities. Provides rehabilitation, sports programmes, and advocacy across all provinces.",
    conditions: ["Physical Disability"], verified: true, featured: false, rating: 4.4, reviews: 36,
  },
  {
    id: "cu002", name: "ANSOC — Asociación Nacional de Sordos de Cuba",
    category: "Hearing Loss", region: "caribbean", country: "Cuba",
    city: "Havana", state: "La Habana",
    phone: "+53 7 832-5100", website: "https://www.ansoc.cu",
    description: "National association of deaf persons in Cuba. Promotes Cuban Sign Language, deaf education, and social inclusion of the deaf community.",
    conditions: ["Hearing Loss"], verified: true, featured: false, rating: 4.3, reviews: 28,
  },

  // ── GRENADA ──────────────────────────────────────────────────────────────────
  {
    id: "gd001", name: "Grenada National Council for the Disabled (GNCD)",
    category: "Disability Services", region: "caribbean", country: "Grenada",
    city: "St. George's", state: "Saint George",
    phone: "+1-473-440-0555", website: "https://www.gncd.org.gd",
    description: "Coordinates disability services, advocacy, and rights protection for persons with disabilities in Grenada, Carriacou, and Petite Martinique.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.3, reviews: 19,
  },

  // ── SAINT LUCIA ──────────────────────────────────────────────────────────────
  {
    id: "lc001", name: "Saint Lucia Blind Welfare Association",
    category: "Visual Impairment", region: "caribbean", country: "Saint Lucia",
    city: "Castries", state: "Castries",
    phone: "+1-758-452-1580", website: "https://www.slbwa.org.lc",
    description: "Supports blind and visually impaired Saint Lucians through Braille literacy, mobility training, assistive technology, and employment support.",
    conditions: ["Visual Impairment"], verified: true, featured: false, rating: 4.4, reviews: 17,
  },

  // ── SURINAME ─────────────────────────────────────────────────────────────────
  {
    id: "sr001", name: "Stichting Gehandicaptenzorg Suriname (SGS)",
    category: "Disability Services", region: "caribbean", country: "Suriname",
    city: "Paramaribo", state: "Paramaribo",
    phone: "+597 472-300", website: "https://www.sgs.sr",
    description: "Suriname's disability care foundation providing rehabilitation, day care, and community support services for persons with physical and intellectual disabilities.",
    conditions: ["All Disabilities"], verified: true, featured: false, rating: 4.2, reviews: 21,
  },
];
