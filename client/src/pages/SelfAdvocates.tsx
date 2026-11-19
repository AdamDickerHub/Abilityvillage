import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import {
  ArrowRight,
  Briefcase,
  ChevronRight,
  Shield,
  Users,
} from "lucide-react";
import PrintShareBar from "@/components/PrintShareBar";
import OrgFilterBar, { type OrgItem } from "@/components/OrgFilterBar";
import RelatedResources from "@/components/RelatedResources";
import HubProductCollection from "@/components/HubProductCollection";
import SelfAdvocacyLearningEntry from "@/components/SelfAdvocacyLearningEntry";
import SelfAdvocacyContributorVoices from "@/components/SelfAdvocacyContributorVoices";
import { SELF_ADVOCACY_LEARNING_ROOT } from "@shared/selfAdvocacyLearning";
import {
  SELF_ADVOCACY_COMMUNICATION_INTRO,
  SELF_ADVOCACY_LANDING_TITLE,
  SELF_ADVOCACY_TODAY_CHOICES,
} from "@shared/selfAdvocacyHubCopy";

const navy = "oklch(0.22 0.06 240)";
const coral = "oklch(0.60 0.15 30)";
const teal = "oklch(0.48 0.12 192)";
const headingStyle = { fontFamily: "'Playfair Display', serif", color: navy };
const linkFocus =
  "min-h-11 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-2";

const keyRights = [
  {
    label: "Choices and decision-making support",
    desc: "Start with the decisions you want to make and the support you choose. The legal effects of guardianship and the recognition of supported decision-making vary by jurisdiction and individual arrangements. Seek qualified local advice about your situation rather than assuming that one rule applies to every adult.",
    href: "/self-advocates/rights",
    action: "Explore the rights guide",
  },
  {
    label: "Accessible information and communication",
    desc: "You can ask about plain language, large print, Braille, audio, captions, Easy Read, or another format that helps you use information. What a provider is required to offer depends on the setting and applicable law. Ask about its access process and describe the format or support you need.",
    href: "/self-advocates/healthcare",
    action: "Prepare for healthcare conversations",
  },
  {
    label: "Accommodations and participation",
    desc: "An accommodation request can describe a barrier and a possible adjustment. Eligibility, documentation, available supports, and legal duties differ across work, education, housing, and public services. Discuss the relevant process and alternatives; a request does not guarantee a particular outcome.",
    href: "/self-advocates/employment",
    action: "Explore employment self-advocacy",
  },
  {
    label: "Privacy and disclosure",
    desc: "Choose what you share in everyday conversations. In formal processes, ask what information is needed, why it is needed, who can access it, and how it will be stored. Rules for employment, medical, education, and IEP records vary by jurisdiction and circumstances; do not assume that turning 18 creates one universal consent or privacy rule.",
    href: "/self-advocates/rights",
    action: "Read the rights and privacy guidance",
  },
  {
    label: "Voting and civic participation",
    desc: "Check your local election authority for eligibility, registration, accessible voting, and assistance procedures. The effect of guardianship on voting is jurisdiction-dependent and may depend on a specific order. The voting guide is a starting point, not a determination of individual eligibility.",
    href: "/self-advocates/voting",
    action: "Explore voting information",
  },
  {
    label: "Housing and everyday support",
    desc: "Consider the access features, communication arrangements, and support you need where you live. Housing processes and protections depend on local law and the type of housing or service. Ask about requirements, costs, and available options before deciding what to request.",
    href: "/self-advocates/housing",
    action: "Explore housing self-advocacy",
  },
];

