import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { AlertTriangle, ArrowRight, BarChart3, Building2, Check, CheckCircle2, ClipboardCheck, Code2, Copy, Download, HeartHandshake, Link2, Mail, MapPin, MessageSquareHeart, Search, Send, ShieldCheck, Stethoscope, Users } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import PageLayout from "@/components/PageLayout";
import SEO from "@/components/SEO";
import FormSuccessNotice from "@/components/forms/FormSuccessNotice";
import HoneypotField from "@/components/forms/HoneypotField";
import { trpc } from "@/lib/trpc";

type Errors = Record<string, string>;

const PETITION_SOCIAL_SHARE_IMAGE = "/manus-storage/pasted_file_vJxVZ1_image_d13d7d57.png";
const PETITION_SOCIAL_SHARE_IMAGE_ALT = "Sign the petition to help special-needs children and adults get the dental care they deserve";

const supporterOptions = [
  ["individual", "Individual with a disability or special healthcare need"],
  ["family_or_caregiver", "Family member or caregiver"],
  ["dental_professional", "Dental professional"],
  ["educator", "Educator"],
  ["healthcare_professional", "Healthcare professional"],
  ["advocate", "Advocate"],
  ["community_member", "Community member"],
  ["other", "Other supporter"],
] as const;

const storyRoleOptions = [
  ["individual", "Individual with a disability or special healthcare need"],
  ["parent_or_caregiver", "Parent or caregiver"],
  ["guardian", "Guardian"],
  ["foster_family", "Foster family"],
  ["dental_professional", "Dental professional"],
  ["dental_hygienist", "Dental hygienist"],
  ["healthcare_worker", "Healthcare worker"],
  ["advocate", "Advocate"],
  ["other", "Other"],
] as const;

const professionalRoleOptions = [
  ["dentist", "Dentist"],
  ["dental_hygienist", "Dental hygienist"],
  ["clinic", "Dental clinic"],
  ["hospital_program", "Hospital dental program"],
  ["university_clinic", "University dental clinic"],
  ["community_health_center", "Community health center"],
  ["other", "Another dental resource"],
] as const;

const accessEvidence = [
  {
    value: "30.2%",
    title: "reported no special help or accommodations",
    detail: "In CareQuest Institute’s State of Oral Health Equity in America survey, 30.2% of adults reporting a disability said the dental office where they receive care did not provide special help and/or accommodations for their dental visit.",
    source: 1,
  },
  {
    value: "20%",
    title: "had an unmet dental need",
    detail: "In a Massachusetts survey of 1,128 children with special health care needs, 20% had an unmet dental need. The researchers found that barriers differed by medical diagnosis.",
    source: 2,
  },
  {
    value: "10% / 70%",
    title: "often treated / rarely or never treated",
    detail: "The American Academy of Pediatric Dentistry cites surveyed general dentists: 10% reported treating patients with special health care needs often or very often, while 70% reported rarely or never doing so.",
    source: 3,
  },
] as const;

const accessEvidenceSources = [
  {
    id: 1,
    label: "CareQuest Institute for Oral Health, Exploring Oral Health and Care Access among Adults with Disabilities (State of Oral Health Equity in America survey, 2024 data; report published 2025).",
    href: "https://carequest.org/resource/exploring-oral-health-and-care-access-among-adults-with-disabilities/",
  },
  {
    id: 2,
    label: "Nelson et al., Unmet dental needs and barriers to care for children with significant special health care needs (Pediatric Dentistry, 2011).",
    href: "https://pubmed.ncbi.nlm.nih.gov/21406145/",
  },
  {
    id: 3,
    label: "American Academy of Pediatric Dentistry, Policy on Transitioning from a Pediatric-centered to an Adult-centered Dental Home for Individuals with Special Health Care Needs (revised 2016).",
    href: "https://www.aapd.org/research/oral-health-policies--recommendations/transitioning-from-a-pediatric-centered-to-an-adult-centered-dental-home-for-individuals-with-special-health-care-needs/",
  },
] as const;

function ErrorText({ id, children }: { id: string; children?: string }) {
  return children ? <p id={id} role="alert" className="mt-1.5 text-xs font-semibold text-red-700">{children}</p> : null;
}

function Input({ label, name, value, onChange, error, type = "text", required = false, placeholder = "" }: { label: string; name: string; value: string; onChange: (value: string) => void; error?: string; type?: string; required?: boolean; placeholder?: string }) {
  return <label className="block"><span className="mb-2 block text-sm font-bold text-slate-800">{label}{required ? " *" : ""}</span><input type={type} required={required} value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-950 outline-none focus:ring-4 ${error ? "border-red-400 focus:ring-red-100" : "border-slate-300 focus:border-teal-700 focus:ring-teal-100"}`} /><ErrorText id={`${name}-error`}>{error}</ErrorText></label>;
}

function Select({ label, name, value, onChange, error, options, required = false }: { label: string; name: string; value: string; onChange: (value: string) => void; error?: string; options: readonly (readonly [string, string])[]; required?: boolean }) {
  return <label className="block"><span className="mb-2 block text-sm font-bold text-slate-800">{label}{required ? " *" : ""}</span><select required={required} value={value} onChange={event => onChange(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-950 outline-none focus:ring-4 ${error ? "border-red-400 focus:ring-red-100" : "border-slate-300 focus:border-teal-700 focus:ring-teal-100"}`}><option value="">Choose one</option>{options.map(([optionValue, optionLabel]) => <option key={optionValue} value={optionValue}>{optionLabel}</option>)}</select><ErrorText id={`${name}-error`}>{error}</ErrorText></label>;
}

