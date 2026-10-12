---
id: self-advocates
label: Self-Advocates Resource Hub
primary_href: /self-advocates
existing_routes:
  - /self-advocates
  - /self-advocates/{rights,employment,housing,healthcare,voting,college,international,resource-pack,partner-with-us}
  - /tools/my-life-plan
  - /playbooks/adult
  - /support-groups
  - /community/ask
  - /employment
published_assets:
  - "Canonical shared-registry hub: Self-Advocates Resource Hub at /self-advocates; client presentation describes it as Rights, independence & everyday life."
  - "Landing page: guided rights start; four self-advocacy pillars; rights, workplace-accommodation, and practical-tip content; self-advocacy organizations; directory queries; related resources; print/share control; and resource-pack call to action."
  - "Seven maintained self-advocacy subpages: rights, employment, housing, healthcare decisions, voting, college/higher education, and international rights; each shares the HubLayout navigation and a Print / Save as PDF control."
  - "My Life Plan Organizer (/tools/my-life-plan): private, printable five-part worksheet for communication preferences, goals, choices/rights, support team, and next steps; local browser storage only."
  - "Self-Advocates Resource Pack (/self-advocates/resource-pack): printable one-page rights, contacts, and action-checklist asset with Print / Save as PDF behavior."
  - "Adult Life Playbook (/playbooks/adult): Ages 21+ employment, housing, community participation, relationships, healthcare transition, self-advocacy, and peer/self-advocacy-group guidance."
  - "Support Groups (/support-groups): searchable/filterable published directory with a Self-Advocate Groups filter, including SABE and ASAN."
  - "Community Q&A (/community/ask): role-filterable Self-Advocates topic, optional anonymous names, honeypot protection, and pre-publication moderation for questions and answers."
proposed_shortcuts:
  - label: Understand myself & my needs
    target: /tools/my-life-plan
    status: published
    reason: "Direct public tool, linked from the hub landing. Its five fields explicitly cover communication preferences, goals, choices/rights, chosen supports, and next steps; it is the most precise existing destination without creating a new topic."
  - label: Ask for support & accommodations
    target: /self-advocates/rights
    status: published
    reason: "Direct public hub subpage and the landing page’s tested first-step route. It covers identifying needs, requesting accommodations in writing, documenting requests, building a support team, and practicing self-advocacy; employment and healthcare subpages remain available from its shared hub navigation."
  - label: Plan adult life & find peers
    target: /playbooks/adult
    status: published
    reason: "Direct public Ages 21+ guide covering employment, housing, community participation, relationships, healthcare transition, self-advocacy, peer support, and self-advocacy groups. It is the only existing single destination that substantively joins adult-life planning with peer/community participation."
navigation_risks:
  - "Do not invent /self-advocates#topic-N anchors: the landing page’s published sections have no stable id attributes. All three requested shortcuts have stronger direct-route destinations."
  - "The landing Resource Pack call to action says 'Download', but /self-advocates/resource-pack provides a rendered printable page and window.print() / Save as PDF, not a static file download. Keep the route and printing function; describe it as Open, Print, or Save as PDF rather than a download if wording changes."
  - "The Header Resources-panel Support Groups card points to /resources#support-groups, but Resources.tsx has no support-groups id (the actual community section is #events). The verified peer-finding route is /support-groups; retain existing links until redirected or corrected rather than silently deleting them."
  - "Resources.tsx contains adjacent adult-planning cards with unverified/incorrect App.tsx paths: /plan-ahead (canonical route is /planning-ahead) and /plan-ahead/letter-of-intent (registered route is /letter-of-intent). Do not use either as a shortcut destination."
  - "The Support Groups directory categorizes Disability Rights Advocates as a Self-Advocate Group while its own description calls it a legal-advocacy organization. For a 'find peers' promise, preserve the listing but distinguish advocacy/legal support from peer groups on future review; do not remove it from this inventory."
  - "Community Q&A is moderated and role-filterable but is not a peer-match service. Its breadcrumb links to /community, which is not a declared static App.tsx route; do not use it as the peer shortcut or represent participation as immediate/public."
  - "SABE and ASAN intentionally appear both in the landing-page organization list and in /support-groups. Preserve both placements: the landing list is a hub context surface, while Support Groups is the searchable peer/community discovery surface."
  - "No source-backed route or label alias for 'Self Advocacy & Adult Neurodiversity' was found. The canonical registry label and public path are 'Self-Advocates Resource Hub' and /self-advocates; do not create a speculative alias route."
