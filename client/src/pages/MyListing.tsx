/**
 * Ability Village -- My Listing Professional Dashboard
 * Protected page for professionals with an approved claim to edit their listing profile.
 */
import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { toast } from "sonner";
import {
  User,
  Shield,
  Camera,
  Save,
  Loader2,
  Phone,
  Globe,
  FileText,
  Star,
  CheckCircle,
  ExternalLink,
  ArrowRight,
  Building2,
  MapPin,
} from "lucide-react";
import SEO from "@/components/SEO";

export default function MyListing() {
  const { user, loading, isAuthenticated } = useAuth();

  // Fetch the user's approved claim
  const {
    data: claim,
    isLoading: claimLoading,
    refetch: refetchClaim,
  } = trpc.profile.getMyClaim.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Form state -- initialised from claim data via useEffect
  const [bio, setBio] = useState("");
  const [specialties, setSpecialties] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileWebsite, setProfileWebsite] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoKey, setPhotoKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialise form fields once claim data arrives (useEffect avoids render-phase setState)
  const claimId = claim?.id;
  useEffect(() => {
    if (!claim) return;
    setBio(claim.bio ?? "");
    setSpecialties(claim.specialties ?? "");
    setProfilePhone(claim.profilePhone ?? "");
    setProfileWebsite(claim.profileWebsite ?? "");
    setPhotoUrl(claim.photoUrl ?? null);
    // Reset preview when claim data refreshes
    setPhotoPreview(null);
  }, [claimId]); // eslint-disable-line react-hooks/exhaustive-deps

  const uploadPhotoMutation = trpc.profile.uploadPhoto.useMutation({
    onSuccess: (data) => {
      setPhotoUrl(data.url);
      setPhotoKey(data.key);
      toast.success("Photo uploaded successfully");
    },
    onError: (err) => {
      toast.error(`Upload failed: ${err.message}`);
    },
  });

  const updateMutation = trpc.profile.update.useMutation({
    onSuccess: () => {
      toast.success("Profile saved successfully");
      refetchClaim();
    },
    onError: (err) => {
      toast.error(`Save failed: ${err.message}`);
    },
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      toast.error("Photo must be under 4 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPhotoPreview(dataUrl);
      // Strip the data:image/xxx;base64, prefix
      const base64Data = dataUrl.split(",")[1];
      uploadPhotoMutation.mutate({
        filename: file.name,
        mimeType: file.type,
        base64Data,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!claim) return;
    updateMutation.mutate({
      claimId: claim.id,
      bio: bio || undefined,
      specialties: specialties || undefined,
      profilePhone: profilePhone || undefined,
      profileWebsite: profileWebsite || undefined,
      ...(photoUrl ? { photoUrl } : {}),
      ...(photoKey ? { photoKey } : {}),
    });
  };

  // -- Loading state --
  if (loading || claimLoading) {
    return (
    <>
    <SEO title="My Listing — Ability Village" description="Manage your Ability Village directory listing." url="/my-listing" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
        </main>
        <Footer />
      </div>
    </>
  );
  }

  // -- Not authenticated --
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
              <Shield className="w-10 h-10" style={{ color: "oklch(0.48 0.12 192)" }} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Sign In to Manage Your Listing
            </h1>
            <p className="text-gray-600 mb-8">
              Sign in to access your professional dashboard and edit your listing details.
            </p>
            <button
              onClick={() => startLogin()}
              className="px-8 py-4 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-md"
              style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
            >
              Sign In with Manus
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // -- No approved claim --
  if (!claim) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px]">
          {/* Hero */}
          <div className="py-16" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
            <div className="max-w-3xl mx-auto px-4 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 text-white"
                style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.4)" }}>
                <Shield className="h-4 w-4" /> Professional Dashboard
              </div>
              <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                My Listing
              </h1>
              <p className="text-gray-300 text-lg">
                Manage your professional profile and listing details.
              </p>
            </div>
          </div>

          <div className="max-w-2xl mx-auto px-4 py-16 text-center">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8"
              style={{ backgroundColor: "oklch(0.72 0.15 55 / 0.1)" }}>
              <Building2 className="w-12 h-12" style={{ color: "oklch(0.72 0.15 55)" }} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              No Approved Claim Yet
            </h2>
            <p className="text-gray-600 mb-3 leading-relaxed">
              You don't have an approved listing claim yet. Once your claim is approved by our team, you'll be able to edit your professional profile, upload a photo, and manage your listing details here.
            </p>
            <p className="text-gray-500 text-sm mb-8">
              Claims are typically reviewed within 3–5 business days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/directory"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5 shadow-sm"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                Browse Directory <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/directory"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border-2 transition-all hover:bg-gray-50"
                style={{ borderColor: "oklch(0.48 0.12 192)", color: "oklch(0.48 0.12 192)" }}
              >
                <Shield className="h-4 w-4" /> Find Your Listing to Claim
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // -- Approved claim: show editor --
  const currentPhoto = photoPreview ?? photoUrl ?? claim.photoUrl;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* Hero */}
        <div className="py-14" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="max-w-5xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Photo */}
              <div className="relative flex-shrink-0">
                <div
                  className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white/20 flex items-center justify-center"
                  style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.3)" }}
                >
                  {currentPhoto ? (
                    <img src={currentPhoto} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10 text-white/60" />
                  )}
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadPhotoMutation.isPending}
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-lg transition-all hover:scale-110"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                  title="Upload photo"
                >
                  {uploadPhotoMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Camera className="w-4 h-4" />
                  )}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-white bg-teal-600/60">
                    <Shield className="h-3 w-3" /> Verified Professional
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full text-white bg-green-600/60">
                    <CheckCircle className="h-3 w-3" /> Claim Approved
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {claim.listingName}
                </h1>
                <p className="text-gray-300 text-sm">
                  Claimed by {claim.name} &bull; {claim.email}
                </p>
              </div>

              {/* Save button */}
              <button
                onClick={handleSave}
                disabled={updateMutation.isPending}
                className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5 shadow-md disabled:opacity-60"
                style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
              >
                {updateMutation.isPending ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                ) : (
                  <><Save className="w-4 h-4" /> Save Changes</>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Editor + Preview */}
        <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* -- Edit Form (3 cols) -- */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <FileText className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                Professional Bio
              </h2>
              <textarea
                value={bio}
                onChange={e => setBio(e.target.value)}
                rows={5}
                maxLength={2000}
                placeholder="Describe your background, experience, and approach to working with individuals with disabilities and special needs..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent resize-none"
                style={{ "--tw-ring-color": "oklch(0.48 0.12 192)" } as React.CSSProperties}
              />
              <p className="text-xs text-gray-400 mt-1 text-right">{bio.length}/2000</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <Star className="h-5 w-5" style={{ color: "oklch(0.72 0.15 55)" }} />
                Specialties &amp; Expertise
              </h2>
              <textarea
                value={specialties}
                onChange={e => setSpecialties(e.target.value)}
                rows={3}
                maxLength={1000}
                placeholder="e.g. Autism Spectrum Disorder, ADHD, Sensory Processing, Applied Behavior Analysis (ABA), Early Intervention..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent resize-none"
                style={{ "--tw-ring-color": "oklch(0.48 0.12 192)" } as React.CSSProperties}
              />
              <p className="text-xs text-gray-400 mt-1 text-right">{specialties.length}/1000</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <Phone className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                Contact Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="tel"
                      value={profilePhone}
                      onChange={e => setProfilePhone(e.target.value)}
                      maxLength={32}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent"
                      style={{ "--tw-ring-color": "oklch(0.48 0.12 192)" } as React.CSSProperties}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                    Website
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="url"
                      value={profileWebsite}
                      onChange={e => setProfileWebsite(e.target.value)}
                      maxLength={512}
                      placeholder="https://yourpractice.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:border-transparent"
                      style={{ "--tw-ring-color": "oklch(0.48 0.12 192)" } as React.CSSProperties}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Photo upload hint */}
            <div className="bg-teal-50 rounded-2xl border border-teal-100 p-5">
              <div className="flex items-start gap-3">
                <Camera className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                <div>
                  <p className="text-sm font-semibold text-teal-800 mb-1">Profile Photo</p>
                  <p className="text-xs text-teal-700 leading-relaxed">
                    Click the camera icon on your photo above to upload a professional headshot. Supported formats: JPEG, PNG, WebP. Max size: 4 MB.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* -- Preview Panel (2 cols) -- */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">
                Listing Preview
              </h2>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="h-1.5 w-full" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
                <div className="p-5">
                  {/* Photo + name */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: "oklch(0.48 0.12 192 / 0.1)" }}>
                      {currentPhoto ? (
                        <img src={currentPhoto} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-6 h-6" style={{ color: "oklch(0.48 0.12 192)" }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-1.5 py-0.5 rounded-full text-teal-700 bg-teal-50 border border-teal-100">
                          <Shield className="h-2.5 w-2.5" /> Verified
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm leading-tight">
                        {claim.listingName}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {claim.organization ?? claim.name}
                      </p>
                    </div>
                  </div>

                  {/* Bio preview */}
                  {bio && (
                    <p className="text-xs text-gray-600 leading-relaxed mb-3 line-clamp-4">
                      {bio}
                    </p>
                  )}

                  {/* Specialties */}
                  {specialties && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {specialties.split(",").slice(0, 4).map(s => s.trim()).filter(Boolean).map(s => (
                        <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Contact */}
                  <div className="border-t border-gray-50 pt-3 flex items-center justify-between gap-2">
                    <div className="text-xs text-gray-400">
                      {profilePhone && (
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" /> {profilePhone}
                        </span>
                      )}
                    </div>
                    {profileWebsite && (
                      <a
                        href={profileWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg text-white"
                        style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                      >
                        Visit <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Claim info */}
              <div className="mt-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-2">Claim Details</p>
                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                    <span>Approved claim for <strong>{claim.listingId}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-3.5 w-3.5 flex-shrink-0" style={{ color: "oklch(0.48 0.12 192)" }} />
                    <span>Verified badge shown on directory card</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-3.5 w-3.5 text-gray-400 flex-shrink-0" />
                    <span>Proof: {claim.proofType}</span>
                  </div>
                </div>
              </div>

              {/* Save button (mobile-friendly duplicate) */}
              <button
                onClick={handleSave}
                disabled={updateMutation.isPending}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:-translate-y-0.5 shadow-sm disabled:opacity-60"
                style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
              >
                {updateMutation.isPending ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</>
                ) : (
                  <><Save className="w-4 h-4" /> Save Changes</>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
