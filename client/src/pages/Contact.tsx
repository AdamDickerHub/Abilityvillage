/* Ability Village Contact Page */
import PageLayout from "@/components/PageLayout";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Mail, Phone, Building2, Heart, Users, Send, CheckCircle, Loader2 } from "lucide-react";
import SEO from "@/components/SEO";
import { useAnalytics } from "@/hooks/useAnalytics";
import FormSuccessNotice from "@/components/forms/FormSuccessNotice";
import HoneypotField from "@/components/forms/HoneypotField";

const contactTypes = [
  { value: "general", label: "General Inquiry", icon: Mail },
  { value: "join", label: "Join the Directory", icon: Building2 },
  { value: "partner", label: "Partnership / Sponsorship", icon: Users },
  { value: "donate", label: "Donate / Support Us", icon: Heart },
  { value: "media", label: "Press / Media", icon: Send },
];

export default function ContactPage() {
  const { trackConversion } = useAnalytics();
  const [submitted, setSubmitted] = useState(false);
  const [type, setType] = useState("general");
  const [form, setForm] = useState({ name: "", email: "", phone: "", organization: "", message: "" });
  const [websiteConfirm, setWebsiteConfirm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => setSubmitted(true),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.message.trim()) nextErrors.message = "Please tell us how we can help.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    submitMutation.mutate({
      type: type as "general" | "join" | "partner" | "donate" | "media",
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      organization: form.organization || undefined,
      message: form.message,
      websiteConfirm,
    });
  };

  return (
    <>
    <SEO title="Contact Ability Village — Get in Touch" description="Contact the Ability Village team with questions, partnership inquiries, or feedback." url="/contact" />
<PageLayout
      title="Contact Ability Village"
      subtitle="Get in touch with our team. Whether you want to join the directory, partner with us, or ask a question — we're here to help."
      heroImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1200&q=80"
      heroColor="oklch(0.48 0.12 192)"
      badge="We'd Love to Hear From You"
      breadcrumb={[{ label: "Contact", href: "/contact" }]}
    >
      <div className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <div>
              <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Get in Touch</h2>
              <div className="space-y-6 mb-8">
                {[
                  { icon: Mail, label: "Email", value: "info@abilityvillage.com" },
                  { icon: Phone, label: "Crisis Line", value: "988 (USA/Canada)" },
                  { icon: Building2, label: "Directory Inquiries", value: "directory@abilityvillage.com" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.94 0.04 192)" }}>
                      <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</div>
                      <div className="text-sm font-medium text-gray-900">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 80)" }}>
                <h3 className="font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Join the Directory</h3>
                <p className="text-sm text-gray-600 mb-4">Are you a professional or organization serving the disability community? List for free in our directory.</p>
                <ul className="space-y-2 mb-4">
                  {["Free to list", "Verified badge available", "Reach thousands of families", "Easy to update"].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50 p-6">
                <h3 className="font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>Editorial feedback & corrections</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">Found a broken link, outdated program detail, or information that needs correction? Include the page URL and a source or explanation so our team can review it.</p>
                <a href="mailto:info@abilityvillage.com?subject=Ability%20Village%20correction%20request" className="mt-3 inline-flex text-sm font-bold underline" style={{ color: "oklch(0.48 0.12 192)" }}>Request a correction</a>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <FormSuccessNotice
                  title="Your message is on its way"
                  message="Thank you for reaching out. The Ability Village team will respond within one to two business days."
                  action={<button onClick={() => setSubmitted(false)} className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-[0.97]">Send another message</button>}
                />
              ) : (
                <form noValidate onSubmit={handleSubmit} className="relative space-y-6 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                  <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
                  {/* Contact type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">What can we help you with?</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {contactTypes.map(({ value, label, icon: Icon }) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setType(value)}
                          className={`flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                            type === value ? "border-[oklch(0.48_0.12_192)] bg-[oklch(0.94_0.04_192)] text-[oklch(0.48_0.12_192)]" : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                      <input required aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} type="text" value={form.name} onChange={e => { setForm({...form, name: e.target.value}); if (errors.name) setErrors(current => ({ ...current, name: "" })); }}
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${errors.name ? "border-red-400 focus:ring-red-200" : "border-gray-200"}`} placeholder="Your full name" />
                      {errors.name && <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                      <input required aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} type="email" value={form.email} onChange={e => { setForm({...form, email: e.target.value}); if (errors.email) setErrors(current => ({ ...current, email: "" })); }}
                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${errors.email ? "border-red-400 focus:ring-red-200" : "border-gray-200"}`} placeholder="your@email.com" />
                      {errors.email && <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                      <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2" placeholder="+1 (555) 000-0000" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Organization (if applicable)</label>
                      <input type="text" value={form.organization} onChange={e => setForm({...form, organization: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2" placeholder="Organization name" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                    <textarea required aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} value={form.message} onChange={e => { setForm({...form, message: e.target.value}); if (errors.message) setErrors(current => ({ ...current, message: "" })); }}
                      rows={5} className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 resize-none ${errors.message ? "border-red-400 focus:ring-red-200" : "border-gray-200"}`}
                      placeholder="Tell us how we can help..." />
                    {errors.message && <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-600" role="alert">{errors.message}</p>}
                  </div>

                  <button type="submit" className="flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-md" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  {submitMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {submitMutation.isPending ? "Sending..." : "Send Message"}
                </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
    </>
  );
}
