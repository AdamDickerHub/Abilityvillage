import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";

export const FOSTERING_FUTURE_REVIEWED = "2026-11-09";
export const FOSTERING_FUTURE_GUIDE = "/foster-care/transition#fostering-future";
const portal = "https://fosteringthefuture.gov";
const focusStyle = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-800 focus-visible:ring-offset-4";
const linkStyle = `inline-flex min-h-11 items-center gap-2 font-semibold text-teal-900 underline underline-offset-4 ${focusStyle}`;

export const fosteringFutureLessons = [
  { title: "Housing and FYI vouchers", description: "Learn how vouchers can help with rent and what to ask your local housing agency.", href: `${portal}/learn/fyi-vouchers`, group: "Housing" },
  { title: "Medicaid after foster care", description: "Prepare questions about health coverage and applying through your state.", href: `${portal}/learn/medicaid`, group: "Health and documents" },
  { title: "Get a Social Security card", description: "Learn about a Social Security number and replacing a missing card.", href: `${portal}/learn/social-security`, group: "Health and documents" },
  { title: "Get a photo ID", description: "Understand state identification, a driver's license and REAL ID.", href: `${portal}/learn/photo-id`, group: "Health and documents" },
  { title: "Start a job search", description: "Think through your next job search and the support you may need.", href: `${portal}/learn/job-search`, group: "Work and money" },
  { title: "Understand your credit", description: "Learn what credit reports and credit scores mean.", href: `${portal}/learn/credit`, group: "Work and money" },
  { title: "Protect your money and identity", description: "Learn why protecting your personal information matters.", href: `${portal}/learn/personal-information`, group: "Work and money" },
] as const;

function OfficialLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
    {children}<ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" /><span className="sr-only"> (external site, opens in a new tab)</span>
  </a>;
}

