import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";
import { Home, Scale, Briefcase, Building, Heart, Vote, GraduationCap, Globe, CheckCircle, ChevronRight, ExternalLink } from "lucide-react";

const SA_NAV: HubNavItem[] = [
  { label: "Self-Advocates Hub", href: "/self-advocates", icon: Home },
  { label: "Know Your Rights", href: "/self-advocates/rights", icon: Scale },
  { label: "Employment", href: "/self-advocates/employment", icon: Briefcase },
  { label: "Housing", href: "/self-advocates/housing", icon: Building },
  { label: "Healthcare Decisions", href: "/self-advocates/healthcare", icon: Heart },
  { label: "Voting", href: "/self-advocates/voting", icon: Vote },
  { label: "College & Higher Ed", href: "/self-advocates/college", icon: GraduationCap },
  { label: "International Rights", href: "/self-advocates/international", icon: Globe },
];
const COLOR = "oklch(0.48 0.12 192)";
const BG = "oklch(0.97 0.02 192)";

export default function SelfAdvocatesEmployment() {
  return (
    <HubLayout hubTitle="Employment Rights & Resources" hubTagline="Your right to work, workplace accommodations, disclosure, job searching, and supported employment" hubColor={COLOR} hubBg={BG} hubIcon={Briefcase} navItems={SA_NAV} rootLabel="Self-Advocates Hub" rootHref="/self-advocates">
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">People with disabilities have the right to work in integrated employment settings and to be free from discrimination. The unemployment rate for people with disabilities is more than twice that of people without disabilities — not because of lack of ability, but because of barriers and discrimination. This guide helps you navigate employment with a disability.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Your Employment Rights</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { right: "Right to Reasonable Accommodation", desc: "Employers must provide reasonable accommodations that allow you to perform the essential functions of your job, unless it causes undue hardship. Examples: modified schedule, remote work, assistive technology, accessible workspace." },
            { right: "Right to Non-Discrimination", desc: "Employers cannot refuse to hire, fire, or treat you differently because of your disability. This applies to all aspects of employment: hiring, pay, promotion, training, and benefits." },
            { right: "Right to Privacy", desc: "You are not required to disclose your disability during the hiring process. Employers can only ask about your ability to perform job functions, not about your disability." },
            { right: "Right to Request Accommodation at Any Time", desc: "You can request accommodations at any time — before you're hired, on your first day, or years into your employment. Your needs may change over time." },
          ].map(r => (
            <div key={r.right} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.right}</h4>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Disclosure: Should You Tell Your Employer?</h2>
        <p className="text-gray-700 mb-4">Disclosure is a personal decision. There is no legal requirement to disclose your disability. Here are the key considerations:</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-green-100 bg-green-50 p-4">
            <h4 className="font-semibold text-green-900 mb-2">Reasons to Disclose</h4>
            <ul className="space-y-1 text-sm text-green-800">{["To request a reasonable accommodation", "To explain a gap in employment history", "To access employee assistance programs", "If your disability may affect your performance or safety", "To benefit from disability inclusion initiatives"].map(r => <li key={r} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{r}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
            <h4 className="font-semibold text-orange-900 mb-2">Reasons Not to Disclose</h4>
            <ul className="space-y-1 text-sm text-orange-800">{["Fear of discrimination (illegal but real)", "Your disability doesn't affect your work", "You don't need accommodations", "You're not comfortable sharing", "You're still deciding whether to stay in the role"].map(r => <li key={r} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" />{r}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Supported Employment & Job Resources</h2>
        <div className="space-y-3">
          {[
            { name: "Vocational Rehabilitation (VR)", desc: "Free government program that helps people with disabilities find and keep employment. Services include job training, resume help, interview coaching, assistive technology, and job placement. Apply through your state VR agency.", url: "rsa.ed.gov" },
            { name: "Ticket to Work Program", desc: "Social Security program that allows SSI/SSDI recipients to work without immediately losing benefits. Provides access to employment services at no cost.", url: "choosework.ssa.gov" },
            { name: "Job Accommodation Network (JAN)", desc: "Free consulting service that provides guidance on workplace accommodations and ADA compliance. Searchable database of accommodation ideas by disability and job function.", url: "askjan.org" },
            { name: "AbilityJobs", desc: "Job board specifically for people with disabilities. Employers are pre-screened as disability-friendly.", url: "abilityjobs.com" },
            { name: "Disability:IN", desc: "Business disability inclusion network. Connects job seekers with disability-inclusive employers.", url: "disabilityin.org" },
          ].map(r => (
            <div key={r.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{r.name}</h4>
              <p className="text-xs text-gray-500 mb-1">{r.url}</p>
              <p className="text-sm text-gray-600">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideActions
        guideId="self-advocates-employment"
        guideTitle="Employment Rights & Resources"
        guideHref="/self-advocates/employment"
        hubName="Self-Advocates Hub"
        accentColor={COLOR}
        relatedProfessionals={[
          { label: "Vocational Rehabilitation Counselor", searchQuery: "vocational rehabilitation counselor", description: "Free VR services for job seekers with disabilities" },
          { label: "Employment Specialist", searchQuery: "disability employment specialist", description: "Specialists in disability employment and job placement" },
          { label: "ADA Employment Attorney", searchQuery: "ADA employment attorney disability", description: "Attorneys specializing in ADA workplace discrimination" },
          { label: "Job Coach", searchQuery: "job coach supported employment", description: "Coaches who support people with disabilities in the workplace" },
        ]}
      />
    </HubLayout>
  );
}