const workplaceAccommodations = [
  {
    label: "Scheduling and location",
    desc: "Possible discussion points include adjusted start or end times, breaks, or remote work. Describe the barrier, the change you are considering, and how it relates to the work. Availability depends on the role, applicable process, and circumstances.",
  },
  {
    label: "Assistive technology and equipment",
    desc: "Screen readers, speech-to-text software, captioning, or ergonomic equipment may be useful options to explore. Discuss compatibility, training, support, and the employer's process for arranging or funding equipment rather than assuming every item will be provided.",
  },
  {
    label: "Task organization and duties",
    desc: "Written steps, clearer priorities, a different task sequence, or changes to some tasks may help. Discuss essential duties, support requirements, and workable alternatives with the relevant contact; do not assume a particular duty can be removed.",
  },
  {
    label: "Workspace and sensory access",
    desc: "A quieter workspace, changes to lighting, an adjustable desk, or an accessible route may help address a specific barrier. Explain what helps you participate and discuss practical options within the workplace and its accommodation process.",
  },
  {
    label: "Communication supports",
    desc: "Consider written instructions, one question at a time, processing time, captions, an interpreter, or a way to respond using AAC or writing. Ask how communication support can be arranged; requirements and available options vary.",
  },
  {
    label: "Leave and recovery time",
    desc: "If appointments, fatigue, or recovery affect work, ask about leave, breaks, scheduling, and accommodation procedures. Documentation, pay, duration, and protections depend on local law and the workplace. Seek situation-specific guidance before relying on a particular arrangement.",
  },
];

const practicalSteps = [
  {
    title: "Choose a communication method",
    desc: "Prepare a note, typed message, AAC phrase, signed response, gesture, or spoken explanation. You can request time, clarification, or one question at a time.",
    href: "/self-advocates/learning/finding-my-voice",
    action: "Explore communication preferences",
  },
  {
    title: "Keep a record if it helps",
    desc: "A brief note or follow-up message can help you remember a request and response. Choose a format you can use and keep sensitive information somewhere appropriate for you.",
    href: "/self-advocates/employment",
    action: "Prepare for a work request",
  },
  {
    title: "Ask about a support person",
    desc: "If you want someone to help with notes, questions, or communication, ask how the setting allows that support and what consent or confidentiality arrangements apply. Attendance rights are not the same in every meeting or jurisdiction.",
    href: "/self-advocates/healthcare",
    action: "Plan support for an appointment",
  },
  {
    title: "Find the relevant process",
    desc: "If a request is declined or you have a rights concern, ask for the reason, available alternatives, and the applicable review or complaint procedure. Local qualified advice can help you understand deadlines and options.",
    href: "/self-advocates/rights",
    action: "Find rights guidance",
  },
  {
    title: "Connect on your own terms",
    desc: "Peer support can be one person, an interest-based group, or a self-advocacy community. You can observe first, ask about access, or decide that a group is not a good fit.",
    href: "/directory?q=self+advocacy+group",
    action: "Find self-advocacy groups",
  },
  {
    title: "Set a manageable next step",
    desc: "Choose one question, a small change, or a pause. You do not have to finish an activity, share a private experience, or turn a difficult day into a lesson.",
    href: SELF_ADVOCACY_LEARNING_ROOT,
    action: "Choose a learning topic",
  },
];

const guideLinks = [
  { label: "Rights and decision-making", href: "/self-advocates/rights" },
  { label: "Employment", href: "/self-advocates/employment" },
  { label: "Housing", href: "/self-advocates/housing" },
  { label: "Healthcare", href: "/self-advocates/healthcare" },
  { label: "Voting", href: "/self-advocates/voting" },
  { label: "College", href: "/self-advocates/college" },
  { label: "International resources", href: "/self-advocates/international" },
  { label: "Resource pack", href: "/self-advocates/resource-pack" },
];

