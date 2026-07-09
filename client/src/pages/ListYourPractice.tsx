/**
 * AbilityHub — List Your Practice / Organization
 * Design: Grounded Warmth — Playfair Display headlines, DM Sans body
 * Teal primary (#0d7377), warm orange accent (#e8834a), cream bg (#faf8f4)
 * Full self-registration form with verification workflow
 */
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Building2,
  User,
  Globe,
  Phone,
  Mail,
  MapPin,
  FileText,
  Shield,
  Clock,
  Star,
  ChevronRight,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Step = 1 | 2 | 3 | 4;

interface FormData {
  // Step 1 — Account Type
  listingType: "individual" | "organization" | "";
  // Step 2 — Basic Info
  name: string;
  title: string;
  organization: string;
  phone: string;
  email: string;
  website: string;
  // Step 3 — Location & Details
  country: string;
  region: string;
  city: string;
  address: string;
  postalCode: string;
  description: string;
  specializations: string[];
  conditions: string[];
  languages: string[];
  // Step 4 — Verification
  licenseNumber: string;
  licenseBody: string;
  yearsExperience: string;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
  newsletter: boolean;
}

const COUNTRIES = [
  "United States", "Canada", "United Kingdom", "Germany", "France",
  "Netherlands", "Belgium", "Ireland", "Australia", "New Zealand",
  "Sweden", "Norway", "Denmark", "Finland", "Switzerland", "Austria",
  "Spain", "Italy", "Portugal", "Other"
];

const SPECIALIZATIONS = [
  "Applied Behavior Analysis (ABA)", "Speech-Language Therapy", "Occupational Therapy",
  "Physical Therapy", "Special Education", "Psychology / Counseling", "Psychiatry",
  "Social Work", "Inclusive Dentistry", "Adaptive Recreation", "Assistive Technology",
  "Legal Advocacy / Special Needs Law", "Financial Planning / Special Needs Trusts",
  "Foster Care Support", "Caregiver Support", "Respite Care", "Early Intervention",
  "Transition Services", "Vocational Rehabilitation", "Case Management"
];

const CONDITIONS_LIST = [
  "Autism / ASD", "ADHD / ADD", "Down Syndrome", "Cerebral Palsy",
  "Intellectual Disability", "Learning Disabilities", "Dyslexia",
  "Hearing Loss / Deafness", "Visual Impairment / Blindness", "Epilepsy",
  "Multiple Sclerosis", "Muscular Dystrophy", "Spina Bifida", "Tourette Syndrome",
  "Anxiety Disorders", "Depression", "Bipolar Disorder", "Schizophrenia",
  "Traumatic Brain Injury", "Fragile X Syndrome", "Rett Syndrome",
  "Angelman Syndrome", "Williams Syndrome", "Prader-Willi Syndrome",
  "Deafblindness", "All Disabilities"
];

const LANGUAGES = [
  "English", "French", "Spanish", "German", "Dutch", "Italian",
  "Portuguese", "Polish", "Swedish", "Norwegian", "Danish", "Finnish",
  "Welsh", "Irish Gaelic", "Scottish Gaelic", "Sign Language (ASL)",
  "Sign Language (BSL)", "Sign Language (LSF)", "Other"
];

