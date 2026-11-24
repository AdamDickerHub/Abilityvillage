import { useEffect, useId, useMemo, useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, ClipboardCheck, ExternalLink, Loader2, ShieldCheck, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import HoneypotField from "@/components/forms/HoneypotField";
import FormSuccessNotice from "@/components/forms/FormSuccessNotice";
import { trpc } from "@/lib/trpc";
import {
  VETERANS_ACCESSIBILITY_FEATURES,
  VETERANS_AUDIENCES,
  VETERANS_COST_OPTIONS,
  VETERANS_DELIVERY_MODES,
  VETERANS_ELIGIBILITY_OPTIONS,
  VETERANS_EMERGENCY_SUPPORTS,
  VETERANS_BENEFIT_CATEGORIES,
  VETERANS_MILITARY_CONNECTIONS,
  VETERANS_MILITARY_BRANCHES,
  VETERANS_ORGANIZATION_TYPES,
  VETERANS_REFERRAL_OPTIONS,
  VETERANS_SERVICE_ERAS,
  VETERANS_SERVICE_AREAS,
  VETERANS_SERVICE_TYPES,
} from "@shared/veteransDirectory";

const DRAFT_KEY = "abilityvillage_veterans_directory_draft_v1";

type FormState = {
  organizationName: string; website: string; contactName: string; contactEmail: string; phone: string; socialLinks: string;
  organizationType: string; militaryConnections: string[]; militaryConnectionDetails: string; publicMilitaryConnection: boolean;
  militaryBranches: string[]; serviceEras: string[]; benefitCategories: string[];
  audiences: string[]; services: string[]; serviceAreas: string[]; deliveryModes: string[]; areasServed: string;
  costOptions: string[]; eligibilityOptions: string[]; eligibilityDetails: string; referralMethods: string[]; applicationUrl: string;
  supportGroupModes: string[]; supportGroupAudience: string; supportGroupFrequency: string; supportGroupRegistration: string; supportGroupCost: string; supportGroupUrl: string;
  emergencySupports: string[]; accessibilityFeatures: string[]; accessibilityDetails: string;
  description: string; problemSolved: string; bestReferral: string; reachOutStage: string;
  accuracyConfirmed: boolean; listingPermission: boolean; noEndorsementAcknowledged: boolean; updateAgreement: boolean;
};

const EMPTY_FORM: FormState = {
  organizationName: "", website: "", contactName: "", contactEmail: "", phone: "", socialLinks: "", organizationType: "",
  militaryConnections: [], militaryConnectionDetails: "", publicMilitaryConnection: false, audiences: [], services: [], serviceAreas: [], deliveryModes: [], areasServed: "",
  militaryBranches: [], serviceEras: [], benefitCategories: [],
  costOptions: [], eligibilityOptions: [], eligibilityDetails: "", referralMethods: [], applicationUrl: "", supportGroupModes: [], supportGroupAudience: "", supportGroupFrequency: "", supportGroupRegistration: "", supportGroupCost: "", supportGroupUrl: "",
  emergencySupports: [], accessibilityFeatures: [], accessibilityDetails: "", description: "", problemSolved: "", bestReferral: "", reachOutStage: "",
  accuracyConfirmed: false, listingPermission: false, noEndorsementAcknowledged: false, updateAgreement: false,
};

function restoreDraft(): FormState {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return EMPTY_FORM;
    const parsed = JSON.parse(raw) as Partial<FormState>;
    return { ...EMPTY_FORM, ...parsed };
  } catch {
    return EMPTY_FORM;
  }
}

function Field({ label, name, required, hint, error, children }: { label: string; name: string; required?: boolean; hint?: string; error?: string; children: React.ReactNode }) {
  return <div>
    <label htmlFor={name} className="block text-sm font-bold text-slate-800">{label}{required && <span className="ml-1 text-red-700">*</span>}</label>
    {hint && <p className="mt-1 text-xs leading-5 text-slate-500">{hint}</p>}
    <div className="mt-2">{children}</div>
    {error && <p className="mt-1 text-xs font-semibold text-red-700">{error}</p>}
  </div>;
}

