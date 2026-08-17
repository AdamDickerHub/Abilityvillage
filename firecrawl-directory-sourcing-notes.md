# Firecrawl Directory Sourcing Notes

The private global discovery workflow uses Firecrawl Search to locate candidate professional and organization pages, then records only source-linked candidates for administrator review. Firecrawl’s official Search API supports location and country parameters, domain filters, and up to 100 results per query. [1]

The workflow is intentionally rate-limited and resumable. It uses unique candidate URLs and unique stored search queries to avoid duplicates, and it records every candidate as `pending_review`; no source is contacted and no listing is publicly published automatically.

For later source-page enrichment, Firecrawl’s official Scrape API can return markdown or schema-guided structured data. The documentation states that scrape requests consume credits, with additional charges for JSON/structured output. [2]

## Italy source expansion leads

- World Federation of Occupational Therapists lists the Italian Association of Occupational Therapists (A.I.T.O.) as Italy's member organization: https://wfot.org/member-organisations/italy-associazione-italiana-dei-terapisti-occupazionali
- European Disability Forum lists the Italian Disability Forum as an Italian disability representative organization: https://www.edf-feph.org/our-members/italian-disability-forum/
- Use these official or professional-body leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## Netherlands source expansion leads

- World Federation of Occupational Therapists lists Ergotherapie Nederland as the Netherlands member organization: https://wfot.org/member-organisations/the-netherlands-ergotherapie-nederland
- European Disability Forum lists Ieder(in) as a Dutch umbrella organization of people with disabilities and chronic conditions: https://www.edf-feph.org/our-members/iederin/
- Use these professional-body and representative-organization leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## Romania source expansion leads

- World Federation of Occupational Therapists lists the Professional Association of Occupational Therapists from Romania as its Romania member organization: https://wfot.org/member-organisations/romania-professional-association-of-occupational-therapists-from-romania
- European Social Network lists Romania's Professional Association of Social Assistance (ASSOC): https://www.esn-eu.org/members/professional-association-social-assistance-assoc
- Use these professional-body leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## Sweden source expansion leads

- World Federation of Occupational Therapists lists the Swedish Association of Occupational Therapists as Sweden's member organization: https://wfot.org/member-organisations/sweden-swedish-association-of-occupational-therapists
- The Swedish Disability Rights Federation represents the Swedish disability movement: https://www.edf-feph.org/our-members/swedish-disability-rights-federation/
- Use these professional-body and representative-organization leads only as candidate-source starting points; preserve source URLs and route every result to private administrator review.

## Romania final-gap leads

- EASPD Romania social care fact sheet notes licensed social-service providers and disability-focused services: https://easpd.eu/fileadmin/user_upload/Publications/easpd-romania_fact_sheet.pdf
- Global Directory records an independent-living provider with regional Romanian teams: https://rehab-lab.org/organizations/motivation-romania
- Preserve the official source URL for every candidate and keep all results in pending administrator review.

## Germany support-group validation

- A controlled Firecrawl support-group batch returned 14 pending candidates. Validation identified many off-target United States government, social-media, academic, and informational pages; none were published.
- **BAG SELBSTHILFE e.V.** is Germany’s national umbrella organization for around 120 self-help organizations for people with disabilities, chronic conditions, and their relatives: https://www.bag-selbsthilfe.de/. It is suitable for a private, source-linked review candidate as a national support-group network.
- **Autismus Deutschland e.V.** is the Federal Association for the Support of People with Autism and provides family-facing services, parent courses, and a regional service map: https://www.autismus.de/. It is suitable for a private, source-linked review candidate as a Germany-routed autism-family support network.
- Preserve the official source URL, country = Germany, and pending-review status for each qualified candidate. Do not publish generic informational pages or foreign services as German support groups.

## India support-network validation

- **Action for Autism (AFA)** identifies itself as a national not-for-profit organization that supports the rights of autistic people and their families, with services, training, advocacy, events, and a parent-child training program: https://www.autism-india.org/.
- **India Autism Center (IAC)** identifies itself as an Indian not-for-profit providing holistic care, training, research, parent-facing support, and community-oriented services: https://indiaautismcenter.org/.
- **Nayi Disha Resource Centre** provides support groups, a family-support helpline, resources, and service discovery for families of children with autism, Down syndrome, and other developmental disabilities: https://nayi-disha.org/.
- Retain both only as India-routed, source-linked support-network candidates until the duplicate, country, and publication checks are complete. Do not rely on third-party directory or social-media results as publication sources.

