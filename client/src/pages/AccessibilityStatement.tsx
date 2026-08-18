import { Link } from "wouter";
import { Accessibility, CircleCheck, MessageSquareText } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";

export default function AccessibilityStatement() {
  return (
    <>
      <SEO title="Accessibility Statement" description="Learn about Ability Village's accessibility approach and how to report an access barrier." url="/accessibility" breadcrumbs={[{ name: "Accessibility Statement", url: "/accessibility" }]} />
      <PageLayout title="Accessibility Statement" subtitle="Our commitment to helping visitors use Ability Village with a range of access needs, devices, and assistive technologies." heroColor="oklch(0.42 0.11 170)" badge="Access · Feedback · Improvement" breadcrumb={[{ label: "Accessibility Statement", href: "/accessibility" }]}>
        <div className="container py-12 md:py-16"><div className="max-w-4xl"><section className="rounded-3xl border border-teal-100 bg-teal-50 p-7"><div className="flex items-center gap-3"><Accessibility className="h-7 w-7 text-teal-800" /><h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>Our approach</h2></div><p className="mt-4 text-sm leading-relaxed text-slate-700">We aim to make Ability Village usable for people with disabilities by considering keyboard access, visible focus, readable contrast, responsive layouts, descriptive labels, and clear headings. We use an accessibility support widget as an optional aid, but it does not replace accessible design or user feedback.</p></section><section className="mt-10"><h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>What we are working toward</h2><div className="mt-4 grid gap-4 md:grid-cols-2">{["Clear navigation and predictable page structure","Keyboard-accessible controls and visible focus states","Mobile-friendly layouts and readable text","Useful labels and alternative text where images convey information"].map(item => <div key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700"><CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />{item}</div>)}</div></section><section className="mt-10 rounded-3xl bg-slate-900 p-7 text-white"><div className="flex items-center gap-2 text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}><MessageSquareText className="h-5 w-5" /> Report an access barrier</div><p className="mt-3 text-sm leading-relaxed text-slate-200">If you have trouble using a page, tell us the page URL, the device or assistive technology involved, and what happened. Email <a className="font-semibold underline" href="mailto:info@abilityvillage.com?subject=Ability%20Village%20accessibility%20feedback">info@abilityvillage.com</a> or use the <Link className="font-semibold underline" href="/contact">contact form</Link>.</p></section></div></div>
      </PageLayout>
    </>
  );
}
