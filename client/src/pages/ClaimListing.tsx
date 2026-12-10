/* Ability Village — Claim Your Listing Page
   3-step flow: (1) Find your listing, (2) Verify your identity, (3) Submit proof
   Design: Grounded Warmth — Playfair Display + DM Sans, teal/orange palette
*/
import { useEffect, useState, useRef } from "react";
import { Link, useRoute, useSearch } from "wouter";
import {
  Search, CheckCircle2, Shield, Upload, ChevronRight,
  ChevronLeft, Building2, Phone, Globe, FileText,
  BadgeCheck, AlertCircle, Loader2, X, ExternalLink
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import SEO from "@/components/SEO";
import HoneypotField from "@/components/forms/HoneypotField";

type Step = 1 | 2 | 3 | 4;

type ProofType = "website" | "license" | "document" | "other";

const PROOF_TYPE_LABELS: Record<ProofType, { label: string; placeholder: string; hint: string }> = {
  website: {
    label: "Website URL",
    placeholder: "https://yourpractice.com",
    hint: "Enter the URL of your professional website that matches the listing.",
  },
  license: {
    label: "License / Registration Number",
    placeholder: "e.g. LPC-12345 or NPI 1234567890",
    hint: "Enter your professional license or registration number.",
  },
  document: {
    label: "Upload a Document",
    placeholder: "",
    hint: "Upload a PDF, image, or scan of your license, certificate, or business registration.",
  },
  other: {
    label: "Describe Your Proof",
    placeholder: "Explain how you can verify your connection to this listing...",
    hint: "Describe any other evidence that proves you are associated with this listing.",
  },
};

type ClaimableListing = { id: string; name: string; type: string; city: string; state: string; country: string; category: string; website: string | null; verified: boolean };

const toClaimable = (row: { id: number | string; name: string; type?: string | null; city?: string | null; state?: string | null; country?: string | null; category?: string | null; website?: string | null; verified?: boolean }): ClaimableListing => ({
  id: String(row.id), name: row.name, type: row.type ?? "Listing", city: row.city ?? "", state: row.state ?? "", country: row.country ?? "", category: row.category ?? "", website: row.website ?? null, verified: Boolean(row.verified),
});

export default function ClaimListingPage() {
  const searchStr = useSearch();
  const params = new URLSearchParams(searchStr);
  // Directory cards link to /claim-listing/<id>; older links use ?id=<id>.
  const [, routeParams] = useRoute("/claim-listing/:id");
  const preselectedId = routeParams?.id ?? params.get("id") ?? "";
  const numericId = /^\d{1,10}$/.test(preselectedId) ? Number(preselectedId) : null;

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<Step>(numericId ? 2 : 1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedListing, setSelectedListing] = useState<ClaimableListing | null>(null);
  const preselected = trpc.directory.getListingPage.useQuery({ id: numericId ?? 0 }, { enabled: numericId !== null });
  useEffect(() => {
    if (preselected.data && !selectedListing) setSelectedListing(toClaimable(preselected.data));
    if (preselected.isFetched && !preselected.data && step === 2 && !selectedListing) setStep(1);
  }, [preselected.data, preselected.isFetched]); // eslint-disable-line react-hooks/exhaustive-deps

  // Step 2 — identity
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");

  // Step 3 — proof
  const [proofType, setProofType] = useState<ProofType>("website");
  const [proofValue, setProofValue] = useState("");
  const [message, setMessage] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofDocUrl, setProofDocUrl] = useState("");
  const [proofDocKey, setProofDocKey] = useState("");
  const [uploading, setUploading] = useState(false);
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const uploadProof = trpc.claim.uploadProof.useMutation();
  const submitClaim = trpc.claim.submit.useMutation();

  // Search results come from the full directory database.
  const trimmedQuery = searchQuery.trim();
  const searchQueryResult = trpc.directory.search.useQuery({ query: trimmedQuery, limit: 10, offset: 0, type: "all" }, { enabled: trimmedQuery.length >= 2 });
  const searchResults: ClaimableListing[] = trimmedQuery.length >= 2 ? (searchQueryResult.data?.results ?? []).map(toClaimable) : [];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File too large — maximum file size is 5 MB.");
      return;
    }
    setProofFile(file);
    setUploading(true);
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(",")[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const result = await uploadProof.mutateAsync({
        filename: file.name,
        mimeType: file.type,
        base64Data,
      });
      setProofDocUrl(result.url);
      setProofDocKey(result.key);
      toast.success("Document uploaded securely.");
    } catch {
      toast.error("Upload failed — please try again.");
      setProofFile(null);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedListing) return;
    try {
      await submitClaim.mutateAsync({
        listingId: selectedListing.id,
        listingName: selectedListing.name,
        name,
        email,
        phone: phone || undefined,
        title: title || undefined,
        organization: organization || undefined,
        proofType,
        proofValue: proofType === "document" ? (proofDocUrl || "uploaded") : proofValue,
        proofDocUrl: proofDocUrl || undefined,
        proofDocKey: proofDocKey || undefined,
        message: message || undefined,
        websiteConfirm,
      });
      setStep(4);
    } catch {
      toast.error("Submission failed — please check your details and try again.");
    }
  };

  const canProceedStep2 = name.trim() && email.trim() && email.includes("@");
  const canProceedStep3 = proofType === "document"
    ? !!proofDocUrl
    : proofValue.trim().length >= 3;

  return (
    <>
    <SEO title="Claim Your Listing — Ability Village" description="Claim and manage your professional or organization listing on Ability Village." url="/claim-listing" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />
      <main className="relative flex-1 pt-[88px]">
        <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
        {/* Hero */}
        <section className="py-14" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.30 0.08 220) 100%)" }}>
          <div className="container">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Link href="/directory" className="text-teal-300 hover:text-white text-sm transition-colors">Directory</Link>
                <ChevronRight className="h-3 w-3 text-teal-400" />
                <span className="text-white text-sm">Claim Your Listing</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Claim Your Listing
              </h1>
              <p className="text-gray-200 text-lg leading-relaxed">
                Are you a professional or organization listed in our directory? Claim your listing to manage your profile, respond to inquiries, and earn a verified badge.
              </p>
            </div>
          </div>
        </section>

        {/* Progress bar */}
        {step < 4 && (
          <div className="bg-white border-b border-gray-100 py-4">
            <div className="container">
              <div className="flex items-center gap-2 max-w-lg">
                {([1, 2, 3] as const).map((s) => (
                  <div key={s} className="flex items-center gap-2 flex-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      step > s ? "text-white" : step === s ? "text-white" : "bg-gray-100 text-gray-400"
                    }`} style={step >= s ? { backgroundColor: "oklch(0.48 0.12 192)" } : {}}>
                      {step > s ? <CheckCircle2 className="h-4 w-4" /> : s}
                    </div>
                    <span className={`text-sm font-medium hidden sm:block ${step >= s ? "text-gray-800" : "text-gray-400"}`}>
                      {s === 1 ? "Find Listing" : s === 2 ? "Your Details" : "Submit Proof"}
                    </span>
                    {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? "" : "bg-gray-200"}`} style={step > s ? { backgroundColor: "oklch(0.48 0.12 192)" } : {}} />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="container py-10">
          <div className="max-w-2xl mx-auto">

            {/* STEP 1 — Find listing */}
            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Find Your Listing
                </h2>
                <p className="text-gray-500 mb-6">Search for your practice or organization in our directory.</p>

                <div className="relative mb-4">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, city, or category..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm"
                    style={{ "--tw-ring-color": "oklch(0.48 0.12 192 / 0.3)" } as React.CSSProperties}
                  />
                </div>

                {searchResults.length > 0 && (
                  <div className="space-y-2 mb-6">
                    {searchResults.map(listing => (
                      <button
                        key={listing.id}
                        onClick={() => { setSelectedListing(listing); setSearchQuery(""); }}
                        className={`w-full text-left p-4 rounded-xl border transition-all hover:shadow-md ${
                          selectedListing?.id === listing.id
                            ? "border-teal-400 bg-teal-50"
                            : "border-gray-200 hover:border-teal-300"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Building2 className="h-5 w-5 mt-0.5 flex-shrink-0 text-gray-400" />
                          <div>
                            <div className="font-semibold text-gray-800 flex items-center gap-2">
                              {listing.name}
                              {listing.verified && <BadgeCheck className="h-4 w-4 text-teal-500" />}
                            </div>
                            <div className="text-sm text-gray-500">{listing.type} · {listing.city}, {listing.state} · {listing.country}</div>
                            <div className="text-xs text-gray-400 mt-0.5">{listing.category}</div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {selectedListing && (
                  <div className="p-4 rounded-xl border-2 mb-6" style={{ borderColor: "oklch(0.48 0.12 192)", backgroundColor: "oklch(0.97 0.02 192)" }}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                        <div>
                          <div className="font-bold text-gray-800">{selectedListing.name}</div>
                          <div className="text-sm text-gray-600">{selectedListing.type} · {selectedListing.city}, {selectedListing.state}</div>
                          {selectedListing.website && (
                            <a href={selectedListing.website} target="_blank" rel="noopener noreferrer" className="text-xs text-teal-600 hover:underline flex items-center gap-1 mt-1">
                              <Globe className="h-3 w-3" /> {selectedListing.website}
                            </a>
                          )}
                        </div>
                      </div>
                      <button onClick={() => setSelectedListing(null)} className="text-gray-400 hover:text-gray-600">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {!selectedListing && searchQuery.trim().length >= 2 && searchResults.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Search className="h-10 w-10 mx-auto mb-3 text-gray-300" />
                    <p className="font-medium">No listings found for "{searchQuery}"</p>
                    <p className="text-sm mt-1">Try a different name or city, or <Link href="/list-your-practice" className="text-teal-600 hover:underline">submit a new listing</Link>.</p>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-500">
                    Not listed yet? <Link href="/list-your-practice" className="text-teal-600 hover:underline">Add your practice</Link>
                  </p>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!selectedListing}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                  >
                    Continue <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 — Your details */}
            {step === 2 && selectedListing && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Your Details
                </h2>
                <p className="text-gray-500 mb-2">Tell us who you are and your connection to this listing.</p>

                {/* Selected listing summary */}
                <div className="flex items-center gap-3 p-3 rounded-lg mb-6" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
                  <Building2 className="h-4 w-4 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                  <span className="text-sm font-medium text-gray-700">Claiming: <strong>{selectedListing.name}</strong></span>
                  <button onClick={() => setStep(1)} className="ml-auto text-xs text-teal-600 hover:underline">Change</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Dr. Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address <span className="text-red-500">*</span></label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Title / Role</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Director, Licensed Therapist..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm" />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Organization / Practice Name</label>
                  <input type="text" value={organization} onChange={e => setOrganization(e.target.value)} placeholder="Same as listing, or your employer..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm" />
                </div>

                <div className="flex justify-between pt-4 border-t border-gray-100">
                  <button onClick={() => setStep(1)} className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors">
                    <ChevronLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!canProceedStep2}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                  >
                    Continue <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 — Submit proof */}
            {step === 3 && selectedListing && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Verify Ownership
                </h2>
                <p className="text-gray-500 mb-6">Provide proof that you are associated with this listing. Our team will review your claim within 3–5 business days.</p>

                {/* Proof type selector */}
                <div className="mb-5">
                  <label className="block text-sm font-medium text-gray-700 mb-2">How would you like to verify? <span className="text-red-500">*</span></label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(["website", "license", "document", "other"] as ProofType[]).map(pt => (
                      <button
                        key={pt}
                        onClick={() => { setProofType(pt); setProofValue(""); setProofFile(null); setProofDocUrl(""); }}
                        className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                          proofType === pt ? "border-teal-400 text-teal-700 bg-teal-50" : "border-gray-200 text-gray-600 hover:border-teal-200"
                        }`}
                      >
                        {pt === "website" ? <Globe className="h-4 w-4 mx-auto mb-1" /> :
                         pt === "license" ? <BadgeCheck className="h-4 w-4 mx-auto mb-1" /> :
                         pt === "document" ? <FileText className="h-4 w-4 mx-auto mb-1" /> :
                         <Shield className="h-4 w-4 mx-auto mb-1" />}
                        {pt.charAt(0).toUpperCase() + pt.slice(1)}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">{PROOF_TYPE_LABELS[proofType].hint}</p>
                </div>

                {/* Proof value input */}
                {proofType === "document" ? (
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Upload Document <span className="text-red-500">*</span></label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                        proofDocUrl ? "border-teal-400 bg-teal-50" : "border-gray-200 hover:border-teal-300"
                      }`}
                    >
                      <input ref={fileInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" onChange={handleFileChange} className="hidden" />
                      {uploading ? (
                        <div className="flex flex-col items-center gap-2">
                          <Loader2 className="h-8 w-8 animate-spin text-teal-500" />
                          <p className="text-sm text-gray-500">Uploading...</p>
                        </div>
                      ) : proofDocUrl ? (
                        <div className="flex flex-col items-center gap-2">
                          <CheckCircle2 className="h-8 w-8 text-teal-500" />
                          <p className="text-sm font-medium text-teal-700">{proofFile?.name ?? "Document uploaded"}</p>
                          <button onClick={e => { e.stopPropagation(); setProofFile(null); setProofDocUrl(""); setProofDocKey(""); }} className="text-xs text-gray-400 hover:text-red-500">Remove</button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="h-8 w-8 text-gray-300" />
                          <p className="text-sm text-gray-500">Click to upload PDF, JPG, or PNG</p>
                          <p className="text-xs text-gray-400">Max 5 MB</p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {PROOF_TYPE_LABELS[proofType].label} <span className="text-red-500">*</span>
                    </label>
                    {proofType === "other" ? (
                      <textarea
                        value={proofValue}
                        onChange={e => setProofValue(e.target.value)}
                        placeholder={PROOF_TYPE_LABELS[proofType].placeholder}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm resize-none"
                      />
                    ) : (
                      <input
                        type="text"
                        value={proofValue}
                        onChange={e => setProofValue(e.target.value)}
                        placeholder={PROOF_TYPE_LABELS[proofType].placeholder}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm"
                      />
                    )}
                  </div>
                )}

                {/* Optional message */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Message (optional)</label>
                  <textarea
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Any additional context about your claim..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 text-sm resize-none"
                  />
                </div>

                {/* Privacy note */}
                <div className="flex items-start gap-3 p-4 rounded-xl mb-6" style={{ backgroundColor: "oklch(0.97 0.02 55)" }}>
                  <Shield className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color: "oklch(0.60 0.16 55)" }} />
                  <p className="text-sm text-gray-600">
                    Your information is kept confidential and used only to verify your claim. We will not share your details with third parties.
                  </p>
                </div>

                <div className="flex justify-between pt-4 border-t border-gray-100">
                  <button onClick={() => setStep(2)} className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-colors">
                    <ChevronLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={!canProceedStep3 || submitClaim.isPending}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                  >
                    {submitClaim.isPending ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</> : <><CheckCircle2 className="h-4 w-4" /> Submit Claim</>}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4 — Success */}
            {step === 4 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: "oklch(0.92 0.06 192)" }}>
                  <CheckCircle2 className="h-8 w-8" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
                <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>
                  Claim Submitted!
                </h2>
                <p className="text-gray-600 mb-2 text-lg">
                  Thank you for claiming <strong>{selectedListing?.name}</strong>.
                </p>
                <p className="text-gray-500 mb-8">
                  Our team will review your claim and verify your proof within <strong>3–5 business days</strong>. You will receive an email at <strong>{email}</strong> once your claim is approved or if we need more information.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href="/directory" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    <ExternalLink className="h-4 w-4" /> Back to Directory
                  </Link>
                  <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors">
                    Go to Homepage
                  </Link>
                </div>

                {/* What happens next */}
                <div className="mt-10 text-left border-t border-gray-100 pt-8">
                  <h3 className="font-bold text-gray-800 mb-4">What happens next?</h3>
                  <div className="space-y-3">
                    {[
                      { icon: "1", text: "Our team reviews your claim and verifies the proof you provided." },
                      { icon: "2", text: "If approved, your listing is upgraded with a verified badge and you gain access to manage your profile." },
                      { icon: "3", text: "If we need more information, we will contact you at the email you provided." },
                    ].map(({ icon, text }) => (
                      <div key={icon} className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>{icon}</div>
                        <p className="text-sm text-gray-600 pt-0.5">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
    </>
  );
}