const selfAdvocateOrgs: OrgItem[] = [
  {
    name: "Autistic Self Advocacy Network (ASAN)",
    region: "🇺🇸 USA — DC",
    desc: "Run by and for autistic people — policy advocacy, resources, and community for autistic self-advocates.",
    url: "https://autisticadvocacy.org",
    tags: ["Autism", "Self-Advocacy"],
  },
  {
    name: "Self Advocates Becoming Empowered (SABE)",
    region: "🇺🇸 USA — DC",
    desc: "National self-advocacy organization run by people with intellectual and developmental disabilities.",
    url: "https://sabeusa.org",
    tags: ["IDD", "National"],
  },
  {
    name: "National Association of the Deaf (NAD)",
    region: "🇺🇸 USA — Maryland",
    desc: "Civil rights organization for deaf and hard of hearing individuals — advocacy, legal resources, and community.",
    url: "https://nad.org",
    tags: ["Deaf", "Civil Rights"],
  },
  {
    name: "National Federation of the Blind (NFB)",
    region: "🇺🇸 USA — Maryland",
    desc: "Membership organization of blind Americans — advocacy, scholarship, and assistive technology resources.",
    url: "https://nfb.org",
    tags: ["Blind", "AT"],
  },
  {
    name: "Inclusion Europe",
    region: "🇪🇺 Europe",
    desc: "European advocacy organization for people with intellectual disabilities and their families — Easy Read resources and policy work.",
    url: "https://inclusion-europe.eu",
    tags: ["IDD", "EU"],
  },
  {
    name: "People First Canada",
    region: "🇨🇦 Canada — Ontario",
    desc: "National self-advocacy organization led by people with intellectual disabilities — rights, inclusion, and community.",
    url: "https://peoplefirstofcanada.ca",
    tags: ["IDD", "Canada"],
  },
];

const commonQuestions = [
  {
    label: "What is self-advocacy?",
    desc: "Self-advocacy can mean identifying what matters to you, communicating needs and boundaries, asking questions, and choosing support. It can use speech, writing, signing, gesture, or AAC. You do not need to become more outgoing or disclose your diagnosis to explore the learning pages.",
    href: SELF_ADVOCACY_LEARNING_ROOT,
    action: "Explore the free learning pages",
  },
  {
    label: "What workplace support can I request?",
    desc: "Start with the barrier and an adjustment that might help you perform your work. Legal coverage, documentation, duties, and available options depend on the setting and jurisdiction. The employment guide and U.S.-focused JAN referral can help you prepare questions; neither guarantees a particular outcome.",
    href: "/self-advocates/employment",
    action: "Read the employment guide",
  },
  {
    label: "How do I explore college support?",
    desc: "Ask the college's disability or access service about its process, documentation, accessible information, and available adjustments. Requirements and supports differ by institution and jurisdiction. The college guide can help you prepare for that conversation without assuming that every service is available, free, or confidential in the same way.",
    href: "/self-advocates/college",
    action: "Explore college self-advocacy",
  },
  {
    label: "How does supported decision-making differ from guardianship?",
    desc: "Supported decision-making generally means choosing help to understand options and communicate decisions. Guardianship involves legal authority defined by local law and any applicable order. Recognition, scope, and effects vary by jurisdiction, so seek qualified local advice about your own arrangements.",
    href: "/self-advocates/rights",
    action: "Read the decision-making guidance",
  },
];