function CheckGroup({ label, name, hint, options, values, onChange, error, required = false }: { label: string; name: string; hint?: string; options: readonly string[]; values: string[]; onChange: (next: string[]) => void; error?: string; required?: boolean }) {
  const groupId = useId();
  const toggle = (value: string) => onChange(values.includes(value) ? values.filter(item => item !== value) : [...values, value]);
  return <fieldset className={`rounded-xl border p-4 ${error ? "border-red-300 bg-red-50/40" : "border-slate-200 bg-slate-50/60"}`}>
    <legend className="px-1 text-sm font-bold text-slate-800">{label}{required && <span className="ml-1 text-red-700">*</span>}</legend>
    {hint && <p className="mt-1 px-1 text-xs leading-5 text-slate-500">{hint}</p>}
    <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
      {options.map((option, index) => <label key={option} htmlFor={`${groupId}-${name}-${index}`} className="flex min-h-10 cursor-pointer items-start gap-2 rounded-lg bg-white px-3 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-slate-200 transition-colors hover:bg-teal-50">
        <input id={`${groupId}-${name}-${index}`} type="checkbox" checked={values.includes(option)} onChange={() => toggle(option)} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600" />
        <span>{option}</span>
      </label>)}
    </div>
    {error && <p className="mt-3 text-xs font-semibold text-red-700">{error}</p>}
  </fieldset>;
}

