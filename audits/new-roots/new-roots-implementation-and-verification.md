# New Roots — Implementation and Verification Record

**Route:** `/new-roots`  
**Brand:** New Roots  
**Tagline:** *Your new country. Your next chapter.*  
**Prepared:** October 20, 2026  
**Source registry:** [Official-source registry](./new-roots-official-source-registry.md)

## Delivered public experience

New Roots is a single welcoming entry with two intentionally separated country hubs. It starts with the question **“Where are you building your future?”** and offers Canada or the United States. The selected country is remembered only in the visitor’s browser through a small local-storage preference; it is neither attached to an account nor sent to Ability Village.

After choosing a country, a visitor may optionally label the plan with a province/territory or state/territory and a city/municipality/ZIP. The hub does not present that as a local-resource match. When no individual local service has been verified, it explicitly offers the selected country’s national official route and tells the visitor which details must be confirmed directly.

Five voluntary plan choices are available for each country: start a business; find financing; find a job; work while building a business; and get settled and build a network. There is also a visible pre-arrival option, **“I’m planning my move (not yet arrived)”**, which frames the resources as questions to prepare rather than future eligibility or permission.

## Country-specific accuracy controls

Canada and United States content never shares an immigration, authorization, business, licensing, funding, or tax rule. Canada uses CAD and province/territory terminology; the U.S. uses USD and state/territory, county, city, and ZIP terminology. Both resource libraries provide separate official cards for:

1. A–Z business-start and permission research;
2. business registration and permits;
3. funding, financing, banking, and credit navigation;
4. employment and credential recognition;
5. settlement and community support;
6. child care; and
7. mentors, workshops, and local networks.

Every published card links directly to a responsible official source and displays its last-reviewed date: **October 20, 2026**. Local programs, fees, deadlines, capacity, wait lists, funding availability, eligibility, and service areas are intentionally not claimed without a current, location-specific provider source.

## Critical safety boundary

The public page states that business ownership, formation, registration, a business number, an EIN, or a resource referral does **not** itself establish permission to work for or operate a business. It directs each visitor to IRCC or USCIS and their own current documentation before treating business-support information as relevant.

The researched but paused Canadian Start-up Visa Program and Self-Employed Persons Program are intentionally excluded from active resource cards. The hub also does not advertise a federal U.S. grant for starting a business.

## Inclusion and barriers

The page has a country-specific section titled **“Women and Men: Shared Challenges, Different Barriers.”** It treats Statistics Canada and U.S. BLS/Federal Reserve context as group-level evidence only. It does not infer a visitor’s caregiving responsibilities, language, financial situation, skill, safety, immigration status, or eligibility. Optional women-centered routes are presented alongside general supports that remain available to people of all genders.

## Local verification criteria before future expansion

A local card may be added only after its current official/provider page confirms the country; state/province/territory; city or service area where relevant; audience or eligibility wording; current status; amount or cost and CAD/USD where relevant; dates or deadline where relevant; and a new verification date.

## Local test evidence

- `pnpm check` passed.
- `server/newRoots.test.ts` passed with seven source-safety, separation, routing, privacy, and source-date assertions.
- `server/newRootsBrowser.test.ts` passed with Canada and U.S. selection, province/state inputs, goal plans, on-device country persistence, pre-arrival control, and 390px no-overflow checks.
- Desktop Canada-plan and 390px U.S.-plan screenshots were reviewed. Both showed zero horizontal overflow.

## Remaining production check

After the checkpoint deploys, verify `/new-roots` on `abilityvillage.com` at desktop and approximately 390px; select each country and a goal; confirm the country switcher stays visible, the localized resource library changes, and no verification visit is recorded as production analytics traffic.
