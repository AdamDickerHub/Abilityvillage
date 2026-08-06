# V1 → V2 Migration Gap Analysis
# specialneeds.help → the-abilityhub.com
# Audit Date: Aug 6, 2026

## ✅ ALREADY MIGRATED (in AbilityHub v2)

### Pages / Routes
- Homepage with hero, stats, service area cards, regions
- Directory (with 39,504 DB-backed records + static featured listings)
- Conditions A–Z (111+ conditions)
- Condition detail pages (/conditions/:slug)
- Dentistry page
- Foster Care page
- Advocates page
- Caregivers page
- Parents page
- Volunteers page
- Veterans page (rebuilt comprehensively)
- Self-Advocates page
- Technology / Assistive Tech page
- Resources page
- Crisis page
- Contact page
- About page
- Blog (index + post detail)
- Events (calendar + detail + submit)
- Future Care Plan (multi-step tool)
- Grants page
- Planning Ahead / After Parent Dies
- Letter of Intent
- Speech Progress Tracker (full tool)
- Picture Naming Practice
- List Your Practice form
- Claim Your Listing
- My Listing (professional dashboard)
- Account page
- Admin Dashboard (submissions, users, blog, claims, newsletter tabs)

### Conditions (AbilityHub has 111+, v1 had ~100+)
- All major conditions covered
- PTSD and Separation Anxiety added

### Admin Capabilities (v2 has)
- Practice submission review (approve/reject/notes)
- User management (promote/demote admin)
- Blog post management
- Claim request review
- Newsletter subscriber list

---

## ❌ MISSING FROM V2 (needs to be added)

### Pages / Routes Missing
1. `/professionals` — Dedicated professionals directory page (v1 had a full page with state selector, condition filter, insurance filter, telehealth filter, zip search, multi-condition filter, saved searches, pagination)
2. `/organizations` — Dedicated organizations directory page (v1 had separate orgs page)
3. `/support-groups` — Support groups page (v1 had this as a separate page)
4. `/conferences` — Mega Disability Conferences page (v1 had this)
5. `/zoom-qa` — Zoom Q&A Sessions page (v1 had this)
6. `/financial-benefits` — Financial Benefits & Grants page (v1 had comprehensive page)
7. `/taxes` — Tax Credits & Deductions for disabilities
8. `/law` — Legal Resources & Rights page
9. `/national-advocacy` — National Advocacy Groups page
10. `/government-reps` — Government Representatives page
11. `/iep` — IEP Guide (v1 had full IEP guide)
12. `/504-guide` — 504 Plan Guide
13. `/idea-compliance` — IDEA Compliance guide
14. `/ada-compliance` — ADA Compliance guide
15. `/faq` — Site-wide FAQ page
16. `/start-here` — Start Here guide for new visitors
17. `/how-to-use` — How to use the site guide
18. `/our-story` — Our Story / history page
19. `/donate` — Donation page
20. `/sponsor` — Become a Sponsor page
21. `/get-involved` — Get Involved page
22. `/link-to-us` — Link to Us page
23. `/feature-requests` — Feature Requests page
24. `/suggest-condition` — Suggest a Condition form
25. `/register` — Registration page (v1 had user registration with categories: parent/family, professional, organization)
26. `/join-as-professional` — Apply to be listed as professional
27. `/flyer` — Printable flyer page (v1 had downloadable PDF flyers)
28. `/spelling-typing-to-communicate` — S2C/RPM/Spellers Method page (v1 had this)
29. `/crisis-playbook` — Full 50-scenario Crisis Playbook (v1 had comprehensive proactive measures)
30. `/crisis-988` — 988 Crisis Lifeline dedicated page
31. `/behavioral-assessments` — Behavioral Assessments page
32. `/community-health-centers` — Community Health Centers page

### Life Stage Playbooks (v1 had all of these, v2 has none)
33. `/playbook-0-3` — Ages 0–3 Early Intervention playbook
34. `/playbook-4-17` — Ages 4–17 School Age playbook
35. `/playbook-over-18` — Over 18 playbook
36. `/playbook-over-21` — Over 21 playbook
37. `/playbook-over-55` — Over 55 playbook
38. `/playbook-college` — College Readiness playbook
39. `/playbook-vocational` — Vocational/Trade School playbook
40. `/playbook-military` — Military Readiness playbook
41. `/playbook-career` — Career Readiness playbook
42. `/jobs` — Jobs by Market page

