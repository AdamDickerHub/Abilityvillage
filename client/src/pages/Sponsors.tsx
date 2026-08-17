/**
 * Ability Village — Sponsors & Partnerships
 * Commercial sponsors, business sponsors, personal sponsors, and advertising
 */
import { useState, useEffect } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import {
  Star, Medal, Crown, Heart, Building2, Users, Globe, CheckCircle,
  ArrowRight, Mail, Phone, DollarSign, Tv, Megaphone, Handshake,
  BarChart3, Eye, MousePointerClick, TrendingUp, Shield, Award,
  Zap, BookOpen, Baby, HandHeart, UserCheck
} from "lucide-react";
import SEO from "@/components/SEO";
import HoneypotField from "@/components/forms/HoneypotField";

const TIERS = [
  {
    id: "personal",
    icon: Heart,
    name: "Personal Sponsor",
    tagline: "Support a family in need",
    price: "$10–$50/month",
    color: "oklch(0.55 0.15 10)",
    bg: "oklch(0.98 0.02 10)",
    border: "border-red-200",
    popular: false,
    description: "Become a personal sponsor and directly support the families, veterans, caregivers, and self-advocates who rely on Ability Village every day. Your contribution keeps this resource free for everyone.",
    benefits: [
      "Your name listed on our Sponsors page",
      "Monthly impact report showing how your support helps",
      "Personal sponsor badge on your profile",
      "Tax-deductible donation receipt",
      "Warm feeling of making a real difference",
    ],
    cta: "Become a Personal Sponsor",
    type: "personal",
  },
  {
    id: "business",
    icon: Building2,
    name: "Business Sponsor",
    tagline: "Reach families who need your services",
    price: "$200–$500/month",
    color: "oklch(0.48 0.12 192)",
    bg: "oklch(0.97 0.02 192)",
    border: "border-teal-200",
    popular: false,
    description: "Perfect for small businesses, therapy practices, healthcare providers, and local organizations that serve the disability community. Get your business in front of the families who need you.",
    benefits: [
      "Business listing in our directory (featured placement)",
      "Logo and link on our Sponsors page",
      "Monthly banner ad on relevant hub pages",
      "Social media mention (monthly)",
      "Access to our community newsletter (sponsor spotlight)",
      "Priority listing in search results",
    ],
    cta: "Become a Business Sponsor",
    type: "business",
  },
  {
    id: "commercial",
    icon: Crown,
    name: "Commercial Sponsor",
    tagline: "Maximum visibility, maximum impact",
    price: "$1,000–$5,000/month",
    color: "oklch(0.72 0.15 55)",
    bg: "oklch(0.98 0.03 55)",
    border: "border-orange-200",
    popular: true,
    description: "For companies, national organizations, and brands that want significant visibility across Ability Village's global audience of families, caregivers, veterans, and disability professionals.",
    benefits: [
      "Homepage featured sponsor banner",
      "Logo on all hub pages (Veterans, Parents, Caregivers, etc.)",
      "Dedicated sponsor spotlight article/blog post",
      "Newsletter feature (sent to 10,000+ subscribers)",
      "Social media campaign (dedicated posts)",
      "Quarterly analytics report on impressions and clicks",
      "Co-branded resources and guides",
      "Speaking opportunity at virtual events",
      "Priority customer support and account manager",
    ],
    cta: "Become a Commercial Sponsor",
    type: "commercial",
  },
  {
    id: "media",
    icon: Tv,
    name: "Media & Advertising",
    tagline: "Targeted ads to a highly engaged audience",
    price: "Custom pricing",
    color: "oklch(0.55 0.15 260)",
    bg: "oklch(0.97 0.02 260)",
    border: "border-purple-200",
    popular: false,
    description: "Run targeted display ads, sponsored content, and video ads across Ability Village's network. Reach a highly engaged audience of disability families, caregivers, veterans, and healthcare professionals.",
    benefits: [
      "Display banner ads (homepage, directory, hub pages)",
      "Sponsored content / native advertising",
      "Video pre-roll ads on tool pages",
      "Email newsletter advertising",
      "Geo-targeted campaigns by region or country",
      "Retargeting campaigns",
      "Detailed analytics and conversion tracking",
      "A/B testing support",
    ],
    cta: "Inquire About Advertising",
    type: "media",
  },
];

const AUDIENCE_STATS = [
  { icon: Users, stat: "500,000+", label: "Monthly visitors" },
  { icon: Globe, stat: "100+", label: "Countries reached" },
  { icon: Heart, stat: "39,000+", label: "Listed professionals" },
  { icon: BookOpen, stat: "120+", label: "Conditions covered" },
  { icon: Baby, stat: "60%", label: "Parents & families" },
  { icon: HandHeart, stat: "25%", label: "Caregivers & professionals" },
  { icon: Medal, stat: "8%", label: "Veterans & military" },
  { icon: UserCheck, stat: "7%", label: "Self-advocates" },
];

