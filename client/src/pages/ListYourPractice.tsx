/**
 * Ability Village — List Your Practice / Organization
 * Design: Grounded Warmth — Playfair Display headlines, DM Sans body
 * Teal primary, warm orange accent, cream bg
 * Multi-step form wired to trpc.practice.submit backend
 */
import { useState, useRef, useCallback, useEffect } from "react";
import ReactCrop, { type Crop, type PixelCrop, centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  Loader2,
  ImagePlus,
  X,
  Trash2,
} from "lucide-react";
import Header from "@/components/Header";
import HoneypotField from "@/components/forms/HoneypotField";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import SEO from "@/components/SEO";
import { LOCATION_HIERARCHY } from "@/data/locationHierarchy";

type Step = 1 | 2 | 3 | 4;

interface FormData {
  listingType: "individual" | "organization" | "";
  firstName: string;
  lastName: string;
  title: string;
  organization: string;
  phone: string;
  email: string;
  website: string;
  country: "usa" | "canada" | "uk" | "europe" | "";
  state: string;
  city: string;
  address: string;
  postalCode: string;
  bio: string;
  specialties: string[];
  conditions: string[];
  practiceType: "therapist" | "psychologist" | "physician" | "dentist" | "social_worker" | "educator" | "advocate" | "organization" | "foster_agency" | "other" | "";
  acceptTerms: boolean;
  acceptPrivacy: boolean;
  newsletter: boolean;
}

const COUNTRIES: { label: string; value: "usa" | "canada" | "uk" | "europe" }[] = [
  { label: "United States", value: "usa" },
  { label: "Canada", value: "canada" },
  { label: "United Kingdom", value: "uk" },
  { label: "Europe (EU & more)", value: "europe" },
];

const PRACTICE_TYPES: { label: string; value: FormData["practiceType"] }[] = [
  { label: "Therapist", value: "therapist" },
  { label: "Psychologist", value: "psychologist" },
  { label: "Physician / Doctor", value: "physician" },
  { label: "Dentist", value: "dentist" },
  { label: "Social Worker", value: "social_worker" },
  { label: "Educator / Teacher", value: "educator" },
  { label: "Advocate / Legal", value: "advocate" },
  { label: "Organization / Clinic", value: "organization" },
  { label: "Foster Care Agency", value: "foster_agency" },
  { label: "Other", value: "other" },
];

const SPECIALIZATIONS = [
  "Applied Behavior Analysis (ABA)", "Speech-Language Therapy", "Occupational Therapy",
  "Physical Therapy", "Special Education", "Psychology / Counseling", "Psychiatry",
  "Social Work", "Inclusive Dentistry", "Adaptive Recreation", "Assistive Technology",
  "Legal Advocacy / Special Needs Law", "Financial Planning / Special Needs Trusts",
  "Foster Care Support", "Caregiver Support", "Respite Care", "Early Intervention",
  "Transition Services", "Vocational Rehabilitation", "Case Management",
];

const CONDITIONS_LIST = [
  "Autism / ASD", "ADHD / ADD", "Down Syndrome", "Cerebral Palsy",
  "Intellectual Disability", "Learning Disabilities", "Dyslexia",
  "Hearing Loss / Deafness", "Visual Impairment / Blindness", "Epilepsy",
  "Multiple Sclerosis", "Muscular Dystrophy", "Spina Bifida", "Tourette Syndrome",
  "Anxiety Disorders", "Depression", "Bipolar Disorder", "Schizophrenia",
  "Traumatic Brain Injury", "Fragile X Syndrome", "Rett Syndrome",
  "Angelman Syndrome", "Williams Syndrome", "Prader-Willi Syndrome",
  "Deafblindness", "All Disabilities",
];

