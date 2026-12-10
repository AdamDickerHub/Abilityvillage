/**
 * SubmitOrgModal — lets anyone suggest a missing organization for the directory.
 * Submits via the public `directory.submitOrgSuggestion` tRPC procedure.
 */
import { useEffect, useId, useRef, useState } from "react";
import { X, Building2, CheckCircle2, Loader2, PlusCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { CATEGORIES, REGION_LABELS } from "@/data/listingMeta";
import HoneypotField from "@/components/forms/HoneypotField";
import FormSuccessNotice from "@/components/forms/FormSuccessNotice";

interface Props {
  open: boolean;
  onClose: () => void;
  /** Pre-fill the region if user clicked from a specific region tab */
  defaultRegion?: string;
}

const REGION_OPTIONS = Object.entries(REGION_LABELS).map(([value, info]) => ({
  value,
  label: `${info.flag} ${info.label}`,
}));

const CATEGORY_OPTIONS = CATEGORIES.filter(c => c !== "All");

// Keep the field component outside the form render so typing never remounts
// the input and loses keyboard focus. Labels/errors retain their instance IDs.
function SuggestionField({ label, name, required, children, hint, formId, errors }: {
  label: string; name: string; required?: boolean; children: React.ReactNode; hint?: string;
  formId: string; errors: Record<string, string>;
}) {
  const id = `${formId}-${name}`;
  return <div>
    <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-1">
      {label}{required && <span className="text-red-700 ml-0.5">*</span>}
    </label>
    {children}
    {hint && !errors[name] && <p id={`${id}-hint`} className="text-xs text-gray-600 mt-1">{hint}</p>}
    {errors[name] && <p id={`${id}-error`} className="text-xs text-red-700 mt-1">{errors[name]}</p>}
  </div>;
}

export default function SubmitOrgModal({ open, onClose, defaultRegion }: Props) {
  const formId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<() => void>(() => {});
  const [form, setForm] = useState({
    orgName: "",
    category: "",
    region: defaultRegion ?? "",
    country: "",
    city: "",
    state: "",
    phone: "",
    website: "",
    description: "",
    conditions: "",
    submitterName: "",
    submitterEmail: "",
    submitterRelationship: "",
    additionalNotes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const submitMutation = trpc.directory.submitOrgSuggestion.useMutation({
    onSuccess: () => setSubmitted(true),
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () => Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not([tabindex="-1"]):not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href]') ?? []).filter(node => node.getClientRects().length > 0);
    focusable()[0]?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); closeRef.current(); }
      if (event.key === "Tab") {
        const controls = focusable();
        const first = controls[0], last = controls.at(-1);
        if (event.shiftKey && (document.activeElement === first || !dialogRef.current?.contains(document.activeElement))) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current?.contains(document.activeElement))) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", handleKey, true);
    return () => { document.removeEventListener("keydown", handleKey, true); document.body.style.overflow = overflow; previous?.focus(); };
  }, [open]);

  if (!open) return null;

  const set = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.orgName.trim()) e.orgName = "Organization name is required";
    if (!form.category) e.category = "Category is required";
    if (!form.region) e.region = "Region is required";
    if (!form.country.trim()) e.country = "Country is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.description.trim() || form.description.length < 10) e.description = "Please provide a description (at least 10 characters)";
    if (!form.submitterName.trim()) e.submitterName = "Your name is required";
    if (!form.submitterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.submitterEmail)) e.submitterEmail = "A valid email is required";
    if (form.website && !/^https?:\/\//.test(form.website)) e.website = "Website must start with http:// or https://";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    submitMutation.mutate({
      orgName: form.orgName,
      category: form.category,
      region: form.region,
      country: form.country,
      city: form.city,
      state: form.state || undefined,
      phone: form.phone || undefined,
      website: form.website || undefined,
      description: form.description,
      conditions: form.conditions || undefined,
      submitterName: form.submitterName,
      submitterEmail: form.submitterEmail,
      submitterRelationship: form.submitterRelationship || undefined,
      additionalNotes: form.additionalNotes || undefined,
      websiteConfirm,
    });
  };

  const handleClose = () => {
    setSubmitted(false);
    setForm({
      orgName: "", category: "", region: defaultRegion ?? "", country: "", city: "",
      state: "", phone: "", website: "", description: "", conditions: "",
      submitterName: "", submitterEmail: "", submitterRelationship: "", additionalNotes: "",
    });
    setErrors({});
    onClose();
  };
  closeRef.current = handleClose;

  const fieldId = (name: string) => `${formId}-${name}`;
  const fieldAccessibility = (name: string, hasHint = false) => ({
    id: fieldId(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name]
      ? `${fieldId(name)}-error`
      : hasHint ? `${fieldId(name)}-hint` : undefined,
  });

  const inputCls = (name: string) =>
    `w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-teal-700 ${
      errors[name] ? "border-red-600 bg-red-50" : "border-gray-500 bg-white"
    }`;

  return (
    <div className="fixed inset-0 z-[240] flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${formId}-dialog-title`}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        style={{ animation: "scale-in 0.18s cubic-bezier(0.23,1,0.32,1)" }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.95 0.05 55)" }}>
            <PlusCircle className="h-5 w-5" style={{ color: "oklch(0.65 0.15 55)" }} />
          </div>
          <div>
            <h2 id={`${formId}-dialog-title`} className="text-base font-bold text-gray-900">Submit an Organization</h2>
            <p className="text-xs text-gray-500">Help us grow the directory — we review every submission</p>
          </div>
          <button onClick={handleClose} aria-label="Close" className="ml-auto text-gray-600 hover:text-gray-800 transition-colors">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          /* Success state */
          <div className="flex-1 px-6 py-10">
            <FormSuccessNotice
              title="Your suggestion is ready for review"
              message={`Thank you for helping grow the directory. We will review ${form.orgName} before publishing it.`}
              action={<button onClick={handleClose} className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-[0.97]">Close</button>}
            />
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="relative flex-1 overflow-y-auto">
            <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
            <div className="px-6 py-5 space-y-5">
              {/* Section: Organization Info */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="h-4 w-4 text-teal-600" />
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Organization Details</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <SuggestionField formId={formId} errors={errors} label="Organization Name" name="orgName" required>
                      <input
                        {...fieldAccessibility("orgName")}
                        type="text"
                        value={form.orgName}
                        onChange={e => set("orgName", e.target.value)}
                        placeholder="e.g. Costa Rica Disability Foundation"
                        className={inputCls("orgName")}
                      />
                    </SuggestionField>
                  </div>
                  <SuggestionField formId={formId} errors={errors} label="Category / Service Type" name="category" required>
                    <select {...fieldAccessibility("category")} value={form.category} onChange={e => set("category", e.target.value)} className={inputCls("category")}>
                      <option value="">Select a category…</option>
                      {CATEGORY_OPTIONS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </SuggestionField>
                  <SuggestionField formId={formId} errors={errors} label="Region" name="region" required>
                    <select {...fieldAccessibility("region")} value={form.region} onChange={e => set("region", e.target.value)} className={inputCls("region")}>
                      <option value="">Select a region…</option>
                      {REGION_OPTIONS.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                  </SuggestionField>
                  <SuggestionField formId={formId} errors={errors} label="Country" name="country" required>
                    <input
                      {...fieldAccessibility("country")}
                      type="text"
                      value={form.country}
                      onChange={e => set("country", e.target.value)}
                      placeholder="e.g. Costa Rica"
                      className={inputCls("country")}
                    />
                  </SuggestionField>
                  <SuggestionField formId={formId} errors={errors} label="City" name="city" required>
                    <input
                      {...fieldAccessibility("city")}
                      type="text"
                      value={form.city}
                      onChange={e => set("city", e.target.value)}
                      placeholder="e.g. San José"
                      className={inputCls("city")}
                    />
                  </SuggestionField>
                  <SuggestionField formId={formId} errors={errors} label="State / Province" name="state">
                    <input
                      {...fieldAccessibility("state")}
                      type="text"
                      value={form.state}
                      onChange={e => set("state", e.target.value)}
                      placeholder="Optional"
                      className={inputCls("state")}
                    />
                  </SuggestionField>
                  <SuggestionField formId={formId} errors={errors} label="Phone" name="phone">
                    <input
                      {...fieldAccessibility("phone")}
                      type="tel"
                      value={form.phone}
                      onChange={e => set("phone", e.target.value)}
                      placeholder="+506 2234-5678"
                      className={inputCls("phone")}
                    />
                  </SuggestionField>
                  <SuggestionField formId={formId} errors={errors} label="Website" name="website" hint="Must start with https://">
                    <input
                      {...fieldAccessibility("website", true)}
                      type="url"
                      value={form.website}
                      onChange={e => set("website", e.target.value)}
                      placeholder="https://example.org"
                      className={inputCls("website")}
                    />
                  </SuggestionField>
                  <div className="sm:col-span-2">
                    <SuggestionField formId={formId} errors={errors} label="Description" name="description" required hint="What services does this organization provide?">
                      <textarea
                        {...fieldAccessibility("description", true)}
                        value={form.description}
                        onChange={e => set("description", e.target.value)}
                        rows={3}
                        placeholder="Briefly describe what this organization does and who it serves…"
                        className={inputCls("description")}
                      />
                    </SuggestionField>
                  </div>
                  <div className="sm:col-span-2">
                    <SuggestionField formId={formId} errors={errors} label="Conditions / Disabilities Served" name="conditions" hint="Optional — e.g. Autism, Down Syndrome, Cerebral Palsy">
                      <input
                        {...fieldAccessibility("conditions", true)}
                        type="text"
                        value={form.conditions}
                        onChange={e => set("conditions", e.target.value)}
                        placeholder="Autism, ADHD, Down Syndrome…"
                        className={inputCls("conditions")}
                      />
                    </SuggestionField>
                  </div>
                </div>
              </div>

              {/* Section: Submitter Info */}
              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm">👤</span>
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Your Contact Info</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <SuggestionField formId={formId} errors={errors} label="Your Name" name="submitterName" required>
                    <input
                      {...fieldAccessibility("submitterName")}
                      type="text"
                      value={form.submitterName}
                      onChange={e => set("submitterName", e.target.value)}
                      placeholder="Full name"
                      className={inputCls("submitterName")}
                    />
                  </SuggestionField>
                  <SuggestionField formId={formId} errors={errors} label="Your Email" name="submitterEmail" required hint="We'll only contact you if we need more info">
                    <input
                      {...fieldAccessibility("submitterEmail", true)}
                      type="email"
                      value={form.submitterEmail}
                      onChange={e => set("submitterEmail", e.target.value)}
                      placeholder="you@example.com"
                      className={inputCls("submitterEmail")}
                    />
                  </SuggestionField>
                  <SuggestionField formId={formId} errors={errors} label="Your Relationship to This Org" name="submitterRelationship">
                    <select {...fieldAccessibility("submitterRelationship")} value={form.submitterRelationship} onChange={e => set("submitterRelationship", e.target.value)} className={inputCls("submitterRelationship")}>
                      <option value="">Select…</option>
                      <option value="Staff member">Staff member</option>
                      <option value="Volunteer">Volunteer</option>
                      <option value="Client / family member">Client / family member</option>
                      <option value="Referring professional">Referring professional</option>
                      <option value="Community member">Community member</option>
                      <option value="Other">Other</option>
                    </select>
                  </SuggestionField>
                  <div className="sm:col-span-2">
                    <SuggestionField formId={formId} errors={errors} label="Additional Notes" name="additionalNotes">
                      <textarea
                        {...fieldAccessibility("additionalNotes")}
                        value={form.additionalNotes}
                        onChange={e => set("additionalNotes", e.target.value)}
                        rows={2}
                        placeholder="Anything else we should know…"
                        className={inputCls("additionalNotes")}
                      />
                    </SuggestionField>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-3 flex-shrink-0 bg-gray-50 rounded-b-2xl">
              <p className="text-xs text-gray-600">All submissions are reviewed before being added.</p>
              <div className="flex gap-2">
                <button type="button" onClick={handleClose} className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                >
                  {submitMutation.isPending ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
                  ) : (
                    <><PlusCircle className="h-4 w-4" /> Submit Organization</>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      <style>{`
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