export default function FosteringFutureResources({ compact = false }: { compact?: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (compact || window.location.hash !== "#fostering-future") return;
    const frame = requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [compact]);

  return <section data-testid={compact ? "fostering-future-overview" : "fostering-future-guide"} aria-labelledby={compact ? "fostering-future-overview-heading" : "fostering-future"} className="mb-10 rounded-2xl border border-teal-200 bg-[#f0f7f4] p-5 text-base leading-7 text-slate-800 sm:p-7">
    <p className="mb-2 font-semibold text-teal-900">United States · Current and former foster youth and their supporters</p>
    <h2 ref={heading} id={compact ? "fostering-future-overview-heading" : "fostering-future"} tabIndex={-1} className={`scroll-mt-48 font-serif text-2xl font-bold leading-tight text-slate-900 sm:text-3xl ${focusStyle}`}>Fostering the Future: plan your next chapter</h2>
    <p className="mt-4">FosteringTheFuture.gov is an official U.S. government resource operated by the Administration for Children and Families (ACF), part of HHS. It helps people with foster-care experience explore local housing, healthcare, education, employment and mentoring support and build a transition plan.</p>
    <p className="mt-3">Browsing and planning tools are free to use without an account. Programs have their own eligibility rules, costs and availability; a search result is not an approval or a guarantee of support.</p>
    <div className="mt-5 flex flex-col items-start gap-3 border-y border-teal-200 py-4 sm:flex-row sm:flex-wrap sm:gap-x-6">
      <OfficialLink href={`${portal}/resources`}>Find local U.S. resources</OfficialLink>
      {compact ? <Link href={FOSTERING_FUTURE_GUIDE} className={linkStyle}>Explore transition guidance<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link> : <OfficialLink href={portal + "/"}>Build a plan on the official site</OfficialLink>}
      <Link href="/tools/foster-care-transition-plan" className={linkStyle}>Use our private, printable planner<ArrowRight aria-hidden="true" className="h-4 w-4" /></Link>
    </div>
    {compact ? <p className="mt-4">The guide includes FYI housing-voucher next steps and official lessons on Medicaid, identification documents, job searching, credit and identity protection. U.S. programs do not replace the separate <Link href="/foster-care/international" className={linkStyle}>Canada and UK guidance</Link>.</p> : <>
      <div className="mt-7 space-y-7">
        <section aria-labelledby="fostering-future-search-heading">
          <h3 id="fostering-future-search-heading" className="font-serif text-xl font-bold text-slate-900">Start with one need and your location</h3>
          <p className="mt-2">Use the official resource finder with a city or ZIP code and a topic. Check the program's service area, eligibility, application process, costs and current openings before relying on a listing. If you cannot find a suitable local option, ask your caseworker or independent-living coordinator to help you identify alternatives.</p>
          <p className="mt-2">You decide what goes into your plan. Ask a trusted supporter to help with the next phone call or appointment if you want, and ask services about communication, sensory, mobility or other disability accommodations that you need.</p>
        </section>
        <section aria-labelledby="fostering-future-housing-heading" className="rounded-xl border border-teal-200 bg-white p-4 sm:p-5">
          <h3 id="fostering-future-housing-heading" className="font-serif text-xl font-bold text-slate-900">Ask about Foster Youth to Independence (FYI) housing vouchers</h3>
          <p className="mt-2">HUD's FYI program may help eligible young people ages 18–24, before their 25th birthday, who have left foster care or will leave within 180 days under a transition plan and are experiencing homelessness or are at risk of homelessness at age 16 or older. Local agencies must confirm how the program's definitions and voucher rules apply to you.</p>
          <p className="mt-3">Contact your local public housing agency (PHA) and public child welfare agency and ask about FYI. The child welfare agency certifies eligibility and makes referrals; the PHA checks voucher eligibility and handles the local housing application. HUD's national agency request form is for PHAs, not individual applicants.</p>
          <p className="mt-3">Assistance is generally limited to 36 months. Some youth may qualify for up to 24 additional months under extension rules; this is not automatic. A referral or application does not guarantee a voucher or housing, and availability and funding may be limited.</p>
          <div className="mt-3 flex flex-col items-start gap-2">
            <OfficialLink href="https://www.hud.gov/hud-partners/public-indian-housing-fyi">Read HUD's FYI eligibility and application guidance</OfficialLink>
            <OfficialLink href="https://resources.hud.gov/">Find your local HUD office or housing agency</OfficialLink>
          </div>
        </section>
        <section aria-labelledby="fostering-future-lessons-heading">
          <h3 id="fostering-future-lessons-heading" className="font-serif text-xl font-bold text-slate-900">Learn a practical skill before taking the next step</h3>
          <p className="mt-2">Choose a lesson that fits your next decision. Recommended lesson ages describe the audience, not eligibility for a benefit.</p>
          <div className="mt-4 space-y-4">
            {["Housing", "Health and documents", "Work and money"].map(group => <div key={group} className="border-t border-teal-200 pt-4">
              <h4 className="font-bold text-teal-900">{group}</h4>
              <ul className="mt-2 space-y-3">
                {fosteringFutureLessons.filter(lesson => lesson.group === group).map(lesson => <li key={lesson.href}>
                  <OfficialLink href={lesson.href}>{lesson.title}</OfficialLink>
                  <p>{lesson.description}</p>
                </li>)}
              </ul>
            </div>)}
          </div>
        </section>
        <section aria-labelledby="fostering-future-plan-heading">
          <h3 id="fostering-future-plan-heading" className="font-serif text-xl font-bold text-slate-900">Keep the young person in charge of the plan</h3>
          <p className="mt-2">Pick one priority, agree on a manageable next step and decide who can help. Use Ability Village's browser-local printable planner for your own notes, or choose the official site's planning tools. They are separate services: Ability Village does not create, receive or synchronize plans on the government site.</p>
          <p className="mt-2">This resource is U.S.-specific. For other countries, use our <Link href="/foster-care/international" className={linkStyle}>international foster-care guidance</Link> rather than applying U.S. voucher or benefit rules.</p>
        </section>
      </div>
    </>}
    <details className="mt-5 border-t border-teal-200 pt-4">
      <summary className={`cursor-pointer font-semibold text-teal-900 ${focusStyle}`}><ShieldCheck aria-hidden="true" className="mr-2 inline h-5 w-5" />Before using an external plan: privacy and safety</summary>
      <div className="mt-3 space-y-3">
        <p>The official site's optional account uses its own username and password to save a plan; it is not your Ability Village account. Location, age range, foster-care status and search terms may be used by that service. It is not directed to children under 13. Review its privacy policy before sharing information, especially on a shared device.</p>
        <p>Do not put Social Security numbers, case files or detailed medical records into a free-text planning prompt. Linking to a service does not mean every outside listing is independently verified or endorsed by Ability Village.</p>
        <OfficialLink href={`${portal}/privacy`}>Read the official site's privacy policy</OfficialLink>
        <p>The planning site is not emergency assistance. For urgent concerns, use <Link href="/crisis-support" className={linkStyle}>Ability Village's crisis and safety support</Link> or the <a href={`${portal}/help`} target="_blank" rel="noopener noreferrer" className={linkStyle}>official site's urgent-help resources<span className="sr-only"> (external site, opens in a new tab)</span></a>.</p>
      </div>
    </details>
    <p className="mt-5 border-t border-teal-200 pt-4">Sources: <a href={`${portal}/about`} target="_blank" rel="noopener noreferrer" className={linkStyle}>ACF's Fostering the Future overview<span className="sr-only"> (external site, opens in a new tab)</span></a> and <a href={`${portal}/learn`} target="_blank" rel="noopener noreferrer" className={linkStyle}>official learning catalog<span className="sr-only"> (external site, opens in a new tab)</span></a>{!compact && "; HUD housing guidance linked above"}. Last reviewed: <time dateTime={FOSTERING_FUTURE_REVIEWED}>November 9, 2026</time>. Information is educational, not a benefit determination or legal or medical advice.</p>
  </section>;
}
