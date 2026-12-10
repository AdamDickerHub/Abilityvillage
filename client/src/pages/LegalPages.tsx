import type { ReactNode } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

// Trust pages: /privacy, /terms, /accessibility, /editorial-standards.
// Plain-language and factual. Nothing here promises refunds or guarantees.

const UPDATED = "December 10, 2026";
const CONTACT = "info@abilityvillage.com";

function Page({ path, title, description, heading, intro, children }: { path: string; title: string; description: string; heading: string; intro: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={title}
        description={description}
        url={path}
        breadcrumbs={[{ name: heading, url: path }]}
      />
      <Header />
      <main id="main-content" className="px-4 pb-20 pt-[112px]">
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-600"><Link href="/" className="underline underline-offset-4">Home</Link> <span aria-hidden="true">/</span> {heading}</nav>
          <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-slate-950">{heading}</h1>
          <p className="mt-2 text-sm text-slate-600">Last updated {UPDATED}</p>
          <p className="mt-6 text-lg leading-8 text-slate-700">{intro}</p>
          <div className="legal-body mt-10 space-y-8 text-base leading-7 text-slate-800 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-950 [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-2 [&_a]:font-semibold [&_a]:text-teal-800 [&_a]:underline">{children}</div>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export function PrivacyPage() {
  return (
    <Page path="/privacy" title="Privacy Policy" description="How Ability Village collects, uses and protects personal information, and the choices you have." heading="Privacy Policy" intro="Ability Village is a disability and special-needs support website operated by Jawjjac Inc. This page explains what information we collect, why, and the choices you have.">
      <section><h2>What we collect</h2><ul>
        <li><strong>Account details</strong> if you create an account: your name, email address and a securely hashed password. We never store your password itself.</li>
        <li><strong>What you choose to save or send</strong>, such as saved resources, tool entries, plans, form submissions, directory listings and messages to our team.</li>
        <li><strong>A ZIP or postal code</strong> if you choose to enter one to find nearby help. We use it to estimate distance and don't show it publicly.</li>
        <li><strong>Basic usage data</strong>: pages viewed and approximate, non-identifying device information, used to understand which resources help people.</li>
      </ul></section>
      <section><h2>How we use it</h2><ul>
        <li>To run your account and the tools you use, and to send you emails you ask for, such as confirmations and password links.</li>
        <li>To review submissions before anything is published. Submissions stay private unless an administrator approves them.</li>
        <li>To keep the site secure and prevent spam and abuse.</li>
        <li>To improve our guides and tools.</li>
      </ul><p>We do not sell your personal information.</p></section>
      <section><h2>Cookies and similar technologies</h2><ul>
        <li>A sign-in cookie keeps you signed in. It is required for accounts to work.</li>
        <li>Google Analytics helps us understand how the site is used.</li>
        <li>Google AdSense shows ads that help keep Ability Village free. Google may use cookies to show ads. You can manage ad personalisation at <a href="https://adssettings.google.com" rel="noopener">Google Ad Settings</a>.</li>
        <li>An accessibility toolbar remembers your display preferences on your device.</li>
      </ul></section>
      <section><h2>Service providers</h2><p>We use trusted providers to run the site: Vercel (hosting and file storage), TiDB Cloud (database), Resend (email), Stripe (payments for sponsorships), and Google (analytics, ads and AI features). They process information only to provide their service to us.</p></section>
      <section><h2>AI features</h2><p>Some tools use AI to help summarise or explain information. Text you enter into those tools is sent to the AI provider to produce an answer. Don't enter information you don't want processed this way. AI answers are general information, not medical, legal or financial advice.</p></section>
      <section><h2>Your choices</h2><ul>
        <li>You can view and update your account details from your account page.</li>
        <li>You can ask us to export or delete your account and data by emailing <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</li>
        <li>You can block or delete cookies in your browser. Some features, like signing in, need cookies to work.</li>
      </ul></section>
      <section><h2>Children</h2><p>Ability Village is written for adults, including parents and caregivers. Children should use the site with a parent or caregiver, and we don't knowingly collect personal information from children under 13.</p></section>
      <section><h2>Security and retention</h2><p>We use encryption in transit, hashed passwords and access controls. We keep information only as long as it's needed for the purposes above, or as the law requires.</p></section>
      <section><h2>Contact</h2><p>Questions or requests: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. We may update this policy; the date at the top shows the latest version.</p></section>
    </Page>
  );
}

export function TermsPage() {
  return (
    <Page path="/terms" title="Terms of Use" description="The terms for using Ability Village, including accounts, content, sponsorships and limits of the information we provide." heading="Terms of Use" intro="These terms apply when you use abilityvillage.com, operated by Jawjjac Inc. By using the site you agree to them.">
      <section><h2>Information, not professional advice</h2><p>Ability Village provides general information and resources about disability, health, education, benefits and support. It is not medical, legal, financial or other professional advice, and it doesn't replace a qualified professional who knows your situation. In an emergency, call your local emergency number.</p></section>
      <section><h2>Directory listings</h2><p>Directory information comes from public sources and from submissions. We work to keep it accurate but can't guarantee that a listing is current, complete or right for you. Check details directly with the provider. A listing is not an endorsement.</p></section>
      <section><h2>Your account</h2><ul>
        <li>Keep your sign-in details private. You're responsible for activity on your account.</li>
        <li>Give accurate information, and don't sign up for someone else without their permission.</li>
        <li>We may suspend accounts that break these terms or put others at risk.</li>
      </ul></section>
      <section><h2>What you post</h2><p>When you submit content (questions, answers, stories, listings or reviews), you confirm you have the right to share it, and you give us permission to review, display and edit it for clarity on Ability Village. Don't post anything unlawful, misleading, hateful or private about another person. Submissions may be declined.</p></section>
      <section><h2>Sponsorships and payments</h2><p>Paid sponsorships are processed by Stripe. The price, what's included and the period are shown before you pay. You can cancel a recurring sponsorship at any time and keep its benefits until the end of the period you've paid for. No refunds are given for partial periods, unless the law requires it.</p></section>
      <section><h2>Ads and sponsors</h2><p>Ads and sponsorships help keep Ability Village free. They are labelled and don't influence our editorial content. See our <Link href="/editorial-standards">editorial standards</Link>.</p></section>
      <section><h2>Our content</h2><p>The site's text, design and tools belong to Jawjjac Inc. or its licensors. You can share links and quote short passages with credit. Please don't copy whole pages or tools.</p></section>
      <section><h2>Limits of liability</h2><p>The site is provided "as is". To the extent the law allows, Jawjjac Inc. is not liable for losses arising from use of the site or reliance on its information or listings.</p></section>
      <section><h2>Governing law</h2><p>These terms are governed by the laws of the Province of Ontario, Canada, and the federal laws of Canada that apply there.</p></section>
      <section><h2>Changes and contact</h2><p>We may update these terms; the date above shows the latest version. Questions: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p></section>
    </Page>
  );
}

export function AccessibilityPage() {
  return (
    <Page path="/accessibility" title="Accessibility Statement" description="Ability Village's accessibility commitment, the WCAG 2.2 AA standard we work to, known limits and how to tell us about a barrier." heading="Accessibility Statement" intro="Ability Village is built for disabled people, families and caregivers, so accessibility is part of how we design, write and test every page.">
      <section><h2>Our standard</h2><p>We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA across the site.</p></section>
      <section><h2>What we do</h2><ul>
        <li>Pages use clear headings, labelled forms, visible focus outlines and text alternatives for meaningful images.</li>
        <li>Everything can be used with a keyboard, and we test with screen-reader semantics in mind.</li>
        <li>We run automated accessibility checks on key pages and form states before changes are published.</li>
        <li>We write in plain language and explain terms where we can.</li>
        <li>An accessibility toolbar offers display adjustments such as text size and contrast.</li>
      </ul></section>
      <section><h2>Known limitations</h2><ul>
        <li>Some older videos may not have captions or transcripts yet.</li>
        <li>Maps are supplemented by list views, because maps are harder to use with assistive technology.</li>
        <li>Content from third parties, such as embedded videos and ads, may not fully meet our standard.</li>
      </ul></section>
      <section><h2>Tell us about a barrier</h2><p>If something is hard to use, please email <a href={`mailto:${CONTACT}`}>{CONTACT}</a> with the page address and what happened. We'll reply and, where we can, fix it or give you the information another way.</p></section>
    </Page>
  );
}

export function EditorialStandardsPage() {
  return (
    <Page path="/editorial-standards" title="Editorial Standards" description="How Ability Village researches, writes, reviews and corrects its guides, and how ads, sponsors and AI fit in." heading="Editorial Standards" intro="People rely on Ability Village for information about health, benefits, education and rights. These are the standards our guides and tools follow.">
      <section><h2>Sources first</h2><ul>
        <li>Guides are based on official and reputable sources: government agencies, recognised health organisations, laws and regulations, and published research.</li>
        <li>We link to sources so you can check them, and we name the country or region a rule applies to.</li>
        <li>We don't publish statistics, quotes, reviews or testimonials we can't source.</li>
      </ul></section>
      <section><h2>Keeping guides current</h2><p>We revisit time-sensitive topics, such as benefit amounts, deadlines and program rules, and update them when official sources change.</p></section>
      <section><h2>Information, not advice</h2><p>Our content explains options and next steps in plain language. It isn't a substitute for advice from a qualified professional who knows your situation, and we say so on pages where it matters most.</p></section>
      <section><h2>People with lived experience</h2><p>Stories and community answers come from people sharing their own experience. They are reviewed before publishing, and identifying details are removed when needed.</p></section>
      <section><h2>Use of AI</h2><p>Some tools use AI to summarise documents or suggest questions. AI is not used to publish editorial content without human review.</p></section>
      <section><h2>Independence from ads and sponsors</h2><p>Ads and sponsorships help keep the site free. They are clearly labelled, are kept separate from editorial content, and sponsors don't approve or change what we write. Directory listings are not paid endorsements.</p></section>
      <section><h2>Corrections</h2><p>If you spot an error, email <a href={`mailto:${CONTACT}`}>{CONTACT}</a> with the page address. We review every report and correct confirmed errors promptly.</p></section>
    </Page>
  );
}