## Italy support-network validation

- **AIABA ETS (Italian Association for Assistance to Autistic Children)** is a parent-founded Italian non-profit that operates autism services and states that it holds monthly self-help support groups for people living with someone with autism: https://www.aiaba.it/english-version/.
- **Italian Disability Forum** is an Italian not-for-profit DPO composed exclusively of national organizations of disabled people and their families, with a disability-rights and representative-network role: https://www.edf-feph.org/our-members/italian-disability-forum/.
- Route each source to Italy only, retain its official source URL, and require duplicate and provenance validation before publication.

## Poland support-network validation

- **Polish Association for People with Intellectual Disability (PSONI)** reports 116 local circles, 420 operated facilities, and support reaching children, adolescents, adults, and seniors with disabilities: https://psoni.org.pl/en/.
- **Porozumienie AUTYZM-POLSKA** is a Warsaw-based autism organization with a member-organizations area, information center, and registered Polish organization details: https://autyzmpolska.org.pl/.
- Retain both only as Poland-routed, source-linked support-network candidates until country, provenance, and duplicate checks are complete.

## Australia support-network validation

- **Carers Australia** is a registered national charity with state and territory member organizations, information for carers, a national strategy, and young-carer support: https://www.carersaustralia.com.au/.
- **Autism Spectrum Australia (Aspect)** describes itself as Australia’s largest autism-specific service provider and offers person-centred, family-focused therapy and adult community supports: https://www.aspect.org.au/.
- Retain both only as Australia-routed, source-linked support-network candidates until country, provenance, and duplicate checks are complete.

## United Kingdom support-network validation

- **National Autistic Society** is a registered UK charity with branches, social groups, an online community, advice and guidance, and dedicated family support areas: https://www.autism.org.uk/.
- **Carers UK** supports unpaid carers through expert advice, practical and financial help, online meetups, peer connections, and UK-wide support: https://www.carersuk.org/.
- Retain both only as United Kingdom-routed, source-linked support-network candidates until country, provenance, and duplicate checks are complete.

## Philippines support-network validation

- **Autism Society Philippines** is a national non-profit with 97 chapters, nearly 13,000 members, and recurring family support-group sessions for parents, siblings, and other family members: http://www.autismsocietyphilippines.org/.
- **NORFIL Foundation, Inc.** operates an inclusion program reaching children and youth with disabilities, their families, and local governments, and supports local disability-focused non-profits and people’s organizations: https://www.norfil.org/.
- Retain both only as Philippines-routed, source-linked support-network candidates until country, provenance, and duplicate checks are complete.

## Tanzania support-network validation

- **Connects Autism Tanzania** is a registered Tanzania non-profit supporting people with autism and co-occurring conditions through advocacy, capacity building, community awareness, service-provider connections, local group formation, and family-professional planning: https://connectsautismtanzania.org/.
- The SHIVYAWATA federation source remains a possible national disability-network lead but requires additional page-level evidence before it can be considered for publication.
- Retain Connects Autism Tanzania only as a Tanzania-routed, source-linked support-network candidate until country, provenance, and duplicate checks are complete.

## France, Spain, Belgium, and Netherlands support-network cohort

