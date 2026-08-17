import { useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { toast } from "sonner";
import {
  BadgeCheck, Building2, CalendarDays, Check, ChevronRight, CircleDollarSign,
  FileImage, Filter, HeartHandshake, LayoutTemplate, LockKeyhole, MapPinned,
  Megaphone, Search, ShieldCheck, ShoppingCart, Sparkles, Upload, X,
} from "lucide-react";

type ProfileForm = {
  organizationName: string;
  contactName: string;
  contactEmail: string;
  phone: string;
  websiteUrl: string;
  country: string;
  description: string;
  logoUrl: string;
  logoStorageKey: string;
  acceptedTerms: boolean;
};

const emptyProfile: ProfileForm = {
  organizationName: "", contactName: "", contactEmail: "", phone: "", websiteUrl: "", country: "",
  description: "", logoUrl: "", logoStorageKey: "", acceptedTerms: false,
};

const typeLabels: Record<string, string> = {
  sitewide: "Site sponsorship", landing_page: "Landing page", hub: "Community hub", condition: "Condition", guide: "Guide",
  crisis_resource: "Crisis resource", directory: "Directory", directory_category: "Directory category", geographic: "Geographic", resource: "Resource", tool: "Tool",
};

const placementLabels: Record<string, string> = {
  presented_by: "Presented by", supporting_partner: "Supporting partner", end_of_guide: "End-of-guide", sidebar: "Contextual sidebar",
  featured_resource: "Featured resource", category_sponsor: "Category sponsor", hub_sponsor: "Hub sponsor", site_sponsor: "Site sponsor",
};

function formatMoney(cents: number, currency = "usd") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase(), maximumFractionDigits: 0 }).format(cents / 100);
}