function PetitionForm({ onSigned }: { onSigned: () => void }) {
  const [form, setForm] = useState({ fullName: "", email: "", supporterType: "", country: "", stateProvince: "", consent: false, websiteConfirm: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<{ alreadySigned: boolean; count: number } | null>(null);
  const sign = trpc.dentalAccess.signPetition.useMutation({
    onSuccess: response => { setResult({ alreadySigned: response.alreadySigned, count: response.signatureCount }); onSigned(); },
    onError: error => setErrors({ form: error.message }),
  });
  const update = (key: keyof typeof form, value: string | boolean) => { setForm(current => ({ ...current, [key]: value })); if (errors[key]) setErrors(current => ({ ...current, [key]: "" })); };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Errors = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.supporterType) next.supporterType = "Choose the role that best fits you.";
    if (!form.consent) next.consent = "Please confirm that you want to add your name to this petition.";
    if (Object.keys(next).length) return setErrors(next);
    setErrors({});
    sign.mutate({ fullName: form.fullName, email: form.email, supporterType: form.supporterType as typeof supporterOptions[number][0], country: form.country || undefined, stateProvince: form.stateProvince || undefined, petitionConsent: true, websiteConfirm: form.websiteConfirm });
  };
  if (result) return <FormSuccessNotice title={result.alreadySigned ? "You are already counted" : "Thank you for adding your name"} message={result.alreadySigned ? "This email address has already signed this petition. The public supporter count has not changed." : `Your support has been recorded. Ability Village shows only the aggregate supporter count; your name and email are not public. ${result.count} supporter${result.count === 1 ? "" : "s"} have signed through this page.`} action={<button type="button" onClick={() => { setResult(null); setForm({ fullName: "", email: "", supporterType: "", country: "", stateProvince: "", consent: false, websiteConfirm: "" }); }} className="rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800">Return to the campaign</button>} />;
  return <form noValidate onSubmit={submit} className="relative space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><HoneypotField value={form.websiteConfirm} onChange={value => update("websiteConfirm", value)} /><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Add your name</p><h3 className="mt-1 font-serif text-2xl font-bold text-slate-950">Dental care should be accessible care</h3><p className="mt-2 text-sm leading-6 text-slate-600">We display only an aggregate number of supporters. Your name and email remain private.</p></div><div className="grid gap-4 sm:grid-cols-2"><Input label="Full name" name="petition-name" value={form.fullName} onChange={value => update("fullName", value)} error={errors.fullName} required placeholder="Your full name" /><Input label="Email address" name="petition-email" value={form.email} onChange={value => update("email", value)} error={errors.email} required type="email" placeholder="you@example.com" /><Select label="I am signing as" name="petition-supporter" value={form.supporterType} onChange={value => update("supporterType", value)} error={errors.supporterType} options={supporterOptions} required /><Input label="Country or region" name="petition-country" value={form.country} onChange={value => update("country", value)} placeholder="Optional" /><Input label="State, province, or territory" name="petition-state" value={form.stateProvince} onChange={value => update("stateProvince", value)} placeholder="Optional" /></div><label className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${errors.consent ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"}`}><input type="checkbox" checked={form.consent} onChange={event => update("consent", event.target.checked)} className="mt-1 h-4 w-4 accent-teal-700" /><span>I want to add my name in support of the Dental Access for Every Ability petition. I understand Ability Village will show only an aggregate supporter count publicly.</span></label><ErrorText id="petition-consent-error">{errors.consent}</ErrorText>{errors.form && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{errors.form}</p>}<button disabled={sign.isPending} type="submit" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-teal-800 disabled:opacity-60">{sign.isPending ? "Adding your name…" : <><Send className="h-4 w-4" />Sign the petition</>}</button></form>;
}

function StoryForm() {
  const draftKey = "ability-village-dental-access-story-draft";
  const [form, setForm] = useState({ firstName: "", email: "", supporterType: "", country: "", stateProvince: "", story: "", visibilityPreference: "private", contactPermission: false, consent: false, websiteConfirm: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => { try { const saved = localStorage.getItem(draftKey); if (saved) setForm(current => ({ ...current, ...JSON.parse(saved) })); } catch { /* Browser storage is optional. */ } }, []);
  useEffect(() => { try { localStorage.setItem(draftKey, JSON.stringify({ ...form, websiteConfirm: "", consent: false })); } catch { /* Browser storage is optional. */ } }, [form]);
  const submit = trpc.dentalAccess.submitStory.useMutation({ onSuccess: () => { setSubmitted(true); localStorage.removeItem(draftKey); }, onError: error => setErrors({ form: error.message }) });
  const update = (key: keyof typeof form, value: string | boolean) => { setForm(current => ({ ...current, [key]: value })); if (errors[key]) setErrors(current => ({ ...current, [key]: "" })); };
  const handleSubmit = (event: React.FormEvent) => { event.preventDefault(); const next: Errors = {}; if (!form.email.trim()) next.email = "Please enter your email address."; else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address."; if (!form.supporterType) next.supporterType = "Choose the role that best fits you."; if (form.story.trim().length < 30) next.story = "Please share at least a few sentences so the team can understand your experience."; if (!form.consent) next.consent = "Please acknowledge the privacy and review process."; if (Object.keys(next).length) return setErrors(next); setErrors({}); submit.mutate({ firstName: form.firstName || undefined, email: form.email, supporterType: form.supporterType as typeof storyRoleOptions[number][0], country: form.country || undefined, stateProvince: form.stateProvince || undefined, story: form.story, visibilityPreference: form.visibilityPreference as "private" | "anonymous" | "first_name_only" | "public", contactPermission: form.contactPermission, storyConsent: true, websiteConfirm: form.websiteConfirm }); };
  if (submitted) return <FormSuccessNotice title="Your story has been received privately" message="Thank you for sharing. No story is published automatically. The team will honor the visibility preference you selected and will contact you only if you gave permission." action={<button type="button" onClick={() => { setSubmitted(false); setForm({ firstName: "", email: "", supporterType: "", country: "", stateProvince: "", story: "", visibilityPreference: "private", contactPermission: false, consent: false, websiteConfirm: "" }); }} className="rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800">Share another story</button>} />;
  return <form noValidate onSubmit={handleSubmit} className="relative space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><HoneypotField value={form.websiteConfirm} onChange={value => update("websiteConfirm", value)} /><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Your story matters</p><h3 className="mt-1 font-serif text-2xl font-bold text-slate-950">Share what happened—and what helped</h3><p className="mt-2 text-sm leading-6 text-slate-600">Avoid names, medical-record details, or anything you do not want the team to hold. This form saves a private draft in this browser while you write.</p></div><div className="grid gap-4 sm:grid-cols-2"><Input label="First name" name="story-first-name" value={form.firstName} onChange={value => update("firstName", value)} placeholder="Optional" /><Input label="Email address" name="story-email" value={form.email} onChange={value => update("email", value)} error={errors.email} required type="email" placeholder="you@example.com" /><Select label="I am sharing as" name="story-supporter" value={form.supporterType} onChange={value => update("supporterType", value)} error={errors.supporterType} options={storyRoleOptions} required /><Input label="Country or region" name="story-country" value={form.country} onChange={value => update("country", value)} placeholder="Optional" /><Input label="State, province, or territory" name="story-state" value={form.stateProvince} onChange={value => update("stateProvince", value)} placeholder="Optional" /></div><label className="block"><span className="mb-2 block text-sm font-bold text-slate-800">Your experience *</span><textarea required value={form.story} onChange={event => update("story", event.target.value)} aria-invalid={Boolean(errors.story)} aria-describedby={errors.story ? "story-error" : undefined} rows={8} placeholder="You might describe the search, wait, travel, accommodation, communication, insurance, positive practice, or support that made a difference." className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm leading-6 text-slate-950 outline-none focus:ring-4 ${errors.story ? "border-red-400 focus:ring-red-100" : "border-slate-300 focus:border-teal-700 focus:ring-teal-100"}`} /></label><ErrorText id="story-error">{errors.story}</ErrorText><label className="block"><span className="mb-2 block text-sm font-bold text-slate-800">How may this story be used?</span><select value={form.visibilityPreference} onChange={event => update("visibilityPreference", event.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100"><option value="private">Private — contributes only to review and anonymous learning</option><option value="anonymous">Anonymous — may be considered without identifying information</option><option value="first_name_only">First name only — may be considered with only my first name</option><option value="public">Public — I give permission to consider my name and story for public sharing</option></select><p className="mt-2 text-xs leading-5 text-slate-600">This selection is permission, not automatic publication. Ability Village will review every submission separately.</p></label><label className="flex items-start gap-3 text-sm leading-6 text-slate-700"><input type="checkbox" checked={form.contactPermission} onChange={event => update("contactPermission", event.target.checked)} className="mt-1 h-4 w-4 accent-teal-700" /><span>I am willing to be contacted about this story.</span></label><label className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${errors.consent ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"}`}><input type="checkbox" checked={form.consent} onChange={event => update("consent", event.target.checked)} className="mt-1 h-4 w-4 accent-teal-700" /><span>I understand this submission is private, will not be published automatically, and will be handled according to the visibility preference I selected.</span></label><ErrorText id="story-consent-error">{errors.consent}</ErrorText>{errors.form && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{errors.form}</p>}<button disabled={submit.isPending} type="submit" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-teal-800 disabled:opacity-60">{submit.isPending ? "Sending…" : <><MessageSquareHeart className="h-4 w-4" />Share your dental story</>}</button></form>;
}

function ProfessionalForm() {
  const [form, setForm] = useState({ name: "", email: "", organization: "", professionalRole: "", country: "", stateProvince: "", barriers: "", supportNeeded: "", listingInterest: false, consent: false, websiteConfirm: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const submit = trpc.dentalAccess.submitProfessionalFeedback.useMutation({ onSuccess: () => setSubmitted(true), onError: error => setErrors({ form: error.message }) });
  const update = (key: keyof typeof form, value: string | boolean) => { setForm(current => ({ ...current, [key]: value })); if (errors[key]) setErrors(current => ({ ...current, [key]: "" })); };
  const handleSubmit = (event: React.FormEvent) => { event.preventDefault(); const next: Errors = {}; if (!form.name.trim()) next.name = "Please enter your name."; if (!form.email.trim()) next.email = "Please enter your email address."; else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address."; if (!form.professionalRole) next.professionalRole = "Choose the role that best fits your work."; if (form.barriers.trim().length < 20) next.barriers = "Please share enough detail for the team to understand the barrier."; if (!form.consent) next.consent = "Please acknowledge the private review process."; if (Object.keys(next).length) return setErrors(next); setErrors({}); submit.mutate({ name: form.name, email: form.email, organization: form.organization || undefined, professionalRole: form.professionalRole as typeof professionalRoleOptions[number][0], country: form.country || undefined, stateProvince: form.stateProvince || undefined, barriers: form.barriers, supportNeeded: form.supportNeeded || undefined, listingInterest: form.listingInterest, professionalConsent: true, websiteConfirm: form.websiteConfirm }); };
  if (submitted) return <FormSuccessNotice title="Your professional perspective has been received" message="Your response is private and does not create a public provider listing. If you asked about a listing, use the separate practice-listing pathway when you are ready." action={<button type="button" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", organization: "", professionalRole: "", country: "", stateProvince: "", barriers: "", supportNeeded: "", listingInterest: false, consent: false, websiteConfirm: "" }); }} className="rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800">Send another response</button>} />;
  return <form noValidate onSubmit={handleSubmit} className="relative space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><HoneypotField value={form.websiteConfirm} onChange={value => update("websiteConfirm", value)} /><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">Dental professionals—we need you</p><h3 className="mt-1 font-serif text-2xl font-bold text-slate-950">Tell us what would help you say “yes, we can help.”</h3><p className="mt-2 text-sm leading-6 text-slate-600">This is a private feedback form, not a public practice listing or certification.</p></div><div className="grid gap-4 sm:grid-cols-2"><Input label="Your name" name="professional-name" value={form.name} onChange={value => update("name", value)} error={errors.name} required /><Input label="Email address" name="professional-email" value={form.email} onChange={value => update("email", value)} error={errors.email} required type="email" /><Input label="Organization or practice" name="professional-organization" value={form.organization} onChange={value => update("organization", value)} placeholder="Optional" /><Select label="Role or setting" name="professional-role" value={form.professionalRole} onChange={value => update("professionalRole", value)} error={errors.professionalRole} options={professionalRoleOptions} required /><Input label="Country or region" name="professional-country" value={form.country} onChange={value => update("country", value)} placeholder="Optional" /><Input label="State, province, or territory" name="professional-state" value={form.stateProvince} onChange={value => update("stateProvince", value)} placeholder="Optional" /></div><label className="block"><span className="mb-2 block text-sm font-bold text-slate-800">What barriers make it harder to serve more patients? *</span><textarea required rows={6} value={form.barriers} onChange={event => update("barriers", event.target.value)} aria-invalid={Boolean(errors.barriers)} aria-describedby={errors.barriers ? "professional-barriers-error" : undefined} placeholder="For example: reimbursement, staffing, training, equipment, hospital access, sedation capacity, referral networks, or appointment-time constraints." className={`w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm leading-6 text-slate-950 outline-none focus:ring-4 ${errors.barriers ? "border-red-400 focus:ring-red-100" : "border-slate-300 focus:border-teal-700 focus:ring-teal-100"}`} /></label><ErrorText id="professional-barriers-error">{errors.barriers}</ErrorText><label className="block"><span className="mb-2 block text-sm font-bold text-slate-800">What support would help?</span><textarea rows={4} value={form.supportNeeded} onChange={event => update("supportNeeded", event.target.value)} placeholder="Optional" className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-6 text-slate-950 outline-none focus:border-teal-700 focus:ring-4 focus:ring-teal-100" /></label><label className="flex items-start gap-3 text-sm leading-6 text-slate-700"><input type="checkbox" checked={form.listingInterest} onChange={event => update("listingInterest", event.target.checked)} className="mt-1 h-4 w-4 accent-teal-700" /><span>I would like to learn about listing my practice in Ability Village’s directory.</span></label><label className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${errors.consent ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"}`}><input type="checkbox" checked={form.consent} onChange={event => update("consent", event.target.checked)} className="mt-1 h-4 w-4 accent-teal-700" /><span>I understand this response is private, is reviewed by Ability Village, and does not automatically create a listing or public endorsement.</span></label><ErrorText id="professional-consent-error">{errors.consent}</ErrorText>{errors.form && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">{errors.form}</p>}<button disabled={submit.isPending} type="submit" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-teal-800 disabled:opacity-60">{submit.isPending ? "Sending…" : <><Stethoscope className="h-4 w-4" />Share professional feedback</>}</button></form>;
}