export default function ListYourPractice() {
  const [step, setStep] = useState<Step>(1);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [websiteConfirm, setWebsiteConfirm] = useState("");
  const [form, setForm] = useState<FormData>({
    listingType: "",
    firstName: "", lastName: "", title: "", organization: "",
    phone: "", email: "", website: "",
    country: "", state: "", city: "", address: "", postalCode: "",
    bio: "", specialties: [], conditions: [],
    practiceType: "",
    acceptTerms: false, acceptPrivacy: false, newsletter: false,
  });

  // Image upload state
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageKey, setImageKey] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

  // Image crop state
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
  const [rawFileName, setRawFileName] = useState<string>("");
  const [rawMimeType, setRawMimeType] = useState<string>("image/jpeg");
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropRotate, setCropRotate] = useState(0);

  // Reset zoom/rotate when a new image is loaded
  useEffect(() => {
    if (cropModalOpen) {
      setCropZoom(1);
      setCropRotate(0);
    }
  }, [cropModalOpen]);

  const onImageLoad = useCallback((e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth: width, naturalHeight: height } = e.currentTarget;
    // Default to a centered 1:1 square crop
    const c = centerCrop(
      makeAspectCrop({ unit: "%", width: 80 }, 1, width, height),
      width,
      height
    );
    setCrop(c);
  }, []);

  const uploadImageMutation = trpc.practice.uploadImage.useMutation({
    onSuccess: (data) => {
      setImageUrl(data.url);
      setImageKey(data.key);
      setImageError(null);
    },
    onError: (err) => {
      setImageError(err.message || "Upload failed. Please try again.");
    },
  });

  const applyCrop = useCallback(() => {
    if (!completedCrop || !imgRef.current) return;
    const image = imgRef.current;
    const canvas = document.createElement("canvas");
    // When the user zooms in (cropZoom > 1), the CSS transform scales the rendered image
    // but the DOM element size stays the same. The crop pixel coords are in the unscaled
    // rendered space, so we must divide by cropZoom to get the correct natural-image region.
    const scaleX = (image.naturalWidth / image.width) / cropZoom;
    const scaleY = (image.naturalHeight / image.height) / cropZoom;
    // The crop origin also shifts because the zoom is centered — adjust the offset
    const offsetX = (image.width * (cropZoom - 1)) / 2;
    const offsetY = (image.height * (cropZoom - 1)) / 2;
    const srcX = (completedCrop.x + offsetX) * scaleX;
    const srcY = (completedCrop.y + offsetY) * scaleY;
    const cropW = completedCrop.width * scaleX;
    const cropH = completedCrop.height * scaleY;
    // Account for rotation: output canvas must be large enough to hold the rotated crop
    const rad = (cropRotate * Math.PI) / 180;
    const rotW = Math.abs(cropW * Math.cos(rad)) + Math.abs(cropH * Math.sin(rad));
    const rotH = Math.abs(cropW * Math.sin(rad)) + Math.abs(cropH * Math.cos(rad));
    canvas.width = Math.max(1, Math.round(rotW));
    canvas.height = Math.max(1, Math.round(rotH));
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.translate(rotW / 2, rotH / 2);
    ctx.rotate(rad);
    ctx.drawImage(
      image,
      srcX,
      srcY,
      cropW,
      cropH,
      -cropW / 2,
      -cropH / 2,
      cropW,
      cropH
    );
    const mimeType = rawMimeType === "image/gif" ? "image/png" : rawMimeType;
    const dataUrl = canvas.toDataURL(mimeType, 0.92);
    setImagePreview(dataUrl);
    setCropModalOpen(false);
    // Upload the cropped image
    const base64 = dataUrl.split(",")[1];
    const ext = mimeType.split("/")[1];
    const croppedFilename = rawFileName.replace(/\.[^.]+$/, `_cropped.${ext}`);
    uploadImageMutation.mutate({
      filename: croppedFilename,
      mimeType,
      base64Data: base64,
    });
  }, [completedCrop, rawMimeType, rawFileName, uploadImageMutation, cropRotate, cropZoom]);

  const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  const MAX_FILE_SIZE_MB = 5;
  const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset the input so the same file can be re-selected after an error
    const resetInput = () => { e.target.value = ""; };

    // Type validation — check both MIME type and file extension
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const allowedExts = ["jpg", "jpeg", "png", "webp", "gif"];
    if (!ALLOWED_MIME_TYPES.includes(file.type) || !allowedExts.includes(ext)) {
      setImageError(`Unsupported file type "${file.type || ext}". Please upload a JPG, PNG, WebP, or GIF image.`);
      resetInput();
      return;
    }

    // Size validation
    if (file.size > MAX_FILE_SIZE_BYTES) {
      const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
      setImageError(`File is too large (${sizeMB} MB). Maximum allowed size is ${MAX_FILE_SIZE_MB} MB.`);
      resetInput();
      return;
    }

    // Minimum size guard — reject suspiciously tiny files (< 1 KB)
    if (file.size < 1024) {
      setImageError("The selected file appears to be empty or corrupt. Please choose a different image.");
      resetInput();
      return;
    }
    setImageError(null);
    // Open crop modal instead of uploading immediately
    const reader = new FileReader();
    reader.onload = (ev) => {
      setRawImageSrc(ev.target?.result as string);
      setRawFileName(file.name);
      setRawMimeType(file.type);
      setCrop(undefined);
      setCompletedCrop(null);
      setCropModalOpen(true);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageUrl(null);
    setImageKey(null);
    setImageError(null);
    setRawImageSrc(null);
    setCropModalOpen(false);
  };

  const submitMutation = trpc.practice.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setServerError(null);
    },
    onError: (err) => {
      setServerError(err.message || "Submission failed. Please try again.");
    },
  });

  const update = useCallback((field: keyof FormData, value: unknown) => {
    setForm(prev => {
      if (prev[field] === value) return prev;
      return { ...prev, [field]: value };
    });
  }, []);

  const updateRegion = useCallback((country: FormData["country"]) => {
    setForm(prev => ({ ...prev, country, state: "" }));
    setErrors(prev => {
      const { country: _country, state: _state, ...remaining } = prev;
      return remaining;
    });
  }, []);

  const locationHierarchy = form.country ? LOCATION_HIERARCHY[form.country] : undefined;
  const locationLabel = locationHierarchy?.level2Label ?? "State / Province / Country";
  const locationOptions = locationHierarchy?.level2 ?? [];

  const toggleArray = (field: "specialties" | "conditions", val: string) => {
    setForm(prev => {
      const arr = prev[field] as string[];
      return { ...prev, [field]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] };
    });
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 1) {
      if (!form.listingType) e.listingType = "Please select a listing type";
      if (!form.practiceType) e.practiceType = "Please select a practice type";
    }
    if (step === 2) {
      if (!form.firstName.trim()) e.firstName = "First name is required";
      if (!form.lastName.trim()) e.lastName = "Last name is required";
      if (!form.email.trim()) e.email = "Email is required";
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address";
      if (!form.phone.trim()) e.phone = "Phone is required";
    }
    if (step === 3) {
      if (!form.country) e.country = "Country is required";
      if (!form.state) e.state = `Please select a ${locationLabel.toLowerCase()}`;
      if (!form.city.trim()) e.city = "City is required";
      if (!form.bio.trim()) e.bio = "Description is required";
      if (form.specialties.length === 0) e.specialties = "Select at least one specialization";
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

  const handleSubmit = () => {
    if (!validate()) return;
    if (!form.country || !form.practiceType) return;
    setServerError(null);
    submitMutation.mutate({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone || undefined,
      organization: form.organization || undefined,
      title: form.title || undefined,
      practiceType: form.practiceType as Exclude<FormData["practiceType"], "">,
      specialties: form.specialties.join(", ") || undefined,
      conditions: form.conditions.join(", ") || undefined,
      address: form.address || undefined,
      city: form.city || undefined,
      state: form.state || undefined,
      country: form.country as Exclude<FormData["country"], "">,
      postalCode: form.postalCode || undefined,
      website: form.website || undefined,
      bio: form.bio || undefined,
      imageUrl: imageUrl || undefined,
      imageKey: imageKey || undefined,
      websiteConfirm,
    });
  };

  const stepLabels = ["Listing Type", "Basic Info", "Location & Details", "Verification"];

  if (submitted) {
    return (
    <>
    <SEO title="List Your Practice — Ability Village" description="Add your disability-focused practice or organization to the Ability Village directory." url="/list-your-practice" />
<div className="min-h-screen" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="py-24 px-4 pt-[120px]">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "oklch(0.90 0.08 192)" }}>
              <CheckCircle2 className="w-10 h-10" style={{ color: "oklch(0.48 0.12 192)" }} />
            </div>
            <h1 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
              Application Submitted!
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Thank you for applying to list your {form.listingType === "organization" ? "organization" : "practice"} on Ability Village.
              Our verification team will review your application within <strong>2–3 business days</strong>.
            </p>
            <div className="bg-white rounded-2xl border border-gray-200 p-6 text-left mb-8 space-y-4">
              <h3 className="font-semibold text-gray-800 text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>What happens next?</h3>
              {[
                { icon: Mail, title: "Confirmation email sent", desc: `We've sent a confirmation to ${form.email}` },
                { icon: Shield, title: "Verification review", desc: "Our team verifies credentials and information (2–3 business days)" },
                { icon: CheckCircle2, title: "Approval notification", desc: "You'll receive an email when your listing is approved" },
                { icon: Star, title: "Go live on Ability Village", desc: "Your listing will be visible to thousands of families and professionals" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: "oklch(0.93 0.05 192)" }}>
                    <Icon className="w-4 h-4" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{title}</p>
                    <p className="text-gray-500 text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/directory">
              <Button className="text-white px-8" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                Browse the Directory
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />
      <main className="relative pt-[88px]">
        <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
        {/* Hero */}
        <section className="text-white py-16 px-4" style={{ backgroundColor: "oklch(0.30 0.08 192)" }}>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "oklch(0.80 0.08 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span>List Your Practice</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              List Your Practice or Organization
            </h1>
            <p className="text-lg max-w-2xl mb-8" style={{ color: "oklch(0.88 0.06 192)" }}>
              Join thousands of verified professionals and organizations helping families navigate
              disability and special needs support across the USA, Canada, UK, and Europe.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Globe, label: "International reach" },
                { icon: Shield, label: "Verified badge" },
                { icon: Star, label: "Free basic listing" },
                { icon: Clock, label: "Live in 2–3 days" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2" style={{ color: "oklch(0.88 0.06 192)" }}>
                  <Icon className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.72 0.15 55)" }} />
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Progress Steps */}
        <section className="bg-white border-b border-gray-200 py-4 px-4 sticky top-[88px] z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
              {stepLabels.map((label, i) => {
                const n = i + 1;
                const isActive = n === step;
                const isDone = n < step;
                return (
                  <div key={label} className="flex items-center gap-2 flex-1">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 transition-colors"
                      style={{
                        backgroundColor: isDone || isActive ? "oklch(0.48 0.12 192)" : "oklch(0.92 0.01 240)",
                        color: isDone || isActive ? "white" : "oklch(0.55 0.02 240)",
                      }}>
                      {isDone ? <CheckCircle2 className="w-4 h-4" /> : n}
                    </div>
                    <span className="text-sm hidden sm:block font-medium"
                      style={{ color: isActive ? "oklch(0.48 0.12 192)" : isDone ? "oklch(0.48 0.12 192)" : "oklch(0.50 0.02 240)" }}>
                      {label}
                    </span>
                    {i < 3 && <div className="flex-1 h-0.5 mx-2" style={{ backgroundColor: isDone ? "oklch(0.48 0.12 192)" : "oklch(0.90 0.01 240)" }} />}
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
                <h2 id="listing-type-label" className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  What are you listing?
                </h2>
                <p className="text-gray-500 mb-8">Choose the type that best describes your listing.</p>

                <div role="group" aria-labelledby="listing-type-label" className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      value: "individual" as const,
                      icon: User,
                      title: "Individual Professional",
                      desc: "Therapist, psychologist, dentist, social worker, advocate, or other professional",
                      examples: ["Speech Therapist", "ABA Therapist", "Special Ed Teacher", "Disability Lawyer"],
                    },
                    {
                      value: "organization" as const,
                      icon: Building2,
                      title: "Organization or Clinic",
                      desc: "Nonprofit, clinic, school, support group, or service provider",
                      examples: ["Autism Center", "Dental Clinic", "Support Group", "Advocacy Org"],
                    },
                  ].map(({ value, icon: Icon, title, desc, examples }) => (
                    <button
                      key={value}
                      onClick={() => update("listingType", value)}
                      aria-pressed={form.listingType === value}
                      className="p-6 rounded-2xl border-2 text-left transition-all"
                      style={{
                        borderColor: form.listingType === value ? "oklch(0.48 0.12 192)" : "oklch(0.88 0.01 240)",
                        backgroundColor: form.listingType === value ? "oklch(0.95 0.04 192)" : "white",
                      }}
                    >
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                        style={{
                          backgroundColor: form.listingType === value ? "oklch(0.48 0.12 192)" : "oklch(0.93 0.01 240)",
                          color: form.listingType === value ? "white" : "oklch(0.55 0.02 240)",
                        }}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold text-gray-800 text-lg mb-2">{title}</h3>
                      <p className="text-gray-500 text-sm mb-3">{desc}</p>
                      <div className="flex flex-wrap gap-1">
                        {examples.map(ex => (
                          <span key={ex} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{ex}</span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
                {errors.listingType && (
                  <p className="text-red-700 text-sm flex items-center gap-1 mb-4">
                    <AlertCircle className="w-4 h-4" /> {errors.listingType}
                  </p>
                )}

                {/* Practice Type */}
                <div className="mt-6">
                  <label htmlFor="listing-practice-type" className="block text-sm font-medium text-gray-700 mb-2">Practice / Service Type *</label>
                  <select
                    id="listing-practice-type"
                    value={form.practiceType}
                    onChange={e => update("practiceType", e.target.value)}
                    className="w-full rounded-xl border px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2"
                    style={{
                      borderColor: errors.practiceType ? "oklch(0.55 0.20 25)" : "oklch(0.85 0.01 240)",
                      outlineColor: "oklch(0.48 0.12 192)",
                    }}
                  >
                    <option value="">Select practice type...</option>
                    {PRACTICE_TYPES.map(pt => (
                      <option key={pt.value} value={pt.value}>{pt.label}</option>
                    ))}
                  </select>
                  {errors.practiceType && <p className="text-red-700 text-xs mt-1">{errors.practiceType}</p>}
                </div>
              </div>
            )}

            {/* Step 2 — Basic Info */}
            {step === 2 && (
              <div>
                <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Basic Information
                </h2>
                <p className="text-gray-500 mb-8">Tell us about yourself or your organization.</p>
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="listing-first-name" className="block text-sm font-medium text-gray-700 mb-1.5">First Name *</label>
                      <Input
                        id="listing-first-name"
                        value={form.firstName}
                        onChange={e => update("firstName", e.target.value)}
                        placeholder="e.g. Sarah"
                        className={errors.firstName ? "border-red-400" : ""}
                      />
                      {errors.firstName && <p className="text-red-700 text-xs mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label htmlFor="listing-last-name" className="block text-sm font-medium text-gray-700 mb-1.5">Last Name *</label>
                      <Input
                        id="listing-last-name"
                        value={form.lastName}
                        onChange={e => update("lastName", e.target.value)}
                        placeholder="e.g. Johnson"
                        className={errors.lastName ? "border-red-400" : ""}
                      />
                      {errors.lastName && <p className="text-red-700 text-xs mt-1">{errors.lastName}</p>}
                    </div>
                  </div>

                  {form.listingType === "individual" && (
                    <div>
                      <label htmlFor="listing-title" className="block text-sm font-medium text-gray-700 mb-1.5">Professional Title</label>
                      <Input
                        id="listing-title"
                        value={form.title}
                        onChange={e => update("title", e.target.value)}
                        placeholder="e.g. Board Certified Behavior Analyst (BCBA)"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="listing-organization" className="block text-sm font-medium text-gray-700 mb-1.5">
                      {form.listingType === "organization" ? "Organization Name" : "Practice / Organization Name"}
                    </label>
                    <Input
                      id="listing-organization"
                      value={form.organization}
                      onChange={e => update("organization", e.target.value)}
                      placeholder="e.g. Bright Futures Therapy Center (optional)"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="listing-email" className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                        <Input
                          id="listing-email"
                          type="email"
                          value={form.email}
                          onChange={e => update("email", e.target.value)}
                          placeholder="your@email.com"
                          className={`pl-9 ${errors.email ? "border-red-400" : ""}`}
                        />
                      </div>
                      {errors.email && <p className="text-red-700 text-xs mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="listing-phone" className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                        <Input
                          id="listing-phone"
                          type="tel"
                          value={form.phone}
                          onChange={e => update("phone", e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className={`pl-9 ${errors.phone ? "border-red-400" : ""}`}
                        />
                      </div>
                      {errors.phone && <p className="text-red-700 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="listing-website" className="block text-sm font-medium text-gray-700 mb-1.5">Website</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                      <Input
                        id="listing-website"
                        type="url"
                        value={form.website}
                        onChange={e => update("website", e.target.value)}
                        placeholder="https://www.yourwebsite.com"
                        className="pl-9"
                      />
                    </div>
                  </div>

                  {/* Logo / Photo Upload */}
                  <div>
                    <label htmlFor="listing-image" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Logo or Photo <span className="text-gray-600 font-normal">(optional)</span>
                    </label>
                    <p className="text-xs text-gray-500 mb-3">Upload your clinic logo or a professional photo. JPG, PNG, or WebP — max 5 MB.</p>

                    {imagePreview ? (
                      <div className="flex items-start gap-4">
                        {/* Thumbnail with upload/success overlay */}
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-200 flex-shrink-0 group">
                          <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                          {uploadImageMutation.isPending && (
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                              <Loader2 className="w-5 h-5 text-white animate-spin" />
                            </div>
                          )}
                          {imageUrl && (
                            <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                              <CheckCircle2 className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>

                        {/* Status + action buttons */}
                        <div className="flex-1 min-w-0">
                          {uploadImageMutation.isPending && (
                            <p className="text-sm text-gray-500 flex items-center gap-1.5 mb-2">
                              <Loader2 className="w-3.5 h-3.5 animate-spin flex-shrink-0" /> Uploading image…
                            </p>
                          )}
                          {imageUrl && !uploadImageMutation.isPending && (
                            <p className="text-sm text-green-600 flex items-center gap-1.5 mb-2">
                              <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" /> Image uploaded successfully
                            </p>
                          )}
                          {imageError && (
                            <p className="text-sm text-red-700 flex items-center gap-1.5 mb-2">
                              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {imageError}
                            </p>
                          )}

                          {/* Prominent action buttons */}
                          <div className="flex flex-wrap gap-2 mt-1">
                            {/* Change image — re-opens file picker */}
                            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-medium text-gray-700 hover:border-[oklch(0.48_0.12_192)] hover:text-[oklch(0.48_0.12_192)] cursor-pointer transition-all duration-150 focus-within:ring-2 focus-within:ring-teal-700 focus-within:ring-offset-2">
                              <ImagePlus className="w-3.5 h-3.5" />
                              Change image
                              <input
                                id="listing-image"
                                type="file"
                                accept="image/jpeg,image/png,image/gif,image/webp"
                                className="sr-only"
                                onChange={handleImageChange}
                              />
                            </label>

                            {/* Remove image — clears selection */}
                            <button
                              type="button"
                              onClick={removeImage}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-600 hover:bg-red-100 hover:border-red-300 transition-all duration-150"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Remove image
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <label
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[oklch(0.48_0.12_192)] hover:bg-[oklch(0.97_0.02_192)] transition-all duration-200 group focus-within:ring-2 focus-within:ring-teal-700 focus-within:ring-offset-2"
                      >
                        <div className="flex flex-col items-center gap-2 text-gray-600 group-hover:text-[oklch(0.48_0.12_192)] transition-colors">
                          <ImagePlus className="w-8 h-8" />
                          <span className="text-sm font-medium">Click to upload image</span>
                          <span className="text-xs">JPG, PNG, WebP up to 5 MB</span>
                        </div>
                        <input
                          id="listing-image"
                          type="file"
                          accept="image/jpeg,image/png,image/gif,image/webp"
                          className="sr-only"
                          onChange={handleImageChange}
                        />
                      </label>
                    )}
                    {imageError && !imagePreview && (
                      <p className="text-red-700 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {imageError}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 — Location & Details */}
            {step === 3 && (
              <div>
                <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Location & Details
                </h2>
                <p className="text-gray-500 mb-8">Help families find you by location and specialization.</p>
                <div className="space-y-6">
                  {/* Location */}
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                      <MapPin className="w-4 h-4" style={{ color: "oklch(0.48 0.12 192)" }} /> Location
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="listing-region" className="block text-sm font-medium text-gray-700 mb-1.5">Region *</label>
                        <select
                          id="listing-region"
                          name="region"
                          value={form.country}
                          onChange={e => updateRegion(e.target.value as FormData["country"])}
                          className="w-full rounded-xl border px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2"
                          style={{ borderColor: errors.country ? "oklch(0.55 0.20 25)" : "oklch(0.85 0.01 240)" }}
                        >
                          <option value="">Select region...</option>
                          {COUNTRIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                        </select>
                        <p className="mt-1 text-xs text-gray-500">Choose the broad service region first. The next dropdown will show only valid locations for it.</p>
                        {errors.country && <p className="text-red-700 text-xs mt-1">{errors.country}</p>}
                      </div>
                      <div>
                        <label htmlFor="listing-location" className="block text-sm font-medium text-gray-700 mb-1.5">{locationLabel} *</label>
                        <select
                          id="listing-location"
                          name="state"
                          value={form.state}
                          onChange={e => update("state", e.target.value)}
                          disabled={!form.country}
                          className="w-full rounded-xl border px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-600"
                          style={{ borderColor: errors.state ? "oklch(0.55 0.20 25)" : "oklch(0.85 0.01 240)" }}
                        >
                          <option value="">{form.country ? `Select ${locationLabel.toLowerCase()}...` : "Select a region first"}</option>
                          {locationOptions.map(option => <option key={option.value} value={option.label}>{option.label}</option>)}
                        </select>
                        {errors.state && <p className="text-red-700 text-xs mt-1">{errors.state}</p>}
                      </div>
                      <div>
                        <label htmlFor="listing-city" className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
                        <Input
                          id="listing-city"
                          name="city"
                          autoComplete="address-level2"
                          value={form.city}
                          onChange={e => update("city", e.target.value)}
                          placeholder="e.g. Toronto"
                          className={errors.city ? "border-red-400" : ""}
                        />
                        {errors.city && <p className="text-red-700 text-xs mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <label htmlFor="listing-postal-code" className="block text-sm font-medium text-gray-700 mb-1.5">Postal / ZIP Code</label>
                        <Input
                          id="listing-postal-code"
                          name="postalCode"
                          autoComplete="postal-code"
                          value={form.postalCode}
                          onChange={e => update("postalCode", e.target.value)}
                          placeholder="e.g. M5V 3A8"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                        <label htmlFor="listing-address" className="block text-sm font-medium text-gray-700 mb-1.5">Street Address</label>
                        <Input
                          id="listing-address"
                          name="address"
                          autoComplete="street-address"
                        value={form.address}
                        onChange={e => update("address", e.target.value)}
                        placeholder="e.g. 123 Main Street, Suite 200"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="listing-description" className="block text-sm font-medium text-gray-700 mb-1.5">Description *</label>
                    <Textarea
                      id="listing-description"
                      value={form.bio}
                      onChange={e => update("bio", e.target.value)}
                      placeholder="Describe your practice, services, approach, and what makes you unique. This is what families will read first."
                      rows={4}
                      className={errors.bio ? "border-red-400" : ""}
                    />
                    <p className="text-xs text-gray-600 mt-1">{form.bio.length}/3000 characters</p>
                    {errors.bio && <p className="text-red-700 text-xs mt-1">{errors.bio}</p>}
                  </div>

                  {/* Specializations */}
                  <div>
                    <p id="listing-specializations-label" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Specializations * <span className="text-gray-600 font-normal">(select all that apply)</span>
                    </p>
                    <div role="group" aria-labelledby="listing-specializations-label" className="flex flex-wrap gap-2">
                      {SPECIALIZATIONS.map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleArray("specialties", s)}
                          aria-pressed={form.specialties.includes(s)}
                          className="px-3 py-1.5 rounded-full text-sm border transition-colors"
                          style={{
                            backgroundColor: form.specialties.includes(s) ? "oklch(0.48 0.12 192)" : "white",
                            borderColor: form.specialties.includes(s) ? "oklch(0.48 0.12 192)" : "oklch(0.85 0.01 240)",
                            color: form.specialties.includes(s) ? "white" : "oklch(0.40 0.02 240)",
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {errors.specialties && <p className="text-red-700 text-xs mt-1">{errors.specialties}</p>}
                  </div>

                  {/* Conditions */}
                  <div>
                    <p id="listing-conditions-label" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Conditions Served * <span className="text-gray-600 font-normal">(select all that apply)</span>
                    </p>
                    <div role="group" aria-labelledby="listing-conditions-label" className="flex flex-wrap gap-2">
                      {CONDITIONS_LIST.map(c => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => toggleArray("conditions", c)}
                          aria-pressed={form.conditions.includes(c)}
                          className="px-3 py-1.5 rounded-full text-sm border transition-colors"
                          style={{
                            backgroundColor: form.conditions.includes(c) ? "oklch(0.72 0.15 55)" : "white",
                            borderColor: form.conditions.includes(c) ? "oklch(0.72 0.15 55)" : "oklch(0.85 0.01 240)",
                            color: form.conditions.includes(c) ? "oklch(0.22 0.06 240)" : "oklch(0.40 0.02 240)",
                          }}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                    {errors.conditions && <p className="text-red-700 text-xs mt-1">{errors.conditions}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4 — Verification */}
            {step === 4 && (
              <div>
                <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Review & Submit
                </h2>
                <p className="text-gray-500 mb-8">
                  Review your listing details and accept our terms to submit your application.
                </p>
                <div className="space-y-6">
                  {/* Summary */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-5">
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                      <FileText className="w-4 h-4" style={{ color: "oklch(0.48 0.12 192)" }} /> Listing Summary
                    </h3>
                    <div className="space-y-2 text-sm">
                      {[
                        { label: "Name", value: `${form.firstName} ${form.lastName}` },
                        { label: "Type", value: form.listingType },
                        { label: "Practice Type", value: PRACTICE_TYPES.find(p => p.value === form.practiceType)?.label },
                        { label: "Email", value: form.email },
                        { label: "Location", value: [form.city, form.state, COUNTRIES.find(c => c.value === form.country)?.label].filter(Boolean).join(", ") || "—" },
                        { label: "Specializations", value: `${form.specialties.length} selected` },
                        { label: "Conditions", value: `${form.conditions.length} selected` },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
                          <span className="text-gray-500">{label}</span>
                          <span className="font-medium text-gray-800 capitalize">{value || "—"}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="space-y-3">
                    {[
                      { field: "acceptTerms" as const, label: "I agree to the Ability Village Terms of Service and understand my listing will be reviewed before going live.", required: true },
                      { field: "acceptPrivacy" as const, label: "I agree to the Ability Village Privacy Policy and consent to my information being displayed in the directory.", required: true },
                      { field: "newsletter" as const, label: "I'd like to receive updates about Ability Village features, resources, and community news.", required: false },
                    ].map(({ field, label, required }) => (
                      <label key={field} className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form[field] as boolean}
                          onChange={e => update(field, e.target.checked)}
                          className="mt-0.5 w-4 h-4 rounded border-gray-300 focus:ring-2"
                          style={{ accentColor: "oklch(0.48 0.12 192)" }}
                        />
                        <span className="text-sm text-gray-600">
                          {label} {required && <span className="text-red-700">*</span>}
                        </span>
                      </label>
                    ))}
                    {errors.acceptTerms && <p className="text-red-700 text-xs">{errors.acceptTerms}</p>}
                    {errors.acceptPrivacy && <p className="text-red-700 text-xs">{errors.acceptPrivacy}</p>}
                  </div>

                  {/* Server error */}
                  {serverError && (
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
                      <AlertCircle className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-700">{serverError}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-200">
              {step > 1 ? (
                <Button variant="outline" onClick={back} className="flex items-center gap-2" disabled={submitMutation.isPending}>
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
                <Button onClick={next} className="text-white px-8" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                  Continue <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={submitMutation.isPending}
                  className="text-white px-8 flex items-center gap-2"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)", color: "oklch(0.22 0.06 240)" }}
                >
                  {submitMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Application <CheckCircle2 className="w-4 h-4" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Image Crop Modal */}
      <Dialog open={cropModalOpen} onOpenChange={(open) => { if (!open) setCropModalOpen(false); }}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Crop Your Image</DialogTitle>
            <p className="text-sm text-gray-500 mt-1">Drag the handles to adjust the crop area. The cropped image will be uploaded after you click Apply.</p>
          </DialogHeader>

          <div className="flex justify-center my-4 max-h-[360px] overflow-auto">
            {rawImageSrc && (
              <ReactCrop
                crop={crop}
                onChange={(c) => setCrop(c)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={1}
                minWidth={50}
                minHeight={50}
                circularCrop={false}
              >
                <img
                  ref={imgRef}
                  src={rawImageSrc}
                  alt="Crop preview"
                  onLoad={onImageLoad}
                  style={{
                    maxHeight: "320px",
                    maxWidth: "100%",
                    objectFit: "contain",
                    transform: `scale(${cropZoom}) rotate(${cropRotate}deg)`,
                    transformOrigin: "center",
                    transition: "transform 0.15s ease-out",
                  }}
                />
              </ReactCrop>
            )}
          </div>

          {/* Zoom & Rotate controls */}
          <div className="grid grid-cols-2 gap-4 px-1 mb-3">
            {/* Zoom */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="listing-crop-zoom" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Zoom</label>
                <span className="text-xs text-teal-700 font-medium">{Math.round(cropZoom * 100)}%</span>
              </div>
              <input
                id="listing-crop-zoom"
                type="range"
                min={0.5}
                max={3}
                step={0.05}
                value={cropZoom}
                onChange={e => setCropZoom(Number(e.target.value))}
                className="w-full h-1.5 rounded-full accent-teal-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-600 mt-0.5">
                <span>50%</span><span>300%</span>
              </div>
            </div>
            {/* Rotate */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="listing-crop-rotate" className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Rotate</label>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-teal-700 font-medium">{cropRotate}°</span>
                  {cropRotate !== 0 && (
                    <button
                      type="button"
                      onClick={() => setCropRotate(0)}
                      className="text-xs text-gray-600 hover:text-gray-600 underline"
                    >Reset</button>
                  )}
                </div>
              </div>
              <input
                id="listing-crop-rotate"
                type="range"
                min={-180}
                max={180}
                step={1}
                value={cropRotate}
                onChange={e => setCropRotate(Number(e.target.value))}
                className="w-full h-1.5 rounded-full accent-teal-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-600 mt-0.5">
                <span>-180°</span><span>+180°</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-center text-gray-600 mb-2">
            Tip: The crop defaults to a 1:1 square, ideal for logos. Drag to resize or reposition.
          </p>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setCropModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={applyCrop}
              disabled={!completedCrop}
              style={{ backgroundColor: "oklch(0.48 0.12 192)", color: "white" }}
            >
              Apply Crop & Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