- **France — APF France handicap:** https://www.apf-francehandicap.org/ states that it brings together disabled people, their families, and supportive people; it defends their rights and supports them in daily life throughout France. Qualified as a national disability and family-support network.
- **France — Autisme France:** https://www.autisme-france.fr/ states that it advises and assists families and that its partner-association network supports approximately 10,000 families with administrative and educational assistance. Qualified as an autism-family support network.
- **Spain — CERMI:** https://www.cermi.es/ describes itself as Spain’s platform for representation, rights defense, and action for citizens with disabilities. Qualified as a national representative-support network.
- **Spain — Plena Inclusión España:** https://www.plenainclusion.org/ publishes national content for people with intellectual and developmental disabilities, families, and member organizations. Qualified as a national intellectual-disability and family-support network.
- **Belgium — Autisme Vlaanderen:** https://autismevlaanderen.be/ states that it shares autism knowledge, connects people, and offers support resources for autistic people and people around them. Qualified as a Belgian autism support network; country route remains Belgium.
- **Belgium — Inclusion asbl:** https://www.inclusion-asbl.be/ publishes family-oriented activities and rights-defense content for people with intellectual disabilities, relatives, and professionals in the Fédération Wallonie-Bruxelles. Qualified as a Belgian family-support network; country route remains Belgium.
- **Netherlands — Ieder(in):** https://iederin.nl/ provides national advocacy and accessible-information work concerning people with disabilities or chronic conditions. Qualified as a national representative-support network.
- **Netherlands — Nederlandse Vereniging voor Autisme:** https://www.autisme.nl/ provides material for autistic people, parents, partners, regional contacts, peer contact, and an activity agenda. Qualified as a national autism family and peer-support network.
- **Portugal — FENACERCI:** https://www.fenacerci.pt/ documents a federation-wide network that includes 83 participating organizations, with inclusive-community initiatives and family participation. Qualified as a national intellectual-disability support-network lead.
- **Portugal — Federação Portuguesa de Autismo (FPDA):** https://www.fpda.pt/ identifies itself as a national autism federation with 13 member associations covering mainland Portugal, the Azores, and Madeira, and describes online sessions and free community resources. Qualified as a national autism-family support network.

## 2026-08-17: First-party African support-network validation

- **Uganda — NUDIPU:** The National Union of Disabled Persons of Uganda describes a nationwide disability-rights mission, 114 district unions, 17 member organizations of persons with disabilities, and beneficiaries across Uganda: https://nudipu.org/.
- **Uganda — Autism Awareness Uganda:** Its official site identifies a support network for autistic people and carers, including caregiver training, counseling, information and referrals, and community outreach: https://autismawarenessuganda.com/.
- **Egypt — Egyptian Autistic Society:** Its official site lists family guidance, counseling and support groups, and four specialized centers across Egypt: https://www.autismegypt.org/.
- **South Africa — Autism South Africa:** Its official site describes ongoing information, guidance, training, and advocacy for autistic children, adults, caregivers, and families nationally: https://www.aut2know.co.za/.

All sources remain subject to the existing review-first, country-routing, and duplicate checks before public publication.

### Publication verification

- After review and duplicate validation, **Autism Awareness Uganda** was published as a Uganda-routed `Support Group`. The public country-focused filter confirmed it at: https://abilityvillage.com/directory?country=Uganda&type=Support%20Group. The page retained the Uganda-only context and showed the source-linked organization among support-group results.

## 2026-08-17: Remaining high-coverage country-gap validation

- **New Zealand — Autism New Zealand:** Its official site says it supports, informs, and educates autistic people and the wider autism community, including people in their support networks: https://autismnz.org.nz/.
- **United Kingdom — National Autistic Society:** Its official site includes diagnosis guidance, broad advice topics, members’ community access, and an online community for autistic people and families: https://www.autism.org.uk/.
- **Nigeria — JONAPWD:** Its official site identifies it as a national umbrella organization representing people with disabilities and linking organizations of persons with disabilities across Nigeria: https://www.jonapwd.org/.
- **Sweden — Autism Sverige:** Its official member information describes strengthening rights, spreading understanding, and providing everyday support for autistic people: https://www.autism.se/.
- **Ireland — AsIAm:** Its official site identifies it as Ireland’s Autism Charity, with child-and-family programs, adult support and wellbeing spaces, community representation, and an autism information line: https://asiam.ie/.
- **Morocco — SOS Autisme:** Its official site describes services across the autism spectrum and ages, a family-and-caregiver welcome program, workshops, and a member/family community: https://www.sos-autisme.ma/.
- **Romania — Autism Romania:** Its official site identifies it as a parent organization defending autistic people’s rights and interests and improving life for autistic children, youth, adults, and their families: https://autismromania.ro/.

The Ghana Federation page did not provide enough first-party support-network evidence in the accessed content, so no Ghana candidate is created from that source in this cohort.

- **Ghana — Autism Awareness Care and Training (AACT):** Its official site states that it supports individuals and families affected by autism, delivers individualized education and care training, and promotes inclusion: https://aactgh.org/. This first-party source is suitable for the Ghana support-group review workflow.

## References

[1]: https://docs.firecrawl.dev/api-reference/endpoint/search "Firecrawl Search API Reference"
[2]: https://docs.firecrawl.dev/features/scrape "Firecrawl Scrape Documentation"
