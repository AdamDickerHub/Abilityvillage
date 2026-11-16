import type { HubGroupId } from "./hubArchitecture";

export type AdditionalHubResource = { title:string; url:string; publisher:string; scope:string; description:string; costNote:string; connection:string; reviewedAt:string };
export type AdditionalHubContent = { id:string; name:string; rootPath:string; groupId:HubGroupId; seoTitle:string; description:string; intro:string; why:string; scopeNote:string; urgentNote:string; reviewedAt:string; planningSteps:string[]; sections:{title:string; paragraphs:string[]; steps:string[]}[]; resources:AdditionalHubResource[]; evidencePath:string };

/** Source-reviewed public hub information; no live clinical, legal or AI service. */
export const ADDITIONAL_HUBS: readonly AdditionalHubContent[] = [
  {
    "id": "childrens-education",
    "name": "Children’s Education & Resources",
    "description": "Accessible everyday learning, play, books, and family learning resources for children with disabilities and the people who support them.",
    "intro": "Learning happens in ordinary moments: talking, reading together, playing, exploring, making choices, and sharing routines. This hub offers practical ways to make those moments more accessible and enjoyable, with ideas for finding books, play spaces, and family resources that fit a child’s communication, sensory, movement, and attention needs.",
    "why": "Children and families can learn together without following a fixed curriculum. Small changes—such as offering more than one way to join an activity, choosing an accessible book format, or making space for breaks—can support participation and connection. The focus here is everyday learning and play, not formal instruction, tutoring, assessment, or school accommodations.",
    "scopeNote": "This hub is separate from formal IEP/504 Education & School Support. It does not provide a curriculum, tutoring, diagnosis, developmental evaluation, legal advice, or individualized education plan. The CDC material linked here is U.S.-specific public-health information; the Reading Rockets examples are mainly U.S.-oriented; and the UNICEF playground guide is focused on Serbia, although some inclusion principles may be useful elsewhere. Local services, formats, accessibility, and safety requirements vary.",
    "urgentNote": "This is general information, not individual advice. For an urgent safety, health, or crisis concern, use the separate crisis-support route rather than this learning-resources hub.",
    "sections": [
      {
        "title": "Make everyday learning easier to join",
        "paragraphs": [
          "Everyday learning can be part of meals, getting dressed, travel, errands, music, and play. Follow the child’s interests and notice what helps them communicate, move, focus, and take a break. A child can participate by looking, touching, moving, using a device, making a sound, choosing between options, or watching before joining.",
          "The CDC describes family play, singing, reading, and talking as positive parts of healthy development. It also notes that children develop at their own pace. Use milestones as conversation starters, not as a scorecard or a reason to compare children."
        ],
        "steps": [
          "Choose one familiar daily activity and offer two ways to take part, such as pointing or speaking, holding an item or watching, or moving or choosing.",
          "Break the activity into small parts and pause long enough for the child to respond in their preferred way.",
          "Keep a simple note of what made participation easier, such as quieter surroundings, a visual choice, a favorite object, or a short break.",
          "If you have concerns about development, bring your observations and questions to an appropriate local health or child-development professional."
        ]
      },
      {
        "title": "Find books and reading formats that fit",
        "paragraphs": [
          "Shared reading is about connection and access, not finishing every page or reading the same way each time. A child might listen, handle the book, look at pictures, use a screen reader, follow highlighted text, or retell a story through signs, symbols, speech, or play.",
          "Accessible formats can include audio, digital text, DAISY, ePub, HTML, large print, braille, and accessible PDF. Ask a library, publisher, school, or local organization what is available and what device or software is needed. Availability and any eligibility rules differ by place and provider."
        ],
        "steps": [
          "Ask what format the child prefers or can use comfortably, then search for the same story in that format when possible.",
          "Check for useful features such as text-to-speech, adjustable size, reflowable text, bookmarks, captions, or image descriptions.",
          "Make reading pressure-free: share a few pages, repeat a favorite part, describe pictures, or invite the child to choose what happens next.",
          "Ask the library or provider about borrowing periods, device compatibility, language options, and any service costs before relying on a resource."
        ]
      },
      {
        "title": "Support inclusive play at home and in the community",
        "paragraphs": [
          "Play can be physical, imaginative, social, sensory, quiet, digital, or a mix. A useful play space does not need expensive equipment. It needs a way for the child to enter, understand what is happening, communicate choices, and stop or change the activity safely.",
          "UNICEF’s inclusive-playground guidance emphasizes universal design, accessible paths and equipment, community consultation, and involving children and parents in planning. These ideas can guide questions about a local park, library activity, community center, or home play area without endorsing a particular venue."
        ],
        "steps": [
          "Before visiting a play space, ask about the route, entrances, surfaces, toilets, noise, shade, seating, and options for breaks.",
          "Invite the child to help choose an activity or identify what would make the space feel easier and safer to use.",
          "Bring simple adaptations that help participation, such as a familiar object, picture choices, headphones, gloves, or a way to communicate ‘stop.’",
          "Share specific access feedback with the venue and ask whether changes or quieter times are possible."
        ]
      }
    ],
    "planningSteps": [
      "Pick one everyday activity, book, or play space to make more accessible this week. Write down the child’s preferred way to join and one change that may help.",
      "Make a short resource question list: Which formats are available? What languages or communication supports are offered? Is borrowing or participation free, and are any device or service costs unknown? Who can explain local options?",
      "After trying the activity, note what worked, what was tiring or uncomfortable, and what the child chose. Keep the plan flexible and adjust it with the child’s feedback."
    ],
    "resources": [
      {
        "title": "Child Development: About",
        "url": "https://www.cdc.gov/child-development/about/index.html",
        "publisher": "Centers for Disease Control and Prevention (CDC)",
        "scope": "United States public-health information; general family guidance, not individualized medical advice",
        "description": "Explains developmental milestones as general guideposts and describes family play, singing, reading, talking, routines, and developmental monitoring. It can help families organize observations and questions without comparing children or treating the page as a diagnosis.",
        "costNote": "No-charge information on the public CDC website. Any local professional assessment or service costs are unknown and vary by location.",
        "connection": "Government/public agency",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Supporting children with disabilities and their families",
        "url": "https://knowledge.unicef.org/supporting-children-disabilities-and-their-families",
        "publisher": "UNICEF Knowledge",
        "scope": "International resource library; individual listed materials may have their own country or program scope",
        "description": "Collects resources about family bonds, participation, caregiver support, and home activities. The library points to WHO and UNICEF materials that include play and everyday activities, while leaving families to decide what is relevant and locally available.",
        "costNote": "No-charge information and resource listings on the UNICEF website. Any training, local program, equipment, or service costs are unknown.",
        "connection": "Intergovernmental nonprofit organization",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Accessible Text Formats",
        "url": "https://www.readingrockets.org/topics/assistive-technology/articles/accessible-text-formats",
        "publisher": "Reading Rockets",
        "scope": "Primarily U.S.-oriented education information; format availability varies by country, provider, and copyright system",
        "description": "Describes audio, DAISY, ePub, HTML, large print, braille, accessible PDF, text-to-speech, navigation, bookmarks, and image descriptions. Use it to organize questions for a library, publisher, school, or accessibility provider about book access.",
        "costNote": "No-charge information on the nonprofit website. Some apps or software may be free, while devices, books, memberships, or services may have costs; current costs are unknown.",
        "connection": "Nonprofit education organization",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Good Practice Guide on Building an Inclusive Children’s Playground",
        "url": "https://www.unicef.org/serbia/media/18911/file/Gude%20for%20the%20Construction%20of%20Inclusive%20Children%E2%80%99s%20Playgrounds.pdf",
        "publisher": "UNICEF Serbia",
        "scope": "Serbia-focused public-space guidance; inclusion principles may be useful elsewhere, but local requirements and conditions differ",
        "description": "Discusses universal design, accessible approaches and paths, shared play, community consultation, and involving children and parents in planning. It is useful for questions about whether a local play space supports dignity, choice, safety, and participation.",
        "costNote": "No-charge PDF information. Construction, transport, equipment, admission, or local service costs are unknown and are not provided as recommendations here.",
        "connection": "Intergovernmental nonprofit organization",
        "reviewedAt": "November 16, 2026"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/childrens-education-sources.md",
    "groupId": "learning-rights",
    "rootPath": "/childrens-education",
    "seoTitle": "Children’s Education & Resources Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "autism-neurodiversity",
    "name": "Autism & Neurodiversity",
    "description": "Respectful, all-ages information for autistic people and people with other neurodivergent ways of communicating, learning, sensing, and connecting. Explore identity, accommodations, family and peer connection, and questions that can help you plan support.",
    "intro": "Autism and neurodiversity look different from person to person. This hub uses strengths-aware, respectful language and makes room for different communication styles, sensory needs, identities, and support choices. It is for autistic people of all ages, families, friends, educators, and other supporters. No account is needed, and the information is general rather than individual medical, educational, or legal advice.",
    "why": "People often need practical support across more than one setting: home, school, work, health care, and community life. A useful plan starts with the person’s own goals, preferences, strengths, communication, sensory experience, and daily needs—not with assumptions about what autism should look like. This hub brings together accessible questions and next steps for accommodations, connection, and family or peer support. It is intentionally broader than adult-directed Self-Advocacy: adults can use it, but the focus is all-ages support and shared planning.",
    "scopeNote": "This is general information, not individual advice or a diagnosis. Some education and disability-process examples in the reviewed resources are U.S.-specific; local systems, language, and services differ elsewhere. Check with a trusted local professional or organization before making decisions about health, education, work, or services.",
    "urgentNote": "For an urgent safety or mental-health crisis, use the existing Crisis Support hub. This hub is not an emergency service and does not replace local emergency or crisis care.",
    "sections": [
      {
        "title": "Identity, strengths, and communication",
        "paragraphs": [
          "Autism is a spectrum of characteristics, strengths, needs, and challenges. A person may communicate with speech, writing, signs, pictures, devices, gestures, or a combination. Eye contact, body language, tone, movement, and social timing can differ without measuring someone’s caring, intelligence, or willingness to connect.",
          "Neurodiversity includes natural differences in how people sense, learn, focus, communicate, and relate. Ask what helps, listen to the person’s preferred words when possible, and avoid treating one person’s experience as a template for everyone else. Support should build access and well-being, not demand unnecessary masking or conformity."
        ],
        "steps": [
          "Ask, “What is the easiest way for you to communicate right now?” and offer more than one way to answer.",
          "Notice strengths, interests, and successful strategies alongside barriers or support needs.",
          "Write down preferences for conversation, processing time, sensory input, routines, and transitions.",
          "Revisit the plan with the person when needs or preferences change; include the person in decisions as much as possible."
        ]
      },
      {
        "title": "Accommodations across daily life",
        "paragraphs": [
          "An accommodation changes access, communication, or the environment so a person can participate more comfortably and reliably. Examples can include a quieter space, reduced glare, clear written instructions, extra processing time, predictable transitions, movement breaks, flexible scheduling, assistive communication, or a trusted support person. The best option depends on the person and setting.",
          "Start with the barrier and the person’s goal. Ask what has helped before, what makes the situation harder, and how you will know whether a change is useful. In the U.S., school supports may use individualized plans such as an IEP or a Section 504 plan; those terms and processes do not automatically apply in other countries or settings."
        ],
        "steps": [
          "Describe the situation in concrete terms: what task is difficult, what barrier appears, and what participation goal matters.",
          "Choose one or two low-risk changes to try, such as written instructions, a quiet option, visual cues, or extra time.",
          "Agree on how the person can request a break, clarification, alternative format, or adjustment without being punished.",
          "Record what was tried and what happened, then update the plan with the person and relevant supporters."
        ]
      },
      {
        "title": "Family, peer, and community connection",
        "paragraphs": [
          "Connection can reduce isolation and help people exchange practical ideas. Support may come from a trusted friend, sibling, caregiver, peer group, school or community center, clinician, local disability organization, or online group. A good group respects privacy, communication differences, self-identification, boundaries, and the right to disagree.",
          "Families and supporters can help by listening before solving, sharing decisions rather than taking over, and making room for rest and recovery. Peer support is not a substitute for health or crisis care, but it can help someone find language for needs, prepare questions, and learn which local options are worth exploring."
        ],
        "steps": [
          "Ask the person what kind of connection they want: information, shared activity, emotional support, advocacy, or simply company.",
          "Check whether a group explains its moderation, privacy expectations, accessibility, and safety practices before participating.",
          "Prepare a short introduction or support request in the person’s preferred format; sharing only necessary information is okay.",
          "Keep looking if a group dismisses identity, pressures disclosure, or treats one support approach as right for everyone."
        ]
      }
    ],
    "planningSteps": [
      "Make a one-page support snapshot with the person’s preferred name or terms, communication methods, strengths and interests, sensory needs, helpful accommodations, early signs of overload, and ways supporters can respond. Share it only with the person’s permission or when needed for safe support.",
      "Choose one upcoming situation and write three questions: What is the person trying to do? What barrier might get in the way? What change could make participation easier? Bring the questions to a trusted provider, teacher, employer, or community organization rather than assuming a diagnosis or service will determine the answer.",
      "Map two connection options that fit the person’s preferences, such as a peer group, family support space, disability organization, or community activity. Note the format, accessibility, privacy expectations, geographic reach, and any costs that the organization does not clearly state."
    ],
    "resources": [
      {
        "title": "Autism Spectrum Disorder (ASD)",
        "url": "https://www.cdc.gov/autism/index.html",
        "publisher": "Centers for Disease Control and Prevention (CDC)",
        "scope": "United States; federal public-health information for people with autism, families, caregivers, and professionals.",
        "description": "A starting point for signs and symptoms, screening and diagnosis, treatment and intervention information, services for children, caregiver information, and additional CDC materials.",
        "costNote": "The information page is no-charge. Costs or availability of any referenced health, education, or community service are not established here.",
        "connection": "Government / public agency",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Autism Materials and Resources",
        "url": "https://www.cdc.gov/autism/communication-resources/index.html",
        "publisher": "Centers for Disease Control and Prevention (CDC)",
        "scope": "United States; federal public-health materials with community and early-childhood resources.",
        "description": "Explains how awareness can promote inclusion and connectedness and links to CDC materials, including free developmental-monitoring resources. Use it as information, not as a requirement to pursue a particular diagnosis or intervention.",
        "costNote": "CDC materials identified as free are no-charge. Any outside service, program, or support linked from the page may have separate costs that are unknown.",
        "connection": "Government / public agency",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Autism Spectrum Disorder",
        "url": "https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder",
        "publisher": "National Institute of Mental Health (NIMH), National Institutes of Health",
        "scope": "United States; federal health information covering children, adolescents, and adults.",
        "description": "Describes the range of autistic characteristics, strengths, sensory differences, evaluation questions, services and supports, and ways to look for local resources or support groups. It emphasizes that there is no single best approach for everyone.",
        "costNote": "The publication is no-charge. The page does not establish costs for evaluations, therapies, groups, or other services.",
        "connection": "Government / public agency",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Autism and Education",
        "url": "https://autismsociety.org/resources/education/",
        "publisher": "Autism Society of America",
        "scope": "United States; nonprofit education information for autistic students, families, educators, and school personnel.",
        "description": "Provides practical, U.S.-specific explanations of individualized education supports, IEPs, Section 504 plans, accommodations, and questions families can consider before an education meeting. It distinguishes medical diagnosis from educational determination.",
        "costNote": "The information is no-charge. School, evaluation, advocacy, therapy, or other services may have costs or eligibility conditions that vary and are not determined by this page.",
        "connection": "Nonprofit disability organization",
        "reviewedAt": "November 16, 2026"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/autism-neurodiversity-sources.md",
    "groupId": "family-everyday",
    "rootPath": "/autism-neurodiversity",
    "seoTitle": "Autism & Neurodiversity Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "fitness-movement",
    "name": "Fitness & Movement",
    "description": "Inclusive movement information for disabled people, families, and supporters. Explore access adaptations, participation choices, and useful questions for qualified professionals without individualized exercise prescriptions or blanket activity targets.",
    "intro": "Movement can look different from person to person. It might mean sport, stretching, wheeling, dancing, swimming, seated activity, daily tasks, rest breaks between activities, or simply finding a place where you feel welcome. This hub helps you notice barriers, describe the support you want, and make informed choices at your own pace.",
    "why": "People can face barriers before an activity begins: an unclear route, equipment that does not fit, inaccessible information, staff assumptions, cost questions, pain or fatigue, sensory needs, communication needs, or a lack of social support. CDC, NHS, and disability-focused guidance all emphasize that inclusive movement includes choice, adaptations, accessible environments, and respectful conversations. The goal here is participation on your terms, not proving that you can meet a universal target.",
    "scopeNote": "General information only. This hub does not diagnose, assess, prescribe exercise, set activity targets, or replace advice from a qualified health, rehabilitation, or fitness professional who understands your situation. Examples are possibilities, not instructions. CDC and NCHPAD content is U.S.-focused; NHS content is UK-focused. Legal, service, and access rules can differ by place, so check local information rather than assuming a U.S. or UK statement applies globally.",
    "urgentNote": "If movement causes a new or severe symptom, or you need urgent help, use appropriate local emergency or health services. For urgent support routes, use the existing /crisis-support hub. This page is not an emergency service.",
    "sections": [
      {
        "title": "Start with access, comfort, and choice",
        "paragraphs": [
          "An accessible activity is more than an entrance ramp. Access can include a clear route, a usable bathroom, lighting, quiet or low-sensory options, captions or an interpreter, information in a format you can use, equipment that can be adjusted, and staff who ask rather than assume. CDC describes inclusion as removing physical, communication, and attitudinal barriers, while NCHPAD highlights routes, entrances, counters, bathrooms, lighting, and equipment.",
          "You can choose the kind of participation that fits today. That might be joining fully, trying a shorter or quieter session, using a seated or standing option, participating with a support person, watching first, practicing at home, or deciding not to continue. A venue’s willingness to discuss adaptations is useful information about whether it is a good fit."
        ],
        "steps": [
          "Before you go, ask the venue about the route from arrival to the activity area, usable toilets, changing space, lighting, noise, seating, and rest options.",
          "Ask what equipment can be adjusted or substituted, and whether seated, standing, low-impact, sensory-friendly, or beginner options are available.",
          "Tell staff what helps you participate, such as captions, written instructions, extra processing time, a support person, or a clear demonstration. You do not need to disclose more than you want to.",
          "Notice how the response feels. Respectful curiosity and practical problem-solving are signs of a more inclusive setting; dismissing your needs is useful information too."
        ]
      },
      {
        "title": "Adapt the activity without losing your voice",
        "paragraphs": [
          "Adaptations can change the position, pace, equipment, instructions, environment, or social format. Examples in public guidance include seated activity, adapted rowing, swimming, wheeling, resistance bands, and adapted sport. The right option depends on your preferences, access needs, health, energy, and goals, so a qualified professional can help you think through safety and alternatives.",
          "A useful conversation is collaborative. You can ask a professional to explain why an option is being suggested, what alternatives exist, what signs mean you should pause and ask for help, and how to make the plan more accessible. You can also say that your goal is enjoyment, connection, daily function, confidence, or trying something new rather than a fitness number."
        ],
        "steps": [
          "Bring a short list of what you enjoy, what has been difficult, and what support or equipment has helped before.",
          "Ask: “What adaptations could make this activity more comfortable or usable for me?” and “What other ways could I take part?”",
          "Ask how to pace, pause, communicate discomfort, and review the option if your energy, symptoms, equipment, or access changes.",
          "Choose a professional who listens to your goals and experience. Do not rely on a title or certification claim alone; ask about relevant disability and adaptation experience."
        ]
      },
      {
        "title": "Build participation around real life",
        "paragraphs": [
          "Participation is shaped by transport, time, money, weather, caregiving, fatigue, pain, confidence, social connection, and whether the activity is available in a format you can use. CDC identifies access to places and programs, social support, information, and knowledgeable professionals as common barriers. Planning around those realities is not a lack of motivation; it is part of making movement possible.",
          "You can start with a small experiment rather than a promise. Try a venue call, an accessible route check, a short session, a home-based option, or an activity with a trusted person. Keep the parts that support you and change or stop the parts that do not. There is no requirement to turn movement into a test or a competition."
        ],
        "steps": [
          "Pick one participation goal that matters to you, such as feeling more comfortable in a venue, joining a friend, practicing a daily movement, or exploring a sport.",
          "List one likely barrier and one question or support that could reduce it. If the barrier is cost, ask the provider about current fees, loan equipment, discounts, or free options; do not assume availability.",
          "Decide how you will check in with yourself during and after the activity, using your own signs of comfort, energy, pain, stress, or enjoyment.",
          "Afterward, record what made participation easier and what you want to request or change next time."
        ]
      }
    ],
    "planningSteps": [
      "Make a personal access-and-choice note: what you want to try, what helps you participate, what you prefer to avoid, and how you want staff or supporters to communicate with you.",
      "Use the venue question list to compare one or two options: route and entrance, toilets and changing space, equipment, sensory and communication supports, rest options, staff experience, session format, and current costs. Mark answers as confirmed, unclear, or not available.",
      "Prepare for a professional conversation by writing your goals, relevant changes in symptoms or energy, past helpful adaptations, questions about alternatives and pacing, and how you will decide whether the option is working for you."
    ],
    "resources": [
      {
        "title": "Increasing Physical Activity among Adults with Disabilities",
        "url": "https://www.cdc.gov/disability-and-health/conditions/physical-activity.html",
        "publisher": "Centers for Disease Control and Prevention (CDC)",
        "scope": "U.S. public-health information; includes U.S. data, guidelines, and examples of barriers and professional conversations.",
        "description": "Explains barriers, the value of asking about preferences and access, and ways health professionals can discuss options and referrals. Use it to organize questions, not as an individualized exercise plan.",
        "costNote": "The information page is available at no charge. Any services, programs, professionals, or equipment linked from it may have costs; check directly.",
        "connection": "Government/public agency.",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Disability Inclusion Strategies",
        "url": "https://www.cdc.gov/disability-inclusion/strategies/index.html",
        "publisher": "Centers for Disease Control and Prevention (CDC)",
        "scope": "U.S. public-health information on physical, communication, and attitudinal access, universal design, accommodations, and assistive technology.",
        "description": "Provides a useful framework for spotting barriers and asking whether a place, program, communication method, or support has been designed with disabled people’s input.",
        "costNote": "The information page is available at no charge. Any accommodation, device, or service may have costs; check with the provider.",
        "connection": "Government/public agency.",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Fitness advice for wheelchair users",
        "url": "https://www.nhs.uk/live-well/exercise/wheelchair-users-fitness-advice/",
        "publisher": "National Health Service (NHS)",
        "scope": "United Kingdom public-health information, with wheelchair-focused activity examples and questions to ask local facilities.",
        "description": "Shows that activity can happen in many forms and places, gives examples such as seated exercise and adapted equipment, and suggests calling facilities about access and specialist options. Its general targets should not be treated as a pass/fail test or global rule.",
        "costNote": "The NHS information page is available at no charge. Local classes, facilities, transport, equipment, or professional support may cost money; check locally.",
        "connection": "Government/public health service.",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Addressing Barriers in Fitness Centers",
        "url": "https://www.nchpad.org/resources/addressing-barriers-in-fitness-centers/",
        "publisher": "National Center on Health, Physical Activity and Disability (NCHPAD)",
        "scope": "U.S.-focused nonprofit/public-health practice guidance for fitness facilities, staff, and people with disabilities.",
        "description": "Covers built-environment barriers, staff attitudes and training, accessible formats, seated and standing choices, and ways to partner with disabled people when assessing a space.",
        "costNote": "The resource information is available at no charge. Training, memberships, equipment, or facility services mentioned may have costs; check with the provider.",
        "connection": "Nonprofit/public-health practice center connection; U.S.-focused.",
        "reviewedAt": "November 16, 2026"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/fitness-movement-sources.md",
    "groupId": "health-wellbeing",
    "rootPath": "/fitness-movement",
    "seoTitle": "Fitness & Movement Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "health-nutrition",
    "name": "Health & Nutrition",
    "description": "Accessible food routines, general nutrition information, and finding qualified help for disabled people, families, and supporters.",
    "intro": "Food routines can be easier to manage when information is clear, choices are flexible, and the setting works for the person using it. This hub offers general nutrition information, practical ways to organize meals and food tasks, and questions to take to a qualified professional when more help is wanted.",
    "why": "Disabled people may face access barriers when shopping, preparing food, reading labels, joining a nutrition program, or communicating with a provider. A useful starting point is not a perfect menu. It is a routine that fits the person, the available tools, the budget and time, the household, and the person’s communication and access needs. Public agencies and disability-focused health resources also emphasize welcoming, accessible services and clear communication.",
    "scopeNote": "General information only. This hub does not prescribe a diet, recommend supplements, give swallowing or feeding instructions, make treatment claims, or replace advice from a qualified professional who knows the person’s situation. Several resources below are U.S.-based; their service or process information may not apply elsewhere. Fees, insurance coverage, appointment availability, and local services can vary and should be checked directly.",
    "urgentNote": "If there is an urgent health or safety concern, use the existing Crisis Support hub or local emergency and urgent-care routes. This hub is not an emergency service.",
    "sections": [
      {
        "title": "Build a food routine that fits real life",
        "paragraphs": [
          "Start with the tasks that already happen: choosing food, shopping, storing it, preparing it, eating, and cleaning up. A routine can be written, pictured, spoken, or kept in a phone. It can use repeat meals, ready-to-eat items, shared tasks, or reminders. The aim is a workable pattern, not a test of independence or willpower.",
          "General nutrition information often begins with variety across food groups and with practical planning such as a short shopping list. Adapt the format and the amount of planning to the person’s energy, sensory preferences, mobility, memory, communication style, and available support."
        ],
        "steps": [
          "Write down the food tasks that feel easy, tiring, confusing, or inaccessible.",
          "Choose one small routine to make more predictable, such as a usual breakfast time or a short shopping list.",
          "List helpful tools or supports, such as delivery, a larger-print list, voice reminders, adapted utensils, or a trusted helper.",
          "Review the routine after a week and keep, change, or remove one part based on what actually worked."
        ]
      },
      {
        "title": "Make information and food spaces easier to use",
        "paragraphs": [
          "Accessibility includes the place, the information, and the interaction. A food program, class, store, or appointment may be easier to use when there is clear communication, enough time, a reachable layout, accessible digital material, and a way to share access needs without having to explain them repeatedly.",
          "When comparing a resource, ask what format it uses and what support it can provide. Do not assume that a service is accessible because it uses the word accessible. Ask for the details that matter to the person."
        ],
        "steps": [
          "Ask whether information is available in the person’s preferred format, language, communication method, or reading level.",
          "Ask about practical access details, such as physical entry, seating, lighting, captions, remote participation, or extra time.",
          "Ask who to contact if the first arrangement does not work and write down the response.",
          "Invite the person using the service to say what makes the setting comfortable, respectful, and usable."
        ]
      },
      {
        "title": "Find qualified help and prepare useful questions",
        "paragraphs": [
          "A registered dietitian nutritionist or nutrition and dietetics technician may be one option for general food and nutrition questions. Professional directories can help you search by location, specialty, language, and payment or insurance information. A directory listing is a place to start, not a guarantee that a particular person is the right fit.",
          "Before contacting someone, decide what kind of help is wanted: organizing everyday food routines, finding accessible information, discussing a life change, or locating local supports. Ask about credentials, experience with disability and access needs, appointment format, communication supports, privacy, and fees."
        ],
        "steps": [
          "Write three questions and the access supports needed for the conversation.",
          "Check the person’s professional credentials and ask what kinds of general nutrition help they provide.",
          "Ask about language, communication format, accessibility, appointment length, cancellations, and any costs before booking.",
          "After the conversation, note what was clear, what remains unanswered, and whether another professional or service is needed."
        ]
      }
    ],
    "planningSteps": [
      "Make a one-page food-routine map: what happens now, what is difficult, what support is available, and one change to try.",
      "Create an access-question card for stores, programs, or appointments. Include preferred communication, format, physical access, timing, and who should be contacted about adjustments.",
      "Prepare a qualified-help checklist with the person’s questions, relevant context they choose to share, credentials to verify, and questions about cost and service format."
    ],
    "resources": [
      {
        "title": "Healthy eating, nutrition, and diet",
        "url": "https://www.nia.nih.gov/health/healthy-eating-nutrition-and-diet",
        "publisher": "National Institute on Aging, National Institutes of Health",
        "scope": "United States; general public information with an older-adult focus",
        "description": "General information about food choices, variety across food groups, meal planning, sample menus, shopping lists, food labels, and common barriers to healthy eating.",
        "costNote": "No-charge online information. Any local food, professional, or delivery services mentioned or found separately may have their own costs; not stated here.",
        "connection": "U.S. government agency",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Disability Resources",
        "url": "https://acl.gov/senior-nutrition/disability-resources",
        "publisher": "Administration for Community Living, U.S. Department of Health and Human Services",
        "scope": "United States; resources for senior nutrition programs and people with disabilities",
        "description": "A collection focused on welcoming and accessible nutrition-program environments, including communication, low-vision access, telewellness, and related inclusion resources.",
        "costNote": "No-charge online resource collection. Costs or eligibility for any linked local program are not established here and should be checked directly.",
        "connection": "U.S. government agency",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Find a Nutrition Expert",
        "url": "https://www.eatright.org/find-a-nutrition-expert",
        "publisher": "Academy of Nutrition and Dietetics",
        "scope": "Directory primarily serving people seeking nutrition professionals; location and provider availability vary",
        "description": "A directory of listed registered dietitian nutritionists and nutrition and dietetics technicians, with search options that may include location, specialty, language, and insurance or payment information.",
        "costNote": "The directory page is available without a charge. Professional appointments, insurance coverage, and other services may cost money; confirm directly with the provider.",
        "connection": "Professional association; nonprofit status and individual provider arrangements are not assumed here",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "National Center on Health, Physical Activity & Disability",
        "url": "https://www.nchpad.org/",
        "publisher": "National Center on Health, Physical Activity & Disability (NCHPAD), headquartered at the University of Alabama at Birmingham",
        "scope": "United States; disability-focused health, wellness, and physical-activity information across the lifespan",
        "description": "A disability and public-health resource center describing evidence-based wellness resources, programs, communication, and access for people with mobility limitations and others seeking disability-inclusive information.",
        "costNote": "No-charge website information is indicated on the reviewed page. Any specific program, partnership, or service may have separate terms or costs; check directly.",
        "connection": "U.S.-based public-health resource center connected with a public university",
        "reviewedAt": "2026-11-16"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/health-nutrition-sources.md",
    "groupId": "health-wellbeing",
    "rootPath": "/health-nutrition",
    "seoTitle": "Health & Nutrition Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "mental-health-trauma",
    "name": "Mental Health & Trauma",
    "description": "Trauma-informed practical support for understanding common reactions, choosing coping and connection options, finding qualified help, and making a non-emergency support plan. General information only; no diagnosis or therapy service is provided.",
    "intro": "Trauma can affect thoughts, feelings, sleep, body responses, relationships, and daily routines. You do not have to explain everything or decide everything at once. This hub offers practical questions and small next steps for you, a family member, or a supporter. Choose what feels safe and useful, and pause when you need to.",
    "why": "People affected by trauma often need support that protects safety, respects choice, and avoids forcing disclosure. A clear starting place can make it easier to notice what is happening, reconnect with trusted people, and decide whether to seek qualified help. This hub brings those choices together without diagnosing anyone or promising a particular outcome.",
    "scopeNote": "This is general educational information, not individual medical, mental-health, legal, or crisis advice. It is written for disabled people, families, and supporters and does not assume a particular diagnosis, communication style, culture, or care system. The NIMH pathways and 988 information in the reviewed sources are U.S.-specific; do not apply U.S. processes or contacts globally. Availability, accessibility, privacy, wait times, qualifications, coverage, and costs vary. Ask local services what they can provide.",
    "urgentNote": "If there is immediate danger, an urgent safety concern, or thoughts of suicide, use the existing /crisis-support route for urgent assistance. This hub is for non-emergency information and planning; it does not monitor risk or provide emergency response.",
    "sections": [
      {
        "title": "Start with safety, choice, and what you notice",
        "paragraphs": [
          "A trauma-informed approach begins with physical and emotional safety. It also values trust, transparency, peer support, collaboration, and your voice and choices. You can ask for information before agreeing, request an accommodation, choose how much to share, and stop or reschedule a conversation when it is not workable.",
          "After a frightening or dangerous event, people may feel anxious, sad, angry, numb, distracted, or on edge. Sleep changes, body symptoms, unwanted memories, avoidance, and pulling away from others can also happen. Reactions often lessen with time, but support may be useful when they continue or interfere with daily life. These signs are prompts to seek support, not a diagnosis."
        ],
        "steps": [
          "Name one situation, place, conversation, or body signal that feels less safe or more difficult right now.",
          "Choose one immediate comfort or accessibility adjustment, such as a quieter space, a support person, a communication aid, predictable steps, or a break.",
          "Write down what you want to control in the next conversation: what you share, who is present, the pace, and how you will pause.",
          "Ask a trusted person, ‘What helps you support me without making decisions for me?’"
        ]
      },
      {
        "title": "Coping and connection without pressure",
        "paragraphs": [
          "Coping does not have to mean pushing through. Small, repeatable actions can help you get through a difficult moment: orienting to the present, resting, eating or drinking when possible, reducing avoidable stress, or using a grounding practice that feels comfortable. WHO’s self-help guide offers optional skills for coping with stress and can be used alone or with audio exercises.",
          "Connection can be practical as well as emotional. A trusted person might sit with you, help with an appointment question, communicate in your preferred way, or help notice changes in sleep and daily functioning. You can choose peer, family, community, disability, cultural, or professional support, and you can change your mind."
        ],
        "steps": [
          "Pick one two-minute action that brings attention to the present, such as noticing five things you can see or feeling your feet supported; stop if it increases distress.",
          "Make a short list of two people or groups you could contact, plus the safest way and best time to reach them.",
          "Use a simple request: ‘Please listen,’ ‘Please help me plan,’ or ‘Please help me find a qualified professional.’",
          "Notice whether a coping activity leaves you steadier, unchanged, or worse, and keep only what feels supportive."
        ]
      },
      {
        "title": "Seeking qualified help and asking useful questions",
        "paragraphs": [
          "Consider professional help when reactions do not improve, become harder to manage, or interfere with sleep, relationships, work, study, care, or daily life. A primary care clinician, local health service, school or workplace support, professional directory, or community organization may be a starting point. The best route depends on where you live and what access needs, privacy needs, and preferences you have.",
          "You can ask a potential provider how they work with trauma, disability, communication differences, interpreters, sensory needs, supporters, consent, privacy, and pacing. A provider should be able to explain their role and limits in plain language. You do not need to accept a service that does not respect your safety or choices."
        ],
        "steps": [
          "Write three questions before contacting a service: What support do you offer? What accessibility options are available? What should I expect at the first contact?",
          "Ask how the person is qualified for the support offered and whether they have relevant experience; verify details directly with the provider or local professional body where appropriate.",
          "Ask about communication, privacy, cancellation, costs, coverage, and alternatives before sharing more personal information than you want to share.",
          "If the first route is not a fit, ask for another referral or try a different route rather than treating one barrier as a failure."
        ]
      }
    ],
    "planningSteps": [
      "Make a one-page support preferences note: what helps, what can be overwhelming, communication and accessibility needs, who may be involved, and how you want people to ask before acting.",
      "Create a non-emergency contact map with a trusted person, a qualified-help route, a peer or community option, and a backup route. Record questions to ask, not promises about access, cost, or timing.",
      "Choose a check-in routine for the next week: what you will notice about sleep, daily functioning, connection, and distress; who can check in; and what change would lead you to seek more support. Keep urgent concerns on /crisis-support."
    ],
    "resources": [
      {
        "title": "Trauma-Informed Approaches and Programs",
        "url": "https://www.samhsa.gov/mental-health/trauma-violence/trauma-informed-approaches-programs",
        "publisher": "Substance Abuse and Mental Health Services Administration (SAMHSA)",
        "scope": "United States; organization and service-system approach",
        "description": "Explains trauma-informed practice and principles including safety, peer support, trust, collaboration, and empowerment, voice, and choice. Useful for preparing questions about how a service works.",
        "costNote": "No-charge public information; any service costs are unknown.",
        "connection": "U.S. government agency",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Coping With Traumatic Events",
        "url": "https://www.nimh.nih.gov/health/topics/coping-with-traumatic-events",
        "publisher": "National Institute of Mental Health (NIMH), National Institutes of Health",
        "scope": "General education; U.S.-specific urgent contact information appears on the source page",
        "description": "Describes common emotional and physical reactions after traumatic events, signs that professional help may be useful, and the importance of support when symptoms persist or disrupt daily life.",
        "costNote": "No-charge public information; any clinical or other service costs are unknown.",
        "connection": "U.S. government agency",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Help for Mental Illnesses",
        "url": "https://www.nimh.nih.gov/health/find-help",
        "publisher": "National Institute of Mental Health (NIMH), National Institutes of Health",
        "scope": "United States-oriented ways to look for mental-health support",
        "description": "Lists possible starting points such as primary care, state or county services, professional directories, schools, insurance resources, and employee assistance programs. Use it to organize questions and compare routes, not as a guarantee of availability.",
        "costNote": "No-charge public information; coverage, eligibility, availability, and service costs vary and are unknown here.",
        "connection": "U.S. government agency",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Doing What Matters in Times of Stress: An Illustrated Guide",
        "url": "https://www.who.int/publications/i/item/9789240003927",
        "publisher": "World Health Organization (WHO)",
        "scope": "Global; for anyone experiencing stress, wherever they live",
        "description": "A practical self-help guide for coping with adversity. WHO says it can be used for a few minutes each day, alone or with accompanying audio exercises. It is optional self-directed information, not therapy or urgent help.",
        "costNote": "No-charge public guide information; any service costs are unknown.",
        "connection": "Intergovernmental public-health organization",
        "reviewedAt": "2026-11-16"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/mental-health-trauma-sources.md",
    "groupId": "health-wellbeing",
    "rootPath": "/mental-health-trauma",
    "seoTitle": "Mental Health & Trauma Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "santa-kindness",
    "name": "Santa, Kindness & Inclusion",
    "description": "Inclusive holiday ideas that make room for different beliefs, sensory needs, communication styles, and budgets. No gifts, photos, letters, or celebration are required.",
    "intro": "The holidays can be meaningful, ordinary, quiet, or not part of someone’s life at all. This hub offers ways to create welcome without assuming that everyone celebrates Santa or any holiday. Choose what feels right, adapt it for disability and sensory comfort, and let people join, change plans, or opt out without pressure.",
    "why": "Belonging is not something a person has to earn by smiling, participating, accepting a gift, hugging, posing for a photo, or following a tradition. A kind holiday activity can be free and small: making space, noticing someone’s effort, sharing time, or offering a genuine choice. Inclusive planning also protects privacy by keeping children’s photos, letters, names, and contact details out of public collection channels.",
    "scopeNote": "General information for disabled people, families, supporters, and community helpers. The FTC privacy source is U.S.-specific and should not be treated as a global legal rule. The sensory guidance from the National Autistic Society is practical guidance from a UK organization, not a universal service or legal requirement. Adapt ideas to the person, setting, culture, faith or non-faith, age, communication, and access needs. No account is needed for this hub.",
    "urgentNote": "This hub is not crisis support or individual advice. If there is an urgent safety or mental-health concern, use the existing crisis-support route or local emergency services where appropriate.",
    "sections": [
      {
        "title": "Make kindness free, flexible, and real",
        "paragraphs": [
          "Kindness does not need a present, a purchase, or a holiday label. Offer choices such as a kind note, a shared song or story, helping with a task, checking in by text, making a quiet craft from materials already at home, or simply sitting together. A person can choose a different activity or no activity.",
          "Keep the focus on mutual respect rather than performance. Do not require gratitude, a particular facial expression, a public post, or an explanation for opting out. A small action is enough, and it is also fine to do nothing festive."
        ],
        "steps": [
          "Ask, ‘Would you like company, practical help, a kind message, or quiet time?’ and accept the answer.",
          "Choose one no-cost action: thank someone specifically, share a meal already available, offer a break, or help complete a routine task.",
          "Use a blank card, paper, voice note, or private message only if the recipient wants it; never make a child’s message or image public by default.",
          "Remove the pressure to give, receive, react, attend, or celebrate. Say clearly that ‘not today’ is welcome."
        ]
      },
      {
        "title": "Plan for consent, privacy, and sensory comfort",
        "paragraphs": [
          "Before an activity, explain what will happen in plain language: who may be there, how long it may last, what sounds or smells to expect, and how to leave. Ask the person who will take part what would help. Consent can be ongoing; a yes at the start does not require staying to the end.",
          "Respect communication that is spoken, signed, written, device-based, or shown through behavior. Do not force hugs, eye contact, costumes, food, conversation, photos, or participation. Keep children’s names, letters, recordings, and images private rather than inviting public submissions."
        ],
        "steps": [
          "Offer a clear opt-in and opt-out: ‘You can join, watch, take a break, or leave.’",
          "Create a calm option with lower light, less noise, no strong scents, comfortable clothing, and room to move or stim.",
          "Share a simple plan and a stop signal; build in breaks and an agreed end time.",
          "Ask before touching or photographing. If the answer is unclear or changes, do not touch or share the image."
        ]
      },
      {
        "title": "Make belonging broad enough for every belief",
        "paragraphs": [
          "Use welcoming language such as ‘holiday season,’ ‘winter,’ ‘year-end,’ or the person’s own words. Santa can be an optional story or pretend-play character, not a required belief or the center of every activity. Include people who celebrate different traditions, no tradition, or a difficult season, without asking them to explain or represent a whole group.",
          "A shared activity can be about care rather than a specific faith: decorating with colors or textures chosen by participants, noticing helpful acts, drawing a place that feels safe, reading a story about friendship, or making a plan for rest. Avoid claiming that one tradition is universal."
        ],
        "steps": [
          "Ask what language, symbols, foods, dates, and traditions feel comfortable instead of guessing.",
          "Offer a non-holiday option alongside any seasonal activity, with no penalty or extra attention for choosing it.",
          "Let participants adapt the activity: observe instead of perform, use an AAC device or writing, change the materials, or leave.",
          "Check the room for exclusionary assumptions and replace ‘everyone does this’ with ‘some people choose this.’"
        ]
      }
    ],
    "planningSteps": [
      "Make a one-page comfort plan: preferred communication, sensory supports, foods or textures to avoid, a break space, a stop signal, and the person’s preferred end time.",
      "Create a no-cost kindness menu with five options, including one quiet option and one non-holiday option. Mark each as join, watch, adapt, or skip.",
      "Write a privacy promise for helpers: no public child photos, letters, names, recordings, or contact details; ask before private sharing and respect a no."
    ],
    "resources": [
      {
        "title": "Protecting Your Child’s Privacy Online",
        "url": "https://consumer.ftc.gov/articles/protecting-your-childs-privacy-online",
        "publisher": "Federal Trade Commission (FTC)",
        "scope": "United States; online services and children under 13 covered by COPPA",
        "description": "Plain-language U.S. consumer guidance explaining that covered sites and services must provide notice and obtain parental consent before collecting, using, or disclosing a child’s personal information. It lists names, contact details, location, photos, videos, and audio as examples and explains review, withdrawal, and deletion rights.",
        "costNote": "Information is available at no charge. Any separate legal, technology, or service costs are unknown.",
        "connection": "Government source; U.S.-specific legal and consumer guidance, not a global rule.",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "What you need to know about ‘sharenting’",
        "url": "https://www.unicef.org/parenting/child-care/sharenting",
        "publisher": "UNICEF",
        "scope": "Global parenting information about children’s privacy, autonomy, and consent online",
        "description": "Guidance on considering a child’s views before sharing photos or stories, avoiding overly personal or embarrassing content, and talking with children and other adults about sharing preferences. Useful for keeping holiday photos, letters, and stories private by default.",
        "costNote": "Information is available at no charge. Any optional device, platform, or service costs are unknown.",
        "connection": "International public-interest organization; practical guidance, not jurisdiction-specific legal advice.",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Christmas tips for autistic people and families",
        "url": "https://www.autism.org.uk/advice-and-guidance/going-out-leisure-and-travel/christmas",
        "publisher": "National Autistic Society",
        "scope": "United Kingdom publisher; practical guidance that can be adapted elsewhere for autistic people and families",
        "description": "Suggestions for planning ahead, involving the autistic person in adjustments, offering alternatives or non-participation, reducing bright lights, scents, noise, and social pressure, and building in calm spaces, sensory tools, breaks, and a plan for overwhelm.",
        "costNote": "Information is available at no charge. Any equipment, travel, event, or support costs are unknown.",
        "connection": "Nonprofit disability organization; practical information, not an appointment or guaranteed service.",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Do Good December and monthly action calendars",
        "url": "https://actionforhappiness.org/all-calendars",
        "publisher": "Action for Happiness",
        "scope": "General international online activity ideas; language availability varies",
        "description": "Free calendar pages with daily ideas for small acts of kindness and happier living, including Do Good December. The ideas can be selected, adapted, or skipped to fit disability, culture, belief, energy, and budget.",
        "costNote": "The calendar pages are presented as free to download or print. Optional app, device, internet, printing, or data costs are unknown.",
        "connection": "Nonprofit organization; informational activity resource, not a public benefit or required program.",
        "reviewedAt": "2026-11-16"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/santa-kindness-sources.md",
    "groupId": "community-participation",
    "rootPath": "/santa-kindness",
    "seoTitle": "Santa, Kindness & Inclusion Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "travel-recreation",
    "name": "Travel & Recreation",
    "description": "Accessible leisure, outings, transport preparation, and practical ways to check accessibility with providers before you go.",
    "intro": "Make room for enjoyable outings by planning around your access needs, the journey, and the details a provider can confirm. This hub helps you prepare questions, communicate clearly, and check the actual route, facilities, and supports for a specific trip or activity. You do not need an account to use it.",
    "why": "Travel and recreation can be more manageable when accessibility is treated as a set of details to verify rather than a label to trust. A destination, vehicle, venue, or program may work well for one person and not another. The goal is to help disabled people, families, and supporters make informed plans for leisure and everyday outings without promising availability or calling any accommodation universally accessible.",
    "scopeNote": "This hub covers leisure trips, day outings, recreation, and transport preparation. It is not a booking service and does not check live availability. It does not make blanket accessible-hotel or accessible-destination claims. Planned medical care travel belongs at /medical-tourism. U.S.-specific information is labeled in the resources below and should not be treated as global legal or process guidance.",
    "urgentNote": "This is general information, not individual advice. For an urgent safety or crisis situation, use the existing Crisis Support hub rather than a leisure-planning guide.",
    "sections": [
      {
        "title": "Plan the outing around your real access needs",
        "paragraphs": [
          "Start with what you need to participate comfortably and safely, not just a diagnosis or an accessibility label. Think about the full experience: getting there, moving through the site, using a bathroom, taking breaks, communicating, managing noise or light, and leaving if plans change.",
          "A short checklist can reduce surprises. Write down the questions that matter for this outing and decide which answers must be confirmed before you go. Needs can differ between travelers, even when they use similar mobility, sensory, communication, or cognitive supports."
        ],
        "steps": [
          "Describe the route and activity in concrete terms: surfaces, steps, distance, seating, transfers, water, crowds, lighting, sound, and rest points.",
          "List the supports or equipment you may bring, including a mobility device, communication aid, medication, service animal, or sensory support.",
          "Ask whether information is available in a format you can use, such as large print, captions, audio, text, or plain language.",
          "Make a backup plan for fatigue, weather, delays, a closed feature, or a route that does not work as expected."
        ]
      },
      {
        "title": "Prepare and communicate with transport providers",
        "paragraphs": [
          "Contact each provider involved in the journey rather than assuming one confirmation covers the whole route. Tell them what assistance or equipment you need and ask what the process is for boarding, transfers, storage, seating, and changes. For air travel in the United States, the Department of Transportation recommends confirming needs with all airlines involved and carrying written device instructions when useful.",
          "Keep important items and instructions easy to reach. If a mobility device or other assistive equipment is checked or handled, a photo and clear assembly, disassembly, or stowage instructions can help communicate how it should be treated. Provider procedures vary by country, company, vehicle, and trip."
        ],
        "steps": [
          "Ask the transport provider for the correct accessibility or assistance contact, then repeat your needs in specific terms rather than only saying “accessible.”",
          "Confirm where and when assistance begins, including connections, boarding, arrival, and retrieval of equipment.",
          "Ask about vehicle or station details that affect you: steps, ramps, lifts, aisle or seating space, restroom access, quiet areas, and service-animal procedures.",
          "Recheck the journey status and any changes before leaving, and allow time for check-in, security, boarding, or transfers."
        ]
      },
      {
        "title": "Check the actual destination or activity before committing",
        "paragraphs": [
          "A generic answer that a place is accessible may not tell you whether the specific activity will work for you. NCHPAD recommends asking to speak with the person responsible for accessibility or inclusion and then asking questions tied to your needs. Ask for descriptions of the route, surfaces, bathrooms, seating, communication supports, service-animal policy, and program modifications.",
          "For a U.S. national park or other public site, use the individual site’s contact information because conditions and features can differ. Ask what is available on the date and route you are considering, and request written confirmation when that will make planning easier."
        ],
        "steps": [
          "Request the accessibility or inclusion contact instead of relying on a general front desk answer.",
          "Ask for measurable or observable details: surface type, slopes or steps, doorway and bathroom setup, seating, parking, distance, shade, and rest areas.",
          "Ask whether interpreters, captions, tactile or audio information, alternative formats, quiet options, or program modifications are available and how to request them.",
          "Confirm what is actually open or offered for your visit and what may be temporary, weather-dependent, or subject to change."
        ]
      }
    ],
    "planningSteps": [
      "Create a one-page access checklist for the outing: transport, route, facilities, communication, sensory needs, equipment, and a backup plan.",
      "Draft a short provider message that explains what you need, asks for the right accessibility contact, and requests concrete details instead of a general accessibility label.",
      "After the outing, note what matched the provider’s description, what differed, and what you would ask next time. Share only what you are comfortable sharing."
    ],
    "resources": [
      {
        "title": "General Travel Tips for Persons with Disabilities",
        "url": "https://www.transportation.gov/individuals/aviation-consumer-protection/general-travel-tips-persons-disabilities",
        "publisher": "U.S. Department of Transportation",
        "scope": "United States; air travel and airline disability-accommodation preparation",
        "description": "Official U.S. guidance on confirming needs with all airlines involved, checking status, allowing extra time, preparing instructions for assistive devices, and asking for the airline’s Complaints Resolution Official when an air-travel disability issue arises.",
        "costNote": "Information is no-charge. Any transport, assistance, communication, or equipment costs are not established by this resource and may vary.",
        "connection": "Government agency; U.S.-specific public information, not a booking or travel provider.",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Plan Your Visit: Accessibility",
        "url": "https://www.nps.gov/subjects/accessibility/plan-your-visit.htm",
        "publisher": "National Park Service",
        "scope": "United States; National Park Service parks and public-site visit planning",
        "description": "Explains that visitors should contact the individual park ahead of time with disability-related questions or requests for reasonable modifications, with examples such as interpreters, accessible campsites, and accessible transportation options.",
        "costNote": "Information is no-charge. Park entry, camping, transport, or other site costs are not determined here and may vary by park and activity.",
        "connection": "U.S. government public agency; not a commercial booking service.",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "What to Know Before You Go: The Big Questions to Ask Before Arriving at Your Accessible Recreation Destination",
        "url": "https://www.nchpad.org/resources/what-to-know-before-you-go-the-big-questions-to-ask-before-arriving-at-your-accessible-recreation-destination/",
        "publisher": "National Center on Health, Physical Activity and Disability (NCHPAD)",
        "scope": "General recreation planning; practical questions for facilities, programs, venues, campsites, and outdoor destinations",
        "description": "A nonprofit disability and health resource that recommends finding the accessibility or inclusion contact and asking concrete questions about routes, surfaces, parking, bathrooms, alternative formats, interpreters, service animals, seating, and program modifications.",
        "costNote": "Information is no-charge. Any admission, participation, equipment, support-person, or program costs must be confirmed with the specific provider.",
        "connection": "Nonprofit organization and public-facing information resource; not an endorsement of any destination or provider.",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Traveling with a Disability: A Guide to Accessibility",
        "url": "https://ucp.org/traveling-with-a-disability-a-guide-to-accessibility/",
        "publisher": "United Cerebral Palsy (UCP)",
        "scope": "General travel planning; disability-community perspective with examples involving air, rail, bus, and sensory preparation",
        "description": "A general planning guide encouraging travelers to use a checklist, communicate with transport providers in advance, prepare for busy hubs, and consider personal sensory or communication supports. Examples are suggestions, not guarantees that a provider offers a service.",
        "costNote": "Information is no-charge. Any transport, app, equipment, access, or support costs are unknown and should be checked with the relevant provider.",
        "connection": "Nonprofit disability organization; informational guide, not a booking service or certification of providers.",
        "reviewedAt": "November 16, 2026"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/travel-recreation-sources.md",
    "groupId": "community-participation",
    "rootPath": "/travel-recreation",
    "seoTitle": "Travel & Recreation Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "wandering-safety",
    "name": "Wandering & Elopement Safety",
    "description": "Person-centered ideas for reducing wandering risk, supporting communication, and preparing a safe response if a vulnerable person is missing.",
    "intro": "Wandering or elopement can be a way a person seeks comfort, movement, a familiar place, a special interest, or relief from overwhelming surroundings. This hub helps the person, family, and supporters plan around their preferences and communication style without treating movement as wrongdoing. It offers general information, not individual medical, legal, or emergency advice.",
    "why": "A plan made with the person can preserve dignity while making it easier to notice patterns, reduce avoidable hazards, and tell helpers what works. Good preparation includes communication supports, familiar people and places, a recent photo, and clear information about what to do if the person is not where expected. Safety planning should not rely on restraint, seclusion, coercive confinement, or invasive tracking.",
    "scopeNote": "This is general information for disabled people, families, and supporters. Sources and emergency examples are primarily U.S.-specific; local emergency numbers, disability services, search practices, and privacy rules differ elsewhere. Adapt suggestions with the person and their trusted supporters. No account is needed.",
    "urgentNote": "If there is immediate danger, or a vulnerable person is missing, contact local emergency services now and say that the person is vulnerable, disabled, or has dementia/autism as relevant. Share the person’s communication needs, likely destinations, hazards such as water or traffic, and whether they may hide or not respond to their name. Do not wait for a website checklist. The existing crisis-support hub handles urgent routes.",
    "sections": [
      {
        "title": "Understand the person’s pattern and communication",
        "paragraphs": [
          "Start with curiosity rather than blame. Notice when movement happens, what came before it, where the person seems to be going, and what helps them feel oriented. The reason may be a need for movement, a familiar routine, a special interest, sensory regulation, or a wish to leave an overwhelming situation.",
          "Ask the person how they prefer to communicate. A person may use speech, signs, pictures, a device, gestures, writing, or behavior. Some people may not answer when their name is called or may hide when stressed, so a calm, familiar approach can be more useful than repeated loud calls."
        ],
        "steps": [
          "Record patterns together: time, place, trigger, destination, and what helped.",
          "Make a one-page communication profile with preferred words, signs, devices, sensory needs, calming interests, and trusted people.",
          "List likely destinations and special interests, including former homes, workplaces, parks, water, transit, or enclosed spaces when relevant.",
          "Practice a respectful check-in: offer a choice, reduce questions, and give time to respond."
        ]
      },
      {
        "title": "Make everyday spaces safer without taking away dignity",
        "paragraphs": [
          "Use the least restrictive changes that fit the person and the setting. Meaningful activity, movement, rest, food, hydration, toileting, and predictable routines may reduce distress or restlessness. Create safe places to explore instead of treating every attempt to move as a problem.",
          "Use visible reminders, door alerts, lighting, signs, or other environmental supports only in ways that respect the person’s rights and do not trap them. Keep emergency access available. Optional identification or communication tools should be discussed with the person and chosen with attention to privacy, consent, comfort, and cost."
        ],
        "steps": [
          "Check routes to immediate hazards such as water, traffic, stairs, heat, cold, or unsafe equipment, and reduce hazards where practical.",
          "Agree on who checks in at higher-risk times and how the person can ask for a break, walk, help, or a familiar activity.",
          "Keep a current photo and a short communication profile in a secure place that trusted supporters can access if needed.",
          "Tell trusted neighbors, staff, or local responders what respectful support looks like, only with the person’s agreement where possible."
        ]
      },
      {
        "title": "Prepare a calm, fast missing-person response",
        "paragraphs": [
          "Decide in advance who will call local emergency services, who will stay at the last-seen location, and who can share the photo and communication profile. If the person is missing or in danger, emergency services come first; a family search should never delay the call when risk is high.",
          "Tell responders what makes this person different from a typical missing-person search: likely destinations, water or traffic risks, mobility needs, sensory triggers, whether they may hide, and whether they may not respond to their name. When the person is found, approach with the least stressful familiar communication and avoid crowding, scolding, or sudden demands."
        ],
        "steps": [
          "Call local emergency services immediately when there is immediate danger or a vulnerable person is missing; state the person’s disability or dementia/autism information and urgent hazards.",
          "Give responders a recent photo, clothing description, last-known location and time, mobility details, likely destinations, and effective communication supports.",
          "Search only where it is safe and useful while coordinating with responders; prioritize nearby hazards identified in the person’s plan.",
          "When the person is located, reduce noise and helpers, use the agreed communication method, offer water or a familiar support, and seek medical help for injury or distress."
        ]
      }
    ],
    "planningSteps": [
      "With the person and trusted supporters, complete a one-page communication and sensory profile: how the person communicates, what they understand, what helps, what can overwhelm them, and how to approach them.",
      "Create a likely-destinations and hazards map. Mark familiar places, water, roads, transit, enclosed spaces, and the safest routes or meeting points; review it after changes in home, school, work, or routine.",
      "Make a response card for supporters and responders with a recent photo, identifying details, last-known information, emergency contacts, communication needs, and the person’s preferred respectful approach. Store it securely and review it regularly."
    ],
    "resources": [
      {
        "title": "Coping With Alzheimer’s Behaviors: Wandering and Getting Lost",
        "url": "https://www.nia.nih.gov/health/alzheimers-changes-behavior-and-communication/coping-alzheimers-behaviors-wandering-and",
        "publisher": "National Institute on Aging (NIA), National Institutes of Health",
        "scope": "United States; federal health information focused on Alzheimer’s disease and caregiving.",
        "description": "Practical preparation ideas include identification, a recent photo or video, informing trusted local people, and environmental safety checks. It also links to dementia information and referral support.",
        "costNote": "Information is no-charge. Any third-party safe-return program, device, or service may have its own costs; verify directly.",
        "connection": "U.S. government public-health agency; not a commercial endorsement.",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Wandering",
        "url": "https://www.alz.org/help-support/caregiving/stages-behaviors/wandering",
        "publisher": "Alzheimer’s Association",
        "scope": "United States; nonprofit information for people living with dementia and care partners.",
        "description": "Covers possible patterns, meaningful routines, home and travel preparation, likely destinations, recent photos, and actions when someone with dementia is missing. Its emergency timing examples are U.S.-specific and should not delay calling when danger is apparent.",
        "costNote": "The webpage information is no-charge. Any local program, product, or service linked from it may have separate costs; verify directly.",
        "connection": "U.S. nonprofit organization; not a government agency or commercial product endorsement.",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Autism & Wandering",
        "url": "https://www.missingkids.org/theissues/autism",
        "publisher": "National Center for Missing & Exploited Children (NCMEC)",
        "scope": "United States; nonprofit resources focused on missing children and young people on the autism spectrum, caregivers, and first responders.",
        "description": "Explains possible elopement triggers and destinations, communication differences during a search, water and traffic risks, and free preparation resources for caregivers and responders.",
        "costNote": "The listed information and several educational resources are no-charge. Any outside product, app, training arrangement, or local service may have costs; verify directly.",
        "connection": "U.S. nonprofit organization; it may reference public agencies and commercial products, but this hub does not endorse them.",
        "reviewedAt": "November 16, 2026"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/wandering-safety-sources.md",
    "groupId": "family-everyday",
    "rootPath": "/wandering-safety",
    "seoTitle": "Wandering & Elopement Safety Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "communication-accessibility",
    "name": "Communication & Accessibility",
    "description": "Practical guidance for making communication clearer, more accessible, and more respectful. Learn how to share communication preferences, use plain language, plan accommodations, and support meaningful participation.",
    "intro": "Communication works best when the person can understand, respond, and take part in a way that suits them. This hub offers questions and small actions for conversations, services, meetings, healthcare visits, forms, and digital information. You do not need to explain or prove a diagnosis to ask for communication access.",
    "why": "Communication barriers can make it harder to understand information, express a choice, ask questions, or be heard. A useful starting point is to ask what helps this person communicate and what format works for this situation. The right support may be simple, such as extra time, a quieter setting, a written summary, captions, an accessible electronic copy, or permission to use a person's usual communication method. Needs can change with the setting and the complexity of the conversation.",
    "scopeNote": "This hub is about accessible communication, plain language, communication preferences, accommodations, and participation. It is not a guide to communication treatment, diagnosis, or facilitated communication. It does not evaluate or fund equipment or AAC; technology and funding questions belong in the Technology hub. Some legal and service examples in the resources are U.S.-specific or UK-oriented. General information only, not individual legal, medical, or service advice.",
    "urgentNote": "If someone is in immediate danger or needs urgent crisis help, use the Crisis Support hub or local emergency and crisis services. This hub is for general communication planning, not urgent response.",
    "sections": [
      {
        "title": "Start with the person's communication preferences",
        "paragraphs": [
          "Ask the person what helps them understand and express themselves. They may prefer speech, writing, sign language, captions, pictures, a communication device, a support person, or more than one method. Do not assume that one format works in every situation, and do not speak over the person or make a supporter answer when the person can answer for themselves.",
          "Before a meeting or appointment, agree how the person would like information shared, how they will ask for a pause, and how important choices will be confirmed. The person's own preference is the best starting point. A preference can be recorded and updated when circumstances change."
        ],
        "steps": [
          "Ask: “What is the easiest way for us to share information today?”",
          "Ask whether the person wants extra time, breaks, a quieter space, captions, an interpreter, written notes, or another support.",
          "Use the person's usual communication method and address the person directly.",
          "Check understanding without testing or pressuring: invite questions, a summary, or another way to show what matters."
        ]
      },
      {
        "title": "Make information plain and usable",
        "paragraphs": [
          "Plain language puts the main message first and uses familiar words. Short sentences, clear headings, logical chunks, active voice, and lists can make information easier to find and understand. Plain language is not childish language; it is clear language that respects the reader's time and knowledge.",
          "Offer information in a format the person can use. Depending on the situation, that may include an accessible electronic document, large print, captions, a spoken version, a written summary, or information read aloud. Ask before choosing a format, and check that the actual file or page works with the person's tools."
        ],
        "steps": [
          "Put the action or most important message first, then add details in a clear order.",
          "Replace jargon with everyday words and explain any necessary technical term.",
          "Break long content into headings, short paragraphs, and useful lists.",
          "Offer an accessible format and ask the person whether it is usable, rather than assuming it is."
        ]
      },
      {
        "title": "Plan accommodations for real participation",
        "paragraphs": [
          "An accommodation is a change that helps a person communicate or take part. The useful option depends on the length, complexity, context, and usual communication method. For a simple exchange, writing notes or reading information aloud may help. For a complex meeting, a person may need captions, an interpreter, accessible materials, breaks, or more time.",
          "Plan early when you can, but do not treat advance planning as a reason to ignore a request made on the day. Work with the person to find a workable option. If a requested option is not available, explain the limitation and discuss another way to provide access."
        ],
        "steps": [
          "Describe the situation: what will be discussed, how long it may take, and what decisions or questions are involved.",
          "Ask the person which support would make participation possible and what has worked before.",
          "Confirm practical details such as who will provide captions or interpretation, how materials will be shared, and where breaks can happen.",
          "Afterward, ask what worked and note changes for the next interaction, with the person's permission."
        ]
      }
    ],
    "planningSteps": [
      "Make a one-page communication preferences note for yourself or someone you support. Include preferred ways to receive information, ways to respond, helpful conditions, and what to avoid. Share it only with the people and services the person chooses.",
      "Choose one upcoming conversation or appointment and write three questions: What information will be shared? What communication support might help? How will the person show that they have understood or want to pause?",
      "Review one letter, form, webpage, or message. Rewrite the main point in plain language, add clear headings, remove unnecessary jargon, and ask the intended reader whether the result is easier to use."
    ],
    "resources": [
      {
        "title": "Communicating Effectively with People with Disabilities",
        "url": "https://www.ada.gov/topics/effective-communication/",
        "publisher": "U.S. Department of Justice, Americans with Disabilities Act (ADA)",
        "scope": "United States; official ADA technical-assistance guidance for public entities, businesses, and nonprofits. Legal/process examples do not automatically apply outside the U.S.",
        "description": "Explains that effective communication depends on the nature, length, complexity, and context of the communication and the person's normal method. It gives examples such as captions, interpreters, notetakers, large print, accessible electronic information, reading information aloud, and writing notes.",
        "costNote": "No-charge information on the webpage. Any local accommodation or service costs are unknown and depend on the situation and provider.",
        "connection": "Government",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Plain Language Materials & Resources",
        "url": "https://www.cdc.gov/health-literacy/php/develop-materials/plain-language.html",
        "publisher": "U.S. Centers for Disease Control and Prevention (CDC)",
        "scope": "United States public-health communication guidance; plain-language techniques can be useful more broadly.",
        "description": "Provides a plain-language checklist: know the audience and purpose, put the most important message first, use headings and logical chunks, choose familiar words, use active voice, keep sentences focused, and remove unnecessary words.",
        "costNote": "No-charge information and linked public resources. Any training, accessibility review, or service costs are unknown.",
        "connection": "Government",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Communicating with and About People with Disabilities",
        "url": "https://www.cdc.gov/disability-and-health/articles-documents/communicating-with-and-about-people-with-disabilities.html",
        "publisher": "U.S. Centers for Disease Control and Prevention (CDC)",
        "scope": "United States disability-inclusion communication guidance; respectful-language principles may be useful elsewhere.",
        "description": "Offers examples for communicating respectfully, emphasizing the person and abilities, avoiding negative stereotypes and offensive terms, and describing accessibility needs rather than deficit language. Individual language preferences may differ, so ask the person.",
        "costNote": "No-charge information on the webpage. Any related support or communication service costs are unknown.",
        "connection": "Government",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Everyone has a right to a voice",
        "url": "https://www.communicationmatters.org.uk/",
        "publisher": "Communication Matters",
        "scope": "United Kingdom-oriented nonprofit/community resource for people who use AAC, families, professionals, and researchers; availability of local services varies.",
        "description": "Shares information about communication access, AAC assessment services, communication clubs, peer support, and inclusive-communication training. The site also demonstrates options such as text-to-speech, read-highlighted text, larger text, and increased contrast. This listing is for access and participation ideas, not an endorsement of a device, treatment, assessment, or provider.",
        "costNote": "Website information is available at no charge; the site says some membership options and activities may have different terms. Any assessment, equipment, training, or service costs are unknown.",
        "connection": "Nonprofit/community organization",
        "reviewedAt": "2026-11-16"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/communication-accessibility-sources.md",
    "groupId": "access-independent",
    "rootPath": "/communication-accessibility",
    "seoTitle": "Communication & Accessibility Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "brain-health",
    "name": "Brain Health",
    "description": "General cognitive health information for recognizing changes, preparing questions for qualified care, and finding practical support after brain injury or with memory changes.",
    "intro": "Brain health can include memory, attention, communication, mood, sleep, and the ability to manage everyday activities. This hub offers plain-language information to help you notice changes, organize what you are seeing, and prepare for a conversation with a qualified healthcare professional or support service.",
    "why": "People may notice changes in memory or thinking in themselves or someone they support. Changes can have many possible causes, including aging, illness, medication effects, sleep or mood concerns, or a head injury. Reliable information can help you describe what is happening without jumping to a diagnosis, and can help families and supporters ask clearer questions and plan practical next steps.",
    "scopeNote": "General information only, not individual medical advice or a diagnosis. The CDC and BIAA resources listed here are U.S.-specific; services, clinical pathways, and emergency arrangements may differ elsewhere. No supplement, prevention, cure, or diagnostic-test claim is made here.",
    "urgentNote": "After a head injury, seek immediate emergency medical care for danger signs such as a worsening headache that does not go away, repeated vomiting, seizure, new weakness or numbness, slurred speech or unusual behavior, unequal pupils, increasing confusion, or being difficult to wake. For any urgent situation, use local emergency services; this hub is not an emergency service.",
    "sections": [
      {
        "title": "Notice changes without assuming a diagnosis",
        "paragraphs": [
          "Everyone forgets things sometimes. A pattern that is new, worsening, or interfering with everyday tasks deserves attention. Examples include asking the same questions repeatedly, getting lost in a familiar place, struggling with directions or recipes, becoming more confused about time or people, or having trouble staying safe or caring for basic needs.",
          "Memory or thinking changes can have different causes, including a head injury, medication side effects, sleep problems, depression or anxiety, and other health conditions. A qualified clinician can help consider the situation. Your observations are useful, but they do not establish a diagnosis."
        ],
        "steps": [
          "Write down what changed, when you first noticed it, and whether it is getting better, worse, or staying the same.",
          "Record concrete examples from everyday life, such as missed steps in a familiar task, repeated questions, or a new safety concern.",
          "Note relevant context, including a recent head injury, illness, medication change, sleep disruption, mood change, or major stress.",
          "Ask the person what they have noticed and how they want a supporter to help, using respectful language and allowing extra time to respond."
        ]
      },
      {
        "title": "Prepare for a qualified care conversation",
        "paragraphs": [
          "A short, organized list can make an appointment easier. Bring the timeline, examples, current medicines and supplements if relevant to the clinician, health history, and questions. If the person agrees, a trusted supporter can come along or help take notes.",
          "Useful questions focus on what to watch, what could be contributing, what support is appropriate, and when to follow up. Ask for instructions in writing when the plan affects work, school, driving, daily activities, or recovery after a concussion."
        ],
        "steps": [
          "Ask: What changes should we track, and what would make you want to hear from us sooner?",
          "Ask: Could any recent injury, illness, medicine, sleep problem, or mood change be relevant to these symptoms?",
          "Ask: What practical supports or referrals might help with memory, communication, daily routines, or caregiver needs?",
          "Repeat the plan in your own words and ask for written next steps, follow-up timing, and who to contact with questions."
        ]
      },
      {
        "title": "Support recovery, memory, and daily life",
        "paragraphs": [
          "Simple external supports can reduce the load on memory and attention. A regular routine, calendars or notes, written instructions, and keeping keys, phones, glasses, or other essentials in the same place may help. Adapt the approach to the person’s communication style, access needs, fatigue, and preferences.",
          "After a mild traumatic brain injury or concussion, symptoms can affect thinking, memory, mood, physical comfort, and sleep. Follow the person’s healthcare provider’s instructions, return to activities gradually, and speak up if symptoms do not improve or get worse. Family and peer support can matter during recovery."
        ],
        "steps": [
          "Choose one shared place for reminders, appointments, medication questions, and contact details, using large print, audio, or accessible technology as needed.",
          "Break complex activities into smaller steps and offer one instruction at a time; check understanding without treating the person as incapable.",
          "After a concussion, ask the healthcare provider for written guidance about returning to usual activities, work, school, or driving.",
          "Tell the healthcare provider if symptoms persist beyond the expected period given to you, or if returning to activities makes them worse."
        ]
      }
    ],
    "planningSteps": [
      "Make a one-page change log: the date, situation, what happened, impact on daily life, and what helped or made it harder.",
      "Create an appointment question list with the top three concerns, the person’s priorities, and any access or communication support needed.",
      "Build a support map of trusted people and relevant services, noting what each person can help with and which details still need to be confirmed."
    ],
    "resources": [
      {
        "title": "Memory Problems, Forgetfulness, and Aging",
        "url": "https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging",
        "publisher": "National Institute on Aging (NIA), National Institutes of Health",
        "scope": "United States; federal public-health information about memory changes and aging",
        "description": "Explains the difference between occasional forgetfulness and changes that may warrant a conversation with a doctor. Includes examples to observe and practical memory supports such as routines, lists, calendars, and notes.",
        "costNote": "The online information is no-charge. Any separate clinical care or local service costs are unknown and should be confirmed with the provider.",
        "connection": "Government source; not a commercial service or law firm.",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "What to Do After a Mild TBI or Concussion",
        "url": "https://www.cdc.gov/traumatic-brain-injury/response/index.html",
        "publisher": "Centers for Disease Control and Prevention (CDC)",
        "scope": "United States; public-health information for mild traumatic brain injury and concussion recovery",
        "description": "Offers general steps for early rest, gradual return to activity, support from others, and questions to ask a healthcare provider about written return-to-activity instructions and symptoms that do not improve.",
        "costNote": "The online information is no-charge. Any healthcare, rehabilitation, workplace, or other service costs are unknown and should be confirmed locally.",
        "connection": "Government source; not a commercial service or law firm.",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Symptoms of Mild TBI and Concussion",
        "url": "https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/index.html",
        "publisher": "Centers for Disease Control and Prevention (CDC)",
        "scope": "United States; public-health information on symptoms and emergency danger signs after mild TBI or concussion",
        "description": "Groups possible symptoms into physical, thinking and remembering, social or emotional, and sleep changes. It also identifies danger signs that need immediate emergency medical care after a head injury.",
        "costNote": "The online information is no-charge. Any emergency, medical, or transport costs are unknown and depend on local services.",
        "connection": "Government source; not a commercial service or law firm.",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Caregiver Information Center",
        "url": "https://biausa.org/brain-injury/community/caregiver-information-center",
        "publisher": "Brain Injury Association of America (BIAA)",
        "scope": "United States; nonprofit information and referral resources for people with brain injury and family caregivers",
        "description": "Provides caregiver-oriented articles, practical guides, webinars, virtual support groups, personal stories, state affiliates, and a national information center. It notes that brain injury can affect memory, speech, other cognitive functions, and the wider family.",
        "costNote": "The webpage and listed information are no-charge to view; costs or availability for particular groups, programs, referrals, or other services are unknown and should be confirmed with BIAA or the provider.",
        "connection": "Nonprofit disability and brain-injury organization; not a government agency, commercial service, or law firm.",
        "reviewedAt": "2026-11-16"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/brain-health-sources.md",
    "groupId": "health-wellbeing",
    "rootPath": "/brain-health",
    "seoTitle": "Brain Health Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "kinship-care",
    "name": "Kinship Care",
    "description": "A practical starting place for relatives and trusted adults caring for children, with guidance for staying connected, organizing local legal and benefit questions, and working with schools.",
    "intro": "Kinship care is when a child lives with a relative or another trusted adult connected to the family. You may be a grandparent, aunt, uncle, adult sibling, extended-family member, close family friend, or another person the child knows and trusts. This hub helps you make a plan, find the right local questions to ask, and support the child's relationships, health, learning, and sense of belonging.",
    "why": "Kinship caregivers often step in quickly while information, paperwork, routines, and support are still changing. A clear place to organize questions can make conversations with family members, schools, health providers, child-welfare agencies, benefits offices, and legal-help services easier. This hub is about kinship care—not foster-family licensing or adoption—and it respects that every family and jurisdiction has different rules and choices.",
    "scopeNote": "General information only; it is not individual legal, benefits, education, medical, or child-welfare advice. Legal authority, school decision-making, benefits, services, and child-welfare processes vary by country and by state, territory, tribe, province, or locality. U.S.-specific resources are labeled. Nothing here guarantees guardianship, payment, benefit eligibility, placement, or access to a service. Confirm current details with the relevant local agency or a qualified adviser.",
    "urgentNote": "If a child is in immediate danger or someone needs urgent crisis help, use the existing Crisis Support hub or local emergency and safeguarding routes. This hub is for planning and general information, not emergency response.",
    "sections": [
      {
        "title": "Keep family connection and daily life steady",
        "paragraphs": [
          "Children may be coping with separation, changes in routines, or difficult feelings. When it is safe and appropriate, predictable contact with important relatives and trusted people can help protect a child's sense of identity and belonging. Ask the child what feels familiar and comforting, and include their preferences in age-appropriate ways.",
          "Write down the routines that matter: school, sleep, meals, medication, communication needs, cultural or faith practices, activities, and ways the child stays connected with parents and other family members. A simple shared plan can reduce misunderstandings. Do not promise contact or make safety decisions alone when a court, child-welfare agency, or another authorized person has set conditions."
        ],
        "steps": [
          "Make a one-page routine and comfort list with the child’s important people, daily schedule, calming strategies, communication needs, and health or learning information.",
          "Ask the child which safe relationships, traditions, places, and activities they want to keep, and record questions rather than guessing what is best.",
          "Agree with the relevant family members or agency how contact will be planned, who will communicate changes, and what information should be shared.",
          "Review the plan after a change in school, health, living arrangement, or family contact; keep the child’s privacy in mind when sharing it."
        ]
      },
      {
        "title": "Organize local legal, benefits, and service questions",
        "paragraphs": [
          "Kinship arrangements can be informal, supported by a child-welfare agency, or connected to a court process. The authority to consent to health care, enroll a child in school, make education decisions, travel, access records, or apply for assistance is not the same everywhere. Start by asking which documents or permissions your local agencies require and what choices are available; do not assume guardianship is necessary or automatically granted.",
          "A local kinship navigator, family-support agency, tribal program, legal-aid service, or benefits office may help identify next questions. Programs and eligibility differ, and some services may have costs or waiting lists. Bring only the information requested, ask how it will be used, and keep copies of forms and responses in a secure place."
        ],
        "steps": [
          "Write down your location, the child’s current living arrangement, who has legal authority, and the decisions you need to make; avoid sending sensitive details until you know the right office.",
          "Ask the local child-welfare, family-services, tribal, or community navigator office what support exists for kin caregivers and what documents or consent rules apply.",
          "Ask benefits and health-service offices which programs may be relevant, what eligibility factors they review, and whether applying could affect another person’s benefits or responsibilities.",
          "If a legal document or court process is being considered, ask a qualified local legal-help provider what it would change, what it would not change, and what costs may apply."
        ]
      },
      {
        "title": "Work with the school and support disability access",
        "paragraphs": [
          "School enrollment and educational decision-making rules vary by jurisdiction, especially when a caregiver does not have legal custody. Contact the school district or school directly and ask what it needs for enrollment, records, transportation, communication, and consent. Ask for the staff member who supports students experiencing housing or family changes if that is relevant to the child.",
          "If you notice developmental, learning, communication, emotional, or access needs, describe what you observe and ask how the local evaluation and support process works. In the United States, families can ask schools about Child Find, individualized education programs (IEPs), or Section 504 supports; these are U.S.-specific terms and are not a promise of eligibility. Parent centers and local disability organizations may help families prepare questions at no charge, while other services may have costs."
        ],
        "steps": [
          "Ask the school what proof of residence, caregiver authorization, health information, and prior records it needs, and request the answer in writing if possible.",
          "Share the child’s strengths, communication style, accessibility needs, and major changes that may affect learning; ask how privacy and family communication will be handled.",
          "Ask who can explain evaluation and support options, including disability or language access, and how you can participate in meetings under local rules.",
          "Keep a dated folder of school contacts, forms, meeting notes, agreed actions, and follow-up questions; do not assume a missed response means the request was denied."
        ]
      }
    ],
    "planningSteps": [
      "Create a kinship-care question list: What decisions need to be made now? Who is authorized to make them? Which local office, school contact, navigator, or legal-help service can answer each question?",
      "Build a secure child-and-care plan with routines, important relationships, health and learning needs, emergency contacts, cultural or community connections, and the child’s own preferences where appropriate.",
      "Set a review date with the people who are allowed to participate. Check what has changed, what support is still missing, what information can be shared safely, and which questions need a local answer."
    ],
    "resources": [
      {
        "title": "Kinship Care",
        "url": "https://acf.gov/cb/programs-services/kinship-care",
        "publisher": "U.S. Administration for Children and Families, Children’s Bureau",
        "scope": "United States; federal child-welfare programs and links to state, tribal, and territorial kinship resources",
        "description": "Explains the U.S. federal framing of kinship care, preference for placing children with relatives or kin when removal occurs, and kinship navigator programs that may help caregivers locate health, legal, and financial services. It also describes federal program options without promising eligibility.",
        "costNote": "The information page is no-charge. Any local navigator, legal, or other service costs are unknown and depend on the provider and jurisdiction.",
        "connection": "Government",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Supporting Grandparents Raising Grandchildren",
        "url": "https://acl.gov/programs/support-caregivers/supporting-grandparents-raising-grandchildren-0",
        "publisher": "U.S. Administration for Community Living",
        "scope": "United States; federal family-caregiver information with attention to older relatives, Native families, and kinship/grandfamilies",
        "description": "Describes the federal advisory council’s work to share resources and practices that help older relatives meet children’s health, educational, nutritional, and other needs while supporting caregiver well-being.",
        "costNote": "The information page and linked public materials are no-charge. Any service, professional, or local program costs are unknown.",
        "connection": "Government",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "How Relative/Kin Caregivers Can Access Services and Advocate for Native Children in Their Care",
        "url": "https://disabilitynavigator.org/article/95885/how-relativekin-caregivers-can-access-services-and-advocate-native-children-their",
        "publisher": "National Indian Child Welfare Association tip sheet, shared through the Grandfamilies & Kinship Support Network / Disability Navigator",
        "scope": "United States; Native children and relative/kin caregivers, with relevance to tribal and cross-system service navigation",
        "description": "Introduces guidance for relatives and close family friends caring for Native children, focused on accessing services, using them effectively, and advocating for children. It uses an inclusive kinship definition that is helpful when a trusted adult is not a biological relative.",
        "costNote": "The page and tip-sheet access information are no-charge. Any local, legal, or advocacy service costs are unknown.",
        "connection": "Nonprofit connection",
        "reviewedAt": "November 16, 2026"
      },
      {
        "title": "Supporting Educational Access for Kinship/Grandfamilies",
        "url": "https://www.gksnetwork.org/resources/supporting-educational-access-for-kinship-grandfamilies/",
        "publisher": "Grandfamilies & Kinship Support Network",
        "scope": "Primarily United States; education questions for kinship/grandfamily caregivers, including disability-support navigation",
        "description": "Explains why school enrollment and educational decisions can be difficult without legal custody, emphasizes that rules vary around the country, and suggests questions about school enrollment, special education evaluation, IEPs, 504 plans, early intervention, and parent centers. U.S.-specific legal terms are identified on the page.",
        "costNote": "The tip sheet is no-charge. Parent-center help may be no-charge, while evaluations, legal help, or other services can vary; costs are otherwise unknown.",
        "connection": "Nonprofit technical-assistance network",
        "reviewedAt": "November 16, 2026"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/kinship-care-sources.md",
    "groupId": "family-everyday",
    "rootPath": "/kinship-care",
    "seoTitle": "Kinship Care Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  },
  {
    "id": "emotional-sensory-support",
    "name": "Emotional Regulation & Sensory Support",
    "description": "A practical, person-led hub for understanding sensory preferences, supporting emotional regulation, communicating access needs, and making everyday environments more workable. It treats support as collaborative: the person’s preferences, communication, safety, consent, and dignity guide what happens.",
    "intro": "People experience sound, light, touch, movement, smells, tastes, body signals, and emotions in different ways. A person may seek some sensations, avoid others, or have changing needs depending on energy, health, stress, surroundings, or the task. This hub offers questions and options for noticing patterns, planning accommodations, and supporting co-regulation without demanding eye contact, speech, stillness, masking, or a particular calming response.",
    "why": "Sensory load and strong emotions can make communication, self-care, learning, work, relationships, travel, and healthcare harder. Small changes can reduce barriers: lower the volume, change the light, offer a quieter place, explain what will happen, allow extra processing time, or make a break available. Support works best when it is planned with the person and reviewed with them. A reaction may have many possible causes; not every behavior is sensory, and no one should be forced to accept a trigger or use a tool.",
    "scopeNote": "General information for disabled and neurodivergent people, families, supporters, and service staff. Sensory and communication experiences are individual and can change. The examples are optional ideas, not diagnoses, treatment plans, or instructions to expose someone to distress. The NHS England resource listed below is specific to England; its legal and service processes do not automatically apply elsewhere. Check local services for local access arrangements. No account is needed to use this hub.",
    "urgentNote": "This hub is not an urgent or crisis service. If someone may be in immediate danger, needs urgent medical help, or cannot stay safe, use local emergency or crisis routes. The existing Crisis Support hub is the place to start for urgent routes. For non-urgent concerns, consider the person’s usual health, disability, communication, or mental-health support and ask what help they want.",
    "sections": [
      {
        "title": "Notice preferences without judging or guessing",
        "paragraphs": [
          "Start with curiosity rather than a label. Ask what feels too much, too little, helpful, painful, enjoyable, or unpredictable. A person may be sensitive to one sound but seek another, or need different support on different days. Notice patterns in the environment and the person’s energy without assuming that a distress response has one cause.",
          "A simple record can include the situation, what was noticed, what the person communicated, what changed, and what helped afterward. Include positive sensory experiences as well as triggers. The person can choose whether to share the record and can change their mind about any support."
        ],
        "steps": [
          "Ask, “What would make this easier?” and offer more than one way to answer: speech, writing, signs, pictures, AAC, gesture, or a planned signal.",
          "Map likely inputs such as noise, light, touch, smells, temperature, crowds, movement, food textures, and internal body signals. Mark preferences as ‘often’, ‘sometimes’, or ‘not sure’ rather than fixed rules.",
          "Notice early signs of overload or rising emotion, but do not treat them as proof of a sensory cause. Check in and ask what the person wants next.",
          "Review the plan after the situation: what reduced barriers, what was unhelpful, and what should be changed or removed?"
        ]
      },
      {
        "title": "Co-regulation and everyday accommodations",
        "paragraphs": [
          "Co-regulation means offering steady, respectful support while a person finds their own way through a strong feeling or demanding situation. It is not taking control of the person or requiring them to look calm. A supporter can lower demands, reduce competing input, use a calm tone, allow silence, and stay nearby or give space according to the person’s preference.",
          "Accommodations can be simple and ordinary: a quieter route, softer lighting, headphones, comfortable clothing, a visual preview, extra processing time, flexible seating, a planned break, or access to a familiar item. Ask before touching, moving, restraining, removing a regulating action, or introducing a new tool. If a strategy increases distress, stop and reassess rather than pushing through."
        ],
        "steps": [
          "Reduce what can be reduced: dim or switch off lights, pause music, move away from crowds or smells, simplify the space, or offer a quiet place.",
          "Use fewer words and allow time. Offer one clear choice at a time, such as ‘quiet room or outside?’ rather than a long explanation.",
          "Offer options the person has chosen and finds comfortable, such as movement, stillness, a familiar object, water, music, or time alone. Do not introduce a new sensory tool as treatment.",
          "Protect dignity and safety. Do not force eye contact, speech, touch, food, movement, or exposure to a known trigger; seek urgent help if there is immediate danger."
        ]
      },
      {
        "title": "Communication, consent, and shared plans",
        "paragraphs": [
          "Communication is broader than speech. A person may use writing, sign, AAC, pictures, gestures, sounds, body movement, or a trusted communication partner. Speech can become harder during stress or overload. Treat all reliable forms of communication as meaningful, provide processing time, and do not interpret silence or a change in speech as agreement.",
          "Consent is ongoing and specific. Explain what is proposed, why, and what choices exist. Ask whether the person wants help, what kind, and how they will show ‘stop’ or ‘not now’. For children or people who need decision-making support, involve them as fully as possible and record their preferences; supporters should not turn a best-interest process into automatic compliance."
        ],
        "steps": [
          "Create a short access note with the person: preferred communication, helpful phrases or symbols, signs of ‘pause’, sensory preferences, and who may be contacted.",
          "Before an activity, preview what will happen, likely sensory demands, exits or breaks, and how the person can decline or change the plan.",
          "Ask permission before touch, close physical proximity, personal questions, or changing a tool. Accept ‘no’, ‘stop’, delay, uncertainty, or a different communication method.",
          "Afterward, check whether the plan still fits. Share information only with permission or under applicable safeguarding and care processes."
        ]
      }
    ],
    "planningSteps": [
      "Make a personal ‘what helps / what makes it harder’ list. Include sensory inputs, emotional signs, communication methods, preferred support, and what to avoid. Keep it short enough to use in real life.",
      "Choose one everyday setting and make a low-pressure access plan. Write the likely barriers, two accommodations to request, a break or exit option, and a way to communicate ‘pause’ or ‘stop’. Practice or revise it only when the person wants to.",
      "Set up a review conversation after a difficult or successful situation. Ask what the person noticed, what others misunderstood, what consent was respected, and what should be continued, changed, or discontinued."
    ],
    "resources": [
      {
        "title": "Autism and sensory processing",
        "url": "https://www.autism.org.uk/advice-and-guidance/about-autism/sensory-processing",
        "publisher": "National Autistic Society",
        "scope": "UK-based nonprofit information; general international educational relevance, with examples that may reflect UK contexts",
        "description": "Explains varied and changing sensory experiences and offers person-led ideas such as identifying triggers, preparing for sensory-heavy settings, reducing input, using a quiet space, respecting stimming and sensory tools, allowing recovery time, and avoiding unwanted touch. It also cautions that therapy decisions should be individualized.",
        "costNote": "No-charge information on the page; any optional products, professional assessment, or services linked from it may have costs that are unknown.",
        "connection": "Nonprofit disability organization",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Autism and communication",
        "url": "https://www.autism.org.uk/advice-and-guidance/about-autism/autism-and-communication",
        "publisher": "National Autistic Society",
        "scope": "UK-based nonprofit information; communication principles are broadly useful, while referenced UK systems and terminology may not apply globally",
        "description": "Describes varied communication styles and forms, including writing, sign language, AAC, gestures, and vocalisations. It recommends reducing barriers, accepting communication beyond speech, allowing processing time, using clear language, and including the autistic person in decisions rather than expecting masking.",
        "costNote": "No-charge information on the page; any AAC equipment, communication support, training, or services may have costs that are unknown.",
        "connection": "Nonprofit disability organization",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Reasonable Adjustment Flag",
        "url": "https://digital.nhs.uk/services/patient-flags-service/reasonable-adjustment-flag",
        "publisher": "NHS England / NHS Digital",
        "scope": "England only; describes an NHS and social-care record service and should not be treated as a global legal or process rule",
        "description": "Describes how individualized communication requirements and reasonable adjustments can be recorded and shared in NHS care with patient consent. Examples include low-noise environments and changes to procedures or staff practice. Use it as an England-specific example of collaborative access planning.",
        "costNote": "No-charge public information; this page does not state costs for care, adjustments, or other services, which are unknown and may depend on local arrangements.",
        "connection": "Government / public health service",
        "reviewedAt": "2026-11-16"
      },
      {
        "title": "Emotional development in autistic children and teenagers",
        "url": "https://raisingchildren.net.au/autism/development/social-emotional-development/recognising-understanding-emotions-autistic-children-teens",
        "publisher": "Raising Children Network",
        "scope": "Australia-based public-interest parenting information; practical ideas may be useful elsewhere, but local services and professional pathways differ",
        "description": "Offers optional ways to notice and name emotions, connect feelings with body sensations, accept emotions, practice when calm, pause, take breaks, and try personally helpful movement or sensory activities. It presents strategies to adapt with the child or teenager rather than rules to impose.",
        "costNote": "No-charge information on the page; any professional support, tools, activities, or services may have costs that are unknown.",
        "connection": "Nonprofit/public-interest information service",
        "reviewedAt": "2026-11-16"
      }
    ],
    "evidencePath": "/home/ubuntu/reports/hub-badges-2026-11-16/emotional-sensory-support-sources.md",
    "groupId": "health-wellbeing",
    "rootPath": "/emotional-sensory-support",
    "seoTitle": "Emotional Regulation & Sensory Support Resources | Ability Village",
    "reviewedAt": "2026-11-16"
  }
];

export const ADDITIONAL_HUB_BY_ID = new Map(ADDITIONAL_HUBS.map(hub=>[hub.id,hub]));
