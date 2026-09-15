import { FormEvent, useState } from "react";
import { Link } from "wouter";
import { AlertCircle, CheckCircle2, ChevronRight, Flag, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";

const concernOptions = [
  ["accuracy", "Accuracy or outdated information"],
  ["accessibility", "Accessibility barrier"],
  ["representation", "Representation or community concern"],
  ["safety_respect", "Safety, dignity, or respectful-language concern"],
  ["sponsorship_disclosure", "Sponsorship or disclosure concern"],
  ["other", "Other concern"],
] as const;

export default function ResourceConcerns() {
  const [resourceName, setResourceName] = useState("");
  const [resourceReference, setResourceReference] = useState("");
  const [concernType, setConcernType] = useState<(typeof concernOptions)[number][0]>("accuracy");
  const [message, setMessage] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [submitterEmail, setSubmitterEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const mutation = trpc.resourceConcerns.submit.useMutation({ onSuccess: () => setSubmitted(true) });

  const resourceNameError = resourceName.trim().length < 2 ? "Enter the name of the resource or organization you want us to review." : "";
  const messageError = message.trim().length < 20 ? "Please share at least a short explanation so an editor can understand what needs review." : "";
  const referenceError = resourceReference.trim() && !/^https?:\/\/\S+$/i.test(resourceReference.trim()) ? "Enter a complete public web address beginning with https://, or leave this field blank." : "";

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setAttempted(true);
    if (resourceNameError || messageError || referenceError) return;
    mutation.mutate({
      resourceName: resourceName.trim(),
      resourceReference: resourceReference.trim() || undefined,
      concernType,
      message: message.trim(),
      submitterName: submitterName.trim() || undefined,
      submitterEmail: submitterEmail.trim() || undefined,
    });
  };

  const inputClass = (hasError: boolean) => `mt-2 w-full rounded-xl border px-3 py-3 font-normal outline-none ring-teal-200 focus:ring-2 ${hasError ? "border-red-500" : "border-slate-300"}`;

  return <div className="min-h-screen bg-[oklch(0.98_0.02_80)] text-slate-900">
    <SEO title="Report a Resource Concern | Ability Village" description="Privately share an accuracy, accessibility, representation, safety, or sponsorship-disclosure concern about an Ability Village resource." url="/resource-concerns" breadcrumbs={[{ name: "Resources", url: "/resources" }, { name: "Report a resource concern", url: "/resource-concerns" }]} />
    <Header />
    <main className="pt-[88px]">
      <section className="border-b border-slate-800 bg-slate-950 px-4 py-12 text-white md:py-16">
        <div className="mx-auto max-w-4xl">
          <nav className="mb-5 flex flex-wrap gap-2 text-sm text-slate-300" aria-label="Breadcrumb"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/resources" className="hover:text-white">Resources</Link><span>/</span><span className="text-white">Report a concern</span></nav>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-teal-200">Resource accountability</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight md:text-5xl">Report a resource concern</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-200">Tell us when a resource needs review. Reports go to a private queue for authorized Ability Village editors and administrators; submitting a report does not automatically remove or change public content.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:py-14">
        <form noValidate onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8" aria-describedby="privacy-note">
          {submitted ? <div className="text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-700" />
            <h2 className="mt-4 font-serif text-3xl font-bold">Your concern is in the private review queue.</h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-700">Thank you for helping Ability Village keep its resource information thoughtful, respectful, and useful. An editor or administrator can record a review decision and follow-up.</p>
            <Link href="/resource-standards" className="mt-6 inline-flex items-center gap-2 font-bold text-teal-800 underline underline-offset-4">Read the Resource Alignment Policy <ChevronRight className="h-4 w-4" /></Link>
          </div> : <>
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-teal-800">Private report</p>
              <h2 className="mt-2 font-serif text-3xl font-bold">What needs attention?</h2>
              <p id="privacy-note" className="mt-3 max-w-2xl leading-relaxed text-slate-700">Please describe the resource and the issue you noticed. Do not include account passwords, private medical details, or emergency information. For an immediate safety emergency, call local emergency services.</p>
            </div>

            <div className="mt-7 grid gap-5">
              <label className="block text-sm font-bold text-slate-800">Resource or organization name<span aria-hidden="true"> *</span>
                <input aria-invalid={attempted && Boolean(resourceNameError)} aria-describedby={attempted && resourceNameError ? "resource-name-error" : undefined} value={resourceName} onChange={event => setResourceName(event.target.value)} maxLength={256} className={inputClass(Boolean(attempted && resourceNameError))} placeholder="For example: the name of a guide, organization, or page" />
                {attempted && resourceNameError && <span id="resource-name-error" role="alert" className="mt-2 block text-sm font-normal text-red-700">{resourceNameError}</span>}
              </label>
              <label className="block text-sm font-bold text-slate-800">Page or resource link <span className="font-normal text-slate-500">(optional)</span>
                <input type="url" aria-invalid={attempted && Boolean(referenceError)} aria-describedby={attempted && referenceError ? "resource-reference-error" : undefined} value={resourceReference} onChange={event => setResourceReference(event.target.value)} maxLength={1024} className={inputClass(Boolean(attempted && referenceError))} placeholder="https://abilityvillage.com/..." />
                {attempted && referenceError && <span id="resource-reference-error" role="alert" className="mt-2 block text-sm font-normal text-red-700">{referenceError}</span>}
              </label>
              <label className="block text-sm font-bold text-slate-800">Concern type
                <select value={concernType} onChange={event => setConcernType(event.target.value as typeof concernType)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 font-normal outline-none ring-teal-200 focus:ring-2">{concernOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
              </label>
              <label className="block text-sm font-bold text-slate-800">What should we review?<span aria-hidden="true"> *</span>
                <textarea aria-invalid={attempted && Boolean(messageError)} aria-describedby={attempted && messageError ? "resource-message-error" : undefined} value={message} onChange={event => setMessage(event.target.value)} maxLength={8000} rows={7} className={`${inputClass(Boolean(attempted && messageError))} resize-y leading-relaxed`} placeholder="Share the concern, helpful context, and any public source that could help us check it." />
                {attempted && messageError && <span id="resource-message-error" role="alert" className="mt-2 block text-sm font-normal text-red-700">{messageError}</span>}
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-bold text-slate-800">Your name <span className="font-normal text-slate-500">(optional)</span><input value={submitterName} onChange={event => setSubmitterName(event.target.value)} maxLength={256} className={inputClass(false)} /></label>
                <label className="block text-sm font-bold text-slate-800">Your email <span className="font-normal text-slate-500">(optional)</span><input type="email" value={submitterEmail} onChange={event => setSubmitterEmail(event.target.value)} maxLength={320} className={inputClass(false)} /></label>
              </div>
              <button type="submit" disabled={mutation.isPending} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-teal-900 disabled:opacity-60"><Flag className="h-4 w-4" />{mutation.isPending ? "Sending private report…" : "Send private report"}</button>
              {mutation.error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{mutation.error.message || "Your report could not be sent. Please try again."}</p>}
            </div>
          </>}
        </form>

        <aside className="h-fit border-y border-slate-200 py-6 lg:sticky lg:top-28"><ShieldCheck className="h-7 w-7 text-teal-800" aria-hidden="true" /><h2 className="mt-4 font-serif text-2xl font-bold">What happens next</h2><ol className="mt-5 space-y-5 text-sm leading-relaxed text-slate-700"><li><strong className="text-slate-900">1. Private intake.</strong> Your report is kept out of public listings and sent to the review queue.</li><li><strong className="text-slate-900">2. Evidence-aware review.</strong> Editors can record whether they are reviewing, resolved the concern, or found no action is appropriate.</li><li><strong className="text-slate-900">3. Editorial independence.</strong> A report does not guarantee a particular outcome, but it helps us reconsider how a resource is described, linked, or presented.</li></ol><Link href="/resource-standards" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline underline-offset-4">Read our standards <ChevronRight className="h-4 w-4" /></Link><div className="mt-7 border-t border-slate-200 pt-5"><AlertCircle className="h-5 w-5 text-amber-700" aria-hidden="true" /><p className="mt-2 text-xs leading-relaxed text-slate-600">This form is not monitored for urgent safety concerns and cannot provide emergency, medical, legal, or crisis help.</p></div></aside>
      </section>
    </main>
    <Footer />
  </div>;
}