const WHY_SPONSOR = [
  { icon: Eye, title: "Massive Reach", desc: "Ability Village serves families, caregivers, veterans, and professionals across 100+ countries. Your brand reaches a highly engaged, mission-aligned audience." },
  { icon: MousePointerClick, title: "High Intent Audience", desc: "Our visitors are actively seeking solutions. They're researching conditions, finding professionals, and making decisions — the highest-intent audience for disability-related services." },
  { icon: TrendingUp, title: "Growing Platform", desc: "Ability Village is one of the fastest-growing disability resource platforms globally. Early sponsors benefit from growing visibility as our audience expands." },
  { icon: Shield, title: "Brand Safety", desc: "Ability Village is a trusted, moderated resource. Your brand appears alongside credible, helpful content — never next to harmful or controversial material." },
  { icon: Heart, title: "Social Impact", desc: "Sponsoring Ability Village demonstrates your commitment to disability inclusion and social responsibility. Families notice and remember brands that support their community." },
  { icon: Award, title: "Recognition", desc: "Sponsors are recognized across our platform, in our newsletter, and on social media. We actively promote our sponsors as valued partners in our mission." },
];

// Animated success confirmation component
function SuccessConfirmation({ sponsorType, name }: { sponsorType: string; name: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 50); return () => clearTimeout(t); }, []);

  const tierLabel: Record<string, string> = {
    personal: "Personal Sponsor",
    business: "Business Sponsor",
    commercial: "Commercial Sponsor",
    media: "Media & Advertising Partner",
    other: "Sponsorship Partner",
  };

  const nextSteps = [
    { step: "1", title: "Confirmation Email", desc: "You'll receive a confirmation email within a few minutes." },
    { step: "2", title: "Partnerships Review", desc: "Our team reviews all inquiries within 1 business day." },
    { step: "3", title: "Personalized Proposal", desc: "We'll send you a tailored sponsorship package and media kit." },
    { step: "4", title: "Go Live", desc: "Once confirmed, your brand appears across Ability Village within 48 hours." },
  ];

  return (<div
      className="rounded-2xl overflow-hidden shadow-lg transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.98)",
        transition: "opacity 500ms cubic-bezier(0.23,1,0.32,1), transform 500ms cubic-bezier(0.23,1,0.32,1)",
      }}
    >
      {/* Green success header */}
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-10 text-center text-white">
        <div
          className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-5 transition-all duration-700"
          style={{
            transform: visible ? "scale(1)" : "scale(0.5)",
            transition: "transform 600ms cubic-bezier(0.34,1.56,0.64,1) 200ms",
          }}
        >
          <CheckCircle className="h-10 w-10 text-white" />
        </div>
        <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          Inquiry Received!
        </h3>
        <p className="text-green-100 text-sm">
          {name ? `Thank you, ${name.split(" ")[0]}!` : "Thank you!"} We've received your{" "}
          <strong>{tierLabel[sponsorType] ?? "sponsorship"}</strong> inquiry.
        </p>
      </div>

      {/* What happens next */}
      <div className="bg-white p-8">
        <h4 className="font-bold text-gray-900 mb-5 text-center">What Happens Next</h4>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {nextSteps.map(({ step, title, desc }, i) => (
            <div
              key={step}
              className="flex gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100 transition-all duration-500"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: `opacity 400ms ease ${200 + i * 80}ms, transform 400ms ease ${200 + i * 80}ms`,
              }}
            >
              <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-white" style={{ backgroundColor: "oklch(0.48 0.18 145)" }}>
                {step}
              </div>
              <div>
                <div className="font-semibold text-sm text-gray-900">{title}</div>
                <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center border-t border-gray-100 pt-5">
          <p className="text-sm text-gray-500 mb-3">
            For urgent inquiries, reach us directly at{" "}
            <a href="mailto:sponsors@abilityvillage.com" className="font-semibold text-teal-700 hover:underline">
              sponsors@abilityvillage.com
            </a>
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl text-white transition-all hover:-translate-y-0.5"
            style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
          >
            <ArrowRight className="h-4 w-4" /> Back to Ability Village
          </a>
        </div>
      </div>
    </div>
  );
}

type FormData = {
  name: string;
  email: string;
  organization: string;
  phone: string;
  sponsorType: string;
  budget: string;
  message: string;
};

