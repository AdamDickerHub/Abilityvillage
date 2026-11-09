import type { AcademyModule } from "./veteransAcademyTypes";
export { VETERANS_ACADEMY_PATH, VETERANS_ACADEMY_PROGRESS_KEY, VETERANS_ACADEMY_MODULE_COUNT, academyModuleHref } from "./veteransAcademyTypes";
export const VETERANS_ACADEMY_MODULES: AcademyModule[] = [
  {
    "id": 1,
    "title": "Introduction to AI",
    "summary": "Learn what AI does, where it can fail, and how to use it with privacy, verification, and your own judgment in control.",
    "outcomes": [
      "Explain in plain language what AI systems do and why an answer can sound confident without being true.",
      "Spot privacy risks and choose safer, fictional details when practicing with an AI tool.",
      "Use a verify-before-you-act habit and keep a person responsible for important decisions."
    ],
    "concepts": [
      {
        "heading": "What AI is",
        "text": "Artificial intelligence is software that finds patterns in data and produces an output, such as text, a prediction, or a recommendation. Generative AI creates new-seeming content from patterns it learned. It does not have personal experience or guaranteed understanding. Treat its response as a draft or suggestion, not as an authority."
      },
      {
        "heading": "Limits and hallucinated facts",
        "text": "An AI system may produce a fluent statement that is wrong, outdated, or made up. This is often called a hallucination or confabulation. Check names, dates, rules, and quotations against a trusted source. If a detail matters to a decision, ask how it was verified and pause rather than filling a gap with a guess."
      },
      {
        "heading": "Privacy and user control",
        "text": "Before entering information, consider who may store, review, or reuse it. Do not practice with government identifiers, health or financial records, passwords, or private documents. Use made-up details instead. You choose what to share, what to accept, and when to stop. For high-impact choices, a person—not an AI—must review the result and decide."
      }
    ],
    "practice": {
      "title": "Make a safe, checkable AI request",
      "instructions": [
        "Write a short request using only the fictional details in the example; do not add real names, records, or identifiers.",
        "Ask for a draft, then mark every fact that would need checking before use.",
        "Compare one important claim with an official or otherwise trusted source, and revise or discard the draft if it cannot be confirmed."
      ],
      "examplePrompt": "For a fictional person named Jordan Lee, who lives in the made-up town of Cedar Harbor and wants to explore office-support skills, draft five beginner practice tasks. Label any claim that needs verification. Do not use real agencies, benefits, employers, contact details, or personal records.",
      "verification": [
        "Which parts of the draft are suggestions rather than verified facts?",
        "What trusted source would you check before acting on its most important claim?"
      ]
    },
    "checks": [
      {
        "question": "What is the safest response to a confident AI statement about an important rule or deadline?",
        "options": [
          "Accept it because the wording sounds professional.",
          "Verify it with a trusted, current source before acting.",
          "Share more private information so the AI can try again."
        ],
        "correctIndex": 1,
        "explanation": "A fluent answer can still be wrong or outdated, so important claims need independent verification."
      },
      {
        "question": "Which practice best protects privacy while learning?",
        "options": [
          "Use fictional details and leave out sensitive records and identifiers.",
          "Paste a complete private document so the result is personalized.",
          "Let the AI make the final decision because it is faster."
        ],
        "correctIndex": 0,
        "explanation": "Made-up details reduce exposure, while people retain control over what is shared and what decisions are made."
      }
    ],
    "sources": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework",
        "scope": "NIST's framework overview and purpose.",
        "reviewed": "2026-11-09",
        "note": "Supports the lesson's emphasis on managing risks to people, organizations, and society and on trustworthy AI. NIST describes the AI RMF as voluntary; it is guidance, not legal advice or a promise that any tool is safe."
      },
      {
        "title": "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile",
        "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
        "scope": "NIST's companion profile on unique generative-AI risks and risk-management actions.",
        "reviewed": "2026-11-09",
        "note": "Used for the lesson's focus on generative-AI limitations, privacy, and human review. The profile offers organizational risk-management guidance; it does not validate a particular AI product or provide individual benefits, employment, or certification advice."
      }
    ],
    "onward": [
      {
        "label": "Explore AI transition skills",
        "href": "/veterans/ai-transition"
      },
      {
        "label": "Review technology resources",
        "href": "/technology"
      }
    ]
  },
  {
    "id": 2,
    "title": "Communicating with AI",
    "summary": "Write clearer prompts by naming a goal, sharing harmless context, setting limits, choosing an output format, and revising while checking factual claims.",
    "outcomes": [
      "Write a prompt that states a goal and useful, non-sensitive context.",
      "Add constraints and an output format so a response is easier to use.",
      "Revise an answer and verify important factual claims before relying on it."
    ],
    "concepts": [
      {
        "heading": "Build a focused prompt",
        "text": "Start with the goal: what should the response help you do? Add only harmless context, such as a fictional audience, topic, or length. Then set constraints, including what to leave out, the tone, or the number of options. Never paste passwords, identifying details, health records, financial records, or a DD214."
      },
      {
        "heading": "Specify the shape of the answer",
        "text": "An output format turns a vague request into a usable one. Ask for a short checklist, table, email draft, or numbered steps, and state any headings or word limit you need. A format is not a guarantee of accuracy, but it makes missing details easier to notice and revise."
      },
      {
        "heading": "Treat the response as a draft",
        "text": "AI can produce confident-sounding errors. Read the response, identify claims that matter, and check them against a trustworthy primary source or responsible office. Ask for a revision when the answer is too broad, unsupported, or hard to use. NIST guidance emphasizes evaluation and verification as part of responsible AI use."
      }
    ],
    "practice": {
      "title": "Turn a vague request into a safe, checkable prompt",
      "instructions": [
        "Use the fictional situation: Jordan is exploring a made-up town’s fictional recycling volunteer role and wants a one-week preparation plan.",
        "Write one prompt with a goal, harmless context, two constraints, and a requested output format. Do not add real contact details or personal records.",
        "After receiving a draft answer, mark one claim that would need checking and revise the prompt to request a source or a clear uncertainty note."
      ],
      "examplePrompt": "Help Jordan prepare for a fictional recycling volunteer role in the made-up town of Pine Harbor. Create a seven-step checklist for one week. Use plain language, keep it under 180 words, do not invent contact details or legal requirements, and label any detail that needs confirmation. Format the answer as numbered steps.",
      "verification": [
        "Which claim in the answer is a fact about Pine Harbor or volunteering that cannot be confirmed from the fictional scenario alone?",
        "What primary or official source would you consult before treating any real-world requirement or deadline as true?"
      ]
    },
    "checks": [
      {
        "question": "Which prompt is strongest for getting a usable first draft?",
        "options": [
          "Tell me something about jobs.",
          "Give a fictional audience, a goal, a word limit, and a numbered format; leave out personal records.",
          "Write anything that sounds professional and certain."
        ],
        "correctIndex": 1,
        "explanation": "The second option supplies goal, harmless context, constraints, and format while protecting sensitive information."
      },
      {
        "question": "What should you do with an important factual claim in an AI response?",
        "options": [
          "Accept it if the wording sounds confident.",
          "Copy it into a form immediately.",
          "Check it against a trustworthy primary or official source and revise if needed."
        ],
        "correctIndex": 2,
        "explanation": "Verification helps catch errors; a polished tone is not evidence."
      }
    ],
    "sources": [
      {
        "title": "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile",
        "url": "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence",
        "scope": "Official NIST publication abstract on voluntary, trustworthy AI use across design, development, use, and evaluation.",
        "reviewed": "2026-11-09",
        "note": "Supports treating AI output as something to evaluate; it does not prescribe this exact five-part prompt template or provide personal transition advice."
      },
      {
        "title": "NIST AI Resource Center",
        "url": "https://airc.nist.gov/",
        "scope": "Official NIST overview of resources for testing, evaluation, verification, and validation of AI.",
        "reviewed": "2026-11-09",
        "note": "Supports checking outputs and using evaluation resources; it is not a guarantee that any AI answer is correct."
      }
    ],
    "onward": [
      {
        "label": "Explore AI and civilian transition",
        "href": "/veterans/ai-transition"
      },
      {
        "label": "Review technology basics",
        "href": "/technology"
      }
    ]
  },
  {
    "id": 3,
    "title": "Military-to-Civilian Career Transition",
    "summary": "Turn fictional military duties into clear civilian accomplishment language without claiming qualifications, metrics, or a direct job match that you cannot support. Use plain verbs, explain the work, and treat career tools as exploration rather than proof of fit.",
    "outcomes": [
      "Separate a duty, the action taken, and the result that can honestly be described.",
      "Rewrite military wording for a civilian reader without expanding the facts.",
      "Use O*NET and My Next Move for Veterans as career-exploration starting points, not equivalence or hiring guarantees."
    ],
    "concepts": [
      {
        "heading": "Translate the work, not the label",
        "text": "Begin with what you actually did: coordinated a schedule, inspected equipment, documented an issue, or briefed a team. Replace local shorthand with words a civilian reader can understand. Keep the original scope visible, and do not turn a duty title, classification, or course into a civilian credential."
      },
      {
        "heading": "Build an honest accomplishment statement",
        "text": "A useful sentence connects action and outcome: “Coordinated weekly maintenance schedules for a fictional four-person team, reducing missed handoffs,” only if the handoffs and result are supported by the made-up scenario. If no number or result is known, say what changed without inventing a metric."
      },
      {
        "heading": "Explore possible directions carefully",
        "text": "My Next Move for Veterans lets users enter a military classification and receive civilian careers with similar work. Similar work is a prompt for research, not a promise of qualification or a MOS-to-job equivalence. Compare the suggested career’s tasks and requirements with your own evidence and any training still needed."
      }
    ],
    "practice": {
      "title": "Rewrite one fictional duty for a civilian reader",
      "instructions": [
        "Read this fictional note: “Managed motor-pool dispatch and kept 12 vehicles moving during a field exercise.”",
        "Underline the action, the scope, and the outcome; keep only details supplied in the note.",
        "Write one civilian-facing sentence, then mark any detail that would need confirmation before using it in a real resume."
      ],
      "examplePrompt": "Using only the fictional note above, rewrite it in plain civilian language. Do not add a job title, certification, safety claim, percentage, or result that is not stated.",
      "verification": [
        "Which words in your sentence describe observable work rather than a guessed civilian occupation?",
        "Did you add any metric, qualification, or outcome that the fictional note did not provide?"
      ]
    },
    "checks": [
      {
        "question": "Which rewrite best preserves the fictional facts without inventing a qualification?",
        "options": [
          "Coordinated vehicle dispatch for 12 vehicles during a field exercise.",
          "Certified fleet operations manager who improved readiness by 25%.",
          "Automotive logistics director equivalent with guaranteed civilian readiness."
        ],
        "correctIndex": 0,
        "explanation": "The first option restates the supplied action and scope without adding a credential, title, metric, or equivalence."
      },
      {
        "question": "What is the safest way to use a My Next Move for Veterans career suggestion?",
        "options": [
          "Treat it as proof that you meet every requirement for the suggested job.",
          "Use it as a starting point, then compare tasks and requirements with your own evidence.",
          "Assume the military classification automatically transfers into a civilian license."
        ],
        "correctIndex": 1,
        "explanation": "The tool suggests careers with similar work; the suggestion supports exploration, not proof of qualifications or a license."
      }
    ],
    "sources": [
      {
        "title": "Department of Labor Transition Assistance Program",
        "url": "https://www.dol.gov/agencies/vets/programs/tap",
        "scope": "Official DOL VETS overview of TAP employment information, tools, training, resume and job-search workshops, and career exploration support.",
        "reviewed": "2026-11-09",
        "note": "Supports describing DOL VETS employment-transition resources and training. It does not validate any learner's qualifications, resume claims, job match, or outcome."
      },
      {
        "title": "My Next Move for Veterans",
        "url": "https://www.mynextmove.org/vets/",
        "scope": "Official O*NET/My Next Move for Veterans landing page offering keyword, industry, and military-classification career exploration.",
        "reviewed": "2026-11-09",
        "note": "The page says entering a military classification yields civilian careers with similar work. It does not establish MOS-to-job equivalence, licensing, hiring, or benefits eligibility."
      }
    ],
    "onward": [
      {
        "label": "Explore civilian transition resources",
        "href": "/veterans/civilian-transition"
      },
      {
        "label": "Explore employment resources",
        "href": "/veterans/employment"
      }
    ]
  },
  {
    "id": 4,
    "title": "Trusted Veteran Resources",
    "summary": "Learn how to check whether a veteran resource is genuine, relevant to your jurisdiction, appropriate for your eligibility question, clear about cost, and current. Use VA's accreditation guidance to distinguish claims assistance from accreditation. No helper or website can promise a VA decision.",
    "outcomes": [
      "Verify an agency's original official source, jurisdiction, and publication or update date before relying on it.",
      "Distinguish a VA-accredited VSO representative, attorney, or claims agent from a general coach or information site, and ask about fees before agreeing to help.",
      "Use careful language that identifies possible assistance without promising eligibility, approval, payment, employment, or results."
    ],
    "concepts": [
      {
        "heading": "Source, jurisdiction, and date",
        "text": "Start with the original agency or organization, not a repost or social-media summary. Check that the page names the right jurisdiction: VA claims guidance is U.S.-specific, while checking authority applies anywhere. Look for a publication, review, or update date, and treat an undated claim as something to verify."
      },
      {
        "heading": "Assistance is not accreditation",
        "text": "VA says its Office of General Counsel accredits three representative types: Veterans Service Organization representatives, attorneys, and claims agents. These representatives may help with VA benefit claims. A person offering general coaching, document help, or career support is not automatically a VA-accredited representative. Use VA's lookup and ask what service is offered."
      },
      {
        "heading": "Cost and careful claims",
        "text": "An accredited VSO representative's services on a VA benefit claim are always free, while an accredited attorney or claims agent may charge fees under stated conditions. Ask what the fee is, when it could apply, and what happens if representation ends. Accreditation does not guarantee eligibility, an award, or a favorable decision; verify facts with the original source."
      }
    ],
    "practice": {
      "title": "Build a safe resource-check card",
      "instructions": [
        "For the fictional resource below, write its original agency or owner, the jurisdiction it appears to serve, and the source date you would look for.",
        "Label the offer as VA claims representation, general information, or another kind of support; then record whether accreditation and cost are confirmed or still unknown.",
        "Rewrite the offer as a cautious next step that names what must be verified and avoids promises about eligibility, approval, money, or outcomes."
      ],
      "examplePrompt": "Fictional example: 'Harbor Path Network — updated March 2025 — helps U.S. veterans understand benefit paperwork; ask about optional paid case review. We are not a law office.'",
      "verification": [
        "Which facts would you verify on an original official page before treating Harbor Path Network as a VA claims representative?",
        "What wording keeps the next step useful without implying that a claim will be approved or that the service is free?"
      ]
    },
    "checks": [
      {
        "question": "Which statement best distinguishes VA accreditation from general resource help?",
        "options": [
          "Anyone who gives benefits information is automatically VA-accredited.",
          "VA accreditation covers recognized representative types; general coaching or information is not automatically accreditation.",
          "Accreditation guarantees a successful benefit decision."
        ],
        "correctIndex": 1,
        "explanation": "VA identifies accredited VSO representatives, attorneys, and claims agents. A general helper is not automatically accredited, and accreditation is not a result guarantee."
      },
      {
        "question": "What is the safest first response to a resource that does not show its agency, jurisdiction, date, or fee terms?",
        "options": [
          "Share personal records immediately so the helper can decide.",
          "Assume the resource is current because it sounds confident.",
          "Pause, find the original source, and verify authority, relevance, date, and cost before proceeding."
        ],
        "correctIndex": 2,
        "explanation": "Checking the original source and missing details reduces confusion and protects against unsupported promises; do not provide sensitive records as a first step."
      }
    ],
    "sources": [
      {
        "title": "Get help from a VA accredited representative or VSO",
        "url": "https://www.va.gov/get-help-from-accredited-representative/",
        "scope": "Official VA overview of accredited representative types, what they can help with, appointment, and cost distinctions.",
        "reviewed": "2026-11-09",
        "note": "Supports the distinction between VSO representatives, attorneys, and claims agents; states that VSO claim services are always free, while attorneys or claims agents can charge fees; says VA does not automatically assign a representative."
      },
      {
        "title": "VA accredited representative FAQs",
        "url": "https://www.va.gov/resources/va-accredited-representative-faqs/",
        "scope": "Official VA FAQ on representative services, accreditation requirements, fees, changing representatives, and complaints.",
        "reviewed": "2026-11-09",
        "note": "Supports that accredited VSOs may gather evidence, file claims, request decision review, and communicate with VA; explains that attorney or claims-agent fees have conditions and advises discussing fee terms; identifies VA Office of General Counsel accreditation."
      }
    ],
    "onward": [
      {
        "label": "Explore civilian transition",
        "href": "/veterans/civilian-transition"
      },
      {
        "label": "Review resource standards",
        "href": "/resource-standards"
      }
    ]
  },
  {
    "id": 5,
    "title": "Veteran Entrepreneurship",
    "summary": "Before spending money, test whether a specific customer has a real problem and whether your proposed solution is worth trying. Use the evidence to shape business-plan questions, while treating funding as a separate decision with no guaranteed outcome. A useful test is designed to learn, not to defend an idea.",
    "outcomes": [
      "Describe a customer problem and a small, low-cost way to test the assumption.",
      "Turn customer and competitor observations into useful business-plan questions.",
      "Explain why SBA veteran resources can offer guidance without promising funding or business success."
    ],
    "concepts": [
      {
        "heading": "Test the problem before the product",
        "text": "Start with a clear customer and a problem you think they face. Ask open questions about what they do now, what is difficult, and what alternatives they use. Look for repeated evidence rather than compliments. A short interview, survey, or observation can challenge your assumption before you buy equipment, build inventory, or pay for branding."
      },
      {
        "heading": "Make the plan answer real questions",
        "text": "Use early conversations to build a question list, not a polished promise. Ask about demand, market size, location, competition, pricing, barriers, and what would make your offer different. Then connect answers to plan sections such as the company description, market analysis, operations, and costs. A lean plan can record what is known, unknown, and next to test."
      },
      {
        "heading": "Separate guidance from guarantees",
        "text": "The SBA says Veterans Business Outreach Centers offer workshops, training, counseling, and mentorship opportunities, including help developing and analyzing a business plan. That is guidance, not an award, loan approval, customer guarantee, or prediction of success. U.S. service options and eligibility rules vary, so verify current details directly with the official source; general customer-testing skills apply anywhere."
      }
    ],
    "practice": {
      "title": "Build a small evidence plan",
      "instructions": [
        "Write one sentence naming a fictional customer, the problem you think they have, and your assumption about why it matters.",
        "Choose three low-cost conversations or observations and write two neutral questions for each; do not ask for private records or identifiers.",
        "Create four business-plan questions from what you expect to learn, then mark each assumption as supported, uncertain, or changed."
      ],
      "examplePrompt": "Fictional example: I am considering a mobile bicycle tune-up service for apartment residents in Pine Harbor. Help me rewrite these questions so they ask about current repair habits, inconvenience, alternatives, and acceptable price without leading the customer.",
      "verification": [
        "Does the test seek evidence about a real problem and current alternatives instead of asking people to praise the idea?",
        "Can each business-plan question be traced to something you observed, heard, or still need to verify?"
      ]
    },
    "checks": [
      {
        "question": "Which first step best tests a fictional idea to deliver evening meal kits to a small apartment building?",
        "options": [
          "Buy a year of packaging before speaking with residents.",
          "Ask residents how they currently solve dinner-planning problems and what alternatives they use.",
          "Assume the idea works because the founder enjoys cooking."
        ],
        "correctIndex": 1,
        "explanation": "Neutral questions about current behavior and alternatives produce evidence about the problem before major spending."
      },
      {
        "question": "What is the safest way to describe SBA veteran entrepreneurship resources in a plan?",
        "options": [
          "They guarantee funding when a veteran submits a business plan.",
          "They promise customers and certification after a workshop.",
          "They may provide workshops, training, counseling, or mentorship opportunities, but outcomes and funding are not guaranteed."
        ],
        "correctIndex": 2,
        "explanation": "SBA describes VBOC services as support and guidance; it does not promise approval, funding, customers, or success."
      }
    ],
    "sources": [
      {
        "title": "Market research and competitive analysis; write your business plan",
        "url": "https://www.sba.gov/counseling/plan-your-business/",
        "scope": "Official SBA guidance on using market research to understand demand, market size, competition, pricing, and customer questions, plus using a business plan as a planning tool.",
        "reviewed": "2026-11-09",
        "note": "Supports the module's customer-testing and business-plan concepts. It is general U.S. small-business guidance, not a promise of financing or a substitute for individualized advice."
      },
      {
        "title": "Resource Partners: Veterans Business Outreach Centers",
        "url": "https://www.sba.gov/counseling/local-assistance/resource-partners/",
        "scope": "Official SBA description of VBOC resources for veterans, service members, National Guard and Reserve members, military spouses, and family members, including workshops, training, counseling, mentorship opportunities, and business-plan assistance.",
        "reviewed": "2026-11-09",
        "note": "Supports the description of possible VBOC guidance. Availability, local coverage, eligibility, and outcomes must be confirmed with SBA; this module makes no provider, funding, certification, or mentor-assignment promise."
      }
    ],
    "onward": [
      {
        "label": "Explore veteran employment and entrepreneurship pathways",
        "href": "/veterans/employment"
      },
      {
        "label": "Return to the technology learning path",
        "href": "/technology"
      }
    ]
  },
  {
    "id": 6,
    "title": "Accessible Technology",
    "summary": "Accessible technology is about choosing ways to complete a task, not prescribing one device or setting. Captions, screen readers, text-to-speech, and keyboard support can offer different routes through digital content. This module helps you notice a task barrier, try a preference, and describe what worked without sharing private records.",
    "outcomes": [
      "Match a digital task with one or more accessibility features to try.",
      "Explain how captions, screen readers, text-to-speech, and keyboard support can change access to content.",
      "Record a neutral, task-based observation about what helped and what you would adjust next."
    ],
    "concepts": [
      {
        "heading": "Start with the task",
        "text": "Ask what you are trying to do: follow a video, read a page, enter information, or move between controls. Then look for a route that reduces the barrier. Captions can provide speech and meaningful sounds as text; a screen reader can present coded page structure through speech or Braille. The best choice depends on the person, task, and setting."
      },
      {
        "heading": "Features are options, not prescriptions",
        "text": "Accessibility preferences vary. Text-to-speech converts written text into a synthesized voice, while a screen reader can also navigate headings, links, buttons, and other structures. Keyboard support can help someone operate controls without a mouse. Try one change at a time, keep what feels useful, and change it when the task or context changes."
      },
      {
        "heading": "Use observations to improve the next attempt",
        "text": "A useful note names the task, the feature tried, and the result. For example, “I turned on captions for the training clip; I could follow the spoken steps, but one speaker label was unclear.” This is practice, not a diagnosis or assessment. You can continue with a different preference, ask for accessible content, or use another input route."
      }
    ],
    "practice": {
      "title": "Try a feature for a made-up task",
      "instructions": [
        "Imagine that Jordan needs to review a fictional two-minute video about labeling storage bins, and the room is noisy.",
        "Choose one route to try: captions, text-to-speech for a written transcript, a screen reader for page navigation, or keyboard-only controls.",
        "Write one sentence naming the task, the preference tried, and what Jordan would change on a next attempt. Do not include a diagnosis, service number, or personal record."
      ],
      "examplePrompt": "For the fictional storage-bin video, turn on captions and check whether the spoken steps and important sounds are understandable. If a caption is unclear, note the exact task step you would verify another way.",
      "verification": [
        "Did I describe a specific task rather than prescribe a tool for everyone?",
        "Did I record an observable result and a possible next adjustment without using sensitive details?"
      ]
    },
    "checks": [
      {
        "question": "Which choice best reflects task-based accessibility?",
        "options": [
          "Everyone should use the same accessibility setting.",
          "Choose a feature to try based on the task, context, and personal preference.",
          "Accessibility only matters when a device is purchased."
        ],
        "correctIndex": 1,
        "explanation": "Accessibility routes vary by person, task, and setting, so a feature is an option to try rather than a universal prescription."
      },
      {
        "question": "What can captions provide for a video?",
        "options": [
          "Only a volume increase.",
          "A text version of speech and meaningful non-speech audio.",
          "A guarantee that every visual detail is described."
        ],
        "correctIndex": 1,
        "explanation": "Captions can show speech and meaningful sounds; they do not automatically describe every visual detail."
      }
    ],
    "sources": [
      {
        "title": "Perception - hearing, feeling and seeing",
        "url": "https://www.w3.org/WAI/people-use-web/tools-techniques/perception/",
        "scope": "Supports the plain-language descriptions of captions, text-to-speech, screen readers, and the idea that people may perceive digital content through different senses.",
        "reviewed": "2026-11-09",
        "note": "W3C WAI explains that captions include speech and needed non-speech audio, text-to-speech converts text to synthesized voice, and screen readers process content into speech or Braille. It also cautions that examples are not a complete list of how people use technology."
      },
      {
        "title": "Veterans Affairs Assistive Technology",
        "url": "https://www.prosthetics.va.gov/AssistiveTechnology/index.asp",
        "scope": "Provides official VA context that assistive technology includes devices, services, strategies, and practices, including adaptive computer access tools.",
        "reviewed": "2026-11-09",
        "note": "The VA page says applications differ by the Veteran, activity, and context, and describes adaptive computer access for people who cannot use a standard keyboard or pointing device. This module does not promise devices, funding, eligibility, services, or a VA outcome."
      }
    ],
    "onward": [
      {
        "label": "Continue to the technology learning path",
        "href": "/technology"
      },
      {
        "label": "Explore resource standards",
        "href": "/resource-standards"
      }
    ]
  },
  {
    "id": 7,
    "title": "Solving Real-World Problems with AI",
    "summary": "Practice turning a goal into a safe prompt, checking claims, and deciding what to use or revise.",
    "outcomes": [
      "Write a prompt with a goal, audience, limits, and format without sharing private information.",
      "Separate useful ideas from claims that need confirmation by a trusted source.",
      "Review output for accuracy, completeness, and fit before using it in work, business, or learning."
    ],
    "concepts": [
      {
        "heading": "A safe prompt has boundaries",
        "text": "Start with the task, the audience, and the result you want. Add only made-up or public details needed for the task. State limits such as tone, length, accessibility, or what the tool must not assume. Never paste identity numbers, health information, financial records, or confidential workplace material."
      },
      {
        "heading": "A response is a draft, not an authority",
        "text": "AI can suggest wording, options, or a first plan, but its answer may be incomplete, outdated, or wrong. Read it as a draft. Mark statements that sound factual, especially dates, prices, rules, eligibility, job requirements, or contact details. Keep your own judgment in the loop."
      },
      {
        "heading": "Verify before you rely",
        "text": "Compare important claims with a trusted source, such as an official agency page, a current employer posting, or a published policy. Check whether the answer covers the whole task and makes logical sense. Revise the prompt or the draft when evidence is missing. AI literacy means using support without treating output as a final decision."
      }
    ],
    "practice": {
      "title": "Plan an accessible pop-up workshop",
      "instructions": [
        "Imagine fictional Bright Path Kits, which sells large-print planning cards. Ask an AI tool for a 150-word outline for a free library workshop for adults who prefer plain language and may use screen magnification.",
        "Write a safe prompt naming the audience, goal, tone, length, accessibility needs, and a rule to label guesses. Use only the fictional details above.",
        "Review the draft. Highlight two claims to verify, compare them with a trusted source or library information, then keep, revise, or remove each item and explain why."
      ],
      "examplePrompt": "You are helping Bright Path Kits plan a fictional library workshop. Draft a 150-word, plain-language outline for adults who prefer large print and may use screen magnification. Include three activities, simple materials, and a welcoming tone. Do not invent accessibility laws, prices, eligibility rules, or library policies. Mark any uncertain suggestion as CHECK. Use headings and short sentences. Do not request personal information.",
      "verification": [
        "Which two statements are factual claims rather than creative suggestions, and what current official or first-party source could confirm each?",
        "Does the draft meet the audience, format, and accessibility limits, or does it contain a missing step, unsupported assumption, or unclear instruction?"
      ]
    },
    "checks": [
      {
        "question": "Which prompt is safest and most useful?",
        "options": [
          "Write about my customers and include medical and financial details so the plan feels realistic.",
          "Draft a short plain-language outline for a fictional library event; include three activities, avoid personal data, and mark uncertain claims CHECK.",
          "Create the perfect workshop and guarantee every attendee will benefit."
        ],
        "correctIndex": 1,
        "explanation": "The second prompt gives context and limits while avoiding private information and overconfident promises."
      },
      {
        "question": "What should you do before relying on an AI statement that a rule or price is current?",
        "options": [
          "Accept it because the wording sounds confident.",
          "Share it publicly and correct it later if someone complains.",
          "Cross-check it against a current trusted or first-party source and revise or remove it if it does not hold up."
        ],
        "correctIndex": 2,
        "explanation": "Important claims need checking; AI is support, not a final authority."
      }
    ],
    "sources": [
      {
        "title": "NIST AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework",
        "scope": "Supports the lesson's emphasis on managing AI risks and evaluating AI use; NIST describes the framework as voluntary and applicable to design, development, use, and evaluation.",
        "reviewed": "2026-11-09",
        "note": "Official NIST overview page. It does not provide personal career, benefit, funding, or hiring advice."
      },
      {
        "title": "U.S. Department of Labor — Building an AI-Ready Workforce",
        "url": "https://www.dol.gov/sites/dolgov/files/ETA/advisories/TEN/2025/TEN%2007-25/TEN%2007-25%20%28complete%20document%29.pdf",
        "scope": "Supports clear prompting, adding relevant context, iterating, and evaluating AI outputs for accuracy, completeness, clarity, gaps, and logical errors.",
        "reviewed": "2026-11-09",
        "note": "Official U.S. Department of Labor advisory. It is general workforce guidance, not a guarantee of employment, certification, benefits, or services."
      }
    ],
    "onward": [
      {
        "label": "Continue to AI transition resources",
        "href": "/veterans/ai-transition"
      },
      {
        "label": "Explore technology basics",
        "href": "/technology"
      }
    ]
  },
  {
    "id": 8,
    "title": "Your Next Steps",
    "summary": "Turn a broad transition idea into one manageable action, one source to check, one human question, and a time to review what you learned.",
    "outcomes": [
      "Choose one focus that is useful for your current transition, without trying to solve everything at once.",
      "Write a small action, identify an official source to check, and prepare a clear question for a human support person.",
      "Set a review point so you can notice what changed and choose a sensible next step."
    ],
    "concepts": [
      {
        "heading": "A focus is a direction, not a promise",
        "text": "Pick one area for this round: learning about civilian roles, preparing a resume, exploring training, understanding a benefit, or another practical concern. A focus narrows attention; it does not commit you to a job, program, application, or career. You can change it after you learn more."
      },
      {
        "heading": "Make the action small and checkable",
        "text": "A useful action has a visible finish line. Instead of “figure out my future,” try “read one official career profile and write down two questions.” The U.S. Department of Labor describes My Next Move for Veterans as a tool for exploring civilian careers, related training, and job information. Use it to learn, not to assume an outcome."
      },
      {
        "heading": "Pair information with human support",
        "text": "A source can explain options, but a qualified person can help you interpret a situation. Write one specific question for an appropriate counselor, transition adviser, workforce representative, or other trusted support. The VA Transition Assistance Program offers information, resources, and tools; this lesson does not assign a provider or decide eligibility."
      }
    ],
    "practice": {
      "title": "Build a one-round next-step card",
      "instructions": [
        "Choose one focus and write a manageable action with a clear finish line. Use only made-up details, such as exploring logistics roles for fictional person Jordan Lee.",
        "Name one official source you will check, then write one question for a human support person. Do not include military, health, financial, contact, or identification details.",
        "Choose a review timing such as “after I finish the page” or “next Monday.” At review, note what you learned, what remains unclear, and whether to repeat, revise, or stop the action."
      ],
      "examplePrompt": "Fictional example: “Focus: explore logistics careers. Action: Jordan Lee will read one DOL career profile and list two unfamiliar terms. Source: DOL Veterans Employment Services. Human question: Which local workforce office can explain training options? Review: next Monday.”",
      "verification": [
        "Can someone tell exactly what was finished, without needing private records or an application?",
        "Does the card separate what the official source says from what still needs a human answer?"
      ]
    },
    "checks": [
      {
        "question": "Which action is the most manageable next step?",
        "options": [
          "Solve every transition decision before reviewing any information.",
          "Read one official career profile and write two follow-up questions.",
          "Apply immediately because a career tool guarantees a result."
        ],
        "correctIndex": 1,
        "explanation": "The second option has a clear, limited finish line and leaves room to learn before deciding."
      },
      {
        "question": "What belongs in a human support question?",
        "options": [
          "A specific uncertainty that the source did not answer.",
          "A request for Ability Village to guarantee a benefit or job.",
          "A full set of personal records copied into the practice card."
        ],
        "correctIndex": 0,
        "explanation": "A focused unanswered question helps an appropriate human explain options without requesting sensitive records or promising an outcome."
      }
    ],
    "sources": [
      {
        "title": "U.S. Department of Labor — Veterans Employment Services",
        "url": "https://www.dol.gov/agencies/vets/veterans/veterans-employment-services",
        "scope": "Official employment and career-exploration resources for veterans and service members, including state resources and My Next Move for Veterans.",
        "reviewed": "2026-11-09",
        "note": "Used only to describe source-checking and career exploration. It does not establish eligibility, promise employment, or replace individualized advice."
      },
      {
        "title": "U.S. Department of Veterans Affairs — Transition Assistance Program",
        "url": "https://discover.va.gov/transition-programs/transition-assistance-program/",
        "scope": "Official information, resources, and tools intended to help service members and loved ones prepare for the move from military to civilian life.",
        "reviewed": "2026-11-09",
        "note": "Used only to encourage checking official transition information and preparing a human question. The module does not determine benefits eligibility, enroll anyone, or assign a provider."
      }
    ],
    "onward": [
      {
        "label": "Continue with civilian transition planning",
        "href": "/veterans/civilian-transition"
      },
      {
        "label": "Explore veteran employment resources",
        "href": "/veterans/employment"
      }
    ]
  }
];
export function getAcademyModule(id: string | number): AcademyModule | undefined {
  const value = String(id);
  if (!/^[1-8]$/.test(value)) return undefined;
  return VETERANS_ACADEMY_MODULES.find(module => module.id === Number(value));
}
export function parseAcademyProgress(raw: string | null): number[] | null {
  if (raw === null) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value) || value.some(id => typeof id !== "number" || !Number.isInteger(id) || id < 1 || id > 8)) return null;
    return Array.from(new Set(value as number[])).sort((a,b) => a-b);
  } catch { return null; }
}
export const ACADEMY_SCENARIOS = [
  { id: "career", title: "Career practice", context: "A fictional veteran organized a practice team schedule and kept tasks on track.", task: "Rewrite this as one civilian accomplishment sentence without adding metrics or qualifications.", check: "Compare the draft with the fictional statement. Remove any invented results, credentials or numbers.", onward: "/veterans/civilian-transition" },
  { id: "business", title: "Business idea practice", context: "A fictional neighborhood repair service wants to learn whether residents need a weekend appointment option.", task: "Suggest three neutral customer-interview questions. Do not estimate income, promise funding or make legal conclusions.", check: "Check that the questions do not lead the customer. Verify real licensing, costs or funding details separately with original sources.", onward: "/veterans/employment" },
  { id: "learning", title: "Accessible learning practice", context: "A fictional learner prefers short written steps and a break after each practice task.", task: "Turn a general learning task into three plain-language steps and an optional pause. Do not infer a diagnosis or promise an accommodation.", check: "Read the steps yourself, try a small example and check whether the chosen format works. Preferences are not guaranteed accessibility.", onward: "/technology" },
] as const;
export type AcademyScenarioId = typeof ACADEMY_SCENARIOS[number]["id"];
export function buildAcademyPracticePrompt(id: AcademyScenarioId): string {
  const scenario = ACADEMY_SCENARIOS.find(entry => entry.id === id) ?? ACADEMY_SCENARIOS[0];
  return `Use only this fictional context: ${scenario.context}\nTask: ${scenario.task}\nFormat: plain-language, short steps. Separate facts from assumptions; do not invent links or details.\nVerification: ${scenario.check}\nThis is practice, not professional advice.`;
}
export interface AcademyActionPlan { focus: string; goal: string; firstStep: string; source: string; support: string; review: string }
export const EMPTY_ACADEMY_PLAN: AcademyActionPlan = { focus: "", goal: "", firstStep: "", source: "", support: "", review: "" };
export function academyPlanText(plan: AcademyActionPlan): string {
  const text = (value: string) => value.trim().slice(0, 1000) || "Not added";
  return ["Ability Village — Veterans Academy next-step plan", "Personal learning notes — not a completion record, professional advice or a service application.", "", `Focus: ${text(plan.focus)}`, `My learning goal: ${text(plan.goal)}`, `One manageable next step: ${text(plan.firstStep)}`, `Original source to check: ${text(plan.source)}`, `Question for a trusted supporter: ${text(plan.support)}`, `When I will review this: ${text(plan.review)}`, "", "Keep this document private, especially on shared devices. Verify important information with the original provider. No plan fields are saved or sent by this Academy tool."] .join("\n");
}