preservation_actions:
  - "Preserve /self-advocates as the shared registry’s canonical public route, its exact canonical label, its Home/Header/Find Help discovery links, and the maintained subpage route family."
  - "Preserve the existing guided start action 'Start with your rights' to /self-advocates/rights; server and browser tests explicitly assert this route and action order."
  - "Preserve My Life Plan’s browser-local storage key (abilityvillage-my-life-plan-v1), clear function, print function, no-advice boundary, and the statement that entries stay in the browser unless printed. Do not move entries to an account, submit them, or add collection/consent behavior without a separate reviewed change."
  - "Preserve the Self-Advocates Resource Pack route, printable checklist and contacts, and Print / Save as PDF behavior; it is also surfaced from Resources and Parent Resource Library."
  - "Preserve the shared HubLayout side/mobile navigation and each subpage’s Print / Save as PDF option, including all seven maintained self-advocacy subpages."
  - "Preserve external organization listings and their contextual differences pending the existing Resource Alignment Policy review; a mention or featured card is not blanket endorsement."
  - "Preserve Support Groups filters, direct peer-organization links, and Community Q&A’s optional anonymous-name, honeypot, and moderation behaviors. Do not replace them with an unmoderated peer or matching claim."
  - "Preserve the direct routes /playbooks/adult and /support-groups as complementary adult-life and peer-discovery destinations; do not collapse them into a new unverified page."
---

# Evidence basis

## Canonical identity and route evidence

- **Shared community data:** `shared/communityHubs.ts` defines `id: "self-advocates"`, label **Self-Advocates Resource Hub**, and canonical `href: "/self-advocates"` (lines 12–29). `client/src/data/communityHubs.ts` presents it as **“Rights, independence & everyday life”** and exposes Rights, Employment, and Housing direct links (lines 18–35).
- **Router:** `client/src/App.tsx` registers the landing page at `/self-advocates` (line 385); its dedicated subpages at lines 582–589; My Life Plan at line 623; and the Resource Pack at line 680. The route inventory independently records the same root, seven subpages, organizer, and pack.
- **Navigation regression coverage:** `server/communityHubs.test.ts` requires one unique public route for every registry hub (lines 10–35). `server/communityHubResourceNaming.test.ts` locks this hub’s canonical id, label, and path (lines 8–33). `server/publicHubUsabilitySmokeBrowser.test.ts` keeps `/self-advocates` public and headed (lines 4–49).

## Shortcut evidence

| Requested label | Selected direct destination | Evidence |
|---|---|---|
| **Understand myself & my needs** | `/tools/my-life-plan` | The landing page calls it a **Private planning tool** and links directly to it (`SelfAdvocates.tsx`, lines 85–93). Its prompts cover voice/communication, goals, choices/rights, support team, and next steps (`MyLifePlanOrganizer.tsx`, lines 19–25). |
| **Ask for support & accommodations** | `/self-advocates/rights` | The rights subpage instructs visitors to request accommodations in writing, document them, and build a team (`SelfAdvocatesRights.tsx`, lines 60–118). The landing-page first action is verified to be **Start with your rights** to this exact route (`hubStartPaths.test.ts`, lines 8–22; browser coverage, lines 19–21). |
| **Plan adult life & find peers** | `/playbooks/adult` | The adult playbook is explicitly **Ages 21+: Adult Life** and includes housing, community participation, relationships, self-advocacy, peer support, and self-advocacy groups (`PlaybookAdult.tsx`, lines 1–39). `/support-groups` remains the complementary searchable discovery route rather than an invented combined destination. |

## Privacy, print, and community safeguards

- My Life Plan writes only to `window.localStorage`, is printable, and tells visitors that entries stay in the browser unless printed; it is explicitly not legal, medical, housing, benefits, or service advice (`MyLifePlanOrganizer.tsx`, lines 16–17, 31–55, 59–80). `server/myLifePlanAndDiscovery.test.ts` asserts each of these properties (lines 8–21).
- The Resource Pack uses `window.print()` and is titled **Print / Save as PDF** (`SelfAdvocatesResourcePack.tsx`, lines 27–32).
- The peer-directory page provides Self-Advocate filtering and records SABE and ASAN as self-advocate entries (`SupportGroups.tsx`, lines 82–89, 132–146, 182–198).
- Community Q&A has a Self-Advocates role/topic option, permits optional anonymous names, includes honeypot fields, and states that submitted questions and answers are reviewed before appearing (`CommunityAsk.tsx`, lines 21–46, 78–175, 241–244, 463–484).

## Scope conclusion

All three requested shortcut labels have a **published direct route**. No landing-page anchor is proposed, and no guide, tool, printable, form, local-storage practice, moderation practice, or consent/privacy boundary is slated for deletion or replacement.