export default function Sponsors() {
  const { user, isAuthenticated } = useAuth();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [focus, setFocus] = useState<"all" | "conditions" | "guides" | "legal-financial">("all");
  const [cartIds, setCartIds] = useState<number[]>([]);
  const [profile, setProfile] = useState<ProfileForm>(emptyProfile);
  const [showProfile, setShowProfile] = useState(false);
  const [campaignName, setCampaignName] = useState("");
  const [billingMonths, setBillingMonths] = useState<1 | 3 | 6 | 12>(1);
  const [creativeName, setCreativeName] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const inventoryQuery = trpc.sponsorship.listInventory.useQuery({ query: query || undefined, includeSensitive: true });
  const workspaceQuery = trpc.sponsorship.myWorkspace.useQuery(undefined, { enabled: Boolean(isAuthenticated) });
  const saveProfile = trpc.sponsorship.saveProfile.useMutation();
  const uploadCreative = trpc.sponsorship.uploadCreative.useMutation();
  const createCampaign = trpc.sponsorship.createCampaign.useMutation();
  const checkoutCampaign = trpc.sponsorshipPayments.createCheckout.useMutation();

  const inventory = (inventoryQuery.data ?? []).filter(item => {
    if (type !== "all" && item.inventoryType !== type) return false;
    if (focus === "conditions") return item.inventoryType === "condition";
    if (focus === "guides") return item.inventoryType === "guide";
    if (focus === "legal-financial") return item.categoryKey === "legal" || item.categoryKey === "financial";
    return true;
  });
  const cart = useMemo(() => (inventoryQuery.data ?? []).filter(item => cartIds.includes(item.id)), [inventoryQuery.data, cartIds]);
  const cartTotal = cart.reduce((sum, item) => sum + item.priceCents, 0);
  const types = Array.from(new Set((inventoryQuery.data ?? []).map(item => item.inventoryType)));

  const toggleCart = (id: number) => setCartIds(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const updateProfile = <K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) => setProfile(current => ({ ...current, [key]: value }));

  const handleCreative = async (file: File | undefined) => {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 2_000_000) {
      toast.error("Use a JPG, PNG, or WebP creative under 2MB.");
      return;
    }
    const dataBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    try {
      const stored = await uploadCreative.mutateAsync({ fileName: file.name, contentType: file.type as "image/png" | "image/jpeg" | "image/webp", dataBase64 });
      updateProfile("logoUrl", stored.url);
      updateProfile("logoStorageKey", stored.key);
      setCreativeName(file.name);
      toast.success("Creative uploaded securely. It remains private until campaign approval.");
    } catch {
      toast.error("The creative could not be uploaded. Please try again.");
    }
  };

  const saveSponsorProfile = async () => {
    if (!isAuthenticated) return startLogin();
    if (!profile.acceptedTerms) return toast.error("Please confirm your authority and agreement to the sponsorship review standards.");
    try {
      await saveProfile.mutateAsync({ ...profile, acceptedTerms: true });
      toast.success("Sponsor profile saved. It is private pending administrator review.");
      workspaceQuery.refetch();
      setShowProfile(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Please complete all required sponsor profile fields.");
    }
  };

  const startCampaign = async () => {
    if (!isAuthenticated) return startLogin();
    if (!cart.length) return toast.error("Select at least one sponsorship opportunity first.");
    if (!campaignName.trim()) return toast.error("Give this campaign a name so you can manage it later.");
    if (!workspaceQuery.data?.profile) {
      setShowProfile(true);
      return toast.message("Create your sponsor profile before starting a campaign.");
    }
    try {
      const campaign = await createCampaign.mutateAsync({ name: campaignName.trim(), inventoryIds: cartIds, billingMonths, acceptedTerms: true });
      const checkout = await checkoutCampaign.mutateAsync({ campaignId: campaign.campaignId });
      setCartIds([]);
      setCampaignName("");
      workspaceQuery.refetch();
      window.open(checkout.url, "_blank", "noopener,noreferrer");
      toast.success("Secure checkout opened in a new tab. Payment does not publish a campaign; every placement still requires administrator approval.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "We could not start secure checkout for this campaign.");
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfbf8] text-slate-900">
      <SEO title="Sponsor AbilityVillage — Purposeful, Approval-First Partnerships" description="Browse meaningful Ability Village sponsorship opportunities, create a sponsor profile, submit a campaign, and manage approved placements." url="/sponsors" />
      <Header />
      <main className="pt-[88px]">
        <section className="relative overflow-hidden bg-[#052f35] py-16 text-white lg:py-24">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 22% 25%, #ff9e51 0, transparent 28%), radial-gradient(circle at 78% 5%, #24b6ac 0, transparent 25%)" }} />
          <div className="container relative grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200/35 bg-teal-100/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-100"><HeartHandshake className="h-4 w-4" /> Purposeful sponsorships</div>
              <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Sponsor the resources families turn to when answers matter.</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-teal-50/90">Build visibility while supporting inclusive, practical disability resources. Every profile, creative asset, placement, and campaign is reviewed before it appears on AbilityVillage.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#opportunities" className="inline-flex items-center gap-2 rounded-xl bg-[#f28c3a] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"><Search className="h-4 w-4" /> Find sponsorship opportunities</a>
                <button onClick={() => isAuthenticated ? setShowProfile(true) : startLogin()} className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"><Building2 className="h-4 w-4" /> Create sponsor profile</button>
              </div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-200">The AbilityVillage standard</p>
              <div className="mt-5 space-y-4 text-sm text-teal-50">
                <div className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-[#f7b267]" /><span><strong>Approval-first.</strong> Nothing is publicly visible until an administrator approves the sponsor and campaign.</span></div>
                <div className="flex gap-3"><LayoutTemplate className="h-5 w-5 shrink-0 text-[#f7b267]" /><span><strong>Context-aware.</strong> Empty sponsorship slots never create a placeholder, gap, or advertisement box.</span></div>
                <div className="flex gap-3"><HeartHandshake className="h-5 w-5 shrink-0 text-[#f7b267]" /><span><strong>People before promotion.</strong> Crisis and sensitive resources use stricter placement rules or can be unavailable.</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-teal-100 bg-white py-5">
          <div className="container grid gap-4 text-sm sm:grid-cols-3">
            <div className="flex items-center gap-3"><BadgeCheck className="h-5 w-5 text-teal-700" /><span><strong>Flexible inventory</strong><br />Hubs, guides, conditions, directories, and locations.</span></div>
            <div className="flex items-center gap-3"><CalendarDays className="h-5 w-5 text-teal-700" /><span><strong>Transparent durations</strong><br />See the price and term before you select.</span></div>
            <div className="flex items-center gap-3"><LockKeyhole className="h-5 w-5 text-teal-700" /><span><strong>Private until approval</strong><br />Your creative and campaign stay non-public during review.</span></div>
          </div>
        </section>

        <section id="opportunities" className="container py-14 lg:py-20">
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">Sponsorship marketplace</p>
              <h2 className="mt-2 text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Choose the right place to make an impact.</h2>
              <p className="mt-2 max-w-2xl text-slate-600">Search the live sponsorship inventory. The availability, pricing, duration, placement style, and sensitivity controls are managed by AbilityVillage administrators.</p>
            </div>
            <div className="rounded-2xl border border-orange-100 bg-orange-50 px-5 py-3 text-sm text-orange-950"><strong>{cart.length}</strong> placement{cart.length === 1 ? "" : "s"} selected · <strong>{formatMoney(cartTotal)}</strong></div>
          </div>

          <div className="grid gap-8 xl:grid-cols-[1fr_330px]">
            <div>
              <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_220px]">
                <label className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search hubs, conditions, guides, locations, or categories" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none ring-teal-300 focus:ring-2" /></label>
                <label className="relative"><Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><select value={type} onChange={event => setType(event.target.value)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none ring-teal-300 focus:ring-2"><option value="all">All opportunity types</option>{types.map(item => <option value={item} key={item}>{typeLabels[item] ?? item}</option>)}</select></label>
              </div>
              <div className="mb-6 flex flex-wrap gap-2" aria-label="Quick sponsorship categories">
                {([ ["all", "All opportunities"], ["conditions", "All condition pages"], ["guides", "Guide library"], ["legal-financial", "Legal & financial" ] ] as const).map(([value, label]) => <button key={value} onClick={() => setFocus(value)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${focus === value ? "bg-teal-700 text-white" : "border border-teal-100 bg-teal-50 text-teal-800 hover:bg-teal-100"}`}>{label}</button>)}
              </div>
              {inventoryQuery.isLoading ? <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">Loading sponsorship opportunities…</div> : inventory.length === 0 ? <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">No matching opportunities are available at the moment.</div> : <div className="grid gap-4 md:grid-cols-2">
                {inventory.map(item => {
                  const selected = cartIds.includes(item.id);
                  return <article key={item.id} className={`rounded-2xl border bg-white p-5 transition ${selected ? "border-teal-500 ring-2 ring-teal-100" : "border-slate-200 hover:border-teal-300 hover:shadow-md"}`}>
                    <div className="flex items-start justify-between gap-3"><div><span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-teal-800">Tier {item.tier} · {typeLabels[item.inventoryType] ?? item.inventoryType}</span><h3 className="mt-3 text-lg font-bold">{item.label}</h3></div><span className="text-right text-lg font-bold text-teal-800">{formatMoney(item.priceCents, item.currency)}</span></div>
                    <p className="mt-3 min-h-10 text-sm leading-relaxed text-slate-600">{item.description || `Sponsorship placement on ${item.targetPath}.`}</p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600"><span className="rounded-lg bg-slate-100 px-2 py-1">{placementLabels[item.placementType]}</span><span className="rounded-lg bg-slate-100 px-2 py-1">{item.durationDays} days</span>{item.categoryKey && <span className="rounded-lg bg-slate-100 px-2 py-1 capitalize">{item.categoryKey.replaceAll("-", " ")}</span>}{item.country && <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1"><MapPinned className="h-3 w-3" />{item.country}</span>}{item.sensitive && <span className="rounded-lg bg-amber-100 px-2 py-1 font-semibold text-amber-900">Heightened review required</span>}</div>
                    <div className="mt-5 flex items-center justify-between gap-3"><span className="text-xs text-slate-500">Up to {item.maxSponsors} sponsor{item.maxSponsors === 1 ? "" : "s"}</span><button onClick={() => toggleCart(item.id)} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${selected ? "bg-slate-100 text-slate-700" : "bg-teal-700 text-white hover:bg-teal-800"}`}>{selected ? <><X className="h-4 w-4" />Remove</> : <><ShoppingCart className="h-4 w-4" />Select</>}</button></div>
                  </article>;
                })}
              </div>}
            </div>

            <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:sticky xl:top-28">
              <div className="flex items-center justify-between"><h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Campaign cart</h2><ShoppingCart className="h-5 w-5 text-teal-700" /></div>
              {cart.length === 0 ? <p className="mt-4 text-sm leading-relaxed text-slate-600">Select one or more sponsorship opportunities to prepare your private campaign request.</p> : <><div className="mt-5 space-y-3">{cart.map(item => <div key={item.id} className="flex gap-2 border-b border-slate-100 pb-3 text-sm"><button aria-label={`Remove ${item.label}`} onClick={() => toggleCart(item.id)} className="mt-0.5 text-slate-400 hover:text-red-600"><X className="h-4 w-4" /></button><div className="min-w-0 flex-1"><p className="font-semibold leading-snug">{item.label}</p><p className="text-xs text-slate-500">{item.durationDays} days · {placementLabels[item.placementType]}</p></div><strong className="whitespace-nowrap">{formatMoney(item.priceCents, item.currency)}</strong></div>)}</div><label className="mt-5 block text-xs font-bold uppercase tracking-wide text-slate-600">Billing term<select value={billingMonths} onChange={event => setBillingMonths(Number(event.target.value) as 1 | 3 | 6 | 12)} className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal normal-case tracking-normal outline-none focus:ring-2 focus:ring-teal-300"><option value={1}>1 month</option><option value={3}>3 months · prepaid savings may apply</option><option value={6}>6 months · prepaid savings may apply</option><option value={12}>12 months · prepaid savings may apply</option></select></label><div className="mt-5 border-t border-slate-200 pt-4"><div className="flex items-center justify-between text-sm"><span>Base campaign total</span><strong className="text-lg text-teal-800">{formatMoney(cartTotal * billingMonths)}</strong></div><p className="mt-1 text-xs text-slate-500">Administrator-configured package and prepaid-term savings are applied to the secure checkout total. Secure payment never activates a campaign automatically.</p></div><label className="mt-5 block text-xs font-bold uppercase tracking-wide text-slate-600">Campaign name<input value={campaignName} onChange={event => setCampaignName(event.target.value)} placeholder="e.g., Fall autism support campaign" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal normal-case tracking-normal outline-none focus:ring-2 focus:ring-teal-300" /></label><button onClick={startCampaign} disabled={createCampaign.isPending || checkoutCampaign.isPending} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#f28c3a] px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600 disabled:opacity-60"><ChevronRight className="h-4 w-4" /> Continue to secure checkout</button><p className="mt-3 text-center text-xs leading-relaxed text-slate-500">After checkout, AbilityVillage sends the campaign to the administrator for review before anything appears publicly.</p></>}
            </aside>
          </div>
        </section>

        <section className="bg-[#ecf7f5] py-14"><div className="container grid gap-8 lg:grid-cols-3"><div className="lg:col-span-1"><p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-700">Manage responsibly</p><h2 className="mt-2 text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>A clear path from idea to approved campaign.</h2></div><div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">{[["1","Create your profile","Tell us who you are, who you serve, and where visitors can learn more."],["2","Build a campaign","Select placements, add approved creative, and submit your request."],["3","Administrator review","AbilityVillage confirms fit, creative, dates, and sensitive-page safeguards before activation."]].map(([number,title,copy]) => <div className="rounded-2xl bg-white p-5 shadow-sm" key={number}><span className="text-3xl font-bold text-orange-500">{number}</span><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{copy}</p></div>)}</div></div></section>

        <section className="container py-14"><div className="rounded-3xl bg-[#052f35] p-8 text-white lg:p-12"><div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-teal-200"><Sparkles className="h-4 w-4" /> Current featured partner</p><h2 className="mt-3 text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Planning &amp; Vision</h2><p className="mt-3 max-w-2xl text-teal-50/90">Specialized coaching and life-planning services for individuals with disabilities and their families.</p></div><a href="https://www.planningandvision.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition hover:-translate-y-0.5">Visit Planning &amp; Vision <ChevronRight className="h-4 w-4" /></a></div></div></section>
      </main>
      <Footer />

      {showProfile && <div className="fixed inset-0 z-[80] overflow-y-auto bg-slate-950/60 p-4"><div className="mx-auto my-10 max-w-2xl rounded-3xl bg-white p-6 shadow-2xl lg:p-8"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-600">Sponsor profile</p><h2 className="mt-1 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Introduce your organization</h2><p className="mt-2 text-sm text-slate-600">Profiles are private and require administrator approval before campaigns can become active.</p></div><button onClick={() => setShowProfile(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X className="h-5 w-5" /></button></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">Organization name<input value={profile.organizationName} onChange={event => updateProfile("organizationName", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" /></label><label className="text-sm font-semibold">Your name<input value={profile.contactName} onChange={event => updateProfile("contactName", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" /></label><label className="text-sm font-semibold">Work email<input type="email" value={profile.contactEmail} onChange={event => updateProfile("contactEmail", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" /></label><label className="text-sm font-semibold">Country<input value={profile.country} onChange={event => updateProfile("country", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" /></label><label className="text-sm font-semibold">Website<input type="url" value={profile.websiteUrl} onChange={event => updateProfile("websiteUrl", event.target.value)} placeholder="https://" className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" /></label><label className="text-sm font-semibold">Phone (optional)<input value={profile.phone} onChange={event => updateProfile("phone", event.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" /></label></div><label className="mt-4 block text-sm font-semibold">Brief description<textarea value={profile.description} onChange={event => updateProfile("description", event.target.value)} rows={3} className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal" placeholder="Who do you serve and how does your organization support the disability community?" /></label><div className="mt-4 rounded-2xl border border-dashed border-slate-300 p-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold">Logo or campaign creative</p><p className="text-xs text-slate-500">JPG, PNG, or WebP under 2MB. Stored privately until approval.</p>{creativeName && <p className="mt-1 text-xs font-semibold text-teal-700">Uploaded: {creativeName}</p>}</div><button type="button" onClick={() => fileInput.current?.click()} disabled={uploadCreative.isPending} className="inline-flex items-center gap-2 rounded-xl border border-teal-700 px-3 py-2 text-sm font-bold text-teal-800"><Upload className="h-4 w-4" />{uploadCreative.isPending ? "Uploading…" : "Upload image"}</button><input ref={fileInput} onChange={event => handleCreative(event.target.files?.[0])} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" /></div></div><label className="mt-5 flex gap-3 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600"><input type="checkbox" checked={profile.acceptedTerms} onChange={event => updateProfile("acceptedTerms", event.target.checked)} className="mt-0.5 h-4 w-4 accent-teal-700" /><span>I confirm that I have authority to represent this organization and agree that AbilityVillage may review, reject, or remove sponsorship creative and placement requests that do not meet its community and safety standards.</span></label><div className="mt-6 flex justify-end gap-3"><button onClick={() => setShowProfile(false)} className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600">Cancel</button><button onClick={saveSponsorProfile} disabled={saveProfile.isPending || !profile.acceptedTerms} className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60"><FileImage className="h-4 w-4" />{saveProfile.isPending ? "Saving…" : "Save sponsor profile"}</button></div></div></div>}
    </div>
  );
}
