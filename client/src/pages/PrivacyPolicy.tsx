import { Link } from "wouter";
import { LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

const sections = [
  ["Information you choose to provide", "This may include information you submit through contact, directory, event, correction, account, or resource-saving features. Please do not send medical records, account credentials, government identification numbers, or another person’s private information through a public form."],
  ["How we use information", "We use submitted information to respond to requests, operate accounts and saved-resource features, review directory and community submissions, improve site navigation, and maintain site security. Submissions that require approval are not made public until an authorized review process is complete."],
  ["Browser-local planning tools", "Several planning tools keep entries in the browser on the device where they are created. Clearing browser storage may remove those entries. A tool will ask for clear consent before using an optional email-to-self or sharing action."],
  ["Analytics and service providers", "We may use analytics, hosting, security, accessibility, email, and payment service providers to operate the site. Their processing is governed by their own terms and privacy notices. We use aggregated site information to understand which pages and resources are useful."],
  ["Your choices", "You may ask questions about information connected to a submission or account by contacting us. We will review requests consistent with applicable law, operational needs, and safety obligations."],
];

export default function PrivacyPolicy() {
  return (
    <>
      <SEO title="Privacy Policy" description="Read how Ability Village handles submitted information, browser-local tools, accounts, and site operations." url="/privacy" breadcrumbs={[{ name: "Privacy Policy", url: "/privacy" }]} />
      <PageLayout title="Privacy Policy" subtitle="A plain-language overview of information practices for Ability Village visitors and account holders." heroColor="oklch(0.38 0.10 192)" badge="Privacy · Transparency" breadcrumb={[{ label: "Privacy Policy", href: "/privacy" }]}>
        <div className="container py-12 md:py-16">
          <div className="max-w-4xl">
            <div className="rounded-3xl border border-teal-100 bg-teal-50 p-6 text-sm leading-relaxed text-slate-700">
              <div className="flex items-center gap-2 font-bold text-teal-900"><LockKeyhole className="h-5 w-5" /> Last updated August 18, 2026</div>
              <p className="mt-2">This policy explains the information practices for abilityvillage.com. It is intended to be readable and should be used together with our <Link href="/terms" className="font-semibold underline">Terms of Use</Link> and <Link href="/editorial-standards" className="font-semibold underline">Editorial Standards</Link>.</p>
            </div>
            <div className="mt-10 space-y-9">
              {sections.map(([title, body]) => <section key={title}><h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h2><p className="mt-3 text-sm leading-relaxed text-slate-600">{body}</p></section>)}
              <section><h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Children and sensitive information</h2><p className="mt-3 text-sm leading-relaxed text-slate-600">Ability Village is a general-audience resource site. Parents, caregivers, and guardians should avoid entering a child&apos;s identifying or health information into public fields. If a feature collects sensitive information for a specific purpose, its page should explain that purpose and any consent choice before submission.</p></section>
            </div>
            <div className="mt-12 rounded-3xl bg-slate-900 p-7 text-white"><div className="flex items-center gap-2 text-lg font-bold"><ShieldCheck className="h-5 w-5" /> Privacy questions</div><p className="mt-2 text-sm text-slate-200">Contact <a className="font-semibold underline" href="mailto:info@abilityvillage.com?subject=Ability%20Village%20privacy%20question">info@abilityvillage.com</a> or use the <Link className="font-semibold underline" href="/contact">contact form</Link>.</p></div>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
