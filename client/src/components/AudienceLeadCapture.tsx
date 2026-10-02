import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { trpc } from "@/lib/trpc";
import HoneypotField from "@/components/forms/HoneypotField";
import FormSuccessNotice from "@/components/forms/FormSuccessNotice";
import type { OnePagerAudienceKey } from "@shared/onePagerAudiences";

type FormValues = {
  name: string;
  email: string;
  organization: string;
  message: string;
  consent: boolean;
  websiteConfirm: string;
};

type Props = {
  audience: OnePagerAudienceKey;
  onCaptured: () => void;
};

const audienceCopy: Record<OnePagerAudienceKey, { title: string; description: string; messageLabel: string; placeholder: string }> = {
  families: {
    title: "Tell us what would make the next step more manageable.",
    description: "Share a brief question or support need. Ability Village will review your request and follow up using the contact information you choose to provide.",
    messageLabel: "What kind of next step would be helpful? (optional)",
    placeholder: "For example: I am looking for a clearer place to begin with school, care, or family support.",
  },
  veterans: {
    title: "Start a veterans or military-family support conversation.",
    description: "Tell us where you are trying to get oriented. We will review your request and follow up using the contact information you choose to provide.",
    messageLabel: "What support conversation would be helpful? (optional)",
    placeholder: "For example: I need help identifying a practical next step for benefits, transition, housing, care, or family support.",
  },
  professionals: {
    title: "Start a referral or partnership conversation.",
    description: "Tell us how you would like to connect. We will review your request and follow up using the contact information you choose to provide.",
    messageLabel: "How would you like to connect? (optional)",
    placeholder: "For example: I would like to share a referral pathway, contribute a resource, or explore a community partnership.",
  },
};

function validate(values: FormValues) {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (!values.consent) errors.consent = "Please confirm that Ability Village may follow up about this request.";
  return errors;
}

export default function AudienceLeadCapture({ audience, onCaptured }: Props) {
  const copy = audienceCopy[audience];
  const [values, setValues] = useState<FormValues>({ name: "", email: "", organization: "", message: "", consent: false, websiteConfirm: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const submitLead = trpc.onePagerLeads.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      onCaptured();
    },
    onError: error => setErrors({ message: error.message || "We could not save your request. Please try again." }),
  });

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues(current => ({ ...current, [key]: value }));
    if (errors[key]) setErrors(current => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    submitLead.mutate({
      audience,
      name: values.name,
      email: values.email,
      organization: values.organization || undefined,
      message: values.message || undefined,
      consent: values.consent as true,
      websiteConfirm: values.websiteConfirm || undefined,
    });
  };

  if (submitted) {
    return <FormSuccessNotice title="Thank you for connecting." message="Your request has been received by the Ability Village team. We will review it and follow up using the email address you provided." />;
  }

  const fieldClass = (invalid?: boolean) => `mt-1.5 w-full rounded-xl border bg-white px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-2 ${invalid ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100" : "border-slate-300 focus:border-teal-700 focus:ring-teal-100"}`;

  return (
    <section className="border-t border-slate-200 bg-gradient-to-br from-white via-teal-50/60 to-amber-50/50 py-14 sm:py-20" aria-labelledby="overview-lead-heading">
      <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="lg:pt-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">Connect with Ability Village</p>
          <h2 id="overview-lead-heading" className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">{copy.title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">{copy.description}</p>
          <p className="mt-5 max-w-xl rounded-2xl border border-teal-100 bg-white/80 px-4 py-3 text-xs leading-relaxed text-slate-600"><strong className="text-slate-800">Your privacy:</strong> This is a private request, not a public listing. We will not add you to a newsletter or sell your information.</p>
        </div>
        <form onSubmit={handleSubmit} noValidate className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-describedby="overview-lead-privacy">
          <HoneypotField value={values.websiteConfirm} onChange={value => update("websiteConfirm", value)} />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-bold text-slate-800">Name <span aria-hidden="true" className="text-rose-600">*</span><input value={values.name} onChange={event => update("name", event.target.value)} className={fieldClass(Boolean(errors.name))} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "overview-lead-name-error" : undefined} autoComplete="name" />{errors.name && <span id="overview-lead-name-error" className="mt-1.5 block text-xs font-medium text-rose-700" role="alert">{errors.name}</span>}</label>
            <label className="block text-sm font-bold text-slate-800">Email <span aria-hidden="true" className="text-rose-600">*</span><input value={values.email} onChange={event => update("email", event.target.value)} type="email" className={fieldClass(Boolean(errors.email))} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "overview-lead-email-error" : undefined} autoComplete="email" />{errors.email && <span id="overview-lead-email-error" className="mt-1.5 block text-xs font-medium text-rose-700" role="alert">{errors.email}</span>}</label>
          </div>
          <label className="mt-5 block text-sm font-bold text-slate-800">Organization or role <span className="font-normal text-slate-500">(optional)</span><input value={values.organization} onChange={event => update("organization", event.target.value)} className={fieldClass()} autoComplete="organization" /></label>
          <label className="mt-5 block text-sm font-bold text-slate-800">{copy.messageLabel}<textarea value={values.message} onChange={event => update("message", event.target.value)} rows={4} maxLength={2000} className={`${fieldClass(Boolean(errors.message))} resize-y`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "overview-lead-message-error" : undefined} placeholder={copy.placeholder} />{errors.message && <span id="overview-lead-message-error" className="mt-1.5 block text-xs font-medium text-rose-700" role="alert">{errors.message}</span>}</label>
          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700"><input type="checkbox" checked={values.consent} onChange={event => update("consent", event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "overview-lead-consent-error" : undefined} /><span>I agree that Ability Village may contact me about this specific request. <span aria-hidden="true" className="text-rose-600">*</span></span></label>{errors.consent && <span id="overview-lead-consent-error" className="mt-1.5 block text-xs font-medium text-rose-700" role="alert">{errors.consent}</span>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p id="overview-lead-privacy" className="text-xs leading-relaxed text-slate-500">We use this information only to respond to your request. Fields marked <span aria-hidden="true">*</span> are required.</p><button type="submit" disabled={submitLead.isPending} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-70">{submitLead.isPending ? <><Loader2 className="h-4 w-4 animate-spin" />Sending…</> : <><Send className="h-4 w-4" />Send request</>}</button></div>
        </form>
      </div>
    </section>
  );
}
