import { SELF_ADVOCACY_DIRECT_CHAPTER_LABELS } from "./selfAdvocacyEditorialCopy";

export interface SelfAdvocacyLearningItem {
  id: string;
  number: number;
  kind: "chapter" | "practical";
  title: string;
  summary: string;
  intro: string[];
  sections: { title: string; paragraphs: string[] }[];
  activityTitle: string;
  steps: string[];
  prompts: string[];
  tips: string[];
  relatedLinks: { label: string; href: string }[];
}

export const SELF_ADVOCACY_LEARNING_ROOT = "/self-advocates/learning";
export const SELF_ADVOCACY_LEARNING_DATE = "2026-11-19";
export const SELF_ADVOCACY_CHAPTERS: SelfAdvocacyLearningItem[] = [
  {
    "id": "my-story-my-identity",
    "number": 1,
    "kind": "chapter",
    "title": "My Story, My Identity",
    "summary": "Explore how you describe yourself, what others may misunderstand, and which boundaries and supports help you communicate your perspective.",
    "intro": [
      "Your identity can include many parts of life: communication preferences, interests, values, relationships, strengths, support needs, and experiences. You may use a diagnosis or other identity language, or you may prefer different words. No single description has to explain everything about you.",
      "You are allowed to decide what you want to describe, what you want to keep private, and how much time you need. This page is for present-focused reflection, not for proving your history or making difficult experiences sound positive. You can write, type, draw, use symbols, communicate with AAC, sign, think quietly, or skip any activity."
    ],
    "sections": [
      {
        "title": "Choose your own descriptions",
        "paragraphs": [
          "Sometimes a label or description from another person leaves out an important part of your experience. You can ask what a word means, suggest a different word, or say that you do not want to use it. You do not have to settle the question immediately.",
          "A useful description might name a preference, a value, a strength, a support need, or a boundary. It can change over time. The aim is not to create a perfect explanation; it is to make room for your own perspective."
        ]
      },
      {
        "title": "Protect your boundaries",
        "paragraphs": [
          "Other people may remember or interpret an event differently. You can say, “I see it differently,” “I need time before I answer,” or “I would rather not discuss that.” You can offer a short answer, use a written message, involve a trusted support person, or end the conversation when you need to.",
          "For practical situations involving work, healthcare, housing, or rights, requirements and available supports vary. Use the relevant Ability Village guide for general information, and choose what communication method and level of detail work for you."
        ]
      },
      {
        "title": "Notice what supports you now",
        "paragraphs": [
          "A small present-focused observation can be enough: a setting that helps you concentrate, a way to recover after demands, a person who listens, or a communication tool that makes choices easier. You can record one observation without reviewing every part of your past.",
          "If reflection starts to feel too much, pause, switch activities, or stop. You can return another day or use the existing crisis guide for urgent support."
        ]
      }
    ],
    "activityTitle": "My perspective and boundaries",
    "steps": [
      "Choose one word, preference, strength, support, or boundary that feels relevant today.",
      "Write, type, draw, sign, use AAC, or think of a short description in your own way.",
      "Choose whether to keep it private, share it with someone, or use it in a practical conversation.",
      "Pause or skip any step if it does not feel useful right now."
    ],
    "prompts": [
      "A word or description I choose today",
      "Something people may misunderstand about my needs",
      "A communication method that works for me",
      "A boundary I want respected",
      "One support I can use now"
    ],
    "tips": [
      "There is no required format, order, or amount of detail.",
      "Your answer can change; you do not need to explain a private choice.",
      "For a hard day, focus on one immediate need and use the crisis guide if urgent support is needed."
    ],
    "relatedLinks": [
      {
        "label": "Rights and self-advocacy",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "creative-self-understanding",
    "number": 2,
    "kind": "chapter",
    "title": "Creative Self-Understanding",
    "summary": "Use an optional creative metaphor to notice needs, values, feelings, and choices without treating any part of experience as a diagnosis or separate identity.",
    "intro": [
      "Creative self-understanding can offer another way to notice what is happening in a situation. You might use a color, object, image, word, imagined figure, or no metaphor at all to represent a feeling, need, value, or way of responding. The purpose is not to explain your whole identity or produce a correct answer; it is to make room for information that can be difficult to organize in the moment.",
      "Different needs can be present together. You might want connection and quiet, flexibility and predictability, or participation and a clear way to leave. You can acknowledge each need, decide what is workable now, and communicate through speech, writing, signing, AAC, drawing, or another method. This activity is voluntary: skip anything, adapt it, or stop whenever you want."
    ],
    "sections": [
      {
        "title": "A metaphor is a tool, not a label",
        "paragraphs": [
          "An imagined character or symbol can help you describe one aspect of an experience without defining the whole person. It does not indicate a diagnosis, a separate personality, or a hidden truth that must be uncovered. You can change the metaphor, use several, or set it aside if it is not useful.",
          "Try describing what the metaphor represents in practical terms: a need for lower sensory load, extra processing time, reassurance, movement, privacy, or a predictable plan. Concrete details can make self-advocacy easier."
        ]
      },
      {
        "title": "Let two needs inform one choice",
        "paragraphs": [
          "When two needs pull in different directions, neither has to be dismissed automatically. Ask what each need is supporting or protecting, then look for a small option that respects your circumstances. You might shorten an activity, request a quieter arrangement, choose another time, make a written plan, or decline.",
          "A choice can be provisional. Notice what happens, adjust the plan, and use a communication method that works for you. You do not owe a detailed explanation when setting a boundary."
        ]
      },
      {
        "title": "Keep reflection low-pressure",
        "paragraphs": [
          "You can reflect about an ordinary present-day situation rather than revisiting difficult history. If you feel overloaded, pause, switch activities, or use the existing crisis guide at /self-advocates/crisis-support#crisis-guide. For practical legal, employment, healthcare, or housing questions, see the relevant Ability Village guide because requirements and options vary by situation."
        ]
      }
    ],
    "activityTitle": "Two needs, one workable choice",
    "steps": [
      "Choose a current, low-stakes situation, or skip this activity.",
      "Name two needs, values, or preferences that are present.",
      "List one small option that respects both as much as possible.",
      "Choose a communication method and decide whether to try, adapt, postpone, or decline."
    ],
    "prompts": [
      "One need or preference I notice",
      "Another need or preference I notice",
      "What each need is supporting",
      "A workable option for now",
      "Words, symbols, or communication method I could use"
    ],
    "tips": [
      "There is no required metaphor, format, order, or answer; you may leave any prompt blank.",
      "A short plan, pause, or decline can be a complete choice.",
      "Review and change the plan later if your needs or circumstances change."
    ],
    "relatedLinks": [
      {
        "label": "Self-advocacy rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy guide",
        "href": "/self-advocates/employment"
      },
      {
        "label": "My Life Plan tool",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "finding-my-voice",
    "number": 3,
    "kind": "chapter",
    "title": "Finding My Voice",
    "summary": "Self-advocacy can include choosing how to communicate, asking for time or clarity, and deciding what you do not want to share.",
    "intro": [
      "Your voice is not limited to fast, spoken answers. You might communicate through speech, writing, typing, signing, AAC, pictures, gestures, or another method. You can also pause, ask for a question in a different format, or choose not to answer a private question.",
      "Communication preferences are practical information about access, not a requirement to explain your identity or personal history. You can describe what helps in a meeting, appointment, workplace conversation, service interaction, or everyday discussion. Share those preferences only when and with whom you choose."
    ],
    "sections": [
      {
        "title": "Name what makes communication workable",
        "paragraphs": [
          "Start with one specific request. You could ask for one question at a time, a short pause to process, plain-language information, written instructions, or the chance to respond by typing. A concise request can make the next exchange easier without requiring a long explanation.",
          "If a conversation moves too quickly, you can repeat your request or suggest a different format. If speaking is difficult in the moment, use a prepared note, message, card, sign, AAC device, or support person according to your own preferences."
        ]
      },
      {
        "title": "Set limits and keep control of sharing",
        "paragraphs": [
          "You can separate a communication need from a personal disclosure. For example, you may say that you need more time without explaining why. You may also say that you are not ready to discuss a topic, ask to return to it later, or leave the response blank while you decide what feels appropriate.",
          "Requirements and useful adjustments vary by setting. For information about rights or requesting support, see the relevant rights, employment, healthcare, or housing guide. This page offers preparation ideas rather than a promise about what another person or organization must provide."
        ]
      },
      {
        "title": "Prepare before an important conversation",
        "paragraphs": [
          "Before a conversation, write or select one thing you want understood, one question you have, and one communication adjustment you may request. Keep the note private, show only part of it, or use it as a reminder. There is no need to complete every prompt or prove that a method worked.",
          "Try this only if it feels useful. You can skip it, adapt it, or stop. On a hard day, choose a small present-focused step, such as saving a sentence in your notes, and use existing crisis support if you need urgent help."
        ]
      }
    ],
    "activityTitle": "Make a communication preferences note",
    "steps": [
      "Choose one upcoming conversation or keep the exercise general.",
      "Select a preferred response method and one condition that helps.",
      "Draft one short request, such as asking for time or written information.",
      "Keep the note, share it, or set it aside; all choices are valid."
    ],
    "prompts": [
      "The main thing I want understood",
      "The communication method I may choose",
      "It helps when",
      "A request I could make",
      "A topic or question I may pause on"
    ],
    "tips": [
      "A response can be spoken, written, signed, typed, made with AAC, or expressed another way.",
      "You can ask for time, clarification, or a change of format without sharing private details.",
      "Keep communication notes private or share them selectively."
    ],
    "relatedLinks": [
      {
        "label": "Self-advocacy rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan tool",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "trust-and-boundaries",
    "number": 4,
    "kind": "chapter",
    "title": "Trust and Boundaries",
    "summary": "Build trust at a pace that works for you, protect private information, and communicate a yes, maybe, or no in ways that fit your communication style.",
    "intro": [
      "Trust can grow through consistent, respectful actions over time. You do not have to guess what someone means, agree immediately, or share personal information to be kind. It is reasonable to ask questions, request a written explanation, take a pause, or choose not to continue a conversation.",
      "A boundary is a choice about what you will share, accept, allow, or do. Your boundary can change when circumstances or information change. You may use speech, typing, writing, signing, AAC, or a support person you choose. This page is optional: skip any activity, adapt it, or stop whenever you want."
    ],
    "sections": [
      {
        "title": "Notice respectful behavior",
        "paragraphs": [
          "Respect may look like someone giving you time to respond, making space for your communication method, answering reasonable questions, and accepting no or not yet without pressure. One pleasant interaction does not require immediate trust. Notice patterns and give yourself permission to take time.",
          "If a request feels unclear, you can ask what is being requested, why information is needed, who will see it, and whether there is another option. You can consult a trusted person or leave the conversation."
        ]
      },
      {
        "title": "Choose what to share",
        "paragraphs": [
          "Everyday requests can be sorted into three flexible groups: yes, when you are comfortable; maybe, when you want more details or time; and no, when you do not agree. These categories are yours to set. A no does not need a long explanation, and a maybe is not a promise.",
          "For example, you might say, “I need more time to decide,” “Please explain how this will be used,” or “I am not sharing that.” For practical legal, employment, healthcare, or housing situations, requirements vary; use the relevant rights or service guide and ask for accessible information rather than assuming an outcome."
        ]
      },
      {
        "title": "Use a low-pressure plan",
        "paragraphs": [
          "Write one boundary phrase in a notes app, communication device, card, or other place you can reach. You can practice privately, rehearse with a trusted person, or simply keep the phrase available. You do not need to describe a painful or private experience to use this tool.",
          "If you feel pressured or unsafe, prioritize getting distance and contacting support that fits your situation. For urgent concerns, use the existing crisis guide. You can stop this reflection at any point."
        ]
      }
    ],
    "activityTitle": "My Yes, Maybe, or No Plan",
    "steps": [
      "Choose an ordinary request or interaction; leave out anything painful or private.",
      "Mark it yes, maybe, or no based on your comfort and available information.",
      "Write one question or boundary phrase you could use, in any communication format.",
      "Keep the phrase private or share it only with a support person you choose."
    ],
    "prompts": [
      "A request I feel comfortable with",
      "A request I need more time or information about",
      "A request I do not agree to",
      "A sign that my choice is being respected",
      "A phrase or communication method I can use"
    ],
    "tips": [
      "No, not now, and I need more information are valid choices.",
      "You can change your mind and do not owe immediate trust or disclosure.",
      "Skip, adapt, or stop the activity whenever you need to."
    ],
    "relatedLinks": [
      {
        "label": "Rights and self-advocacy",
        "href": "/self-advocates/rights"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "listening-to-myself",
    "number": 5,
    "kind": "chapter",
    "title": "Listening to Myself",
    "summary": "Notice personal signs of overload, identify energy drains and supports, and choose low-pressure adjustments that protect participation and autonomy.",
    "intro": [
      "Your body, attention, communication, and energy can give useful information about how a situation is affecting you. Signs may include tension, fatigue, racing thoughts, difficulty processing instructions, a need for quiet, reduced speech, or wanting to leave. Your signs may be different from these examples, and they can change from one day or setting to another.",
      "Listening to yourself is not a test of endurance. You can pause, change how you participate, request an adjustment, communicate in writing or with AAC, or stop an activity. You do not have to explain every need. Any reflection here is optional, can be adapted or skipped, and is intended for practical self-advocacy rather than diagnosis or treatment."
    ],
    "sections": [
      {
        "title": "Notice early signals",
        "paragraphs": [
          "Think about what you notice before a situation becomes too demanding. You might observe changes in concentration, movement, muscle tension, speech, sensory comfort, or the speed at which you can make decisions. Treat these as information, not as a checklist or a reason to judge yourself.",
          "If noticing feels difficult, begin with one recent or current situation and use simple choices such as more quiet, less time, written instructions, a familiar routine, or a way to communicate without speaking. You may also ask a trusted person to help notice patterns, if you want that support."
        ]
      },
      {
        "title": "Map energy and recovery",
        "paragraphs": [
          "Energy can be affected by noise, lighting, crowds, changes, social expectations, lengthy tasks, unclear instructions, or having to switch between demands. Record only what is useful to you. A note, drawing, symbol, typed message, signed response, or private thought is enough.",
          "Recovery may involve rest, reduced input, movement, a familiar activity, time alone, a supportive person, or changing the environment. There is no single correct method. Notice what helps in the present and choose a small option that is realistic for this situation."
        ]
      },
      {
        "title": "Ask for a workable change",
        "paragraphs": [
          "A specific request can make self-advocacy easier: ask for a quieter space, written instructions, extra processing time, a shorter activity, a break, an alternate way to contribute, or permission to leave and revisit the matter later. You can show a message or communication card instead of saying the request aloud.",
          "When a request concerns work, healthcare, housing, or another formal setting, processes and requirements vary. Use the relevant Ability Village guide for general information, and consider what communication or support method works best for you."
        ]
      }
    ],
    "activityTitle": "My Energy and Recovery Check-In",
    "steps": [
      "Choose one current or recent situation, or skip this activity.",
      "Note one sign that tells you the situation may be becoming too demanding.",
      "Identify one support or adjustment you could try, using writing, drawing, symbols, AAC, signing, or speech.",
      "Choose whether to try it, save it for later, or stop and do something restorative."
    ],
    "prompts": [
      "Early sign I notice",
      "What tends to use my energy",
      "What helps me recover",
      "Adjustment I can request",
      "How I want to communicate it"
    ],
    "tips": [
      "You may leave any prompt blank and return another day.",
      "A break, change of plan, or different communication method is a valid choice.",
      "For urgent or severe distress, use the crisis guide and choose the safest available support."
    ],
    "relatedLinks": [
      {
        "label": "Rights and self-advocacy",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "self-respect-and-creativity",
    "number": 6,
    "kind": "chapter",
    "title": "Self-Respect and Creativity",
    "summary": "Explore ways to learn and express yourself that respect your preferences, access needs, and right to create without being graded.",
    "intro": [
      "Self-respect can include taking your own ways of learning and communicating seriously. A visual plan, written response, movement, music, drawing, spoken explanation, AAC message, signed response, or quiet private thought can all help you develop or share an idea. You do not have to use the method that looks most conventional to other people.",
      "Creative exploration does not need to be polished, public, or finished. You can choose a low-pressure activity, adapt the materials or surroundings, stop at any point, or skip it entirely. The purpose is to notice what supports your participation and to practise describing an adjustment that could make a task more accessible."
    ],
    "sections": [
      {
        "title": "Your process can be valid",
        "paragraphs": [
          "A result can have meaning even when it is brief, unusual, unfinished, or kept private. Try separating your preferences from other people’s judgments about quality or convention. If feedback is not wanted, you can say so; if feedback is useful, you can request specific and respectful comments.",
          "You can communicate your ideas in the mode that works best for the situation. Written, signed, spoken, visual, demonstrated, and AAC communication deserve respect. You may also need time, reduced noise, familiar materials, or a different pace before an idea is ready to share."
        ]
      },
      {
        "title": "Ask for a workable option",
        "paragraphs": [
          "When a learning or creative task does not fit, identify the barrier rather than treating it as a personal failure. You might request written instructions, a visual example, extra processing time, a quieter setting, different materials, or another way to show what you understand. Requirements vary by setting, so use the relevant employment, healthcare, housing, or rights information when a formal process is involved.",
          "A simple request can name what helps and suggest an alternative: “I understand this better with written steps,” or “Could I demonstrate this another way?” You can prepare the request in writing, use AAC, ask a trusted person to help communicate, or decide that no request is right for you today."
        ]
      },
      {
        "title": "Make room for low-pressure creativity",
        "paragraphs": [
          "Choose an activity for exploration rather than performance. You could make a shape, arrange colours, select images, write a few words, describe an imagined place, hum or listen to music, move in a comfortable way, or use another form that suits you. There is no required product and no need to explain what it means.",
          "Afterward, notice only what you want to notice: what felt comfortable, what got in the way, and what small change might help next time. You can keep, discard, change, or leave the result unfinished."
        ]
      }
    ],
    "activityTitle": "My low-pressure creative choice",
    "steps": [
      "Choose one mode of expression or learning, or reflect silently instead.",
      "Set one supportive condition, such as extra time, lower noise, or a preferred tool.",
      "Explore for as long as feels manageable; stop, adapt, or skip without penalty.",
      "Note one thing that helped and one adjustment you might request next time."
    ],
    "prompts": [
      "A method that feels comfortable",
      "A condition that helps",
      "A barrier I can name",
      "A different way to show an idea",
      "One small next step"
    ],
    "tips": [
      "Private reflection, AAC, writing, signing, speaking, drawing, and demonstration are all valid ways to participate.",
      "You can decline feedback, keep work private, leave it unfinished, or stop at any time.",
      "For difficult moments, choose a present-focused pause or use the crisis guide rather than forcing reflection."
    ],
    "relatedLinks": [
      {
        "label": "Rights and self-advocacy",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "making-room-for-hard-days",
    "number": 7,
    "kind": "chapter",
    "title": "Making Room for Hard Days",
    "summary": "A practical guide to noticing when a day feels harder, reducing pressure, and choosing low-demand support without blame or forced disclosure.",
    "intro": [
      "Some days, ordinary tasks may require more energy than usual. You might notice low motivation, sensory strain, withdrawal, difficulty starting tasks, or a need for more quiet. These signs can be different from person to person, and you do not have to explain them in detail to deserve support.",
      "A hard day can be a time to simplify rather than push through. You can choose a small, familiar action, communicate by writing, signing, or AAC, ask for an adjustment, or pause this page. This guidance is educational, not diagnosis or crisis care; if your wellbeing or safety is a concern, use the crisis-support guide or contact an appropriate local professional service."
    ],
    "sections": [
      {
        "title": "Notice without judging",
        "paragraphs": [
          "Try describing what is happening now in practical terms: energy is limited, noise is harder to manage, a routine task feels bigger, or communication needs to be slower. You do not need to find a cause or turn the experience into a lesson. A brief note, symbol, typed message, sign, or private thought can be enough.",
          "If a reflection feels too personal, skip it. The aim is to identify a workable next step, not to revisit painful experiences or prove that you are coping well."
        ]
      },
      {
        "title": "Lower the load",
        "paragraphs": [
          "Look for an optional task that can wait, a smaller version of a task, or a different way to complete it. You might reduce sensory demands, take a break, drink something, use a familiar activity, or move to a quieter setting. Rest and support are choices, not evidence of failure.",
          "When asking for help, share only what is useful and safe for you. For example: “I need a lower-demand plan today,” “Could we communicate by message?” or “Can we check in later?” Requirements and available adjustments vary in employment, healthcare, housing, and other settings; consult the relevant guide for practical information."
        ]
      },
      {
        "title": "Know when to reach further",
        "paragraphs": [
          "If low mood or difficulty continues, becomes more intense, or your usual supports are not enough, consider contacting a qualified health professional or another trusted support service. If you have immediate safety concerns, use /self-advocates/crisis-support#crisis-guide and follow local emergency guidance. You can ask someone else to help make contact or write the message."
        ]
      }
    ],
    "activityTitle": "My low-demand support plan",
    "steps": [
      "Choose one gentle action you could try now, or skip this step.",
      "Name one person or service you could contact and a communication method that works for you.",
      "Pick one optional task to postpone, simplify, or approach differently.",
      "Save the plan, share it if you want, or set it aside without finishing every field."
    ],
    "prompts": [
      "A gentle action I could try",
      "A person or service I could contact",
      "How I prefer to communicate",
      "One task I could postpone or simplify",
      "The next check-in I would choose"
    ],
    "tips": [
      "Activities are voluntary: write, type, draw, sign, use AAC, think privately, adapt, or stop.",
      "Ask for only the support or adjustment you want to request; you do not owe a full explanation.",
      "If safety is a concern, use the crisis-support guide rather than handling it alone."
    ],
    "relatedLinks": [
      {
        "label": "Self-advocacy rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment guide",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare guide",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing guide",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "creating-from-the-inside-out",
    "number": 8,
    "kind": "chapter",
    "title": "Creating from the Inside Out",
    "summary": "Optional creative activities can offer a low-pressure way to notice, communicate, and protect what matters to you without requiring a finished product or an audience.",
    "intro": [
      "Creative expression can take many forms, including drawing, arranging objects, writing, making sounds, describing an imagined scene, or choosing colours and textures. You do not need training, special equipment, or a single correct interpretation. The point is to make room for your own choices, whether you create for a minute, return later, or decide not to create today.",
      "Your work belongs to you. You can keep it private, change it, discard it, leave it unfinished, or share it only with people you choose. If speaking is tiring or inaccessible, use writing, typing, AAC, signing, pointing, or another communication method. You can also skip any prompt and use the existing crisis guide if you need urgent support."
    ],
    "sections": [
      {
        "title": "Choose a form that fits",
        "paragraphs": [
          "Start with the easiest available option rather than the most impressive one. A few marks, a list of words, a collage from safe materials, a photo description, or an imagined picture can all count. If materials, noise, movement, or instructions create barriers, change the setting, ask for a different format, take a break, or stop.",
          "There is no requirement to explain what a piece means. Meaning can change, stay uncertain, or remain known only to you. A blank page or a decision to observe instead is also a valid choice."
        ]
      },
      {
        "title": "Protect your boundaries",
        "paragraphs": [
          "Before starting, decide whether you want privacy, quiet company, practical help, or no feedback. You can say or write, “I am still deciding what this is,” “Please do not evaluate this,” or “I am not sharing it.” A person who wants to help can respect your answer without asking for a personal explanation.",
          "If someone calls your work wrong or insists that it should look conventional, you may end the conversation, move the work out of view, or use a prepared response. You do not have to defend an activity that is for your own exploration."
        ]
      },
      {
        "title": "Use creativity for a small next step",
        "paragraphs": [
          "Afterward, notice only what is useful: a preferred material, a helpful amount of time, a boundary you want to repeat, or a way to communicate a need. Do not treat the activity as a test or a substitute for medical, legal, or other professional support. For practical questions, consult the relevant Ability Village guide and choose support that fits your situation."
        ]
      }
    ],
    "activityTitle": "A small expressive choice",
    "steps": [
      "Choose one format: marks, colours, words, collage, sound, description, or skip.",
      "Set a comfortable limit, or work without a time limit; pause whenever you want.",
      "Keep, change, title, share, or put away the result on your own terms.",
      "Record one support or boundary that would make a future attempt easier."
    ],
    "prompts": [
      "A format that feels manageable:",
      "A colour, word, sound, shape, or texture I notice:",
      "A support or adjustment I prefer:",
      "How I want others to respond:",
      "One small next step, or skip:"
    ],
    "tips": [
      "Use AAC, writing, signing, pointing, or another accessible communication method.",
      "Unfinished, private, changed, or skipped work is acceptable.",
      "Stop if the activity becomes too much and choose a low-pressure support option."
    ],
    "relatedLinks": [
      {
        "label": "Rights and self-advocacy",
        "href": "/self-advocates/rights"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "belonging-without-disappearing",
    "number": 9,
    "kind": "chapter",
    "title": "Belonging Without Disappearing",
    "summary": "Belonging can include connection, boundaries, and practical adjustments without requiring you to hide important needs or communicate in one expected way.",
    "intro": [
      "Belonging does not have to mean fitting in at any cost. A supportive person, place, activity, or community can leave room for different communication styles, sensory needs, access requirements, preferences, and points of view. You may prefer one trusted connection, an interest-based space, a creative activity, an online community, or quiet time alongside others.",
      "You can look for connection while keeping your boundaries and needs. This page is an invitation, not a test. You can write, type, draw, use AAC, sign, speak, or think privately; you can skip any activity, change it, or stop. You never need to submit personal relationship details or disclose more than you choose."
    ],
    "sections": [
      {
        "title": "Notice what makes participation possible",
        "paragraphs": [
          "Consider the conditions that help you take part: clear expectations, written information, extra processing time, a quieter option, flexible timing, an accessible route, a way to communicate without speech, or permission to take breaks. A useful support may be small and specific. You can identify one condition without explaining your whole history.",
          "If you are unsure where you feel at ease, begin with what you need rather than naming a person or group. It is also valid to find that a setting is not a good fit. Belonging is not measured by how much discomfort you can tolerate."
        ]
      },
      {
        "title": "Ask, adapt, or choose another setting",
        "paragraphs": [
          "When a space seems promising, try a short request such as, “I would like to take part. It would help me if we used written instructions and allowed time to reply.” You can ask to join in a different way, at a different time, or with one trusted person. If a request is not possible, you can decide whether another option, boundary, or setting would work better.",
          "For employment, healthcare, housing, or other practical situations, requirements and available supports vary. Use the relevant rights or service guide for context, and avoid assuming that any request guarantees a particular result."
        ]
      },
      {
        "title": "Keep choice and communication access",
        "paragraphs": [
          "Connection should not depend on forced eye contact, speech, masking, or immediate answers. You can communicate through writing, signing, AAC, gestures, or another method that works for you. You can decline, leave early, pause, or revisit a decision later. On a hard day, choose a present-focused step or do nothing; you do not need to revisit painful memories to use this page."
        ]
      }
    ],
    "activityTitle": "My Belonging Options",
    "steps": [
      "List one person, place, activity, or type of setting that feels possible, or start with a support you need.",
      "Sort an option as supportive now, possibly supportive with an adjustment, or not right for you.",
      "Choose one small request, alternate way to participate, boundary, or permission to pause.",
      "Decide whether to try it, adapt it, leave it for later, or skip the activity."
    ],
    "prompts": [
      "A setting or activity I could try",
      "What helps me participate",
      "One adjustment or communication option",
      "A boundary I want to keep",
      "My next small choice"
    ],
    "tips": [
      "There is no requirement to name anyone or share your answers.",
      "You may use writing, typing, drawing, AAC, signing, speech, or silent reflection.",
      "If this feels too much today, pause and use the existing crisis-support guide when needed."
    ],
    "relatedLinks": [
      {
        "label": "Self-advocacy rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy guide",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy guide",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy guide",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan tool",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "compassion-for-earlier-selves",
    "number": 10,
    "kind": "chapter",
    "title": "Compassion for Earlier Selves",
    "summary": "A voluntary, present-focused way to respond to past misunderstandings with kindness while protecting privacy and choosing what to do today.",
    "intro": [
      "Looking back can sometimes help you notice that an earlier version of you was working with the information, language, energy, or support available at the time. You do not need to revisit difficult memories, explain your history, or make the past feel positive. Compassion can be as simple as replacing self-criticism with a kinder, more accurate statement.",
      "You are in charge of the pace and method. You may write, type, draw, use AAC, sign, dictate, think quietly, choose a present-day strengths activity, or skip this topic. This is educational reflection rather than therapy or crisis care. If the activity raises distress, stop, return attention to the present, and use the existing crisis-support guide or another support you already trust."
    ],
    "sections": [
      {
        "title": "Kindness without a full history",
        "paragraphs": [
          "A past challenge does not have to become a detailed account. You can acknowledge a need without naming an event: needing more time, clearer instructions, sensory recovery, reliable communication, or respectful treatment are all valid possibilities. A compassionate statement should not pressure you to disclose anything to another person.",
          "Try using language that fits your experience now, such as: I was doing what I could with the support I had, or I can choose a gentler response today. Change the wording, use a symbol, or leave the page blank if that feels better."
        ]
      },
      {
        "title": "Choose a present-day path",
        "paragraphs": [
          "If looking backward is not useful today, focus on what helps in the present. Notice one quality, support, preference, or action that matters now. Asking for clarification, taking a pause, communicating in a preferred way, protecting quiet time, and accepting help can all count as strengths or practical choices.",
          "There is no correct number of answers and no need to share them. You can choose one small next step, postpone the activity, or return to an ordinary grounding routine such as noticing your surroundings, drinking water, or moving to a more comfortable space."
        ]
      },
      {
        "title": "Set a boundary around personal questions",
        "paragraphs": [
          "Participation does not require a personal history. A boundary can be spoken, written, signed, communicated through AAC, or shown in another preferred format. You might say, I would rather use the present-day option, I am skipping this question, or I prefer not to discuss that.",
          "For legal, employment, healthcare, or housing situations, requirements and available choices vary. Use the relevant rights, employment, healthcare, or housing guide for practical information, and do not assume that sharing more will produce a particular outcome."
        ]
      }
    ],
    "activityTitle": "A kinder present-day check-in",
    "steps": [
      "Choose a method: write, type, draw, use AAC, sign, dictate, think quietly, or skip.",
      "Complete one prompt about a kind statement, a current strength, or a helpful support.",
      "Choose whether the response stays private, is shared with a trusted person, or is not kept.",
      "Stop or switch activities whenever you want; select one gentle present-day next step only if useful."
    ],
    "prompts": [
      "A kind statement I can offer myself today",
      "A strength, quality, or support I notice now",
      "A boundary I want respected",
      "A preferred way to communicate",
      "One small helpful next step"
    ],
    "tips": [
      "You may answer one prompt, adapt it, or leave every prompt blank.",
      "You never need to describe a private experience to participate.",
      "If you feel distressed, pause and use /self-advocates/crisis-support#crisis-guide or another support you already trust."
    ],
    "relatedLinks": [
      {
        "label": "Rights and self-advocacy",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "courage-and-possibility",
    "number": 11,
    "kind": "chapter",
    "title": "Courage and Possibility",
    "summary": "Courage can include honoring your needs, noticing existing strengths, and choosing a manageable next step without treating uncertainty as failure.",
    "intro": [
      "Courage does not have to look dramatic or involve pushing past your limits. It may be asking for information, setting a boundary, taking a pause, trying a different communication method, or deciding that today is not the right time. You can choose what participation and progress mean for you.",
      "Possibility becomes easier to explore when your needs, values, supports, and options are visible. You can use writing, drawing, symbols, AAC, signed communication, dictation, or quiet reflection. There is no required order, and you may skip any activity, adapt it, or stop whenever you choose."
    ],
    "sections": [
      {
        "title": "Notice strengths you already use",
        "paragraphs": [
          "Strengths can include persistence, curiosity, creativity, careful observation, problem-solving, knowing when to rest, or asking for assistance. A strength does not need to be impressive to be useful. Notice what helps you handle change or make a choice, including strategies that other people may not see.",
          "You can describe strengths in your own way and keep the information private. The purpose is not to prove anything or create a fixed identity. It is to identify resources you may want to draw on for one situation."
        ]
      },
      {
        "title": "Connect choices to what matters",
        "paragraphs": [
          "A possibility is more workable when it fits your values and circumstances. Consider what matters in the situation, what you might want to explore, and what support or adjustment could make participation more comfortable. More information can be a valid next step; so can waiting, changing the plan, or choosing another option.",
          "For practical legal, employment, healthcare, or housing questions, requirements and available supports vary by situation. Use the relevant guide for general information, and seek appropriate local advice when needed. No single action guarantees an outcome."
        ]
      },
      {
        "title": "Choose a small, flexible step",
        "paragraphs": [
          "Make the next action specific and manageable, such as requesting a schedule, asking about a quieter space, sending a written question, or gathering information before deciding. You can communicate through speech, writing, AAC, signing, or another method that works for you.",
          "A plan can include an exit option. You may pause, ask for help, revise the step, or return another day. If reflection feels difficult, stay with present-focused choices and use the existing crisis guide for urgent support rather than trying to work through distress here."
        ]
      }
    ],
    "activityTitle": "My Strengths and Possibilities Plan",
    "steps": [
      "Name one strength or strategy you already use.",
      "Identify what matters and one possibility you may want to explore.",
      "Choose one small action and note any support or adjustment to request.",
      "Add a pause, change-of-plan, or stop option."
    ],
    "prompts": [
      "A strength I can draw on",
      "What matters in this situation",
      "One possibility I may explore",
      "Support or adjustment I could request",
      "My pause or change-of-plan option"
    ],
    "tips": [
      "Use any communication method that works for you, or reflect silently.",
      "A small step is optional; waiting or choosing another option is also valid.",
      "You do not need to share your responses or disclose personal information."
    ],
    "relatedLinks": [
      {
        "label": "Rights and self-advocacy",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan tool",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "my-next-chapter",
    "number": 12,
    "kind": "chapter",
    "title": "My Next Chapter",
    "summary": "Create a flexible, private roadmap for recognizing what helps, communicating preferences, setting boundaries, and choosing one manageable next step.",
    "intro": [
      "A next step does not need to be a complete life plan. You can notice what supports you, what you want others to understand, and what choices feel workable right now. Your priorities may change as circumstances change, and you can revise this roadmap whenever you want.",
      "Use only the parts that fit. You may write, type, draw, use AAC, sign, speak, or think privately. You can pause, skip a prompt, or stop at any point. Keep your notes private by default and share them only when you choose and with people you trust."
    ],
    "sections": [
      {
        "title": "Notice what supports you",
        "paragraphs": [
          "Consider qualities, skills, interests, routines, environments, or sources of encouragement that you want to recognize. Communication preferences can include extra processing time, written information, a quieter setting, a support person, or another method that helps your meaning come through.",
          "You can also name a boundary: a limit, preference, or request about time, space, touch, information, decisions, or conversation. A boundary is useful even when someone else would choose differently."
        ]
      },
      {
        "title": "Choose a workable direction",
        "paragraphs": [
          "Select one idea or practice you may want to return to, then make the next action small and specific. For example, you might save information in writing, ask for time to decide, identify a quieter option, or schedule a check-in with a supportive person. In practical legal, employment, healthcare, or housing situations, requirements and options vary; use the relevant guide for location-specific information.",
          "For a difficult day, choose a low-pressure response such as reducing demands, using a preferred communication method, contacting an existing support, or taking a break. You do not need to explain everything or revisit painful experiences to use this page. If you may be in immediate danger or need urgent support, use the crisis guide."
        ]
      }
    ],
    "activityTitle": "My flexible next-step roadmap",
    "steps": [
      "List one strength, support, or condition that helps you function or feel understood.",
      "Record one communication preference and one boundary you want respected.",
      "Choose one manageable next action and decide when or where you might try it.",
      "Write a low-pressure plan for a difficult day, including a support or pause option."
    ],
    "prompts": [
      "What helps me feel understood?",
      "What boundary or preference matters today?",
      "What support, place, or communication method can I use?",
      "What is one small next action?",
      "What can I choose when things feel difficult?"
    ],
    "tips": [
      "There is no required order, perfect answer, score, or completion status.",
      "Adapt or skip any activity; AAC, writing, signing, drawing, speech, and private thought are all valid options.",
      "For practical rights or service questions, consult the relevant location-specific guide rather than relying on this reflection page."
    ],
    "relatedLinks": [
      {
        "label": "Self-advocacy rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy guide",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy guide",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy guide",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan tool",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  }
];
export const SELF_ADVOCACY_PRACTICAL_TOOLS: SelfAdvocacyLearningItem[] = [
  {
    "id": "housing-support",
    "number": 0,
    "kind": "practical",
    "title": "Housing and Support Needs",
    "summary": "A low-pressure way to identify housing needs, communicate preferences, and keep questions and decisions clear.",
    "intro": [
      "A home can work better when you name the conditions, routines, and communication methods that help you feel safe and able to manage daily life. You can write, type, draw, use AAC, sign, or ask someone you trust to help record your choices. You do not have to complete every prompt or share your notes.",
      "Use this as a preparation tool when viewing a home, contacting a provider, or reviewing support. Policies, costs, and available adjustments vary by location and situation. For practical context, see the existing housing, rights, employment, or healthcare guides; they do not promise a particular outcome."
    ],
    "sections": [
      {
        "title": "Describe what helps",
        "paragraphs": [
          "Notice useful features without needing to justify them. These might include predictable routines, quiet or low-sensory spaces, lighting preferences, physical accessibility, storage, privacy, or support with particular daily tasks.",
          "Separate essentials from preferences if that makes decisions easier. Needs can change, and you can revisit the list later."
        ]
      },
      {
        "title": "Prepare communication and questions",
        "paragraphs": [
          "Choose how you want to communicate with a landlord, provider, support worker, or household member. Ask for information in a format you can use, and request important costs, policies, responsibilities, and agreed changes in writing.",
          "If a conversation becomes too much, pause, take a break, or continue later. You may bring an advocate or support person where appropriate."
        ]
      },
      {
        "title": "Check before deciding",
        "paragraphs": [
          "Review what is confirmed, what still needs an answer, and who will follow up. Requirements differ across housing and support settings, so use the existing housing and rights guides for location-specific information."
        ]
      }
    ],
    "activityTitle": "My housing and support checklist",
    "steps": [
      "List two or three features that help you function at home.",
      "Choose a communication method and write down questions.",
      "Mark what must be confirmed in writing.",
      "Choose one small follow-up action, or stop and return later."
    ],
    "prompts": [
      "Helpful home features",
      "Communication method",
      "Questions to ask",
      "Details to confirm in writing",
      "Next small action"
    ],
    "tips": [
      "Use any communication method that works for you, including AAC, writing, or signing.",
      "You can skip, adapt, or pause any activity; urgent support is available through the crisis guide.",
      "Keep notes private unless you choose to share them."
    ],
    "relatedLinks": [
      {
        "label": "Housing guide",
        "href": "/self-advocates/housing"
      },
      {
        "label": "Rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "boundaries-conversation",
    "number": 0,
    "kind": "practical",
    "title": "Boundaries Conversation",
    "summary": "A flexible worksheet for deciding what feels workable, communicating a limit, and choosing support without needing to explain everything.",
    "intro": [
      "A boundary is information about what you are willing to do, what you need more time to decide, or what you do not want. You can plan a response before a conversation, use writing or AAC instead of speaking, or choose not to respond right away.",
      "This activity is optional and can be changed for your situation. You may skip any part, keep your notes private, or ask a trusted person to help you prepare. A boundary does not need a long explanation, and another person may not agree with it; you can still choose a respectful next step that supports your comfort and safety."
    ],
    "sections": [
      {
        "title": "Sort the request",
        "paragraphs": [
          "Consider whether the request works for you now, needs time or more information, or is not something you want to do. Your answer can change later. You can also identify conditions that would make a request more workable, such as a written plan, a quiet setting, extra time, or a support person.",
          "If the situation involves employment, healthcare, housing, or another formal process, requirements vary by place and situation. Use the relevant Ability Village guide for general information and consider what local support is available."
        ]
      },
      {
        "title": "Choose a communication method",
        "paragraphs": [
          "Prepare words, a message, a card, a device output, a sign, or another method that fits you. You can state the limit briefly, request time to consider, or say that you will follow up later. You do not have to disclose a diagnosis or personal history to use this worksheet.",
          "If the limit is ignored, decide what you can do next: pause the conversation, leave or mute the interaction when possible, repeat the boundary, contact support, or use the existing crisis guide if you need urgent help."
        ]
      }
    ],
    "activityTitle": "Build a boundary response",
    "steps": [
      "Name one request and sort it as workable, needing time, or not wanted.",
      "Write the limit or condition you want respected.",
      "Choose a communication method and prepare one short response.",
      "Choose a low-pressure next step if the limit is not respected."
    ],
    "prompts": [
      "The request is:",
      "My answer for now is:",
      "What I need respected is:",
      "My response method is:",
      "My next step is:"
    ],
    "tips": [
      "Keep the message short and repeat it if needed.",
      "You can pause, adapt, or stop this activity at any time.",
      "Use writing, AAC, signing, drawing, or another communication method that works for you."
    ],
    "relatedLinks": [
      {
        "label": "Rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment guide",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare guide",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing guide",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "meeting-preparation",
    "number": 0,
    "kind": "practical",
    "title": "Meeting Preparation and Follow-Up",
    "summary": "A flexible worksheet for deciding what you want from a meeting, preparing communication supports, and recording next steps afterward.",
    "intro": [
      "A meeting can be easier to navigate when its purpose, key questions, and preferred communication methods are written down in advance. You can prepare in whatever format works for you: notes, a typed document, symbols, an AAC device, signed communication, or a short list of priorities.",
      "Use only the parts that help. You can pause, skip a prompt, ask for information in writing, or return to the worksheet later. This is general educational planning, not individualized legal, medical, employment, or housing advice; requirements and available supports vary by situation and location."
    ],
    "sections": [
      {
        "title": "Before the meeting",
        "paragraphs": [
          "Name the main purpose in a few words and choose one or two outcomes you hope to move toward. List the questions, decisions, or facts you want to raise. If there are several topics, mark the most important one so you have a starting point.",
          "Consider what would make participation more accessible, such as an agenda in advance, extra processing time, breaks, a quieter setting, remote attendance, written questions, an interpreter, or a communication device. You can request a format that supports your communication without needing to explain more than you want to share."
        ]
      },
      {
        "title": "During and after the meeting",
        "paragraphs": [
          "You can ask people to slow down, repeat a point, define unfamiliar terms, or put proposals and decisions in writing. If an answer is not available, note who will follow up and when. A support person may help with notes or clarification if that is appropriate and agreed.",
          "Afterward, record what was decided, what remains unclear, each next action, and any date to check back. For legal, healthcare, employment, or housing matters, consult the relevant rights or practical guide on this site and confirm local requirements rather than assuming an outcome."
        ]
      }
    ],
    "activityTitle": "Make a meeting plan",
    "steps": [
      "Write the meeting purpose and your top outcome.",
      "List up to three questions or points to raise.",
      "Choose communication formats or supports to request.",
      "Afterward, record decisions, unclear points, and next actions."
    ],
    "prompts": [
      "Meeting purpose",
      "Top outcome",
      "Questions or points",
      "Helpful communication format",
      "Decision and next action"
    ],
    "tips": [
      "Ask for the agenda, decisions, or follow-up in writing when that helps.",
      "Use AAC, writing, signing, drawing, or another communication method; there is no required speaking style.",
      "You can stop, take a break, or leave a prompt for later."
    ],
    "relatedLinks": [
      {
        "label": "Self-advocacy rights",
        "href": "/self-advocates/rights"
      },
      {
        "label": "Employment self-advocacy",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Healthcare self-advocacy",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Housing self-advocacy",
        "href": "/self-advocates/housing"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "workplace-accommodation",
    "number": 0,
    "kind": "practical",
    "title": "Workplace Accommodation Conversation",
    "summary": "A low-pressure way to identify a work barrier, consider an adjustment, and plan how to communicate and follow up.",
    "intro": [
      "A workplace conversation can start with the task or environment that is getting in the way, rather than with a label or a full personal history. You can describe what would help you do the work, choose how to communicate, and decide what information you want to keep private. A request may be spoken, written, signed, sent through an AAC system, or made with support.",
      "Use this as an optional planning aid, not a promise that a particular request will be granted. Workplace processes and requirements vary by location and situation. For context about employment rights, see the existing employment and rights guides. You can pause, adapt, or skip any step."
    ],
    "sections": [
      {
        "title": "Start with the work situation",
        "paragraphs": [
          "Name the specific task, schedule, space, sensory condition, communication pattern, or change that creates difficulty. Then consider an adjustment connected to the work, such as clearer written instructions, a quieter location, advance notice of changes, a predictable check-in, adjusted meeting communication, or another practical option. Focus on the support and the work outcome; you do not have to disclose more than you want to share.",
          "If several issues are present, choose one starting point. A small, clear request can make the next conversation easier to manage. You can bring a trusted support person where the workplace process allows it, or prepare notes and send the request in writing."
        ]
      },
      {
        "title": "Plan the conversation and follow-up",
        "paragraphs": [
          "Choose a communication method that is accessible and a contact who handles workplace requests, such as a manager, human resources contact, or another designated person. You might write: “I would like to discuss an adjustment that would help me do this work effectively.” Add the task, the proposed adjustment, and any useful implementation detail. You can ask what information or process is required without assuming what the answer will be.",
          "Keep a simple note of when you made the request and what follow-up you need. If the first option is not workable, ask whether another adjustment could address the same barrier. For local or situation-specific questions, use the existing rights and employment resources rather than relying on this general page."
        ]
      }
    ],
    "activityTitle": "Make a small request plan",
    "steps": [
      "Identify one work task or condition that is difficult.",
      "Write one adjustment that could make the task more workable.",
      "Choose how and to whom you want to communicate.",
      "Note the follow-up you want, then pause or revise as needed."
    ],
    "prompts": [
      "Work task or condition:",
      "Adjustment to consider:",
      "Communication method:",
      "Information to share or keep private:",
      "Follow-up I want:"
    ],
    "tips": [
      "Use words, writing, signing, AAC, drawing, or another communication method that works for you.",
      "You may skip, adapt, or stop; a support person can help if the process allows it.",
      "Requirements vary, so check the existing employment or rights guidance for your situation."
    ],
    "relatedLinks": [
      {
        "label": "Employment guide",
        "href": "/self-advocates/employment"
      },
      {
        "label": "Rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      },
      {
        "label": "Crisis support guide",
        "href": "/self-advocates/crisis-support#crisis-guide"
      }
    ]
  },
  {
    "id": "medical-communication",
    "number": 0,
    "kind": "practical",
    "title": "Medical Appointment Communication",
    "summary": "A flexible worksheet for preparing what to share, how to communicate, and what to remember before and after a healthcare appointment.",
    "intro": [
      "Appointments can be easier to navigate when you decide in advance what you want to discuss and how you prefer to communicate. You can write, type, draw, sign, use AAC, bring a support person, or use another method that works for you. You do not have to complete every part of this worksheet or share the worksheet with anyone.",
      "Use this as a preparation aid, not as individualized medical or legal advice. You can ask for information to be repeated, explained in another way, or provided in writing. Requirements and available supports vary by location and situation, so see the healthcare and rights guides for broader practical information."
    ],
    "sections": [
      {
        "title": "Prepare the main points",
        "paragraphs": [
          "Note the main reason for the appointment and the questions you most want answered. If several topics come up, place them in an order that helps you keep track. You can bring a short list, notes from a trusted person, or a device with prepared text.",
          "Consider what information helps you understand: plain language, written instructions, extra processing time, a slower pace, a visual explanation, or an opportunity to check your understanding."
        ]
      },
      {
        "title": "Communicate during and after the visit",
        "paragraphs": [
          "Tell the care team how you communicate and what would make the conversation more accessible. You can request a pause, ask the professional to speak directly to you, or use your chosen communication method. There is no requirement to make eye contact, speak, or respond immediately.",
          "Before leaving, record information you want in writing, any agreed next step, and how you will follow up. If something is unclear, ask for it to be restated or write down a question for later."
        ]
      }
    ],
    "activityTitle": "Make an appointment communication plan",
    "steps": [
      "Write or select the main reason for the visit.",
      "List up to three questions and the communication supports that help you.",
      "Choose what you want in writing and note the next step after the appointment."
    ],
    "prompts": [
      "Main reason for the visit",
      "Questions I want answered",
      "My communication method",
      "What helps me understand",
      "Information and next step to record"
    ],
    "tips": [
      "You may skip, shorten, or adapt any part of this activity.",
      "Written, signed, AAC, typed, drawn, and spoken communication are all valid ways to prepare or respond.",
      "For location-specific healthcare or rights information, use the existing guides rather than assuming one process applies everywhere."
    ],
    "relatedLinks": [
      {
        "label": "Healthcare guide",
        "href": "/self-advocates/healthcare"
      },
      {
        "label": "Rights guide",
        "href": "/self-advocates/rights"
      },
      {
        "label": "My Life Plan",
        "href": "/tools/my-life-plan"
      }
    ]
  }
];
export const SELF_ADVOCACY_TOPIC_GROUPS = [
  { id: "understanding-myself", title: "Understanding myself", chapters: [1, 2] },
  { id: "finding-my-voice", title: "Finding my voice", chapters: [3] },
  { id: "trust-and-boundaries", title: "Trust and boundaries", chapters: [4] },
  { id: "listening-to-my-needs", title: "Listening to my needs", chapters: [5, 7] },
  { id: "creative-expression", title: "Creative expression", chapters: [6, 8] },
  { id: "belonging-and-next-steps", title: "Belonging and next steps", chapters: [9, 10, 11, 12] },
] as const;

export function getSelfAdvocacyChapter(id: string) {
  return SELF_ADVOCACY_CHAPTERS.find(chapter => chapter.id === id);
}
export function getSelfAdvocacyPracticalTool(id: string) {
  return SELF_ADVOCACY_PRACTICAL_TOOLS.find(tool => tool.id === id);
}
export function selfAdvocacyChapterHref(id: string) {
  return `${SELF_ADVOCACY_LEARNING_ROOT}/${id}`;
}

/** No storage or network: callers pass current, optional on-screen entries. */
export function buildSelfAdvocacyWorksheetText(item: Pick<SelfAdvocacyLearningItem, "title" | "prompts">, entries: string[]) {
  const lines = [
    `Ability Village — ${item.title}`,
    "Optional personal worksheet. General guidance, not a clinical assessment or legal advice.",
    "Only keep or share the details you choose. Your entries are not sent to Ability Village.",
    "",
  ];
  item.prompts.forEach((prompt, i) => {
    lines.push(prompt, typeof entries[i] === "string" && entries[i].trim() ? entries[i].trim() : "[Optional — leave blank or skip]", "");
  });
  return lines.join("\n");
}

export function getSelfAdvocacyLearningMetadata(pathname: string) {
  const path = pathname.split(/[?#]/)[0].replace(/\/$/, "");
  if (path === SELF_ADVOCACY_LEARNING_ROOT) return {
    title: "Understanding Yourself & Self-Advocacy Learning Path | Ability Village",
    description: "Explore twelve adult-led topics and optional private worksheets on identity, communication, boundaries, wellbeing, creativity, belonging and next steps. No account or fixed order.",
    canonicalPath: path,
    noindex: false,
  };
  if (path.startsWith(`${SELF_ADVOCACY_LEARNING_ROOT}/`)) {
    const chapter = getSelfAdvocacyChapter(path.slice(SELF_ADVOCACY_LEARNING_ROOT.length + 1));
    return chapter ? {
      title: `${SELF_ADVOCACY_DIRECT_CHAPTER_LABELS.find(item => item.number === chapter.number)?.label ?? chapter.title} — Self-Advocacy Learning | Ability Village`,
      description: chapter.summary,
      canonicalPath: path,
      noindex: false,
    } : {
      title: "Learning topic not found | Ability Village",
      description: "Choose an available self-advocacy topic from the learning path.",
      canonicalPath: path,
      noindex: true,
    };
  }
  return null;
}