function GuidanceDetails({
  items,
}: {
  items: { label: string; desc: string; href?: string; action?: string }[];
}) {
  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map(item => (
        <details key={item.label} className="group py-1">
          <summary
            className={`cursor-pointer px-2 py-3 text-base font-semibold text-slate-900 hover:bg-slate-50 ${linkFocus}`}
          >
            {item.label}
          </summary>
          <div className="px-2 pb-5 pt-1 text-base leading-relaxed text-slate-700">
            <p>{item.desc}</p>
            {item.href && (
              <Link
                href={item.href}
                className={`mt-2 inline-flex items-center gap-2 py-2 font-semibold text-teal-900 underline underline-offset-4 ${linkFocus}`}
              >
                {item.action}{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function SelfAdvocatesPage() {
  return (
    <PageLayout
      section="community"
      title={SELF_ADVOCACY_LANDING_TITLE}
      subtitle="Practical learning, support, and general rights information for adults. Choose your own words, communication methods, and next steps."
      heroImage="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&q=80"
      heroColor={coral}
      badge="Rights · Workplace · Community · Leadership"
      breadcrumb={[
        {
          label: "Neurodivergent Adults & Self-Advocacy",
          href: "/self-advocates",
        },
      ]}
    >
      <div className="py-10 text-base md:py-14">
        <div className="container space-y-14 md:space-y-16">
          <section aria-labelledby="today-choices-heading">
            <div className="max-w-3xl space-y-3 leading-relaxed text-slate-700">
              <p>{SELF_ADVOCACY_COMMUNICATION_INTRO}</p>
            </div>
            <Link
              href="/self-advocates/crisis-support#crisis-guide"
              className={`mt-3 inline-flex items-center gap-2 py-2 font-semibold text-teal-900 underline underline-offset-4 ${linkFocus}`}
            >
              Need urgent support? Go to the crisis guide{" "}
              <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
            <h2
              id="today-choices-heading"
              className="mt-7 text-3xl font-bold"
              style={headingStyle}
            >
              What do you need today?
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">
              Choose a guide that fits. The example phrases below are
              illustrative scripts you can adapt, not quotes or personal
              testimony.
            </p>
            <nav
              aria-label="What do you need today?"
              className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            >
              {SELF_ADVOCACY_TODAY_CHOICES.map(choice => (
                <Link
                  key={choice.label}
                  href={choice.href}
                  className={`group border border-teal-200 bg-teal-50 p-5 hover:border-teal-700 hover:bg-white ${linkFocus}`}
                >
                  <h3 className="flex items-start justify-between gap-3 text-lg font-bold text-teal-900 group-hover:underline">
                    {choice.label}{" "}
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0"
                    />
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-700">
                    {choice.description}
                  </p>
                </Link>
              ))}
            </nav>
          </section>

          <SelfAdvocacyLearningEntry />

          <SelfAdvocacyContributorVoices />

          <section
            aria-labelledby="life-plan-heading"
            className="border-l-4 border-rose-200 pl-5 md:pl-7"
          >
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                <h2
                  id="life-plan-heading"
                  className="text-2xl font-bold"
                  style={headingStyle}
                >
                  Make a plan that reflects your choices.
                </h2>
                <p className="mt-3 leading-relaxed text-slate-700">
                  The My Life Plan Organizer is another optional way to gather
                  goals, choices, communication preferences, a support team, and
                  next steps.
                </p>
                <p className="mt-2 leading-relaxed text-slate-700">
                  Before entering personal details, review the organizer's own
                  storage and privacy information, especially on a shared
                  device. Choose what to include and what to print or share.
                </p>
              </div>
              <Link
                href="/tools/my-life-plan"
                className={`inline-flex shrink-0 items-center justify-center gap-2 bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900 ${linkFocus}`}
              >
                Open My Life Plan Organizer{" "}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </section>

          <section aria-labelledby="practical-steps-heading">
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <h2
                id="practical-steps-heading"
                className="text-3xl font-bold"
                style={headingStyle}
              >
                Self-advocacy in everyday life
              </h2>
              <div className="[&_button]:min-h-11 [&_button]:min-w-11 [&_button]:focus-visible:ring-2 [&_button]:focus-visible:ring-teal-800">
                <PrintShareBar
                  title="Self-advocacy in everyday life"
                  accentColor={coral}
                />
              </div>
            </div>
            <p className="mb-6 max-w-3xl leading-relaxed text-slate-700">
              Preparation can be small and flexible. Support can help you
              participate; using it does not make a choice less your own.
            </p>
            <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {practicalSteps.map(step => (
                <article
                  key={step.title}
                  className="border-t border-slate-200 py-5"
                >
                  <h3 className="text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-700">
                    {step.desc}
                  </p>
                  <Link
                    href={step.href}
                    className={`mt-2 inline-flex items-center gap-2 py-2 font-semibold text-teal-900 underline underline-offset-4 ${linkFocus}`}
                  >
                    {step.action}{" "}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="situations-heading">
            <h2
              id="situations-heading"
              className="text-3xl font-bold"
              style={headingStyle}
            >
              Find a guide for your situation
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">
              These guides offer general information and questions to explore.
              Laws, eligibility, services, and procedures vary by country,
              state, institution, and personal circumstances. They are not
              individualized legal or medical advice.
            </p>
            <nav
              aria-label="Self-advocacy situation guides"
              className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {guideLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center justify-between gap-3 border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-teal-700 hover:bg-teal-50 ${linkFocus}`}
                >
                  {label}{" "}
                  <ChevronRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-teal-800"
                  />
                </Link>
              ))}
            </nav>
          </section>

          <section aria-labelledby="rights-heading">
            <h2
              id="rights-heading"
              className="text-3xl font-bold"
              style={headingStyle}
            >
              Rights: questions worth asking
            </h2>
            <p className="mb-6 mt-3 max-w-3xl leading-relaxed text-slate-700">
              Use these topics to prepare a conversation or find the relevant
              guide. They are not a universal list of entitlements. Check
              current local rules and qualified advice for decisions that affect
              your rights.
            </p>
            <GuidanceDetails items={keyRights} />
          </section>

          <section
            aria-labelledby="accommodations-heading"
            className="rounded-2xl bg-orange-50/70 p-6 md:p-8"
          >
            <h2
              id="accommodations-heading"
              className="text-3xl font-bold"
              style={headingStyle}
            >
              Workplace adjustments to discuss
            </h2>
            <p className="mb-6 mt-3 max-w-3xl leading-relaxed text-slate-700">
              These are practical examples, not guaranteed approvals. Ask about
              the accommodation process, job duties, documentation and support
              requirements, and possible alternatives. Outcomes vary with the
              role, circumstances, and applicable law.
            </p>
            <GuidanceDetails items={workplaceAccommodations} />
            <div className="mt-6 flex items-start gap-3 border-t border-orange-200 pt-5">
              <Briefcase
                aria-hidden="true"
                className="mt-1 h-5 w-5 shrink-0 text-teal-900"
              />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  U.S. workplace information: Job Accommodation Network (JAN)
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700">
                  For U.S.-focused accommodation information and questions about
                  the ADA, explore JAN. This is a general referral, not a
                  promise that a specific request will be approved.
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5">
                  <a
                    href="https://askjan.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center py-2 font-semibold text-teal-900 underline underline-offset-4 ${linkFocus}`}
                  >
                    Visit askjan.org (opens in a new tab)
                  </a>
                  <a
                    href="tel:18005267234"
                    className={`inline-flex items-center py-2 font-semibold text-teal-900 underline underline-offset-4 ${linkFocus}`}
                  >
                    Call 1-800-526-7234
                  </a>
                  <Link
                    href="/self-advocates/employment"
                    className={`inline-flex items-center py-2 font-semibold text-teal-900 underline underline-offset-4 ${linkFocus}`}
                  >
                    Read the employment guide
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <div className="[&_p]:text-base">
            <RelatedResources
              currentPage="self-advocates"
              topicTags={[
                "self-advocates",
                "rights",
                "workplace",
                "accommodations",
                "independence",
                "legal",
              ]}
              accentColor="oklch(0.55 0.15 300)"
            />
          </div>

          <section aria-labelledby="organizations-heading">
            <h2
              id="organizations-heading"
              className="text-3xl font-bold"
              style={headingStyle}
            >
              Self-advocacy organizations
            </h2>
            <p className="mb-6 mt-3 max-w-3xl leading-relaxed text-slate-700">
              Explore disability-led advocacy and community resources. Check
              each organization's scope, location, access options, and current
              services to see whether it fits what you want.
            </p>
            <p className="mb-5 leading-relaxed text-slate-700">
              You can use keyword filters without describing personal history.
              If you choose AI search, avoid including private medical or
              identifying details.
            </p>
            <div className="[&_p]:text-base [&_input]:text-base [&_button]:min-h-11 [&_button]:min-w-11 [&_button]:focus-visible:outline-none [&_button]:focus-visible:ring-2 [&_button]:focus-visible:ring-teal-800 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:min-w-11 [&_a]:items-center [&_a]:justify-center [&_a]:focus-visible:outline-none [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-teal-800">
              <OrgFilterBar orgs={selfAdvocateOrgs} accentColor={teal} />
            </div>
          </section>

          <section aria-labelledby="directory-heading">
            <h2
              id="directory-heading"
              className="text-3xl font-bold"
              style={headingStyle}
            >
              Find support near you
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Search by the kind of help you want. Check location, fees, access,
              and service details directly with a provider before sharing
              personal information.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Disability rights attorneys",
                  href: "/directory?q=disability+rights+attorney",
                },
                {
                  label: "Benefits counselors",
                  href: "/directory?q=disability+benefits+counselor",
                },
                {
                  label: "Self-advocacy groups",
                  href: "/directory?q=self+advocacy+group",
                },
                {
                  label: "Independent living centers",
                  href: "/directory?q=independent+living+center",
                },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className={`flex items-center gap-3 border border-slate-200 bg-white p-4 font-semibold text-slate-900 hover:border-teal-700 hover:bg-teal-50 ${linkFocus}`}
                >
                  <Shield
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-teal-800"
                  />
                  {label}{" "}
                  <ChevronRight
                    aria-hidden="true"
                    className="ml-auto h-4 w-4 shrink-0 text-slate-500"
                  />
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="questions-heading">
            <h2
              id="questions-heading"
              className="mb-6 text-3xl font-bold"
              style={headingStyle}
            >
              Common questions
            </h2>
            <GuidanceDetails items={commonQuestions} />
          </section>

          <section
            aria-labelledby="next-step-heading"
            className="rounded-2xl bg-teal-900 p-6 text-white md:p-9"
          >
            <Users aria-hidden="true" className="mb-4 h-7 w-7 text-teal-100" />
            <h2
              id="next-step-heading"
              className="text-3xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Your choices. Support that fits.
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-teal-50">
              You can start small, ask for support, or return later. The
              learning pages and guides are free to explore; buying something is
              never a prerequisite.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/directory?q=self+advocacy+disability"
                className={`inline-flex items-center justify-center bg-white px-5 py-3 font-semibold text-teal-950 hover:bg-teal-50 ${linkFocus}`}
              >
                Find support services
              </Link>
              <Link
                href="/contact"
                className={`inline-flex items-center justify-center border border-white px-5 py-3 font-semibold text-white hover:bg-teal-800 ${linkFocus}`}
              >
                Contact our team
              </Link>
              <Link
                href="/self-advocates/crisis-support#crisis-guide"
                className={`inline-flex items-center justify-center border border-white px-5 py-3 font-semibold text-white hover:bg-teal-800 ${linkFocus}`}
              >
                Urgent support: go to the crisis guide
              </Link>
            </div>
          </section>

          <section
            aria-labelledby="resource-pack-heading"
            className="border-l-4 border-teal-200 pl-5 md:pl-7"
          >
            <h2
              id="resource-pack-heading"
              className="text-2xl font-bold"
              style={headingStyle}
            >
              Take a resource with you
            </h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Open the free self-advocacy resource pack for printable general
              guidance and useful contacts. Check the relevant local rules and
              service details before relying on them.
            </p>
            <Link
              href="/self-advocates/resource-pack"
              className={`mt-3 inline-flex items-center gap-2 py-2 font-semibold text-teal-900 underline underline-offset-4 ${linkFocus}`}
            >
              Get the Self-Advocates Resource Pack{" "}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </section>

          <div className="[&_p]:text-base">
            <HubProductCollection
              title="Optional books and practical products"
              description="Commercial reading and tools are optional extras—not a requirement for learning or self-advocacy, and not clinical recommendations. Consider your preferences, support needs, cost, and product details before buying."
              queries={[
                {
                  label: "Self-advocacy books",
                  query: "self advocacy books for adults with disabilities",
                  note: "Optional general reading on communication and self-advocacy.",
                },
                {
                  label: "Communication supports",
                  query: "assistive communication devices for adults",
                  note: "Optional products to explore alongside your preferred communication methods and support needs.",
                },
                {
                  label: "Independent living aids",
                  query: "independent living aids for adults with disabilities",
                  note: "Optional daily-living products; usefulness depends on individual needs and circumstances.",
                },
              ]}
            />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