export default function VeteransDirectorySubmission() {
  const formId = useId();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempted, setAttempted] = useState(false);
  const [websiteConfirm, setWebsiteConfirm] = useState("");
  const [draftRestored, setDraftRestored] = useState(false);
  const submit = trpc.veteransDirectory.submit.useMutation();

  useEffect(() => {
    const restored = restoreDraft();
    setForm(restored);
    setDraftRestored(Object.keys(restored).some(key => key !== "socialLinks" && Boolean(restored[key as keyof FormState])));
  }, []);

  useEffect(() => {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(form)); } catch { /* browser storage unavailable */ }
  }, [form]);

  const inputClass = (name: string) => `w-full rounded-xl border bg-white px-3 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-teal-700 focus:ring-4 focus:ring-teal-100 ${errors[name] ? "border-red-400" : "border-slate-300"}`;
  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm(previous => ({ ...previous, [key]: value }));
    if (errors[key]) setErrors(previous => { const next = { ...previous }; delete next[key]; return next; });
  };
  const clearDraft = () => { setForm(EMPTY_FORM); setErrors({}); setAttempted(false); setDraftRestored(false); localStorage.removeItem(DRAFT_KEY); };

  const validate = () => {
    const next: Record<string, string> = {};
    if (form.organizationName.trim().length < 2) next.organizationName = "Enter the organization or business name.";
    if (!form.website.trim()) next.website = "Enter the organization’s official website.";
    if (form.website && !/^https:\/\//i.test(form.website)) next.website = "Use a secure website beginning with https://.";
    if (form.contactName.trim().length < 2) next.contactName = "Enter a main contact person.";
    if (!/^\S+@\S+\.\S+$/.test(form.contactEmail)) next.contactEmail = "Enter a valid contact email.";
    if (!form.organizationType) next.organizationType = "Choose the organization type.";
    if (!form.audiences.length) next.audiences = "Choose at least one group served.";
    if (!form.services.length) next.services = "Choose at least one service type.";
    if (!form.serviceAreas.length) next.serviceAreas = "Choose at least one service area.";
    if (!form.deliveryModes.length) next.deliveryModes = "Choose at least one delivery mode.";
    if (!form.referralMethods.length) next.referralMethods = "Choose at least one way people can get help.";
    if (form.description.trim().length < 40) next.description = "Share at least a short description (40 characters or more).";
    if (form.problemSolved.trim().length < 10) next.problemSolved = "Describe the problem this organization solves.";
    if (form.bestReferral.trim().length < 10) next.bestReferral = "Tell us who benefits most from a referral.";
    if (form.reachOutStage.trim().length < 10) next.reachOutStage = "Tell us when someone should reach out.";
    if (!form.accuracyConfirmed) next.accuracyConfirmed = "Confirm that the information is accurate.";
    if (!form.listingPermission) next.listingPermission = "Permission is required before any listing can be considered.";
    if (!form.noEndorsementAcknowledged) next.noEndorsementAcknowledged = "Confirm the non-endorsement statement.";
    if (!form.updateAgreement) next.updateAgreement = "Agree to notify us about material changes.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setAttempted(true);
    if (!validate()) return;
    try {
      const { accuracyConfirmed: _accuracyConfirmed, listingPermission: _listingPermission, noEndorsementAcknowledged: _noEndorsementAcknowledged, updateAgreement: _updateAgreement, ...details } = form;
      const result = await submit.mutateAsync({
        ...details,
        socialLinks: form.socialLinks.split(/[\n,]/).map(value => value.trim()).filter(Boolean),
        accuracyConfirmed: true,
        listingPermission: true,
        noEndorsementAcknowledged: true,
        updateAgreement: true,
        websiteConfirm,
      });
      if (result.success) {
        localStorage.removeItem(DRAFT_KEY);
        setDraftRestored(false);
      }
    } catch { /* mutation error is rendered below */ }
  };

  const savedSummary = useMemo(() => draftRestored ? "A private draft was restored from this device." : "Your progress is saved only in this browser until you submit or clear it.", [draftRestored]);

  if (submit.isSuccess) return <div className="min-h-screen bg-slate-50"><SEO title="Veterans Directory Submission Received | Ability Village" noindex /><Header /><main className="container max-w-3xl py-32"><FormSuccessNotice title="Your Veterans Resource Directory submission is ready for review" message="Thank you for strengthening the Veterans Resource Network. A team member will review the information before any public listing or supporter badge is made available. Inclusion is not automatic and does not imply endorsement." action={<div className="flex flex-wrap justify-center gap-3"><Link href="/veterans" className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800">Return to Veterans Resource Hub</Link><button type="button" onClick={() => submit.reset()} className="rounded-xl border border-teal-300 bg-white px-5 py-3 text-sm font-bold text-teal-800 hover:bg-teal-50">Submit another resource</button></div>} /></main><Footer /></div>;

  return <div className="min-h-screen bg-slate-50"><SEO title="Submit a Veterans Resource | Ability Village" description="Submit a resource for review for the Ability Village Veterans Resource Directory." url="/veterans/directory/submit" /><Header /><main className="pb-20 pt-28"><section className="bg-slate-950 py-12 text-white"><div className="container max-w-5xl"><p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-200">Veterans Resource Network</p><h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">Submit a Veterans Resource</h1><p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">Help Veterans, service members, and families discover support that fits their situation. This detailed form lets Ability Village review services, access, eligibility, and referral details before considering a directory listing.</p><div className="mt-6 flex flex-wrap gap-3"><Link href="/veterans" className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-950 hover:bg-slate-100">Explore the Veterans Resource Hub</Link><a href="#submission-form" className="rounded-xl border border-white/40 px-4 py-3 text-sm font-bold text-white hover:bg-white/10">Start the form</a></div></div></section>
    <div className="container max-w-5xl py-10"><div className="mb-8 grid gap-4 md:grid-cols-3"><Info title="Review-first" text="Every submission stays private until an Ability Village administrator reviews it." /><Info title="Not an endorsement" text="Inclusion and badge eligibility never guarantee, certify, or endorse a service." /><Info title="Built for real referrals" text="Describe who you serve, eligibility, access, location, and the best time to connect." /></div>
      <form id="submission-form" onSubmit={handleSubmit} className="space-y-7"><HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
        <section className="rounded-2xl border border-teal-100 bg-teal-50 p-4 text-sm text-teal-950" role="status"><div className="flex flex-wrap items-center justify-between gap-3"><p><strong>Device-saved draft:</strong> {savedSummary}</p><button type="button" onClick={clearDraft} className="inline-flex items-center gap-1 font-bold underline underline-offset-2 hover:text-teal-700"><X className="h-4 w-4" />Clear this device draft</button></div></section>
        <FormSection number="1" title="Organization information" description="Tell Veterans and families how to reach the organization and what kind of resource it is."><div className="grid gap-5 md:grid-cols-2"><Field label="Organization or business name" name={`${formId}-organizationName`} required error={errors.organizationName}><input id={`${formId}-organizationName`} value={form.organizationName} onChange={event => update("organizationName", event.target.value)} className={inputClass("organizationName")} autoComplete="organization" /></Field><Field label="Official website" name={`${formId}-website`} required hint="Use the public website Veterans should visit." error={errors.website}><input id={`${formId}-website`} type="url" placeholder="https://example.org" value={form.website} onChange={event => update("website", event.target.value)} className={inputClass("website")} /></Field><Field label="Main contact person" name={`${formId}-contactName`} required error={errors.contactName}><input id={`${formId}-contactName`} value={form.contactName} onChange={event => update("contactName", event.target.value)} className={inputClass("contactName")} autoComplete="name" /></Field><Field label="Contact email" name={`${formId}-contactEmail`} required error={errors.contactEmail}><input id={`${formId}-contactEmail`} type="email" value={form.contactEmail} onChange={event => update("contactEmail", event.target.value)} className={inputClass("contactEmail")} autoComplete="email" /></Field><Field label="Phone number" name={`${formId}-phone`}><input id={`${formId}-phone`} type="tel" value={form.phone} onChange={event => update("phone", event.target.value)} className={inputClass("phone")} autoComplete="tel" /></Field><Field label="Organization type" name={`${formId}-organizationType`} required error={errors.organizationType}><select id={`${formId}-organizationType`} value={form.organizationType} onChange={event => update("organizationType", event.target.value)} className={inputClass("organizationType")}><option value="">Choose one</option>{VETERANS_ORGANIZATION_TYPES.map(option => <option key={option} value={option}>{option}</option>)}</select></Field><div className="md:col-span-2"><Field label="Social media or additional public links" name={`${formId}-socialLinks`} hint="Optional. Separate links with commas or new lines."><textarea id={`${formId}-socialLinks`} rows={2} value={form.socialLinks} onChange={event => update("socialLinks", event.target.value)} className={inputClass("socialLinks")} /></Field></div></div></FormSection>
        <FormSection number="2" title="Military connection and ownership" description="This is optional, transparent directory information—not a qualification or endorsement."><CheckGroup label="Military connection" name="militaryConnections" options={VETERANS_MILITARY_CONNECTIONS} values={form.militaryConnections} onChange={value => update("militaryConnections", value)} /><div className="mt-5 grid gap-5 md:grid-cols-2"><Field label="Branch of service or connection details" name={`${formId}-militaryConnectionDetails`} hint="Optional."><input id={`${formId}-militaryConnectionDetails`} value={form.militaryConnectionDetails} onChange={event => update("militaryConnectionDetails", event.target.value)} className={inputClass("militaryConnectionDetails")} /></Field><label htmlFor={`${formId}-publicMilitaryConnection`} className="mt-7 flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700"><input id={`${formId}-publicMilitaryConnection`} type="checkbox" checked={form.publicMilitaryConnection} onChange={event => update("publicMilitaryConnection", event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600" />You may publicly identify this connection in a future listing.</label></div><div className="mt-5 space-y-5"><CheckGroup label="Branches served or represented" name="militaryBranches" hint="Optional. These selections can become public Veterans directory filters only after administrator review and listing conversion." options={VETERANS_MILITARY_BRANCHES} values={form.militaryBranches} onChange={value => update("militaryBranches", value)} /><CheckGroup label="Service era or conflict" name="serviceEras" hint="Optional. Select the eras this resource is prepared to support." options={VETERANS_SERVICE_ERAS} values={form.serviceEras} onChange={value => update("serviceEras", value)} /><CheckGroup label="Benefits or navigation categories" name="benefitCategories" hint="Optional. Select only benefits or navigation areas the organization actually supports." options={VETERANS_BENEFIT_CATEGORIES} values={form.benefitCategories} onChange={value => update("benefitCategories", value)} /></div></FormSection>
        <FormSection number="3" title="Who you serve and what you provide" description="Select all groups and services that are actually available through this organization."><div className="space-y-5"><CheckGroup label="Who do you serve?" name="audiences" required options={VETERANS_AUDIENCES} values={form.audiences} onChange={value => update("audiences", value)} error={errors.audiences} /><CheckGroup label="Veteran-focused services" name="services" required options={VETERANS_SERVICE_TYPES} values={form.services} onChange={value => update("services", value)} error={errors.services} /></div></FormSection>
        <FormSection number="4" title="Where and how services are available" description="Location affects how resources appear in discovery; it never prevents a qualified resource from applying."><div className="space-y-5"><CheckGroup label="Service area" name="serviceAreas" required options={VETERANS_SERVICE_AREAS} values={form.serviceAreas} onChange={value => update("serviceAreas", value)} error={errors.serviceAreas} /><CheckGroup label="Delivery mode" name="deliveryModes" required options={VETERANS_DELIVERY_MODES} values={form.deliveryModes} onChange={value => update("deliveryModes", value)} error={errors.deliveryModes} /><Field label="States, counties, communities, or geographic areas served" name={`${formId}-areasServed`} hint="Optional—be as specific as useful for Veterans and families."><textarea id={`${formId}-areasServed`} rows={2} value={form.areasServed} onChange={event => update("areasServed", event.target.value)} className={inputClass("areasServed")} /></Field></div></FormSection>
        <FormSection number="5" title="Cost, eligibility, and getting help" description="Clear entry requirements help people know whether the resource may fit before they reach out."><div className="space-y-5"><CheckGroup label="Cost and payment" name="costOptions" options={VETERANS_COST_OPTIONS} values={form.costOptions} onChange={value => update("costOptions", value)} /><CheckGroup label="Eligibility" name="eligibilityOptions" options={VETERANS_ELIGIBILITY_OPTIONS} values={form.eligibilityOptions} onChange={value => update("eligibilityOptions", value)} /><Field label="Eligibility details" name={`${formId}-eligibilityDetails`} hint="Optional—describe any specific requirements or exceptions."><textarea id={`${formId}-eligibilityDetails`} rows={2} value={form.eligibilityDetails} onChange={event => update("eligibilityDetails", event.target.value)} className={inputClass("eligibilityDetails")} /></Field><CheckGroup label="How can someone get help?" name="referralMethods" required options={VETERANS_REFERRAL_OPTIONS} values={form.referralMethods} onChange={value => update("referralMethods", value)} error={errors.referralMethods} /><Field label="Direct application, registration, or referral link" name={`${formId}-applicationUrl`}><input id={`${formId}-applicationUrl`} type="url" placeholder="https://example.org/apply" value={form.applicationUrl} onChange={event => update("applicationUrl", event.target.value)} className={inputClass("applicationUrl")} /></Field></div></FormSection>
        <FormSection number="6" title="Support groups, urgent help, and accessibility" description="Use these details to help people find a practical next door before a problem becomes a crisis."><div className="space-y-5"><CheckGroup label="Support group format" name="supportGroupModes" hint="Leave unselected if this organization does not offer support groups." options={VETERANS_DELIVERY_MODES} values={form.supportGroupModes} onChange={value => update("supportGroupModes", value)} /><div className="grid gap-5 md:grid-cols-2"><Field label="Who can attend a support group?" name={`${formId}-supportGroupAudience`}><input id={`${formId}-supportGroupAudience`} value={form.supportGroupAudience} onChange={event => update("supportGroupAudience", event.target.value)} className={inputClass("supportGroupAudience")} /></Field><Field label="How often does it meet?" name={`${formId}-supportGroupFrequency`}><input id={`${formId}-supportGroupFrequency`} value={form.supportGroupFrequency} onChange={event => update("supportGroupFrequency", event.target.value)} className={inputClass("supportGroupFrequency")} /></Field><Field label="Is registration required?" name={`${formId}-supportGroupRegistration`}><input id={`${formId}-supportGroupRegistration`} value={form.supportGroupRegistration} onChange={event => update("supportGroupRegistration", event.target.value)} className={inputClass("supportGroupRegistration")} /></Field><Field label="Support-group cost" name={`${formId}-supportGroupCost`}><input id={`${formId}-supportGroupCost`} value={form.supportGroupCost} onChange={event => update("supportGroupCost", event.target.value)} className={inputClass("supportGroupCost")} /></Field></div><Field label="Direct support-group link" name={`${formId}-supportGroupUrl`}><input id={`${formId}-supportGroupUrl`} type="url" value={form.supportGroupUrl} onChange={event => update("supportGroupUrl", event.target.value)} className={inputClass("supportGroupUrl")} /></Field><CheckGroup label="Emergency or same-day assistance" name="emergencySupports" options={VETERANS_EMERGENCY_SUPPORTS} values={form.emergencySupports} onChange={value => update("emergencySupports", value)} /><CheckGroup label="Accessibility features" name="accessibilityFeatures" options={VETERANS_ACCESSIBILITY_FEATURES} values={form.accessibilityFeatures} onChange={value => update("accessibilityFeatures", value)} /><Field label="Accessibility details" name={`${formId}-accessibilityDetails`}><textarea id={`${formId}-accessibilityDetails`} rows={2} value={form.accessibilityDetails} onChange={event => update("accessibilityDetails", event.target.value)} className={inputClass("accessibilityDetails")} /></Field></div></FormSection>
        <FormSection number="7" title="Describe the resource and referral fit" description="Plain-language answers help a Veteran or family decide whether this is a useful next call."><div className="space-y-5"><Field label="What should Veterans and families know about your organization?" name={`${formId}-description`} required error={errors.description}><textarea id={`${formId}-description`} rows={5} value={form.description} onChange={event => update("description", event.target.value)} className={inputClass("description")} /></Field><Field label="What problem do you solve particularly well?" name={`${formId}-problemSolved`} required error={errors.problemSolved}><textarea id={`${formId}-problemSolved`} rows={3} value={form.problemSolved} onChange={event => update("problemSolved", event.target.value)} className={inputClass("problemSolved")} /></Field><Field label="Who is most likely to benefit from a referral?" name={`${formId}-bestReferral`} required error={errors.bestReferral}><textarea id={`${formId}-bestReferral`} rows={3} value={form.bestReferral} onChange={event => update("bestReferral", event.target.value)} className={inputClass("bestReferral")} /></Field><Field label="At what point should someone reach out?" name={`${formId}-reachOutStage`} required hint="Help people connect before they reach crisis." error={errors.reachOutStage}><textarea id={`${formId}-reachOutStage`} rows={3} value={form.reachOutStage} onChange={event => update("reachOutStage", event.target.value)} className={inputClass("reachOutStage")} /></Field></div></FormSection>
        <FormSection number="8" title="Verification and permission" description="Please review these statements before submitting."><div className="space-y-3 rounded-xl bg-slate-50 p-4">{[
          ["accuracyConfirmed", "I confirm that the information in this submission is accurate."],
          ["listingPermission", "I give Ability Village permission to consider this organization for a Veterans Resource Directory listing."],
          ["noEndorsementAcknowledged", "I understand that inclusion does not automatically imply endorsement, certification, or guarantee by Ability Village."],
          ["updateAgreement", "I agree to notify Ability Village if services, eligibility, contact information, or programs materially change."],
        ].map(([key, label]) => <label key={key} htmlFor={`${formId}-${key}`} className="flex items-start gap-3 rounded-xl bg-white p-3 text-sm leading-6 text-slate-700 ring-1 ring-slate-200"><input id={`${formId}-${key}`} type="checkbox" checked={Boolean(form[key as keyof FormState])} onChange={event => update(key as keyof FormState, event.target.checked as never)} className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600" /><span>{label}</span></label>)}{attempted && Object.values(errors).filter(Boolean).length > 0 && <p className="text-sm font-bold text-red-700">Please correct the marked fields before submitting.</p>}</div></FormSection>
        {submit.error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-900">We could not save this submission. {submit.error.message || "Please review your connection and try again."}</div>}
        <div className="flex flex-col gap-3 rounded-2xl bg-slate-950 p-6 text-white sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-serif text-xl font-bold">Ready for review?</h2><p className="mt-1 text-sm text-slate-300">Submitting creates a private review record. It does not publish the organization or issue a badge automatically.</p></div><button type="submit" disabled={submit.isPending} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-400 px-6 py-3 text-sm font-extrabold text-slate-950 transition-colors hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-60">{submit.isPending ? <><Loader2 className="h-4 w-4 animate-spin" />Submitting…</> : <><ClipboardCheck className="h-4 w-4" />Submit for review</>}</button></div>
      </form><section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-serif text-2xl font-bold text-slate-950">Need immediate help?</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">This form is not monitored for emergencies. In the United States, call 911 for immediate danger. Veterans, service members, and families can call or text 988 and press 1 for the Veterans Crisis Line.</p><Link href="/veterans/crisis-situations" className="mt-4 inline-flex items-center gap-2 font-bold text-teal-800 underline underline-offset-4">Open Veterans urgent-support guidance <ExternalLink className="h-4 w-4" /></Link></section>
    </div></main><Footer /></div>;
}

function FormSection({ number, title, description, children }: { number: string; title: string; description: string; children: React.ReactNode }) {
  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><div className="flex items-start gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-extrabold text-white">{number}</span><div><h2 className="font-serif text-2xl font-bold text-slate-950">{title}</h2><p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">{description}</p></div></div><div className="mt-6">{children}</div></section>;
}

function Info({ title, text }: { title: string; text: string }) { return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><ShieldCheck className="h-5 w-5 text-teal-700" /><h2 className="mt-3 font-bold text-slate-950">{title}</h2><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></article>; }