export default function Sponsors() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", organization: "", phone: "", sponsorType: "", budget: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [websiteConfirm, setWebsiteConfirm] = useState("");

  const submitMutation = trpc.directory.submitOrgSuggestion.useMutation({
    onSuccess: () => { setSubmitted(true); },
    onError: () => { toast.error("Something went wrong. Please try again or email us directly."); },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.sponsorType) {
      toast.error("Please fill in all required fields.");
      return;
    }
    // Use the org suggestion endpoint as a contact form for now
    submitMutation.mutate({
      orgName: `SPONSOR INQUIRY: ${form.organization || form.name}`,
      category: "sponsor",
      region: "usa",
      country: "USA",
      city: "",
      phone: form.phone,
      website: "",
      description: `Sponsor Type: ${form.sponsorType}\nBudget: ${form.budget}\nContact: ${form.name} (${form.email})\n\n${form.message}`,
      submitterName: form.name,
      submitterEmail: form.email,
      submitterRelationship: "sponsor",
      additionalNotes: `Sponsor inquiry — Type: ${form.sponsorType} — Budget: ${form.budget}`,
      websiteConfirm,
    });
  };

  const handleTierSelect = (tierId: string) => {
    setSelectedTier(tierId);
    setForm(f => ({ ...f, sponsorType: tierId }));
    setTimeout(() => {
      document.getElementById("sponsor-form")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
        <>
    <SEO title="Become a Sponsor — Ability Village" description="Partner with Ability Village to reach families, caregivers, and professionals in the disability community." url="/sponsors" />
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 pt-[88px]">
        {/* HERO */}
        <section className="py-16 lg:py-24" style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.28 0.10 192) 100%)" }}>
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                  <Handshake className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-semibold uppercase tracking-widest text-teal-300">Sponsors & Partners</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Partner With the World's Leading Disability Resource Hub
              </h1>
              <p className="text-lg text-teal-100 mb-8 leading-relaxed">
                Ability Village serves 500,000+ families, caregivers, veterans, and disability professionals every month across 100+ countries. Become a sponsor and put your brand, business, or cause in front of the people who need it most — while supporting a mission that changes lives.
              </p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => document.getElementById("sponsor-form")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm hover:-translate-y-0.5 transition-all shadow-lg" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                  <Megaphone className="h-4 w-4" /> Become a Sponsor
                </button>
                <a href="mailto:sponsors@abilityvillage.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border-2 border-white/40 text-white hover:bg-white/10 transition-colors">
                  <Mail className="h-4 w-4" /> Email Us Directly
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* AUDIENCE STATS */}
        <div style={{ backgroundColor: "oklch(0.48 0.12 192)" }} className="py-6">
          <div className="container">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 text-center text-white">
              {AUDIENCE_STATS.map(({ icon: Icon, stat, label }) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <Icon className="h-4 w-4 text-teal-300 mb-0.5" />
                  <div className="text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{stat}</div>
                  <div className="text-xs text-teal-100 leading-tight">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container py-16 space-y-16">
          {/* WHY SPONSOR */}
          <section>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Why Sponsor Ability Village?</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">We're more than a website — we're a trusted community resource for millions of people navigating disability and special needs. Sponsoring Ability Village means your brand is associated with hope, help, and real impact.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHY_SPONSOR.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4 p-5 rounded-xl border border-gray-100 bg-white shadow-sm">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "oklch(0.96 0.04 192)" }}>
                    <Icon className="h-5 w-5" style={{ color: "oklch(0.48 0.12 192)" }} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SPONSOR TIERS */}
          <section>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Sponsorship Options</h2>
              <p className="text-gray-500">Choose the sponsorship level that fits your goals and budget. All options include recognition on our platform.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TIERS.map(tier => {
                const Icon = tier.icon;
                return (

                  <div key={tier.id} className={`relative rounded-2xl border-2 ${tier.border} bg-white shadow-sm flex flex-col ${tier.popular ? "ring-2 ring-orange-400 ring-offset-2" : ""}`}>
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-white text-xs font-bold" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>Most Popular</div>
                    )}
                    <div className="p-6 flex-1">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${tier.color}18` }}>
                        <Icon className="h-6 w-6" style={{ color: tier.color }} />
                      </div>
                      <h3 className="font-bold text-xl text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{tier.name}</h3>
                      <p className="text-sm text-gray-500 mb-2">{tier.tagline}</p>
                      <div className="text-2xl font-bold mb-4" style={{ color: tier.color }}>{tier.price}</div>
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">{tier.description}</p>
                      <ul className="space-y-2">
                        {tier.benefits.map(b => (
                          <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                            <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" style={{ color: tier.color }} />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-6 pt-0">
                      <button
                        onClick={() => handleTierSelect(tier.id)}
                        className="w-full py-3 rounded-xl text-white font-semibold text-sm hover:-translate-y-0.5 transition-all shadow-sm"
                        style={{ backgroundColor: tier.color }}
                      >
                        {tier.cta}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* SPONSOR INQUIRY FORM */}
          <section id="sponsor-form" className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Get Started</h2>
              <p className="text-gray-500">Fill out the form below and our partnerships team will be in touch within 1 business day.</p>
            </div>
            {submitted ? (
              <SuccessConfirmation sponsorType={form.sponsorType} name={form.name} />
            ) : (
              <form onSubmit={handleSubmit} className="relative space-y-5 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
                <HoneypotField value={websiteConfirm} onChange={setWebsiteConfirm} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Name <span className="text-red-500">*</span></label>
                    <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" placeholder="Jane Smith" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address <span className="text-red-500">*</span></label>
                    <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" placeholder="jane@company.com" required />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Organization / Business</label>
                    <input type="text" value={form.organization} onChange={e => setForm(f => ({ ...f, organization: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" placeholder="Acme Corp (or leave blank)" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                    <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Sponsorship Type <span className="text-red-500">*</span></label>
                  <select value={form.sponsorType} onChange={e => setForm(f => ({ ...f, sponsorType: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white" required>
                    <option value="">Select a sponsorship type...</option>
                    <option value="personal">Personal Sponsor ($10–$50/month)</option>
                    <option value="business">Business Sponsor ($200–$500/month)</option>
                    <option value="commercial">Commercial Sponsor ($1,000–$5,000/month)</option>
                    <option value="media">Media & Advertising (Custom)</option>
                    <option value="other">Other / Let's Talk</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Monthly Budget</label>
                  <select value={form.budget} onChange={e => setForm(f => ({ ...f, budget: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white">
                    <option value="">Select a budget range...</option>
                    <option value="under-50">Under $50/month</option>
                    <option value="50-200">$50–$200/month</option>
                    <option value="200-500">$200–$500/month</option>
                    <option value="500-1000">$500–$1,000/month</option>
                    <option value="1000-5000">$1,000–$5,000/month</option>
                    <option value="5000+">$5,000+/month</option>
                    <option value="custom">Custom / Let's discuss</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tell Us About Your Goals</label>
                  <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={4} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none" placeholder="What are you hoping to achieve with your sponsorship? Any specific audiences, regions, or hub pages you'd like to target?" />
                </div>
                <button type="submit" disabled={submitMutation.isPending} className="w-full py-3 rounded-xl text-white font-semibold text-sm hover:-translate-y-0.5 transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                  {submitMutation.isPending ? "Submitting..." : "Submit Sponsorship Inquiry"}
                </button>
                <p className="text-xs text-gray-400 text-center">We respond within 1 business day. For urgent inquiries: <a href="mailto:sponsors@abilityvillage.com" className="text-teal-600 font-medium">sponsors@abilityvillage.com</a></p>
              </form>
            )}
          </section>

          {/* CURRENT SPONSORS */}
          <section className="rounded-2xl p-8" style={{ backgroundColor: "oklch(0.97 0.02 192)" }}>
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>Our Sponsors Make This Possible</h3>
            <p className="text-center text-gray-500 text-sm mb-8">Ability Village is free for all users thanks to the generosity of our sponsors. Join them in supporting the disability community.</p>

            {/* Featured Sponsor: Planning & Vision */}
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-center mb-4" style={{ color: "oklch(0.48 0.12 192)" }}>Featured Partner</p>
              <a
                href="https://www.planningandvision.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group block max-w-2xl mx-auto rounded-2xl overflow-hidden border-2 border-teal-200 hover:border-teal-400 shadow-md hover:shadow-xl transition-all"
                style={{ background: "linear-gradient(135deg, oklch(0.22 0.06 240) 0%, oklch(0.35 0.10 210) 100%)" }}
              >
                <div className="flex flex-col sm:flex-row items-center gap-5 p-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "oklch(0.48 0.12 192)" }}>
                    <span className="text-2xl font-black text-white" style={{ fontFamily: "'Playfair Display', serif" }}>PV</span>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h4 className="text-lg font-bold text-white mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Planning &amp; Vision</h4>
                    <p className="text-sm text-teal-100 leading-relaxed">Specialized coaching and life planning services for individuals with disabilities and their families. Expert guidance on future planning, goal-setting, and building a life of purpose and independence.</p>
                    <p className="text-xs text-teal-300 mt-2 font-medium">planningandvision.com</p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white group-hover:scale-105 transition-transform" style={{ backgroundColor: "oklch(0.72 0.15 55)" }}>
                      Visit Site →
                    </span>
                  </div>
                </div>
              </a>
            </div>

            {/* Placeholder slots */}
            <div className="flex flex-wrap justify-center gap-4 mb-4">
              {["Your Logo Here", "Your Logo Here"].map((lbl, i) => (
                <div key={i} className="w-40 h-20 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-xs font-medium bg-white">{lbl}</div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-400">Be one of our founding sponsors — <button onClick={() => document.getElementById("sponsor-form")?.scrollIntoView({ behavior: "smooth" })} className="text-teal-600 font-semibold hover:underline">get in touch today</button></p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  </>
  );
}