type ShareActionType = "email" | "facebook" | "x" | "linkedin" | "copy_link" | "caption_copy" | "flyer_download";

const petitionCaptionTemplates = [
  {
    id: "email",
    label: "Email to family or community",
    text: "I am sharing Ability Village’s Dental Access for Every Ability petition. It calls for practical improvements that can help people with disabilities and special healthcare needs find respectful, accessible dental care. Please read and share if this matters to you:",
  },
  {
    id: "facebook",
    label: "Facebook",
    text: "Dental care should be accessible care. Please support the Dental Access for Every Ability petition for people with disabilities, families, caregivers, and dental teams working toward more inclusive care.",
  },
  {
    id: "x",
    label: "X",
    text: "No one should have to delay dental care because the right support is too hard to find. Support the Dental Access for Every Ability petition for inclusive special-needs dentistry.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    text: "Accessible dentistry takes training, time, staffing, referral networks, and practical support. I am sharing Ability Village’s Dental Access for Every Ability petition for people with disabilities and special healthcare needs.",
  },
  {
    id: "community",
    label: "Community newsletter or group",
    text: "Please consider sharing the Dental Access for Every Ability petition with your community. The campaign invites families, caregivers, dental professionals, educators, healthcare organizations, and advocates to support more inclusive dental care.",
  },
] as const;