export default function ListYourPractice() {
  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<FormData>({
    listingType: "",
    name: "", title: "", organization: "", phone: "", email: "", website: "",
    country: "", region: "", city: "", address: "", postalCode: "",
    description: "", specializations: [], conditions: [], languages: [],
    licenseNumber: "", licenseBody: "", yearsExperience: "",
    acceptTerms: false, acceptPrivacy: false, newsletter: false,
  });

  const update = (field: keyof FormData, value: unknown) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const toggleArray = (field: "specializations" | "conditions" | "languages", val: string) => {
    setForm(prev => {
      const arr = prev[field] as string[];
      return { ...prev, [field]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] };
    });
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 1 && !form.listingType) e.listingType = "Please select a listing type";
    if (step === 2) {
      if (!form.name.trim()) e.name = "Name is required";
      if (!form.email.trim()) e.email = "Email is required";
      if (!form.phone.trim()) e.phone = "Phone is required";
      if (form.listingType === "individual" && !form.title.trim()) e.title = "Professional title is required";
    }
    if (step === 3) {
      if (!form.country) e.country = "Country is required";
      if (!form.city.trim()) e.city = "City is required";
      if (!form.description.trim()) e.description = "Description is required";
      if (form.specializations.length === 0) e.specializations = "Select at least one specialization";
      if (form.conditions.length === 0) e.conditions = "Select at least one condition";
    }
    if (step === 4) {
      if (!form.acceptTerms) e.acceptTerms = "You must accept the Terms of Service";
      if (!form.acceptPrivacy) e.acceptPrivacy = "You must accept the Privacy Policy";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate()) setStep(s => (s < 4 ? (s + 1) as Step : s));
  };

  const back = () => setStep(s => (s > 1 ? (s - 1) as Step : s));

  const submit = () => {
    if (validate()) setSubmitted(true);
  };

  const stepLabels = ["Listing Type", "Basic Info", "Location & Details", "Verification"];

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#faf8f4]">
        <Header />
        <main className="py-24 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-teal-600" />
            </div>
            <h1 className="font-playfair text-4xl font-bold text-slate-800 mb-4">
              Application Submitted!
            </h1>
            <p className="text-slate-600 text-lg mb-8">
              Thank you for applying to list your {form.listingType === "organization" ? "organization" : "practice"} on AbilityHub.
              Our verification team will review your application within <strong>2–3 business days</strong>.
            </p>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-left mb-8 space-y-4">
              <h3 className="font-semibold text-slate-800 text-lg">What happens next?</h3>
              {[
                { icon: Mail, title: "Confirmation email sent", desc: `We've sent a confirmation to ${form.email}` },
                { icon: Shield, title: "Verification review", desc: "Our team verifies credentials and information (2–3 business days)" },
                { icon: CheckCircle2, title: "Approval notification", desc: "You'll receive an email when your listing is approved" },
                { icon: Star, title: "Go live on AbilityHub", desc: "Your listing will be visible to thousands of families and professionals" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-teal-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-800 text-sm">{title}</p>
                    <p className="text-slate-500 text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/directory">
              <Button className="bg-teal-700 hover:bg-teal-800 text-white px-8">
                Browse the Directory
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f4]">
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-teal-800 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-teal-300 text-sm mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span>List Your Practice</span>
            </div>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
              List Your Practice or Organization
            </h1>
            <p className="text-teal-100 text-lg max-w-2xl">
              Join thousands of verified professionals and organizations helping families navigate
              disability and special needs support across the USA, Canada, UK, and Europe.
            </p>
            {/* Benefits */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { icon: Globe, label: "International reach" },
                { icon: Shield, label: "Verified badge" },
                { icon: Star, label: "Free basic listing" },
                { icon: Clock, label: "Live in 2–3 days" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-teal-100">
                  <Icon className="w-4 h-4 text-teal-300 flex-shrink-0" />
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Progress Steps */}
        <section className="bg-white border-b border-slate-200 py-4 px-4 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {stepLabels.map((label, i) => {
                const n = i + 1;
                const isActive = n === step;
                const isDone = n < step;
                return (
                  <div key={label} className="flex items-center gap-2 flex-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 transition-colors
                      ${isDone ? "bg-teal-600 text-white" : isActive ? "bg-teal-700 text-white" : "bg-slate-200 text-slate-500"}`}>
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : n}
                    </div>
                    <span className={`text-sm hidden sm:block ${isActive ? "font-semibold text-teal-700" : isDone ? "text-teal-600" : "text-slate-400"}`}>
                      {label}
                    </span>
                    {i < 3 && <div className={`flex-1 h-0.5 mx-2 ${isDone ? "bg-teal-500" : "bg-slate-200"}`} />}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto">

            {/* Step 1 — Listing Type */}
            {step === 1 && (
              <div>
                <h2 className="font-playfair text-3xl font-bold text-slate-800 mb-2">What are you listing?</h2>
                <p className="text-slate-500 mb-8">Choose the type that best describes your listing.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {[
                    {
                      value: "individual" as const,
                      icon: User,
                      title: "Individual Professional",
                      desc: "Therapist, psychologist, dentist, social worker, advocate, or other professional",
                      examples: ["Speech Therapist", "ABA Therapist", "Special Ed Teacher", "Disability Lawyer"]
                    },
                    {
                      value: "organization" as const,
                      icon: Building2,
                      title: "Organization or Clinic",
                      desc: "Nonprofit, clinic, school, support group, or service provider",
                      examples: ["Autism Center", "Dental Clinic", "Support Group", "Advocacy Org"]
                    }
                  ].map(({ value, icon: Icon, title, desc, examples }) => (
                    <button
                      key={value}
                      onClick={() => update("listingType", value)}
                      className={`p-6 rounded-2xl border-2 text-left transition-all ${
                        form.listingType === value
                          ? "border-teal-600 bg-teal-50"
                          : "border-slate-200 bg-white hover:border-teal-300"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                        form.listingType === value ? "bg-teal-600 text-white" : "bg-slate-100 text-slate-500"
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold text-slate-800 text-lg mb-2">{title}</h3>
                      <p className="text-slate-500 text-sm mb-3">{desc}</p>
                      <div className="flex flex-wrap gap-1">
                        {examples.map(ex => (
                          <span key={ex} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{ex}</span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
                {errors.listingType && (
                  <p className="text-red-500 text-sm flex items-center gap-1 mb-4">
                    <AlertCircle className="w-4 h-4" /> {errors.listingType}
                  </p>
                )}
              </div>
            )}

            {/* Step 2 — Basic Info */}
            {step === 2 && (
              <div>
                <h2 className="font-playfair text-3xl font-bold text-slate-800 mb-2">Basic Information</h2>
                <p className="text-slate-500 mb-8">Tell us about yourself or your organization.</p>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      {form.listingType === "organization" ? "Organization Name" : "Full Name"} *
                    </label>
                    <Input
                      value={form.name}
                      onChange={e => update("name", e.target.value)}
                      placeholder={form.listingType === "organization" ? "e.g. Sunshine Autism Center" : "e.g. Dr. Sarah Johnson"}
                      className={errors.name ? "border-red-400" : ""}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {form.listingType === "individual" && (
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Professional Title *</label>
                      <Input
                        value={form.title}
                        onChange={e => update("title", e.target.value)}
                        placeholder="e.g. Board Certified Behavior Analyst (BCBA)"
                        className={errors.title ? "border-red-400" : ""}
                      />
                      {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                    </div>
                  )}

                  {form.listingType === "individual" && (
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Practice / Organization Name</label>
                      <Input
                        value={form.organization}
                        onChange={e => update("organization", e.target.value)}
                        placeholder="e.g. Bright Futures Therapy Center (optional)"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          type="email"
                          value={form.email}
                          onChange={e => update("email", e.target.value)}
                          placeholder="your@email.com"
                          className={`pl-9 ${errors.email ? "border-red-400" : ""}`}
                        />
                      </div>
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                          type="tel"
                          value={form.phone}
                          onChange={e => update("phone", e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className={`pl-9 ${errors.phone ? "border-red-400" : ""}`}
                        />
                      </div>
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Website</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        type="url"
                        value={form.website}
                        onChange={e => update("website", e.target.value)}
                        placeholder="https://www.yourwebsite.com"
                        className="pl-9"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 — Location & Details */}
            {step === 3 && (
              <div>
                <h2 className="font-playfair text-3xl font-bold text-slate-800 mb-2">Location & Details</h2>
                <p className="text-slate-500 mb-8">Help families find you by location and specialization.</p>
                <div className="space-y-6">
                  {/* Location */}
                  <div>
                    <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-teal-600" /> Location
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Country *</label>
                        <select
                          value={form.country}
                          onChange={e => update("country", e.target.value)}
                          className={`w-full rounded-md border px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 ${errors.country ? "border-red-400" : "border-slate-300"}`}
                        >
                          <option value="">Select country...</option>
                          {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">State / Province / Region</label>
                        <Input
                          value={form.region}
                          onChange={e => update("region", e.target.value)}
                          placeholder="e.g. Ontario, California, England"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">City *</label>
                        <Input
                          value={form.city}
                          onChange={e => update("city", e.target.value)}
                          placeholder="e.g. Toronto"
                          className={errors.city ? "border-red-400" : ""}
                        />
                        {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Postal / ZIP Code</label>
                        <Input
                          value={form.postalCode}
                          onChange={e => update("postalCode", e.target.value)}
                          placeholder="e.g. M5V 3A8"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Description *
                    </label>
                    <Textarea
                      value={form.description}
                      onChange={e => update("description", e.target.value)}
                      placeholder="Describe your practice, services, approach, and what makes you unique. This is what families will read first."
                      rows={4}
                      className={errors.description ? "border-red-400" : ""}
                    />
                    <p className="text-xs text-slate-400 mt-1">{form.description.length}/500 characters</p>
                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                  </div>

                  {/* Specializations */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Specializations * <span className="text-slate-400 font-normal">(select all that apply)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SPECIALIZATIONS.map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleArray("specializations", s)}
                          className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                            form.specializations.includes(s)
                              ? "bg-teal-600 border-teal-600 text-white"
                              : "bg-white border-slate-300 text-slate-600 hover:border-teal-400"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {errors.specializations && <p className="text-red-500 text-xs mt-1">{errors.specializations}</p>}
                  </div>

                  {/* Conditions */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Conditions Served * <span className="text-slate-400 font-normal">(select all that apply)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {CONDITIONS_LIST.map(c => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => toggleArray("conditions", c)}
                          className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                            form.conditions.includes(c)
                              ? "bg-orange-500 border-orange-500 text-white"
                              : "bg-white border-slate-300 text-slate-600 hover:border-orange-400"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                    {errors.conditions && <p className="text-red-500 text-xs mt-1">{errors.conditions}</p>}
                  </div>

                  {/* Languages */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Languages Spoken <span className="text-slate-400 font-normal">(select all that apply)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {LANGUAGES.map(l => (
                        <button
                          key={l}
                          type="button"
                          onClick={() => toggleArray("languages", l)}
                          className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                            form.languages.includes(l)
                              ? "bg-slate-700 border-slate-700 text-white"
                              : "bg-white border-slate-300 text-slate-600 hover:border-slate-500"
                          }`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4 — Verification */}
            {step === 4 && (
              <div>
                <h2 className="font-playfair text-3xl font-bold text-slate-800 mb-2">Verification & Terms</h2>
                <p className="text-slate-500 mb-8">
                  Provide your credentials to receive a verified badge. All listings are reviewed before going live.
                </p>
                <div className="space-y-6">
                  {/* Credentials */}
                  <div className="bg-teal-50 rounded-2xl p-5 border border-teal-100">
                    <h3 className="font-semibold text-teal-800 mb-1 flex items-center gap-2">
                      <Shield className="w-4 h-4" /> Professional Credentials
                    </h3>
                    <p className="text-teal-700 text-sm mb-4">
                      Providing credentials helps us verify your listing faster and earns you a Verified badge.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">License / Registration Number</label>
                        <Input
                          value={form.licenseNumber}
                          onChange={e => update("licenseNumber", e.target.value)}
                          placeholder="e.g. BCBA-12345"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Licensing Body / Association</label>
                        <Input
                          value={form.licenseBody}
                          onChange={e => update("licenseBody", e.target.value)}
                          placeholder="e.g. BACB, HCPC, College of Psychologists"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Years of Experience</label>
                        <select
                          value={form.yearsExperience}
                          onChange={e => update("yearsExperience", e.target.value)}
                          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                        >
                          <option value="">Select...</option>
                          <option value="0-2">0–2 years</option>
                          <option value="3-5">3–5 years</option>
                          <option value="6-10">6–10 years</option>
                          <option value="11-20">11–20 years</option>
                          <option value="20+">20+ years</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-teal-600" /> Listing Summary
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Type</span>
                        <span className="font-medium text-slate-800 capitalize">{form.listingType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Name</span>
                        <span className="font-medium text-slate-800">{form.name || "—"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Location</span>
                        <span className="font-medium text-slate-800">{[form.city, form.country].filter(Boolean).join(", ") || "—"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Specializations</span>
                        <span className="font-medium text-slate-800">{form.specializations.length} selected</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Conditions</span>
                        <span className="font-medium text-slate-800">{form.conditions.length} selected</span>
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="space-y-3">
                    {[
                      { field: "acceptTerms" as const, label: "I agree to the AbilityHub Terms of Service and understand my listing will be reviewed before going live.", required: true },
                      { field: "acceptPrivacy" as const, label: "I agree to the AbilityHub Privacy Policy and consent to my information being displayed in the directory.", required: true },
                      { field: "newsletter" as const, label: "I'd like to receive updates about AbilityHub features, resources, and community news.", required: false },
                    ].map(({ field, label, required }) => (
                      <label key={field} className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form[field] as boolean}
                          onChange={e => update(field, e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                        />
                        <span className="text-sm text-slate-600">
                          {label} {required && <span className="text-red-500">*</span>}
                        </span>
                      </label>
                    ))}
                    {errors.acceptTerms && <p className="text-red-500 text-xs">{errors.acceptTerms}</p>}
                    {errors.acceptPrivacy && <p className="text-red-500 text-xs">{errors.acceptPrivacy}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-200">
              {step > 1 ? (
                <Button variant="outline" onClick={back} className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> Back
                </Button>
              ) : (
                <Link href="/directory">
                  <Button variant="outline" className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Cancel
                  </Button>
                </Link>
              )}
              {step < 4 ? (
                <Button onClick={next} className="bg-teal-700 hover:bg-teal-800 text-white px-8">
                  Continue <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button onClick={submit} className="bg-orange-500 hover:bg-orange-600 text-white px-8">
                  Submit Application <CheckCircle2 className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
