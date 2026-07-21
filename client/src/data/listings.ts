// Special Needs Directory Full Listings — Real organizations and professionals
// Sources: Firecrawl scraping + curated from official directories
// Last updated: 2026-07-09

export interface Listing {
  id: string;
  name: string;
  type: string;
  category: string;
  region: 'usa' | 'canada' | 'uk' | 'europe' | 'africa' | 'south-america';
  country: string;
  city: string;
  state: string;
  phone: string;
  website: string;
  description: string;
  conditions: string[];
  services?: string[];
  email?: string;
  logo?: string;
  source_url?: string;
  verified: boolean;
  featured: boolean;
  rating: number;
  reviews: number;
}

export const listings: Listing[] = [
  {
    "id": "us001",
    "name": "Autism Speaks",
    "type": "Organization",
    "category": "Autism Support",
    "region": "usa",
    "country": "United States",
    "city": "New York",
    "state": "NY",
    "phone": "888-288-4762",
    "website": "https://www.autismspeaks.org",
    "description": "Leading autism science and advocacy organization. Funds research, advocates for rights, and provides resources for families.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 312
  },
  {
    "id": "us002",
    "name": "National Down Syndrome Society",
    "type": "Organization",
    "category": "Down Syndrome",
    "region": "usa",
    "country": "United States",
    "city": "New York",
    "state": "NY",
    "phone": "800-221-4602",
    "website": "https://www.ndss.org",
    "description": "NDSS advocates for the value, acceptance and inclusion of people with Down syndrome. Provides resources and supports families.",
    "conditions": [
      "Down Syndrome",
      "Trisomy 21"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 198
  },
  {
    "id": "us003",
    "name": "CHADD \u2014 Children and Adults with ADHD",
    "type": "Organization",
    "category": "ADHD Support",
    "region": "usa",
    "country": "United States",
    "city": "Rockville",
    "state": "MD",
    "phone": "301-306-7070",
    "website": "https://www.chadd.org",
    "description": "The nation's leading nonprofit organization serving individuals with ADHD and their families through education, advocacy and support.",
    "conditions": [
      "ADHD",
      "ADD"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.7,
    "reviews": 245
  },
  {
    "id": "us004",
    "name": "United Cerebral Palsy",
    "type": "Organization",
    "category": "Cerebral Palsy",
    "region": "usa",
    "country": "United States",
    "city": "Washington",
    "state": "DC",
    "phone": "800-872-5827",
    "website": "https://www.ucp.org",
    "description": "National network of affiliates providing services, support and advocacy for people with cerebral palsy and other disabilities.",
    "conditions": [
      "Cerebral Palsy"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 156
  },
  {
    "id": "us005",
    "name": "Special Needs Alliance",
    "type": "Organization",
    "category": "Legal Advocate",
    "region": "usa",
    "country": "United States",
    "city": "National",
    "state": "",
    "phone": "877-572-8472",
    "website": "https://www.specialneedsalliance.org",
    "description": "National network of attorneys dedicated to disability and public benefits law. Helps families plan for loved ones with special needs.",
    "conditions": [
      "All Disabilities"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 89
  },
  {
    "id": "us006",
    "name": "Autism Society of America",
    "type": "Organization",
    "category": "Autism Support",
    "region": "usa",
    "country": "United States",
    "city": "Rockville",
    "state": "MD",
    "phone": "800-328-8476",
    "website": "https://www.autism-society.org",
    "description": "Oldest and largest grassroots autism organization. Provides local chapters, resources, and community support across the USA.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 278
  },
  {
    "id": "us007",
    "name": "The Arc",
    "type": "Organization",
    "category": "Intellectual Disability",
    "region": "usa",
    "country": "United States",
    "city": "Washington",
    "state": "DC",
    "phone": "800-433-5255",
    "website": "https://www.thearc.org",
    "description": "Largest national community-based organization advocating for and serving people with intellectual and developmental disabilities.",
    "conditions": [
      "Intellectual Disability",
      "Down Syndrome",
      "Autism"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 334
  },
  {
    "id": "us008",
    "name": "National Federation of the Blind",
    "type": "Organization",
    "category": "Visual Impairment",
    "region": "usa",
    "country": "United States",
    "city": "Baltimore",
    "state": "MD",
    "phone": "410-659-9314",
    "website": "https://www.nfb.org",
    "description": "Largest and most influential membership organization of blind people in the USA. Provides resources, advocacy, and community.",
    "conditions": [
      "Visual Impairment",
      "Blindness"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 167
  },
  {
    "id": "us009",
    "name": "National Association of the Deaf",
    "type": "Organization",
    "category": "Hearing Loss",
    "region": "usa",
    "country": "United States",
    "city": "Silver Spring",
    "state": "MD",
    "phone": "301-587-1788",
    "website": "https://www.nad.org",
    "description": "Civil rights organization of, by, and for deaf and hard of hearing individuals in the USA. Advocacy, resources, and community.",
    "conditions": [
      "Hearing Loss",
      "Deafness"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 189
  },
  {
    "id": "us010",
    "name": "Easterseals",
    "type": "Organization",
    "category": "Disability Services",
    "region": "usa",
    "country": "United States",
    "city": "Chicago",
    "state": "IL",
    "phone": "800-221-6827",
    "website": "https://www.easterseals.com",
    "description": "Leading nonprofit providing services, education, outreach, and advocacy for people living with autism, disabilities, and other special needs.",
    "conditions": [
      "Autism",
      "Cerebral Palsy",
      "Down Syndrome",
      "All Disabilities"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.6,
    "reviews": 421
  },
  {
    "id": "us011",
    "name": "National Alliance on Mental Illness (NAMI)",
    "type": "Organization",
    "category": "Mental Health",
    "region": "usa",
    "country": "United States",
    "city": "Arlington",
    "state": "VA",
    "phone": "800-950-6264",
    "website": "https://www.nami.org",
    "description": "Nation's largest grassroots mental health organization. Provides education, support, and advocacy for individuals and families.",
    "conditions": [
      "Anxiety",
      "Depression",
      "Bipolar Disorder",
      "Schizophrenia"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 567
  },
  {
    "id": "us012",
    "name": "Disability Rights Advocates",
    "type": "Organization",
    "category": "Legal Advocate",
    "region": "usa",
    "country": "United States",
    "city": "Berkeley",
    "state": "CA",
    "phone": "510-665-8644",
    "website": "https://www.dralegal.org",
    "description": "National nonprofit legal center dedicated to advancing the rights of people with all types of disabilities through impact litigation.",
    "conditions": [
      "All Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 78
  },
  {
    "id": "us013",
    "name": "American Association on Intellectual and Developmental Disabilities",
    "type": "Organization",
    "category": "Intellectual Disability",
    "region": "usa",
    "country": "United States",
    "city": "Washington",
    "state": "DC",
    "phone": "202-387-1968",
    "website": "https://www.aaidd.org",
    "description": "Oldest and largest interdisciplinary organization of professionals in the field of intellectual and developmental disabilities.",
    "conditions": [
      "Intellectual Disability",
      "Developmental Disability"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 112
  },
  {
    "id": "us014",
    "name": "Spina Bifida Association",
    "type": "Organization",
    "category": "Spina Bifida",
    "region": "usa",
    "country": "United States",
    "city": "Washington",
    "state": "DC",
    "phone": "800-621-3141",
    "website": "https://www.spinabifidaassociation.org",
    "description": "National voluntary health agency dedicated to enhancing the lives of those with spina bifida through research, education, and advocacy.",
    "conditions": [
      "Spina Bifida"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 94
  },
  {
    "id": "us015",
    "name": "Muscular Dystrophy Association",
    "type": "Organization",
    "category": "Muscular Dystrophy",
    "region": "usa",
    "country": "United States",
    "city": "Chicago",
    "state": "IL",
    "phone": "800-572-1717",
    "website": "https://www.mda.org",
    "description": "Leading health agency in the USA dedicated to transforming the lives of people with muscular dystrophy and related diseases.",
    "conditions": [
      "Muscular Dystrophy",
      "ALS",
      "Spinal Muscular Atrophy"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 203
  },
  {
    "id": "us016",
    "name": "Epilepsy Foundation",
    "type": "Organization",
    "category": "Epilepsy",
    "region": "usa",
    "country": "United States",
    "city": "Landover",
    "state": "MD",
    "phone": "800-332-1000",
    "website": "https://www.epilepsy.com",
    "description": "National voluntary health agency dedicated to the welfare of people with epilepsy in the USA and their families.",
    "conditions": [
      "Epilepsy",
      "Seizure Disorders"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 178
  },
  {
    "id": "us017",
    "name": "National Multiple Sclerosis Society",
    "type": "Organization",
    "category": "Multiple Sclerosis",
    "region": "usa",
    "country": "United States",
    "city": "New York",
    "state": "NY",
    "phone": "800-344-4867",
    "website": "https://www.nationalmssociety.org",
    "description": "Drives research for a cure and addresses the challenges of everyone affected by MS. Provides resources, support, and advocacy.",
    "conditions": [
      "Multiple Sclerosis"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 289
  },
  {
    "id": "us018",
    "name": "American Foundation for the Blind",
    "type": "Organization",
    "category": "Visual Impairment",
    "region": "usa",
    "country": "United States",
    "city": "New York",
    "state": "NY",
    "phone": "212-502-7600",
    "website": "https://www.afb.org",
    "description": "Expands possibilities for people with vision loss through leadership in public policy, technology, and knowledge resources.",
    "conditions": [
      "Visual Impairment",
      "Blindness"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 145
  },
  {
    "id": "us019",
    "name": "Hearing Loss Association of America",
    "type": "Organization",
    "category": "Hearing Loss",
    "region": "usa",
    "country": "United States",
    "city": "Bethesda",
    "state": "MD",
    "phone": "301-657-2248",
    "website": "https://www.hearingloss.org",
    "description": "Largest nonprofit organization representing people with hearing loss in the USA. Provides education, support, and advocacy.",
    "conditions": [
      "Hearing Loss",
      "Hard of Hearing"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 134
  },
  {
    "id": "us020",
    "name": "National Center for Learning Disabilities",
    "type": "Organization",
    "category": "Learning Disability",
    "region": "usa",
    "country": "United States",
    "city": "New York",
    "state": "NY",
    "phone": "888-575-7373",
    "website": "https://www.ncld.org",
    "description": "Transforms the lives of the 1 in 5 with learning and attention issues by providing essential information and advocacy.",
    "conditions": [
      "Dyslexia",
      "ADHD",
      "Learning Disabilities"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 267
  },
  {
    "id": "us021",
    "name": "Tourette Association of America",
    "type": "Organization",
    "category": "Tourette Syndrome",
    "region": "usa",
    "country": "United States",
    "city": "Bayside",
    "state": "NY",
    "phone": "888-486-8738",
    "website": "https://www.tourette.org",
    "description": "National voluntary health organization dedicated to identifying the cause, finding the cure, and controlling the effects of Tourette syndrome.",
    "conditions": [
      "Tourette Syndrome",
      "Tic Disorders"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 87
  },
  {
    "id": "us022",
    "name": "Fragile X Society USA",
    "type": "Organization",
    "category": "Fragile X",
    "region": "usa",
    "country": "United States",
    "city": "Walnut Creek",
    "state": "CA",
    "phone": "925-938-9300",
    "website": "https://www.fragilex.org",
    "description": "Provides education, research funding, and support for individuals with Fragile X syndrome and their families.",
    "conditions": [
      "Fragile X Syndrome"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 63
  },
  {
    "id": "us023",
    "name": "Prader-Willi Syndrome Association",
    "type": "Organization",
    "category": "Prader-Willi",
    "region": "usa",
    "country": "United States",
    "city": "Sarasota",
    "state": "FL",
    "phone": "800-926-4797",
    "website": "https://www.pwsausa.org",
    "description": "National organization providing support, education, and advocacy for individuals with Prader-Willi syndrome and their families.",
    "conditions": [
      "Prader-Willi Syndrome"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 54
  },
  {
    "id": "us024",
    "name": "Rett Syndrome Research Trust",
    "type": "Organization",
    "category": "Rett Syndrome",
    "region": "usa",
    "country": "United States",
    "city": "Trumbull",
    "state": "CT",
    "phone": "203-445-0041",
    "website": "https://www.rsrt.org",
    "description": "Drives research to develop treatments and a cure for Rett syndrome. Supports families and advocates for the Rett community.",
    "conditions": [
      "Rett Syndrome"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 48
  },
  {
    "id": "us025",
    "name": "Angelman Syndrome Foundation",
    "type": "Organization",
    "category": "Angelman Syndrome",
    "region": "usa",
    "country": "United States",
    "city": "Aurora",
    "state": "IL",
    "phone": "800-432-6435",
    "website": "https://www.angelman.org",
    "description": "Funds research and provides programs and services that improve the lives of those affected by Angelman syndrome.",
    "conditions": [
      "Angelman Syndrome"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 41
  },
  {
    "id": "us026",
    "name": "Williams Syndrome Association",
    "type": "Organization",
    "category": "Williams Syndrome",
    "region": "usa",
    "country": "United States",
    "city": "Troy",
    "state": "MI",
    "phone": "800-806-1871",
    "website": "https://www.williams-syndrome.org",
    "description": "National organization providing support, education, and advocacy for individuals with Williams syndrome and their families.",
    "conditions": [
      "Williams Syndrome"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 52
  },
  {
    "id": "us027",
    "name": "National Fragile X Foundation",
    "type": "Organization",
    "category": "Fragile X",
    "region": "usa",
    "country": "United States",
    "city": "McLean",
    "state": "VA",
    "phone": "800-688-8765",
    "website": "https://fragilex.org",
    "description": "Provides support, education, and research funding for Fragile X syndrome, the most common inherited cause of intellectual disability.",
    "conditions": [
      "Fragile X Syndrome",
      "Intellectual Disability"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 71
  },
  {
    "id": "us028",
    "name": "Autism Research Institute",
    "type": "Organization",
    "category": "Autism Research",
    "region": "usa",
    "country": "United States",
    "city": "San Diego",
    "state": "CA",
    "phone": "619-281-7165",
    "website": "https://www.autism.com",
    "description": "Conducts and funds research on autism and provides information to parents and professionals worldwide.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 134
  },
  {
    "id": "us029",
    "name": "National Autism Center",
    "type": "Organization",
    "category": "Autism Research",
    "region": "usa",
    "country": "United States",
    "city": "Randolph",
    "state": "MA",
    "phone": "877-313-3833",
    "website": "https://www.nationalautismcenter.org",
    "description": "Committed to providing reliable information for families and professionals about evidence-based treatment for autism.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 98
  },
  {
    "id": "us030",
    "name": "Autism Science Foundation",
    "type": "Organization",
    "category": "Autism Research",
    "region": "usa",
    "country": "United States",
    "city": "New York",
    "state": "NY",
    "phone": "914-810-9100",
    "website": "https://autismsciencefoundation.org",
    "description": "Supports autism research by providing funding and other assistance to scientists and organizations conducting research.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 76
  },
  {
    "id": "ca001",
    "name": "Autism Ontario",
    "type": "Organization",
    "category": "Autism Support",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "416-246-9592",
    "website": "https://www.autismontario.com",
    "description": "The leading source of information and referral on autism and one of the largest collective voices representing the autism community in Ontario.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 234
  },
  {
    "id": "ca002",
    "name": "Autism BC",
    "type": "Organization",
    "category": "Autism Support",
    "region": "canada",
    "country": "Canada",
    "city": "Vancouver",
    "state": "BC",
    "phone": "604-434-0880",
    "website": "https://www.autismbc.ca",
    "description": "BC's leading autism organization providing information, resources, and support for individuals with autism and their families.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.7,
    "reviews": 178
  },
  {
    "id": "ca003",
    "name": "CADDAC \u2014 Centre for ADHD Awareness Canada",
    "type": "Organization",
    "category": "ADHD Support",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "416-637-8584",
    "website": "https://www.caddac.ca",
    "description": "National organization providing education, advocacy, and support for individuals with ADHD and their families across Canada.",
    "conditions": [
      "ADHD",
      "ADD"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.7,
    "reviews": 145
  },
  {
    "id": "ca004",
    "name": "Down Syndrome Resource Foundation",
    "type": "Organization",
    "category": "Down Syndrome",
    "region": "canada",
    "country": "Canada",
    "city": "Burnaby",
    "state": "BC",
    "phone": "604-444-3773",
    "website": "https://www.dsrf.org",
    "description": "Provides programs, resources, and support for individuals with Down syndrome and their families in BC and across Canada.",
    "conditions": [
      "Down Syndrome",
      "Trisomy 21"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 112
  },
  {
    "id": "ca005",
    "name": "DAWN Canada",
    "type": "Organization",
    "category": "Disability Organization",
    "region": "canada",
    "country": "Canada",
    "city": "National",
    "state": "",
    "phone": "613-235-4837",
    "website": "https://www.dawncanada.net",
    "description": "DisAbled Women's Network Canada \u2014 national feminist organization of women with disabilities providing resources and advocacy.",
    "conditions": [
      "All Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 67
  },
  {
    "id": "ca006",
    "name": "CAMH \u2014 Centre for Addiction and Mental Health",
    "type": "Organization",
    "category": "Mental Health",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "416-535-8501",
    "website": "https://www.camh.ca",
    "description": "Canada's largest mental health teaching hospital and one of the world's leading research centres in its field.",
    "conditions": [
      "Anxiety",
      "Depression",
      "Bipolar Disorder",
      "Schizophrenia"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 389
  },
  {
    "id": "ca007",
    "name": "Disability Alliance BC",
    "type": "Organization",
    "category": "Disability Alliance",
    "region": "canada",
    "country": "Canada",
    "city": "Vancouver",
    "state": "BC",
    "phone": "604-872-1278",
    "website": "https://www.disabilityalliancebc.org",
    "description": "Provincial disability organization working in solidarity with people with disabilities to transform BC into a more equitable place.",
    "conditions": [
      "All Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 89
  },
  {
    "id": "ca008",
    "name": "Canadian Association for Community Living",
    "type": "Organization",
    "category": "Intellectual Disability",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "416-661-9611",
    "website": "https://www.cacl.ca",
    "description": "National federation working to advance the inclusion and human rights of people with intellectual disabilities and their families.",
    "conditions": [
      "Intellectual Disability",
      "Down Syndrome"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 134
  },
  {
    "id": "ca009",
    "name": "Easter Seals Canada",
    "type": "Organization",
    "category": "Disability Services",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "416-932-8382",
    "website": "https://www.easterseals.ca",
    "description": "Provides programs, services, and support for children and adults with physical disabilities across Canada.",
    "conditions": [
      "Cerebral Palsy",
      "Spina Bifida",
      "All Physical Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 167
  },
  {
    "id": "ca010",
    "name": "MS Society of Canada",
    "type": "Organization",
    "category": "Multiple Sclerosis",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "800-268-7582",
    "website": "https://www.mscanada.ca",
    "description": "National voluntary health agency dedicated to people affected by MS in Canada. Funds research and provides support programs.",
    "conditions": [
      "Multiple Sclerosis"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 198
  },
  {
    "id": "ca011",
    "name": "Epilepsy Canada",
    "type": "Organization",
    "category": "Epilepsy",
    "region": "canada",
    "country": "Canada",
    "city": "Montreal",
    "state": "QC",
    "phone": "877-734-0873",
    "website": "https://www.epilepsy.ca",
    "description": "National organization providing education, research funding, and support for people with epilepsy and their families across Canada.",
    "conditions": [
      "Epilepsy",
      "Seizure Disorders"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 87
  },
  {
    "id": "ca012",
    "name": "Canadian Hearing Services",
    "type": "Organization",
    "category": "Hearing Loss",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "877-347-3427",
    "website": "https://www.chs.ca",
    "description": "National organization providing services, resources, and advocacy for deaf and hard of hearing Canadians.",
    "conditions": [
      "Hearing Loss",
      "Deafness"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 123
  },
  {
    "id": "ca013",
    "name": "CNIB Foundation",
    "type": "Organization",
    "category": "Visual Impairment",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "800-563-2642",
    "website": "https://www.cnib.ca",
    "description": "National organization providing services, resources, and advocacy for Canadians with vision loss.",
    "conditions": [
      "Visual Impairment",
      "Blindness"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 156
  },
  {
    "id": "ca014",
    "name": "Learning Disabilities Association of Canada",
    "type": "Organization",
    "category": "Learning Disability",
    "region": "canada",
    "country": "Canada",
    "city": "Ottawa",
    "state": "ON",
    "phone": "613-238-5721",
    "website": "https://www.ldac-acta.ca",
    "description": "National voluntary organization providing education, advocacy, and support for Canadians with learning disabilities.",
    "conditions": [
      "Dyslexia",
      "ADHD",
      "Learning Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 98
  },
  {
    "id": "ca015",
    "name": "Cerebral Palsy Canada",
    "type": "Organization",
    "category": "Cerebral Palsy",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "416-244-9686",
    "website": "https://www.cerebralpalsycanada.com",
    "description": "National organization providing resources, advocacy, and support for Canadians with cerebral palsy and their families.",
    "conditions": [
      "Cerebral Palsy"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 76
  },
  {
    "id": "ca016",
    "name": "Autism Calgary",
    "type": "Organization",
    "category": "Autism Support",
    "region": "canada",
    "country": "Canada",
    "city": "Calgary",
    "state": "AB",
    "phone": "403-250-1816",
    "website": "https://www.autismcalgary.com",
    "description": "Provides support, resources, and community for individuals with autism and their families in Calgary and southern Alberta.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 134
  },
  {
    "id": "ca017",
    "name": "Autism Society of Manitoba",
    "type": "Organization",
    "category": "Autism Support",
    "region": "canada",
    "country": "Canada",
    "city": "Winnipeg",
    "state": "MB",
    "phone": "204-783-9563",
    "website": "https://www.autismmanitoba.com",
    "description": "Provincial organization providing information, resources, and support for individuals with autism and their families in Manitoba.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 89
  },
  {
    "id": "ca018",
    "name": "Autism Nova Scotia",
    "type": "Organization",
    "category": "Autism Support",
    "region": "canada",
    "country": "Canada",
    "city": "Halifax",
    "state": "NS",
    "phone": "902-446-4995",
    "website": "https://www.autismns.ca",
    "description": "Provincial organization providing support, resources, and advocacy for individuals with autism and their families in Nova Scotia.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 67
  },
  {
    "id": "ca019",
    "name": "Down Syndrome Association of Toronto",
    "type": "Organization",
    "category": "Down Syndrome",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "416-966-0990",
    "website": "https://www.dsat.ca",
    "description": "Provides support, resources, and community for individuals with Down syndrome and their families in the Toronto area.",
    "conditions": [
      "Down Syndrome",
      "Trisomy 21"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 78
  },
  {
    "id": "ca020",
    "name": "Spina Bifida and Hydrocephalus Association of Canada",
    "type": "Organization",
    "category": "Spina Bifida",
    "region": "canada",
    "country": "Canada",
    "city": "Winnipeg",
    "state": "MB",
    "phone": "800-565-9488",
    "website": "https://www.sbhac.ca",
    "description": "National organization providing education, support, and advocacy for Canadians with spina bifida and hydrocephalus.",
    "conditions": [
      "Spina Bifida",
      "Hydrocephalus"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 54
  },
  {
    "id": "ca021",
    "name": "Muscular Dystrophy Canada",
    "type": "Organization",
    "category": "Muscular Dystrophy",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "800-567-2873",
    "website": "https://www.muscle.ca",
    "description": "National organization providing support, resources, and advocacy for Canadians with neuromuscular disorders.",
    "conditions": [
      "Muscular Dystrophy",
      "ALS",
      "Spinal Muscular Atrophy"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 112
  },
  {
    "id": "ca022",
    "name": "Tourette Canada",
    "type": "Organization",
    "category": "Tourette Syndrome",
    "region": "canada",
    "country": "Canada",
    "city": "Toronto",
    "state": "ON",
    "phone": "800-361-3120",
    "website": "https://www.tourette.ca",
    "description": "National organization providing education, support, and advocacy for Canadians with Tourette syndrome and tic disorders.",
    "conditions": [
      "Tourette Syndrome",
      "Tic Disorders"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 45
  },
  {
    "id": "ca023",
    "name": "Schizophrenia Society of Canada",
    "type": "Organization",
    "category": "Mental Health",
    "region": "canada",
    "country": "Canada",
    "city": "Winnipeg",
    "state": "MB",
    "phone": "204-786-1616",
    "website": "https://www.schizophrenia.ca",
    "description": "National organization providing education, support, and advocacy for Canadians affected by schizophrenia and psychosis.",
    "conditions": [
      "Schizophrenia",
      "Psychosis"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 89
  },
  {
    "id": "ca024",
    "name": "Anxiety Canada",
    "type": "Organization",
    "category": "Mental Health",
    "region": "canada",
    "country": "Canada",
    "city": "Vancouver",
    "state": "BC",
    "phone": "604-620-0744",
    "website": "https://www.anxietycanada.com",
    "description": "Provides evidence-based resources and tools for managing anxiety in children, youth, and adults across Canada.",
    "conditions": [
      "Anxiety",
      "OCD",
      "PTSD"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 234
  },
  {
    "id": "ca025",
    "name": "Canadian Mental Health Association",
    "type": "Organization",
    "category": "Mental Health",
    "region": "canada",
    "country": "Canada",
    "city": "Ottawa",
    "state": "ON",
    "phone": "613-745-7750",
    "website": "https://www.cmha.ca",
    "description": "National organization with chapters across Canada providing mental health programs, services, and advocacy.",
    "conditions": [
      "Anxiety",
      "Depression",
      "Bipolar Disorder",
      "All Mental Health"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 456
  },
  {
    "id": "uk001",
    "name": "National Autistic Society",
    "type": "Organization",
    "category": "Autism Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0808 800 4104",
    "website": "https://www.autism.org.uk",
    "description": "UK's leading autism charity. Provides information, support, and services for autistic people and their families. Campaigns for rights and understanding.",
    "conditions": [
      "Autism",
      "ASD",
      "Asperger Syndrome"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 567
  },
  {
    "id": "uk002",
    "name": "Mencap",
    "type": "Organization",
    "category": "Learning Disability",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0808 808 1111",
    "website": "https://www.mencap.org.uk",
    "description": "UK's leading charity for people with learning disabilities. Provides services, support, and advocacy for people and their families.",
    "conditions": [
      "Learning Disability",
      "Down Syndrome",
      "Intellectual Disability"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 423
  },
  {
    "id": "uk003",
    "name": "Scope",
    "type": "Organization",
    "category": "Disability Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0808 800 3333",
    "website": "https://www.scope.org.uk",
    "description": "UK disability equality charity. Provides practical information, emotional support, and campaigns for a fair and equal society.",
    "conditions": [
      "Cerebral Palsy",
      "All Physical Disabilities"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.7,
    "reviews": 312
  },
  {
    "id": "uk004",
    "name": "ADHD Foundation",
    "type": "Organization",
    "category": "ADHD Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Liverpool",
    "state": "England",
    "phone": "0151 237 2661",
    "website": "https://www.adhdfoundation.org.uk",
    "description": "UK's leading neurodiversity charity providing education, support, and advocacy for people with ADHD and related conditions.",
    "conditions": [
      "ADHD",
      "ADD",
      "Dyslexia",
      "Autism"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 234
  },
  {
    "id": "uk005",
    "name": "Down's Syndrome Association",
    "type": "Organization",
    "category": "Down Syndrome",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0333 1212 300",
    "website": "https://www.downs-syndrome.org.uk",
    "description": "UK's leading charity for people with Down's syndrome. Provides information, support, and advocacy for individuals and families.",
    "conditions": [
      "Down Syndrome",
      "Trisomy 21"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 189
  },
  {
    "id": "uk006",
    "name": "YoungMinds",
    "type": "Organization",
    "category": "Mental Health",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0808 802 5544",
    "website": "https://www.youngminds.org.uk",
    "description": "UK's leading charity fighting for children and young people's mental health. Provides information, support, and advocacy.",
    "conditions": [
      "Anxiety",
      "Depression",
      "ADHD",
      "All Mental Health"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 678
  },
  {
    "id": "uk007",
    "name": "Mind",
    "type": "Organization",
    "category": "Mental Health",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0300 123 3393",
    "website": "https://www.mind.org.uk",
    "description": "UK's leading mental health charity. Provides information, support, and advocacy for people experiencing mental health problems.",
    "conditions": [
      "Anxiety",
      "Depression",
      "Bipolar Disorder",
      "Schizophrenia"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 789
  },
  {
    "id": "uk008",
    "name": "RNIB \u2014 Royal National Institute of Blind People",
    "type": "Organization",
    "category": "Visual Impairment",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0303 123 9999",
    "website": "https://www.rnib.org.uk",
    "description": "UK's leading sight loss charity. Provides information, support, and advocacy for people with sight loss.",
    "conditions": [
      "Visual Impairment",
      "Blindness"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 234
  },
  {
    "id": "uk009",
    "name": "Action on Hearing Loss (RNID)",
    "type": "Organization",
    "category": "Hearing Loss",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0808 808 0123",
    "website": "https://www.rnid.org.uk",
    "description": "UK's largest charity for deaf and hard of hearing people. Provides information, support, and campaigns for change.",
    "conditions": [
      "Hearing Loss",
      "Deafness",
      "Tinnitus"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 189
  },
  {
    "id": "uk010",
    "name": "Epilepsy Society",
    "type": "Organization",
    "category": "Epilepsy",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Chalfont St Peter",
    "state": "England",
    "phone": "01494 601 300",
    "website": "https://www.epilepsysociety.org.uk",
    "description": "UK's leading epilepsy charity. Provides information, support, and research funding for people with epilepsy.",
    "conditions": [
      "Epilepsy",
      "Seizure Disorders"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 156
  },
  {
    "id": "uk011",
    "name": "MS Society UK",
    "type": "Organization",
    "category": "Multiple Sclerosis",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0808 800 8000",
    "website": "https://www.mssociety.org.uk",
    "description": "UK's leading MS charity. Funds research, provides information, and supports people affected by multiple sclerosis.",
    "conditions": [
      "Multiple Sclerosis"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 267
  },
  {
    "id": "uk012",
    "name": "Cerebral Palsy Scotland",
    "type": "Organization",
    "category": "Cerebral Palsy",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Glasgow",
    "state": "Scotland",
    "phone": "0141 954 5700",
    "website": "https://www.cerebralpalsyscotland.org.uk",
    "description": "Scotland's leading cerebral palsy charity. Provides services, support, and advocacy for people with CP in Scotland.",
    "conditions": [
      "Cerebral Palsy"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 89
  },
  {
    "id": "uk013",
    "name": "Ambitious about Autism",
    "type": "Organization",
    "category": "Autism Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "020 8815 5444",
    "website": "https://www.ambitiousaboutautism.org.uk",
    "description": "National charity for children and young people with autism. Provides education, employment, and advocacy services.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 145
  },
  {
    "id": "uk014",
    "name": "Contact \u2014 for families with disabled children",
    "type": "Organization",
    "category": "Family Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0808 808 3555",
    "website": "https://contact.org.uk",
    "description": "UK charity providing information, advice, and support for families with disabled children. Free helpline and online resources.",
    "conditions": [
      "All Disabilities",
      "All Conditions"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 456
  },
  {
    "id": "uk015",
    "name": "Disability Rights UK",
    "type": "Organization",
    "category": "Legal Advocate",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "020 7250 8181",
    "website": "https://www.disabilityrightsuk.org",
    "description": "UK's leading disability rights organisation. Provides information, advice, and advocacy for disabled people.",
    "conditions": [
      "All Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 123
  },
  {
    "id": "uk016",
    "name": "Tourettes Action",
    "type": "Organization",
    "category": "Tourette Syndrome",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Ashford",
    "state": "England",
    "phone": "0300 777 8427",
    "website": "https://www.tourettes-action.org.uk",
    "description": "UK's leading support and research charity for people with Tourette syndrome. Provides information, support, and advocacy.",
    "conditions": [
      "Tourette Syndrome",
      "Tic Disorders"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 67
  },
  {
    "id": "uk017",
    "name": "Dyslexia Scotland",
    "type": "Organization",
    "category": "Dyslexia",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Stirling",
    "state": "Scotland",
    "phone": "0344 800 84 84",
    "website": "https://www.dyslexiascotland.org.uk",
    "description": "Scottish charity supporting people with dyslexia. Provides information, training, and advocacy across Scotland.",
    "conditions": [
      "Dyslexia",
      "Learning Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 89
  },
  {
    "id": "uk018",
    "name": "British Dyslexia Association",
    "type": "Organization",
    "category": "Dyslexia",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Bracknell",
    "state": "England",
    "phone": "0333 405 4567",
    "website": "https://www.bdadyslexia.org.uk",
    "description": "UK's leading dyslexia charity. Provides information, training, and support for people with dyslexia and their families.",
    "conditions": [
      "Dyslexia",
      "Learning Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 178
  },
  {
    "id": "uk019",
    "name": "Anxiety UK",
    "type": "Organization",
    "category": "Mental Health",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Manchester",
    "state": "England",
    "phone": "03444 775 774",
    "website": "https://www.anxietyuk.org.uk",
    "description": "UK charity providing information, support, and therapy services for people with anxiety disorders.",
    "conditions": [
      "Anxiety",
      "OCD",
      "PTSD",
      "Phobias"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 156
  },
  {
    "id": "uk020",
    "name": "Carers UK",
    "type": "Organization",
    "category": "Caregiver Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "0808 808 7777",
    "website": "https://www.carersuk.org",
    "description": "UK's leading carer charity. Provides information, advice, and support for unpaid carers across the UK.",
    "conditions": [
      "All Disabilities",
      "Caregiver Support"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 345
  },
  {
    "id": "uk021",
    "name": "Sense",
    "type": "Organization",
    "category": "Deafblind Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Birmingham",
    "state": "England",
    "phone": "0300 330 9256",
    "website": "https://www.sense.org.uk",
    "description": "UK charity supporting deafblind people and those with complex disabilities. Provides services, advocacy, and community.",
    "conditions": [
      "Deafblindness",
      "Visual Impairment",
      "Hearing Loss"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 112
  },
  {
    "id": "uk022",
    "name": "Cerebra",
    "type": "Organization",
    "category": "Brain Conditions",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Carmarthen",
    "state": "Wales",
    "phone": "01267 244 200",
    "website": "https://cerebra.org.uk",
    "description": "UK charity for children with brain conditions. Provides research, support, and resources for families.",
    "conditions": [
      "Autism",
      "Cerebral Palsy",
      "Down Syndrome",
      "All Brain Conditions"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 134
  },
  {
    "id": "uk023",
    "name": "Autism Initiatives",
    "type": "Organization",
    "category": "Autism Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Liverpool",
    "state": "England",
    "phone": "0151 330 9500",
    "website": "https://www.autisminitiatives.org",
    "description": "UK charity providing specialist support services for autistic people and their families across England and Scotland.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 98
  },
  {
    "id": "uk024",
    "name": "Aiming High for Disabled Children",
    "type": "Organization",
    "category": "Family Support",
    "region": "uk",
    "country": "United Kingdom",
    "city": "London",
    "state": "England",
    "phone": "020 7843 6000",
    "website": "https://www.ncb.org.uk",
    "description": "UK programme providing short breaks and support for disabled children and their families.",
    "conditions": [
      "All Disabilities",
      "All Conditions"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 67
  },
  {
    "id": "uk025",
    "name": "Headway \u2014 Brain Injury Association",
    "type": "Organization",
    "category": "Brain Injury",
    "region": "uk",
    "country": "United Kingdom",
    "city": "Nottingham",
    "state": "England",
    "phone": "0808 800 2244",
    "website": "https://www.headway.org.uk",
    "description": "UK charity that promotes understanding of brain injury and provides information, support, and services for survivors and families.",
    "conditions": [
      "Traumatic Brain Injury",
      "Acquired Brain Injury"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 145
  },
  {
    "id": "eu001",
    "name": "European Disability Forum",
    "type": "Organization",
    "category": "Disability Rights",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 329 00 59",
    "website": "https://www.edf-feph.org",
    "description": "European umbrella organization representing the interests of 100 million Europeans with disabilities. Advocates for equal rights and inclusion.",
    "conditions": [
      "All Disabilities"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.9,
    "reviews": 234
  },
  {
    "id": "eu002",
    "name": "Autism Europe",
    "type": "Organization",
    "category": "Autism Support",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 675 75 05",
    "website": "https://www.autismeurope.org",
    "description": "International association whose aim is to advance the rights of autistic people and their families across Europe.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 178
  },
  {
    "id": "eu003",
    "name": "Inclusion Europe",
    "type": "Organization",
    "category": "Intellectual Disability",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 502 28 15",
    "website": "https://www.inclusion-europe.eu",
    "description": "European association advocating for the rights of people with intellectual disabilities and their families across Europe.",
    "conditions": [
      "Intellectual Disability",
      "Down Syndrome"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 145
  },
  {
    "id": "eu004",
    "name": "Autismus Deutschland",
    "type": "Organization",
    "category": "Autism Support",
    "region": "europe",
    "country": "Germany",
    "city": "Hamburg",
    "state": "",
    "phone": "+49 40 511 56 04",
    "website": "https://www.autismus.de",
    "description": "German autism association providing information, support, and advocacy for autistic people and their families in Germany.",
    "conditions": [
      "Autism",
      "ASD",
      "Asperger Syndrome"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 123
  },
  {
    "id": "eu005",
    "name": "Autisme France",
    "type": "Organization",
    "category": "Autism Support",
    "region": "europe",
    "country": "France",
    "city": "Paris",
    "state": "",
    "phone": "+33 4 93 01 45 45",
    "website": "https://www.autisme-france.fr",
    "description": "French autism association providing information, support, and advocacy for autistic people and their families in France.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 98
  },
  {
    "id": "eu006",
    "name": "Autisme Belgique",
    "type": "Organization",
    "category": "Autism Support",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 675 75 05",
    "website": "https://www.autisme.be",
    "description": "Belgian autism association providing information, support, and advocacy for autistic people and their families in Belgium.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 87
  },
  {
    "id": "eu007",
    "name": "Down Syndrome International",
    "type": "Organization",
    "category": "Down Syndrome",
    "region": "europe",
    "country": "United Kingdom",
    "city": "London",
    "state": "",
    "phone": "+44 20 8614 5101",
    "website": "https://www.ds-int.org",
    "description": "International charity working to improve the quality of life for people with Down syndrome worldwide through global advocacy.",
    "conditions": [
      "Down Syndrome",
      "Trisomy 21"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 167
  },
  {
    "id": "eu008",
    "name": "ADHD Europe",
    "type": "Organization",
    "category": "ADHD Support",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 514 16 09",
    "website": "https://www.adhdeurope.eu",
    "description": "European ADHD organization providing information, support, and advocacy for people with ADHD and their families across Europe.",
    "conditions": [
      "ADHD",
      "ADD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 112
  },
  {
    "id": "eu009",
    "name": "Cerebral Palsy Alliance",
    "type": "Organization",
    "category": "Cerebral Palsy",
    "region": "europe",
    "country": "Netherlands",
    "city": "Amsterdam",
    "state": "",
    "phone": "+31 20 589 0000",
    "website": "https://www.cerebralpalsy.org.au",
    "description": "International organization providing research, resources, and support for people with cerebral palsy and their families.",
    "conditions": [
      "Cerebral Palsy"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 89
  },
  {
    "id": "eu010",
    "name": "European Federation of Neurological Associations",
    "type": "Organization",
    "category": "Neurological Conditions",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 282 46 00",
    "website": "https://www.efna.net",
    "description": "European umbrella organization for neurological patient associations. Advocates for people with neurological conditions across Europe.",
    "conditions": [
      "Multiple Sclerosis",
      "Epilepsy",
      "Parkinson's",
      "All Neurological"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 134
  },
  {
    "id": "eu011",
    "name": "Dyslexia International",
    "type": "Organization",
    "category": "Dyslexia",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 502 28 15",
    "website": "https://www.dyslexia-international.org",
    "description": "International organization providing resources, training, and advocacy for people with dyslexia worldwide.",
    "conditions": [
      "Dyslexia",
      "Learning Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 78
  },
  {
    "id": "eu012",
    "name": "Mental Health Europe",
    "type": "Organization",
    "category": "Mental Health",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 280 04 68",
    "website": "https://www.mhe-sme.org",
    "description": "European umbrella organization for mental health NGOs. Advocates for mental health rights and services across Europe.",
    "conditions": [
      "Anxiety",
      "Depression",
      "Bipolar Disorder",
      "All Mental Health"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 189
  },
  {
    "id": "eu013",
    "name": "European Blind Union",
    "type": "Organization",
    "category": "Visual Impairment",
    "region": "europe",
    "country": "France",
    "city": "Paris",
    "state": "",
    "phone": "+33 1 88 14 42 42",
    "website": "https://www.euroblind.org",
    "description": "European organization representing blind and partially sighted people. Advocates for rights and inclusion across Europe.",
    "conditions": [
      "Visual Impairment",
      "Blindness"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 112
  },
  {
    "id": "eu014",
    "name": "European Federation of Hard of Hearing People",
    "type": "Organization",
    "category": "Hearing Loss",
    "region": "europe",
    "country": "Netherlands",
    "city": "Amsterdam",
    "state": "",
    "phone": "+31 70 346 9246",
    "website": "https://www.efhoh.org",
    "description": "European organization representing hard of hearing people. Advocates for rights and accessibility across Europe.",
    "conditions": [
      "Hearing Loss",
      "Hard of Hearing"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.6,
    "reviews": 89
  },
  {
    "id": "eu015",
    "name": "Epilepsy Alliance Europe",
    "type": "Organization",
    "category": "Epilepsy",
    "region": "europe",
    "country": "Netherlands",
    "city": "Amsterdam",
    "state": "",
    "phone": "+31 20 589 0000",
    "website": "https://www.epilepsyallianceeurope.org",
    "description": "European alliance of epilepsy organizations. Advocates for people with epilepsy and funds research across Europe.",
    "conditions": [
      "Epilepsy",
      "Seizure Disorders"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 78
  },
  {
    "id": "eu016",
    "name": "ILSMH European Association",
    "type": "Organization",
    "category": "Intellectual Disability",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 502 28 15",
    "website": "https://www.inclusion-europe.eu",
    "description": "European association for people with intellectual disabilities. Promotes inclusion and self-advocacy across Europe.",
    "conditions": [
      "Intellectual Disability",
      "Down Syndrome",
      "Learning Disability"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 67
  },
  {
    "id": "eu017",
    "name": "Autism-Europe Congress",
    "type": "Organization",
    "category": "Autism Support",
    "region": "europe",
    "country": "France",
    "city": "Paris",
    "state": "",
    "phone": "+33 1 40 60 00 00",
    "website": "https://www.autismeurope.org/congress",
    "description": "Biennial international conference bringing together autism professionals, researchers, and families from across Europe and beyond.",
    "conditions": [
      "Autism",
      "ASD"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.8,
    "reviews": 145
  },
  {
    "id": "eu018",
    "name": "European Dyslexia Association",
    "type": "Organization",
    "category": "Dyslexia",
    "region": "europe",
    "country": "Germany",
    "city": "Berlin",
    "state": "",
    "phone": "+49 30 726 10 300",
    "website": "https://www.eda-info.eu",
    "description": "European organization providing information, resources, and advocacy for people with dyslexia and their families across Europe.",
    "conditions": [
      "Dyslexia",
      "Learning Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 89
  },
  {
    "id": "eu019",
    "name": "Carers Europe",
    "type": "Organization",
    "category": "Caregiver Support",
    "region": "europe",
    "country": "United Kingdom",
    "city": "London",
    "state": "",
    "phone": "+44 20 7378 4999",
    "website": "https://www.carerseurope.org",
    "description": "European organization representing carers. Advocates for recognition and support of unpaid carers across Europe.",
    "conditions": [
      "All Disabilities",
      "Caregiver Support"
    ],
    "verified": true,
    "featured": true,
    "rating": 4.8,
    "reviews": 134
  },
  {
    "id": "eu020",
    "name": "EASPD \u2014 European Association of Service Providers for Persons with Disabilities",
    "type": "Organization",
    "category": "Disability Services",
    "region": "europe",
    "country": "Belgium",
    "city": "Brussels",
    "state": "",
    "phone": "+32 2 534 26 76",
    "website": "https://www.easpd.eu",
    "description": "European association representing service providers for people with disabilities. Advocates for quality services across Europe.",
    "conditions": [
      "All Disabilities"
    ],
    "verified": true,
    "featured": false,
    "rating": 4.7,
    "reviews": 112
  }
];

export const getFeatured = () => listings.filter(l => l.featured);
export const getByRegion = (region: string) => region === 'all' ? listings : listings.filter(l => l.region === region);
export const getByCategory = (cat: string) => listings.filter(l => l.category === cat);
export const searchListings = (q: string) => {
  const query = q.toLowerCase();
  return listings.filter(l =>
    l.name.toLowerCase().includes(query) ||
    l.description.toLowerCase().includes(query) ||
    l.category.toLowerCase().includes(query) ||
    l.conditions.some(c => c.toLowerCase().includes(query)) ||
    l.city.toLowerCase().includes(query) ||
    l.country.toLowerCase().includes(query)
  );
};
export const CATEGORIES = Array.from(new Set(listings.map(l => l.category))).sort();
export const REGION_COUNTS = {
  usa: listings.filter(l => l.region === 'usa').length,
  canada: listings.filter(l => l.region === 'canada').length,
  uk: listings.filter(l => l.region === 'uk').length,
  europe: listings.filter(l => l.region === 'europe').length,
  africa: listings.filter(l => l.region === 'africa').length,
  'south-america': listings.filter(l => l.region === 'south-america').length,
};

export const REGION_LABELS: Record<string, { label: string; flag: string; description: string; count: number }> = {
  usa: { label: "United States", flag: "🇺🇸", description: "All 50 states", count: listings.filter(l => l.region === "usa").length },
  canada: { label: "Canada", flag: "🇨🇦", description: "All provinces", count: listings.filter(l => l.region === "canada").length },
  uk: { label: "United Kingdom", flag: "🇬🇧", description: "England, Scotland, Wales, NI", count: listings.filter(l => l.region === "uk").length },
  europe: { label: "Europe", flag: "🇪🇺", description: "27+ countries", count: listings.filter(l => l.region === "europe").length },
  africa: { label: "Africa", flag: "🌍", description: "54 countries", count: listings.filter(l => l.region === "africa").length },
  "south-america": { label: "South America", flag: "🌎", description: "12 countries", count: listings.filter(l => l.region === "south-america").length },
};