function PetitionShareActions() {
  const [copied, setCopied] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState<string | null>(null);
  const recordedActions = useRef(new Set<ShareActionType>());
  const activity = trpc.dentalAccess.publicActivitySummary.useQuery();
  const recordActivity = trpc.dentalAccess.recordShareActivity.useMutation({
    onSuccess: () => void activity.refetch(),
  });
  const petitionUrl = "https://abilityvillage.com/petiton_for_dental_care";
  const flyerPreviewUrl = "/manus-storage/dental-access-petition-share-graphic_00303700.png";
  const flyerDownloadUrl = "/api/downloads/dental-access-petition-flyer";
  const shareText = "Support the Dental Access for Every Ability petition for inclusive special-needs dental care.";
  const encodedUrl = encodeURIComponent(petitionUrl);
  const encodedText = encodeURIComponent(shareText);
  const recordAction = (actionType: ShareActionType) => {
    if (recordedActions.current.has(actionType)) return;
    recordedActions.current.add(actionType);
    recordActivity.mutate({ actionType });
  };
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(petitionUrl);
      recordAction("copy_link");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };
  const copyCaption = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(`${text}\n\n${petitionUrl}`);
      recordAction("caption_copy");
      setCopiedCaption(id);
      window.setTimeout(() => setCopiedCaption(null), 2200);
    } catch {
      setCopiedCaption(null);
    }
  };
  const summary = activity.data ?? { shareActions: 0, flyerDownloads: 0, totalInteractions: 0 };

  return <section aria-labelledby="share-petition-heading" className="border-y border-slate-200 py-10">
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Help more people find this campaign</p>
      <h2 id="share-petition-heading" className="mt-2 font-serif text-3xl font-bold text-slate-950">Share the petition for special-needs dental care</h2>
      <p className="mt-3 text-sm leading-7 text-slate-700">Share the campaign with families, caregivers, dental teams, advocates, and community organizations. Each option opens a draft message or copies the petition link; it does not post anything automatically.</p>
    </div>
    <div className="mt-7 grid gap-7 lg:grid-cols-[1.1fr_.9fr]">
      <div>
        <div className="flex flex-wrap gap-3">
          <a onClick={() => recordAction("email")} href={`mailto:?subject=${encodeURIComponent("Support the Dental Access for Every Ability petition")}&body=${encodeURIComponent(`${shareText}\n\n${petitionUrl}`)}`} className="inline-flex items-center gap-2 rounded-xl border-2 border-teal-800 bg-white px-4 py-3 text-sm font-bold text-teal-900 hover:bg-teal-50"><Mail className="h-4 w-4" />Email</a>
          <a onClick={() => recordAction("facebook")} href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share the Dental Access petition on Facebook" className="inline-flex items-center gap-2 rounded-xl bg-[#1877f2] px-4 py-3 text-sm font-bold text-white hover:bg-[#166fe5]"><FaFacebookF className="h-4 w-4" aria-hidden="true" />Facebook</a>
          <a onClick={() => recordAction("x")} href={`https://x.com/intent/post?text=${encodedText}&url=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share the Dental Access petition on X" className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800"><FaXTwitter className="h-4 w-4" aria-hidden="true" />X</a>
          <a onClick={() => recordAction("linkedin")} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noreferrer" aria-label="Share the Dental Access petition on LinkedIn" className="inline-flex items-center gap-2 rounded-xl bg-[#0a66c2] px-4 py-3 text-sm font-bold text-white hover:bg-[#095cae]"><FaLinkedinIn className="h-4 w-4" aria-hidden="true" />LinkedIn</a>
          <button type="button" onClick={() => void copyLink()} className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-800 bg-white px-4 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100" aria-live="polite">{copied ? <Check className="h-4 w-4 text-teal-700" /> : <Link2 className="h-4 w-4" />}{copied ? "Link copied" : "Copy petition link"}</button>
        </div>
        <div className="mt-7 border-t border-slate-200 pt-6">
          <h3 className="text-lg font-bold text-slate-950">Ready-to-copy captions</h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">Choose a starting point, personalize it if helpful, and add the petition link. Captions describe the campaign without promising a specific service, funding outcome, or provider availability.</p>
          <div className="mt-4 grid gap-3">
            {petitionCaptionTemplates.map(caption => <article key={caption.id} className="border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3"><h4 className="text-sm font-bold text-slate-950">{caption.label}</h4><button type="button" onClick={() => void copyCaption(caption.id, caption.text)} className="shrink-0 rounded-lg border border-teal-700 bg-white px-3 py-2 text-xs font-bold text-teal-800 hover:bg-teal-50" aria-live="polite">{copiedCaption === caption.id ? "Copied" : "Copy caption"}</button></div>
              <p className="mt-3 text-sm leading-6 text-slate-700">{caption.text}</p>
            </article>)}
          </div>
        </div>
      </div>
      <aside className="border border-teal-200 bg-teal-50 p-5">
        <img src={flyerPreviewUrl} alt="Dental Access for Every Ability flyer inviting people to sign the petition for inclusive special-needs dental care" className="mx-auto h-60 w-60 max-w-full object-contain" />
        <h3 className="mt-5 text-xl font-bold text-slate-950">Download the campaign flyer</h3>
        <p className="mt-2 text-sm leading-6 text-slate-700">Save or print the approved campaign graphic for offline sharing with families, care teams, community groups, and local advocates.</p>
        <a href={flyerDownloadUrl} download="ability-village-dental-access-petition-flyer.pdf" onClick={() => recordAction("flyer_download")} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white hover:bg-teal-800"><Download className="h-4 w-4" />Download flyer (PDF)</a>
      </aside>
    </div>
    <section aria-labelledby="share-activity-heading" className="mt-8 border-l-4 border-amber-500 bg-amber-50 p-5">
      <div className="flex items-start gap-3"><BarChart3 className="mt-0.5 h-5 w-5 shrink-0 text-amber-900" /><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-900">Aggregate campaign activity</p><h3 id="share-activity-heading" className="mt-1 text-xl font-bold text-slate-950">Interaction signals from this page</h3><div aria-live="polite" className="mt-4 grid gap-3 sm:grid-cols-3"><div><p className="text-3xl font-bold text-slate-950">{summary.shareActions.toLocaleString()}</p><p className="text-xs font-semibold text-slate-700">Share or caption actions</p></div><div><p className="text-3xl font-bold text-slate-950">{summary.flyerDownloads.toLocaleString()}</p><p className="text-xs font-semibold text-slate-700">Flyer downloads</p></div><div><p className="text-3xl font-bold text-slate-950">{summary.totalInteractions.toLocaleString()}</p><p className="text-xs font-semibold text-slate-700">Total recorded actions</p></div></div><p className="mt-4 text-xs leading-5 text-slate-700">These counts reflect intentional buttons or downloads recorded on this page. They do not show names, contact information, message contents, whether a post was published, or external social-network reposts, impressions, or reach.</p></div></div>
    </section>
  </section>;
}

const PETITION_EMBED_URL = "https://abilityvillage.com/embed/dental-access-petition";
const PETITION_EMBED_CODE = `<iframe
  src="${PETITION_EMBED_URL}"
  title="Dental Access for Every Ability petition"
  width="100%"
  height="480"
  style="border: 0; max-width: 680px; width: 100%;"
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin"
></iframe>`;

function PetitionEmbedCode() {
  const [copied, setCopied] = useState(false);
  const copyEmbedCode = async () => {
    try {
      await navigator.clipboard.writeText(PETITION_EMBED_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return <section aria-labelledby="embed-petition-heading" className="border-y border-slate-200 py-10">
    <div className="grid gap-7 lg:grid-cols-[1fr_.9fr] lg:items-start">
      <div>
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-800"><Code2 className="h-4 w-4" aria-hidden="true" />Bring the campaign to your community</p>
        <h2 id="embed-petition-heading" className="mt-2 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Add the petition to your website</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-700">Copy this code into a webpage, newsletter resource page, or partner site. The compact card shows the current public supporter total and sends visitors to the official Ability Village petition to read and sign securely.</p>
        <p className="mt-3 text-sm leading-6 text-slate-700">The embed displays only public campaign information. It never collects names, email addresses, or signatures on another website.</p>
      </div>
      <aside className="rounded-2xl border border-teal-200 bg-teal-50 p-5">
        <h3 className="font-bold text-slate-950">How it works</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700"><li>Copy the complete iframe below.</li><li>Paste it into the HTML or embed block on your website.</li><li>Visitors select <strong>Read &amp; sign the petition</strong> to open the official petition in a new tab.</li></ol>
        <a href={PETITION_EMBED_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline underline-offset-4 hover:text-teal-950">Preview the embed <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
      </aside>
    </div>
    <div className="mt-7 overflow-hidden rounded-2xl border border-slate-300 bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 px-4 py-3"><p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-200">Website embed code</p><button type="button" onClick={() => void copyEmbedCode()} className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-amber-400 px-3 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-live="polite">{copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}{copied ? "Embed code copied" : "Copy embed code"}</button></div>
      <pre className="max-h-72 overflow-auto p-4 text-left text-xs leading-6 text-teal-100"><code>{PETITION_EMBED_CODE}</code></pre>
    </div>
    <p className="mt-3 text-xs leading-5 text-slate-600">The card is responsive up to 680 pixels wide. Keep the recommended 480-pixel height so it has room to reflow on phone screens.</p>
  </section>;
}

export default function DentalAccessPetition() {
  const summary = trpc.dentalAccess.publicSummary.useQuery();
  const supporterCount = summary.data?.signatureCount ?? 0;
  const campaignRequests = useMemo(() => [
    ["Better workforce data", "Identify shortages in accessible care, wait times, geographic gaps, hospital dentistry access, sedation capacity, Medicaid participation, and rural access."],
    ["Meaningful disability education", "Support preparation in communication, sensory accommodations, physical access, trauma-informed care, pain and distress recognition, caregiver collaboration, and meaningful clinical experience."],
    ["Fairer support for the care that takes time", "Recognize that accommodation, communication support, preparation, staff time, and gradual introductions may require more resources."],
    ["More capacity where it is needed", "Strengthen the dental workforce, community and university clinics, rural and mobile programs, hospital dentistry, and medically appropriate sedation access."],
  ], []);
  return <><SEO title="Dental Access for Every Ability Petition — Special-Needs Dental Care" description="Sign the Dental Access for Every Ability petition to support inclusive special-needs dentistry, share a private experience, find dental care, or add a professional perspective." keywords="special needs dentistry petition, inclusive dental care, disability dental access, accessible dentist, dental care for people with disabilities, caregiver dental support" image={PETITION_SOCIAL_SHARE_IMAGE} imageAlt={PETITION_SOCIAL_SHARE_IMAGE_ALT} imageWidth={1254} imageHeight={1254} url="/petiton_for_dental_care" breadcrumbs={[{ name: "Dentistry", url: "/dentistry" }, { name: "Dental Access for Every Ability", url: "/petiton_for_dental_care" }]} />
    <PageLayout section="community" title="Dental Access for Every Ability™" subtitle="No one should suffer in pain because the right dentist is too hard to find." heroImage="/manus-storage/section-dentistry_f5baa58d.jpg" heroColor="oklch(0.48 0.12 192)" badge="Find care · Share your story · Help change the system" breadcrumb={[{ label: "Dentistry", href: "/dentistry" }, { label: "Dental Access for Every Ability", href: "/petiton_for_dental_care" }]}>
      <main className="py-12 sm:py-16"><div className="container space-y-14 sm:space-y-20">
        <section className="grid gap-7 border-y-4 border-teal-800 py-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">An Ability Village initiative</p><h2 className="mt-2 font-serif text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">A clearer path to dental care for every ability.</h2><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">Individuals with disabilities, families, caregivers, dental professionals, educators, healthcare organizations, policymakers, and advocates can help identify where access is failing—and build practical solutions that work.</p><div className="mt-7 flex flex-wrap gap-3"><a href="#sign" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"><ClipboardCheck className="h-4 w-4" />Sign the petition</a><a href="#story" className="inline-flex items-center gap-2 rounded-xl border-2 border-teal-800 bg-white px-5 py-3 text-sm font-bold text-teal-900 hover:bg-teal-50"><MessageSquareHeart className="h-4 w-4" />Share your story</a></div></div><aside className="border-l-4 border-amber-500 bg-amber-50 p-6"><p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-900">Public supporter count</p><p aria-live="polite" className="mt-2 text-5xl font-bold text-slate-950">{summary.isLoading ? "—" : supporterCount.toLocaleString()}</p><p className="mt-2 text-sm leading-6 text-slate-700">Supporter{supporterCount === 1 ? "" : "s"} through this Ability Village petition. Names and email addresses are not shown publicly.</p><Link href="/directory?type=Professional&category=Inclusive%20Dentistry" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline underline-offset-4"><Search className="h-4 w-4" />Find dental care now</Link></aside></section>

        <section aria-labelledby="action-heading"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Four ways to take action</p><h2 id="action-heading" className="mt-2 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Find care. Share your story. Help change the system.</h2><div className="mt-7 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">{[[ClipboardCheck, "Sign the petition", "Add your name in support of better dental access.", "#sign"], [MessageSquareHeart, "Share your dental story", "Tell us what made care hard—or what finally helped.", "#story"], [MapPin, "Find dental care", "Search published inclusive-dentistry resources and verify fit directly.", "/directory?type=Professional&category=Inclusive%20Dentistry"], [Stethoscope, "Get your practice listed", "Help families find your practice through the separate review-first listing path.", "/list-your-practice"]].map(([Icon, title, detail, href]) => typeof Icon === "function" ? <a key={title as string} href={href as string} className="group bg-white p-6 hover:bg-teal-50"><Icon className="h-6 w-6 text-teal-800" /><h3 className="mt-5 text-lg font-bold text-slate-950">{title as string}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{detail as string}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-800">Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></a> : null)}</div></section>

        <section className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]" aria-labelledby="problem-heading"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">The problem</p><h2 id="problem-heading" className="mt-2 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">Finding a dentist should not become a full-time job.</h2><p className="mt-4 text-base leading-7 text-slate-700">Some people need sensory accommodations, accessible treatment rooms, communication support, caregiver participation, more time, gradual introductions, medical coordination, or a discussion of sedation or hospital-based care. When an office cannot meet a need, the search can become longer and more stressful.</p><div className="mt-6 border-l-4 border-amber-500 bg-amber-50 p-5"><div className="flex gap-3"><AlertTriangle className="h-5 w-5 shrink-0 text-amber-800" /><p className="text-sm leading-6 text-slate-800">Dental pain, swelling, or a possible infection can need prompt professional assessment. This campaign does not provide urgent dental or medical care. For an emergency, call local emergency services or seek urgent professional help.</p></div></div></div><div className="grid gap-3 sm:grid-cols-2">{["Sensory or communication accommodations", "Wheelchair-accessible treatment settings", "A lower-pressure introduction or additional time", "A practice prepared for complex health needs", "Insurance or Medicaid navigation questions", "A discussion of sedation or hospital-based dentistry when clinically appropriate"].map(item => <div key={item} className="flex gap-3 border-b border-slate-200 py-4 text-sm leading-6 text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />{item}</div>)}</div></section>

        <section aria-labelledby="evidence-heading" className="border-y border-slate-200 py-10 sm:py-12">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Why this petition matters</p>
            <h2 id="evidence-heading" className="mt-2 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">The dental-access gap is documented—and solvable.</h2>
            <p className="mt-4 text-base leading-7 text-slate-700">People’s experiences are not statistics, but credible surveys help show why practical accommodations, provider preparation, and coordinated transitions matter. The findings below are presented with their original population and context rather than as universal rates.</p>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {accessEvidence.map(({ value, title, detail, source }) => <article key={title} className="rounded-2xl border border-slate-300 bg-white p-6 shadow-sm">
              <p className="font-serif text-4xl font-bold text-teal-800">{value}</p>
              <h3 className="mt-3 text-lg font-bold leading-6 text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">{detail} <a href="#evidence-sources" className="font-bold text-teal-800 underline underline-offset-2" aria-label={`Read source ${source} in the evidence references`}>[{source}]</a></p>
            </article>)}
          </div>
          <aside className="mt-5 rounded-2xl border-l-4 border-amber-500 bg-amber-50 p-5">
            <h3 className="text-base font-bold text-slate-950">Children and adults can face different access barriers.</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">The American Academy of Pediatric Dentistry notes that transitioning a young person with special health care needs to an adult dental home at the age of majority can be challenging. The policy identifies a lack of trained providers as one reason adult oral-health care is often difficult to access, and calls for coordinated transition planning and appropriate care arrangements. <a href="#evidence-sources" className="font-bold text-teal-800 underline underline-offset-2" aria-label="Read source 3 in the evidence references">[3]</a></p>
          </aside>
          <div id="evidence-sources" className="mt-7 scroll-mt-28 border-t border-slate-200 pt-6">
            <h3 className="text-lg font-bold text-slate-950">Evidence references</h3>
            <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-700">{accessEvidenceSources.map(({ id, label, href }) => <li key={id} className="flex gap-2"><span className="font-bold text-slate-950">[{id}]</span><a href={href} target="_blank" rel="noreferrer" className="text-teal-800 underline underline-offset-2 hover:text-teal-950">{label}</a></li>)}</ol>
          </div>
        </section>

        <section aria-labelledby="petition-heading"><div className="max-w-4xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Our national petition</p><h2 id="petition-heading" className="mt-2 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">We are asking leaders to treat accessible dental care as a healthcare-access issue.</h2><p className="mt-4 text-base leading-7 text-slate-700">The petition calls on policymakers, Medicaid agencies, insurers, dental associations, schools, hospital systems, community organizations, and local leaders to work together on practical access barriers. It is an invitation to improve systems, not a promise that any particular provider, service, funding source, or wait time will be available.</p></div><div className="mt-8 grid border-y border-slate-200 md:grid-cols-2">{campaignRequests.map(([title, detail], index) => <article key={title} className={`p-6 ${index < 2 ? "border-b md:border-b-0" : ""} ${index % 2 === 0 ? "md:border-r" : ""} border-slate-200`}><p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800">0{index + 1}</p><h3 className="mt-2 text-xl font-bold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{detail}</p></article>)}</div></section>

        <section id="sign" className="scroll-mt-28 grid gap-8 bg-slate-100 p-5 sm:p-8 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Sign the petition</p><h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">A person’s disability or communication method should never determine whether their pain is taken seriously.</h2><p className="mt-4 text-sm leading-7 text-slate-700">We believe families should not have to call dozens of offices, wait until a preventable problem becomes an emergency, or navigate this search alone. Dental professionals should have the training, staffing, reimbursement, referral networks, and support that help them serve people well.</p></div><PetitionForm onSigned={() => void summary.refetch()} /></section>

        <PetitionShareActions />

        <PetitionEmbedCode />

        <section id="story" className="scroll-mt-28 grid gap-8 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">The Dental Access Story Project</p><h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">Numbers show a gap. Stories show what the gap means.</h2><p className="mt-4 text-sm leading-7 text-slate-700">Share the search, travel, wait, accommodation, insurance, communication, or care experience that matters to you. Good experiences are welcome too: a practice that listened and adapted can teach others what accessible dental care can look like.</p><div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50 p-5"><h3 className="font-bold text-slate-950">Your privacy—your choice</h3><p className="mt-2 text-sm leading-6 text-slate-700">Choose private, anonymous, first-name-only, or public permission. Every story is held for separate review and is never published automatically.</p></div></div><StoryForm /></section>

        <section className="grid gap-8 border-y border-slate-200 py-12 lg:grid-cols-[1.05fr_.95fr]"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Find dental care</p><h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">Search first. Then verify directly.</h2><p className="mt-4 text-sm leading-7 text-slate-700">Ability Village can help people locate published professionals, clinics, organizations, specialists, and support resources. Services, availability, accessibility, insurance participation, and individual fit can change, so contact each office directly before making decisions.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/directory?type=Professional&category=Inclusive%20Dentistry" className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"><MapPin className="h-4 w-4" />Search the dental directory</Link><Link href="/dentistry" className="inline-flex items-center gap-2 rounded-xl border-2 border-teal-800 bg-white px-5 py-3 text-sm font-bold text-teal-900 hover:bg-teal-50"><HeartHandshake className="h-4 w-4" />Open the Dentistry Resource Hub</Link></div></div><div className="border-l-4 border-slate-900 bg-slate-50 p-6"><h3 className="text-lg font-bold text-slate-950">Questions to confirm before booking</h3><ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">{["Which supports can the office currently provide?", "Is the setting accessible for this patient’s needs?", "What does the practice currently accept for insurance or Medicaid?", "How does the office handle a need for additional time, breaks, sensory support, or referral?", "What is the current pathway if sedation or hospital-based care needs discussion?"].map(item => <li key={item} className="flex gap-2"><ArrowRight className="mt-1 h-4 w-4 shrink-0 text-teal-700" />{item}</li>)}</ul></div></section>

        <section id="professionals" className="scroll-mt-28 grid gap-8 bg-teal-50 p-5 sm:p-8 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Dental professionals—we need you</p><h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">This campaign is about building capacity, not blaming providers.</h2><p className="mt-4 text-sm leading-7 text-slate-700">Tell us what makes it harder to accept more patients with disabilities or special healthcare needs—and what would help. If you are ready to describe your services for families, use the separate practice-listing application.</p><Link href="/list-your-practice" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-800 underline underline-offset-4"><Building2 className="h-4 w-4" />Get your practice listed</Link></div><ProfessionalForm /></section>

        <section className="border-l-4 border-teal-700 bg-slate-950 p-7 text-white"><p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-200">Join the movement</p><h2 className="mt-2 font-serif text-3xl font-bold">Dental Access for Every Ability™</h2><p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">Together, we can identify gaps, recognize professionals doing it right, and build a dental-care system where people of every ability have somewhere to turn when they need help.</p><div className="mt-6 flex flex-wrap gap-3"><a href="#sign" className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300">Sign</a><a href="#story" className="rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Share</a><Link href="/directory?type=Professional&category=Inclusive%20Dentistry" className="rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Search</Link><Link href="/list-your-practice" className="rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">List your practice</Link></div></section>
      </div></main>
    </PageLayout></>;
}
