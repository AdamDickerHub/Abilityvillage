import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Copy, Download, LockKeyhole, Mic, PencilLine, ShieldCheck, Video } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import StoryRecorder, { type StoryMedia } from "@/components/StoryRecorder";
import { trpc } from "@/lib/trpc";
import { OLLIE_MASCOT } from "@shared/ollieMascotBase";
import { hubWebsiteContent, PUBLIC_HUB_WEBSITE_KEYS } from "@shared/hubWebsiteContent";
import { STORY_STUDIO_SHARE } from "@shared/storyStudioMetadata";

const formats = [
  { id: "video", label: "Tell it on video", description: "Record or upload a video.", icon: Video },
  { id: "audio", label: "Tell it in audio", description: "Record your voice or upload audio.", icon: Mic },
  { id: "text", label: "Write your story", description: "Type, paste or use your device’s dictation.", icon: PencilLine },
] as const;
type Format = typeof formats[number]["id"];
const fieldClass = "mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-base font-normal text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700";
const prompts = ["What is one moment you want others to understand?", "What helped you find support or feel included?", "What would you tell someone beginning a similar journey?"];

async function mediaBase64(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(new Error("The file could not be read. Please choose it again."));
    reader.readAsDataURL(blob);
  });
}
export default function ShareYourStory() {
  const [format, setFormat] = useState<Format>("video");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState("general");
  const [media, setMedia] = useState<StoryMedia | null>(null);
  const [deviceBusy, setDeviceBusy] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [identityPreference, setIdentityPreference] = useState<"first_name" | "pseudonym" | "anonymous">("first_name");
  const [displayName, setDisplayName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [ownStoryConfirmed, setOwnStoryConfirmed] = useState(false);
  const [reviewConsent, setReviewConsent] = useState(false);
  const [reviewedStory, setReviewedStory] = useState(false);
  const [consideration, setConsideration] = useState(false);
  const [websiteConfirm, setWebsiteConfirm] = useState("");
  const [receipt, setReceipt] = useState<{ id: string; withdrawalCode: string } | null>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [sending, setSending] = useState(false);
  const stepHeading = useRef<HTMLHeadingElement | null>(null);
  const confirmationHeading = useRef<HTMLHeadingElement | null>(null);
  const reviewPreview = useRef("");
  const [mediaPreview, setMediaPreview] = useState("");
  const submit = trpc.storyStudio.submit.useMutation();
  const draftPresent = !sent && Boolean(title || content || media || deviceBusy || contactEmail);
  useEffect(() => {
    if (!draftPresent) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [draftPresent]);
  useEffect(() => {
    if (!media) { setMediaPreview(""); return; }
    const url = URL.createObjectURL(media.blob); reviewPreview.current = url; setMediaPreview(url);
    return () => { URL.revokeObjectURL(url); reviewPreview.current = ""; };
  }, [media]);
  useEffect(() => {
    if (step === 2) { stepHeading.current?.focus(); stepHeading.current?.scrollIntoView({ block: "start" }); }
  }, [step]);
  useEffect(() => {
    if (sent) { window.scrollTo({ top: 0, behavior: "instant" }); confirmationHeading.current?.focus({ preventScroll: true }); }
  }, [sent]);
  const chooseFormat = (next: Format) => {
    if (next === format || deviceBusy) return;
    if (media && !window.confirm("Changing format will discard the recording on this page. Continue?")) return;
    setMedia(null); setReviewedStory(false); setFormat(next); setError("");
  };
  const clearDraft = () => {
    if (!window.confirm("Clear this draft? Your text and recording have not been sent and will be discarded.")) return;
    setMedia(null); setTitle(""); setContent(""); setTopic("general"); setDisplayName(""); setContactEmail("");
    setAdultConfirmed(false); setOwnStoryConfirmed(false); setReviewConsent(false); setReviewedStory(false); setConsideration(false);
    setStep(1); setError(""); window.scrollTo({ top: 0, behavior: "instant" });
  };
  const continueToReview = (event: React.FormEvent) => {
    event.preventDefault(); setError("");
    if (title.trim().length < 3) { setError("Please give your story a title with at least 3 characters."); return; }
    if (format === "text" && content.trim().length < 50) { setError("Write at least 50 characters, or choose audio or video."); return; }
    if (format !== "text" && !media) { setError("Please record or choose a file before continuing."); return; }
    if (deviceBusy) { setError("Stop recording and turn your device off before reviewing."); return; }
    setStep(2);
  };
  const sendStory = async (event: React.FormEvent) => {
    event.preventDefault(); if (sending || submit.isPending) return;
    setError("");
    if (!adultConfirmed || !ownStoryConfirmed || !reviewConsent || !reviewedStory) { setError("Please review your story and confirm the four required permissions."); return; }
    setSending(true);
    try {
      const result = await submit.mutateAsync({ title: title.trim(), content: content.trim() || undefined, format, topic,
        displayName: identityPreference === "anonymous" ? "Anonymous" : displayName.trim(), identityPreference, contactEmail: contactEmail.trim(),
        adultConfirmed: true, ownStoryConfirmed: true, reviewConsent: true, reviewedStory: true, consideration, websiteConfirm,
        ...(media ? { media: { base64: await mediaBase64(media.blob), mime: media.mime } } : {}),
      });
      setReceipt(result.receipt); setSent(true); setMedia(null); setContent(""); setContactEmail(""); setDisplayName(""); setTitle("");
    } catch {
      setError("Your story could not be sent. Your draft is still here. Check your connection and file format, or wait a few minutes if you have already sent several stories, then try again.");
    } finally { setSending(false); }
  };
  const saveReceipt = () => {
    if (!receipt) return;
    const blob = new Blob([`Ability Village — private story receipt\nSubmission ID: ${receipt.id}\nWithdrawal code: ${receipt.withdrawalCode}\n\nKeep this code private. It allows removal of your submitted story.\nUse https://abilityvillage.com/share-your-story/withdraw\nThis receipt is not publication permission.\n`], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "ability-village-story-receipt.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const titleField = <label className="block text-sm font-bold">Story title <span className="font-normal">(required)</span><input required minLength={3} maxLength={160} value={title} onChange={event => setTitle(event.target.value)} className={fieldClass} placeholder="A moment that mattered to me" /></label>;
  return <div className="min-h-screen bg-[#faf8f3] text-slate-900">
    <SEO title={STORY_STUDIO_SHARE.pageTitle} titleSuffix={STORY_STUDIO_SHARE.titleSuffix} description={STORY_STUDIO_SHARE.description} image={STORY_STUDIO_SHARE.image} imageAlt={STORY_STUDIO_SHARE.imageAlt} imageWidth={STORY_STUDIO_SHARE.imageWidth} imageHeight={STORY_STUDIO_SHARE.imageHeight} url="/share-your-story" />
    <Header />
    <main className="pt-[88px]">
      <section className="bg-slate-950 text-white">
        <div className="container grid grid-cols-[minmax(0,1fr)_80px] items-center gap-4 py-7 sm:grid-cols-[minmax(0,1fr)_160px] sm:gap-8 sm:py-9">
          <div><Link href="/history" className="text-sm font-semibold text-teal-200 underline underline-offset-4">Disability History & Stories</Link>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-amber-200">Ability Village · Community voices</p>
            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-5xl">Your story. <span className="text-teal-200">Your way.</span></h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-200">Record, upload or write about a moment that mattered to you. Review it before sending; there is no perfect take.</p>
            <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-teal-100"><LockKeyhole aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />No account needed. Private review. Nothing is published automatically.</p>
          </div>
          <aside className="flex flex-col items-center gap-2"><img src={OLLIE_MASCOT.compactSrc} width={OLLIE_MASCOT.compactWidth} height={OLLIE_MASCOT.compactHeight} alt={OLLIE_MASCOT.alt} className="h-24 w-20 shrink-0 object-contain sm:h-36 sm:w-32" /><p className="hidden text-center text-xs leading-5 text-slate-200 sm:block">Your voice belongs here.</p></aside>
        </div>
      </section>
      {sent ? <section className="container max-w-4xl py-12" aria-live="polite">
        <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-teal-700" /><h2 ref={confirmationHeading} tabIndex={-1} className="mt-4 font-serif text-3xl font-bold focus:outline-none">Thank you for sharing your story.</h2>
        <p className="mt-4 text-lg leading-8">Your submission is private and will be reviewed by an authorized administrator. Sending it did not make it public and did not give permission to publish it.</p>
        {receipt && <div className="mt-6 rounded-2xl border border-teal-200 bg-white p-5 sm:p-7"><h3 className="text-xl font-bold">Keep your private receipt</h3><p className="mt-2 leading-7 text-slate-600">Save this now. The code is shown only here and is not emailed automatically. Anyone with both values can withdraw this submission.</p><dl className="mt-5 space-y-4 text-sm"><div><dt className="font-bold">Submission ID</dt><dd className="mt-1 break-all font-mono select-all">{receipt.id}</dd></div><div><dt className="font-bold">Withdrawal code — keep private</dt><dd className="mt-1 break-all rounded-lg bg-slate-100 p-3 font-mono select-all">{receipt.withdrawalCode}</dd></div></dl><div className="mt-5 flex flex-wrap gap-3"><Button onClick={saveReceipt}><Download aria-hidden="true" className="h-4 w-4" />Save receipt</Button><Button variant="outline" onClick={async () => { try { await navigator.clipboard.writeText(`Submission ID: ${receipt.id}\nWithdrawal code: ${receipt.withdrawalCode}`); setCopyMessage("Receipt copied. Keep it private."); } catch { setCopyMessage("Copy is unavailable. Save the receipt, or select and copy the values above."); } }}><Copy aria-hidden="true" className="h-4 w-4" />Copy receipt</Button></div><p role="status" className="mt-3 text-sm text-teal-800">{copyMessage}</p></div>}
        <div className="mt-7 flex flex-wrap gap-5"><Link href="/share-your-story/withdraw" className="font-bold text-teal-800 underline">Withdraw a submission</Link><Link href="/history" className="font-bold text-teal-800 underline">Back to Disability History & Stories</Link></div>
      </section> : <div className="container space-y-10 py-7 sm:py-9">
        <section className="min-w-0">
          <ol className="mb-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold" aria-label="Story submission steps"><li aria-current={step === 1 ? "step" : undefined} className={step === 1 ? "text-teal-800" : "text-slate-600"}>01 · Your story</li><li aria-current={step === 2 ? "step" : undefined} className={step === 2 ? "text-teal-800" : "text-slate-600"}>02 · Review & permissions</li><li className="text-slate-600">03 · Private receipt</li></ol>
          {step === 1 ? <form onSubmit={continueToReview} className="space-y-6">
            <div className="space-y-3"><h2 className="text-base font-bold text-slate-700">How would you like to share?</h2>
              <div role="group" aria-label="Story format" className="flex flex-wrap gap-2">{formats.map(({ id, label, description, icon: Icon }) => <button key={id} type="button" title={description} aria-pressed={format === id} disabled={deviceBusy} onClick={() => chooseFormat(id)} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 disabled:opacity-50 ${format === id ? "border-teal-700 bg-teal-800 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-teal-500"}`}><Icon aria-hidden="true" className="h-4 w-4 shrink-0" /><span>{label}</span></button>)}</div>
            </div>
            {format === "text" ? <>{titleField}<label className="block text-sm font-bold">Your story <span className="font-normal">(50–12,000 characters)</span><textarea required minLength={50} maxLength={12000} rows={10} value={content} onChange={event => { setContent(event.target.value); setReviewedStory(false); }} className={fieldClass} placeholder="Start wherever feels right. You do not need to tell your whole life story." /><span className="mt-2 block text-sm font-normal text-slate-600">{content.length.toLocaleString()} / 12,000 characters. Dictation on your keyboard is welcome.</span></label></> : <>
              <div className="space-y-5 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-4"><p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">The Story Studio</p><span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500"><LockKeyhole aria-hidden="true" className="h-3.5 w-3.5" />Private recording experience</span></div>
                <div className="px-4"><h3 className="font-serif text-2xl font-bold sm:text-4xl">{format === "video" ? "Tell your story on video." : "Your voice, in your own words."}</h3><p className="mt-2 text-sm leading-6 text-slate-600">Find a comfortable place. Take your time. You can review or retake before sending.</p></div>
                <StoryRecorder key={format} format={format} media={media} onChange={value => { setMedia(value); setReviewedStory(false); }} onBusyChange={setDeviceBusy} />
              </div>
              {titleField}<label className="block text-sm font-bold">A short description <span className="font-normal">(optional, up to 12,000 characters)</span><textarea maxLength={12000} rows={3} value={content} onChange={event => { setContent(event.target.value); setReviewedStory(false); }} className={fieldClass} placeholder="What would you like the reviewer to know?" /></label>
            </>}
            <label className="block text-sm font-bold">Which area fits your story? <span className="font-normal">(optional)</span><select value={topic} onChange={event => setTopic(event.target.value)} className={fieldClass}><option value="general">General / not sure</option>{PUBLIC_HUB_WEBSITE_KEYS.map(key => <option key={key} value={hubWebsiteContent[key].rootPath}>{hubWebsiteContent[key].name}</option>)}</select></label>
            <p className="rounded-xl bg-teal-50 p-4 text-sm leading-6 text-teal-950">Your draft and recording stay on this page until you choose <strong>Send for private review</strong>. They are not saved in this browser. Reloading or leaving may discard them.</p>
            {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-800">{error}</p>}
            <div className="flex flex-wrap gap-3"><Button type="submit" size="lg" disabled={deviceBusy} className="bg-teal-700 text-white hover:bg-teal-800">Review my story<ArrowRight aria-hidden="true" className="h-4 w-4" /></Button><Button type="button" size="lg" variant="outline" disabled={deviceBusy} onClick={clearDraft}>Clear draft</Button></div>
          </form> : <form onSubmit={sendStory} className="space-y-6">
            <h2 ref={stepHeading} tabIndex={-1} className="scroll-mt-28 font-serif text-3xl font-bold focus:outline-none">Review your story & your choices</h2>
            <div className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-serif text-2xl font-bold">{title}</h3>{mediaPreview && (format === "video" ? <video aria-label="Final video review" controls playsInline src={mediaPreview} preload="metadata" className="mt-4 aspect-video w-full rounded-xl bg-slate-950 object-contain" /> : <audio aria-label="Final audio review" controls src={mediaPreview} preload="metadata" className="mt-4 w-full" />)}{content && <p className="mt-4 max-h-96 overflow-auto whitespace-pre-wrap break-words text-base leading-7 text-slate-700">{content}</p>}<Button type="button" variant="outline" className="mt-5" disabled={sending} onClick={() => { setStep(1); setReviewedStory(false); }}>Back to edit / retake</Button></div>
            <label className="block text-sm font-bold">How would you like to be identified?<select value={identityPreference} onChange={event => setIdentityPreference(event.target.value as typeof identityPreference)} className={fieldClass}><option value="first_name">First name</option><option value="pseudonym">A pseudonym / chosen name</option><option value="anonymous">Anonymous</option></select></label>
            {identityPreference !== "anonymous" && <label className="block text-sm font-bold">{identityPreference === "first_name" ? "First name" : "Chosen name"} <span className="font-normal">(required; no legal name needed)</span><input required maxLength={80} value={displayName} onChange={event => setDisplayName(event.target.value)} className={fieldClass} autoComplete="off" /></label>}
            <label className="block text-sm font-bold">Contact email <span className="font-normal">(private, required)</span><input required type="email" maxLength={320} value={contactEmail} onChange={event => setContactEmail(event.target.value)} className={fieldClass} autoComplete="email" /><span className="mt-2 block font-normal leading-6 text-slate-600">For questions about this submission and permissions. Not a mailing-list signup. Anonymous means your display name; authorized reviewers can still see this email, and recordings may identify your face or voice.</span></label>
            <fieldset className="space-y-4 rounded-2xl bg-white p-5"><legend className="px-2 text-lg font-bold">Required permissions</legend>
              {[{ value: adultConfirmed, change: setAdultConfirmed, text: "I am 18 or older. This is not a child or guardian-submission service." }, { value: ownStoryConfirmed, change: setOwnStoryConfirmed, text: "This is my own experience and material I have the right to share. I have not included identifiable children, private records, or another person’s identifying details without their permission." }, { value: reviewedStory, change: setReviewedStory, text: "I have reviewed my text or recording and am comfortable sending this version." }, { value: reviewConsent, change: setReviewConsent, text: "I allow authorized Ability Village administrators to receive, store and review this story and contact me about it. This is not permission to publish." }].map(({ value, change, text }) => <label key={text} className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" required checked={value} onChange={event => change(event.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-teal-700" />{text}</label>)}
            </fieldset>
            <label className="flex items-start gap-3 rounded-2xl border border-teal-200 bg-teal-50 p-5 text-sm leading-6"><input type="checkbox" checked={consideration} onChange={event => setConsideration(event.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-teal-700" /><span><strong>Optional: contact me about featuring my story.</strong><br />Leaving this unchecked keeps it for private review only. Checking it only invites a conversation; separate, documented permission would be needed before any website, magazine or social-media publication.</span></label>
            <div aria-hidden="true" className="hidden"><label>Leave blank<input tabIndex={-1} autoComplete="off" value={websiteConfirm} onChange={event => setWebsiteConfirm(event.target.value)} /></label></div>
            <p className="text-sm leading-6 text-slate-600">By sending, you acknowledge our <Link href="/privacy" className="font-bold text-teal-800 underline">privacy policy</Link>. You can withdraw this submission using the private code shown after sending. This is not an emergency or confidential clinical service.</p>
            {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-800">{error}</p>}
            <Button type="submit" size="lg" disabled={sending || submit.isPending} className="bg-teal-700 text-white hover:bg-teal-800">{sending || submit.isPending ? "Sending privately…" : "Send for private review"}<LockKeyhole aria-hidden="true" className="h-4 w-4" /></Button>
          </form>}
        </section>
        <aside className="grid gap-8 border-t border-slate-200 pt-8 md:grid-cols-2 xl:grid-cols-4"><div><p className="text-xs font-bold uppercase tracking-widest text-teal-800">If a prompt helps</p><h2 className="mt-3 font-serif text-2xl font-bold">Begin with one moment.</h2><ul className="mt-4 space-y-4 text-sm leading-7 text-slate-700">{prompts.map(prompt => <li key={prompt} className="border-b border-slate-200 pb-4">{prompt}</li>)}</ul><p className="mt-4 text-sm leading-6 text-slate-600">Prompts are optional. Pause, skip a detail or stop whenever you need to.</p></div><div><ShieldCheck aria-hidden="true" className="h-7 w-7 text-teal-700" /><h2 className="mt-3 font-serif text-xl font-bold">Private by default.</h2><p className="mt-3 text-sm leading-7 text-slate-600">No public profile is created. Recordings are encrypted before file storage; only authorized administrators can open them through the review tools. There is no automatic transcription, public gallery or publication from this form.</p></div><div><h2 className="font-bold">Share safely</h2><p className="mt-3 text-sm leading-7 text-slate-600">Leave out addresses, phone numbers, medical documents and military operational details. Do not identify children or include a story on someone else’s behalf. Family members can describe their own experience without naming others.</p><Link href="/crisis-support" className="mt-4 inline-block text-sm font-bold text-teal-800 underline">Need urgent support instead?</Link></div><div className="border-t border-slate-200 pt-5"><Link href="/share-your-story/withdraw" className="text-sm font-bold text-teal-800 underline">Withdraw an earlier submission</Link><p className="mt-3 text-sm leading-6 text-slate-600">Have a question or lost your receipt? <Link href="/contact" className="font-semibold text-teal-800 underline">Contact Ability Village</Link>. A reviewer may need to verify your request.</p></div></aside>
      </div>}
    </main><Footer />
  </div>;
}
