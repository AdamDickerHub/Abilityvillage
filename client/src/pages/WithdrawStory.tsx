import { useRef, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { LockKeyhole } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function WithdrawStory() {
  const [id, setId] = useState(""); const [code, setCode] = useState("");
  const [done, setDone] = useState(false); const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement | null>(null);
  const withdraw = trpc.storyStudio.withdraw.useMutation({
    onSuccess: () => { setDone(true); setId(""); setCode(""); window.scrollTo({ top: 0, behavior: "instant" }); heading.current?.focus({ preventScroll: true }); },
    onError: () => setError("The request could not be processed. Check the submission ID and code from your receipt and try again."),
  });
  return <div className="min-h-screen bg-slate-50 text-slate-900"><SEO title="Withdraw a private story submission" description="Use your private receipt to withdraw an Ability Village story submission." url="/share-your-story/withdraw" noindex /><Header /><main className="container max-w-3xl pb-16 pt-32"><Link href="/share-your-story" className="text-sm font-bold text-teal-800 underline">Back to Share Your Story</Link><LockKeyhole aria-hidden="true" className="mt-8 h-9 w-9 text-teal-700" /><h1 ref={heading} tabIndex={-1} className="mt-4 font-serif text-3xl font-bold focus:outline-none">Withdraw your private submission</h1><p className="mt-4 text-base leading-7 text-slate-600">Use the submission ID and private withdrawal code from your receipt. A matching code removes the story text, contact details and access to the encrypted recording from this intake. A minimal record of the submission ID, status and dates remains for administration.</p>
    {done ? <div role="status" className="mt-7 rounded-2xl border border-teal-200 bg-teal-50 p-6 text-teal-950"><h2 className="text-xl font-bold">Request processed</h2><p className="mt-3 leading-7">If the ID and code matched, the submission has been withdrawn. For privacy, this page does not reveal whether a submission exists. If you are unsure or lost your receipt, contact Ability Village for help verifying your request.</p><Link href="/contact" className="mt-4 inline-block font-bold underline">Contact Ability Village</Link></div> : <form className="mt-7 space-y-5 rounded-2xl border border-slate-200 bg-white p-6" onSubmit={event => { event.preventDefault(); setError(""); if (!window.confirm("Withdraw this submission? A matching code permanently removes your story and access to its recording from this intake.")) return; withdraw.mutate({ id: id.trim(), withdrawalCode: code.trim() }); }}>
      <label className="block text-sm font-bold">Submission ID<input required maxLength={36} value={id} onChange={event => setId(event.target.value)} autoComplete="off" spellCheck={false} className="mt-2 w-full rounded-xl border border-slate-300 p-3 font-mono text-base font-normal focus-visible:ring-2 focus-visible:ring-teal-700" /></label>
      <label className="block text-sm font-bold">Private withdrawal code<input required minLength={40} maxLength={64} type="password" value={code} onChange={event => setCode(event.target.value)} autoComplete="off" spellCheck={false} className="mt-2 w-full rounded-xl border border-slate-300 p-3 font-mono text-base font-normal focus-visible:ring-2 focus-visible:ring-teal-700" /></label>
      <p className="text-sm leading-6 text-slate-600">Do not post or share your code. This only applies to the new Share Your Story intake, not a previously published article or family story. <Link href="/contact" className="font-bold text-teal-800 underline">Contact us about published material.</Link></p>
      {error && <p role="alert" className="text-sm font-semibold text-red-800">{error}</p>}<Button type="submit" size="lg" disabled={withdraw.isPending} className="bg-teal-700 text-white hover:bg-teal-800">{withdraw.isPending ? "Processing…" : "Withdraw submission"}</Button>
    </form>}
  </main><Footer /></div>;
}