### Condition Detail Enhancements Missing in v2
- FAQ tab per condition (v1 had detailed FAQ data for autism, ADHD, Down Syndrome, Cerebral Palsy, Epilepsy, White-Sutton, SYNGAP1)
- Financial Benefits tab per condition
- Music suggestions tab per condition
- Recommended Books tab per condition
- Printable one-page family data sheet (PDF download) per condition
- Condition-specific guidance tab
- Community Wall section per condition
- Condition news section (ConditionNews component)
- Ribbon Badge component for awareness ribbons
- Source citations on condition pages

### Forms Missing in v2
- Suggest a Condition form (with admin review)
- Feature Request form (with admin review)
- Donation form / Stripe integration
- Sponsor inquiry form
- Support Group listing submission
- Event RSVP functionality (v1 had RSVP for events)
- Zoom Q&A session registration

### Admin Panel Gaps (v2 vs v1)
- v1 had: ChatQueriesPanel (AI chat query log with feedback ratings)
- v1 had: UserAnalyticsPanel (page views, user behavior analytics)
- v1 had: ProInventoryPanel (professional listing inventory management)
- v1 had: ComingSoonItemsPanel (manage coming soon features)
- v1 had: ConditionSourcesPanel (manage condition source citations)
- v1 had: ApprovalQueuePanel with status history log
- v1 had: Events management tab (approve/reject submitted events)
- v1 had: Org Suggestions tab (review submitted organizations)
- v1 had: Donation history tracking
- v2 MISSING: Events admin tab
- v2 MISSING: Org Suggestions admin tab
- v2 MISSING: Analytics overview tab
- v2 MISSING: Feature Requests admin tab
- v2 MISSING: Condition Suggestions admin tab

### Interactive Features Missing in v2
- AI-powered live help chat bubble (v1 had LiveHelpBubble.tsx floating chat)
- Saved searches on professionals page
- Multi-condition filter on professionals page
- Insurance filter on professionals page
- Telehealth/in-office filter
- Zip code proximity search on professionals
- State selector for professionals
- Condition-specific professional cards with ratings
- Verified professional badges (v1 had verified badge system)
- Community Wall (user-submitted stories/comments per condition)
- Printable flyer system (per-condition PDF data sheets)
- Webinar flyer page
- Flyer download/share/print page
- Support Group finder with flyer
- QR code generation for flyers

### Content Missing in v2
- Crisis Playbook: 50 detailed scenarios with proactive measures, early warnings, prevention tips, resources, training links
- Life Stage Playbooks: 9 age/stage-specific guides
- IEP Guide: comprehensive IEP navigation guide
- 504 Plan Guide
- Financial Benefits: comprehensive benefits database by state/country
- Tax Credits guide for disability-related expenses
- Legal Resources: ADA, IDEA, Section 504 guides
- Spelling/Typing to Communicate (S2C/RPM) dedicated page
- Condition FAQ data (autism, ADHD, Down Syndrome, Cerebral Palsy, Epilepsy)
- Condition source citations
- Condition guidance data
- Condition subcategories
- Condition-specific music suggestions
- Condition-specific book recommendations
- Printable condition data sheets (PDFs)
- Community health centers directory
- National advocacy groups directory
- Support groups directory

### Navigation / Header Gaps
- v1 mega-menu had "Parents" as a top-level nav item with its own mega-panel
- v1 had "Get Involved" as a top-level nav item (Donate, Sponsor, Register, Feature Requests)
- v1 had "Find Help" mega-panel with 40+ professional types organized by category
- v1 had "Resources" mega-panel with Crisis, Community & Events, Financial & Legal, Life Stage Playbooks, Education & IEP
- v2 header is missing these organized mega-menu structures

---

## PRIORITY ORDER FOR IMPLEMENTATION

### Priority 1 — High Impact, Frequently Visited
1. Professionals directory page (/professionals) — most visited page on v1
2. Crisis Playbook with 50 scenarios (/crisis-playbook)
3. Financial Benefits page (/financial-benefits)
4. IEP Guide (/iep)
5. Life Stage Playbooks (0-3, 4-17, 18+, 21+, 55+)
6. Admin panel enhancements (events tab, org suggestions tab, analytics tab)

### Priority 2 — Important Content Pages
7. Support Groups page (/support-groups)
8. Legal Resources (/law)
9. FAQ page (/faq)
10. Start Here guide (/start-here)
11. Suggest a Condition form (/suggest-condition)
12. Feature Requests page (/feature-requests)
13. Get Involved / Donate / Sponsor pages

### Priority 3 — Enhanced Condition Pages
14. Condition FAQ data (autism, ADHD, Down Syndrome, Cerebral Palsy, Epilepsy)
15. Condition financial benefits tab
16. Printable condition data sheets

### Priority 4 — Nice to Have
17. Flyer download page
18. Webinar page
19. Community Wall
20. Zoom Q&A sessions page
21. Conferences page
