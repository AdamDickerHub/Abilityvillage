// Caregivers: Burnout & Self-Care Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, DollarSign, Scale, Users, Globe, BookOpen, Brain, Leaf, ExternalLink, CheckCircle, ChevronRight, AlertTriangle } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const CAREGIVERS_NAV: HubNavItem[] = [
  { label: "Caregivers Hub", href: "/caregivers", icon: Home },
  { label: "Family Caregivers", href: "/caregivers/family", icon: Heart },
  { label: "Professional Caregivers", href: "/caregivers/professional", icon: Users },
  { label: "Burnout & Self-Care", href: "/caregivers/burnout", icon: Leaf },
  { label: "Respite Care", href: "/caregivers/respite", icon: Brain },
  { label: "Legal & Financial", href: "/caregivers/legal-financial", icon: Scale },
  { label: "Paid Caregiver Programs", href: "/caregivers/paid-programs", icon: DollarSign },
  { label: "End of Life", href: "/caregivers/end-of-life", icon: BookOpen },
  { label: "International Resources", href: "/caregivers/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 200)";
const HUB_BG = "oklch(0.97 0.02 200)";

export default function CaregiversBurnout() {
  return (
    <HubLayout hubTitle="Caregiver Burnout & Self-Care" hubTagline="Recognizing burnout, recovery strategies, self-care practices, and mental health support" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Leaf} navItems={CAREGIVERS_NAV} rootLabel="Caregivers Hub" rootHref="/caregivers">
      <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-5 mb-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-orange-900">If you are in crisis</p>
            <p className="text-sm text-orange-800">If you are having thoughts of harming yourself or the person you care for, call <strong>988</strong> (Suicide & Crisis Lifeline) immediately. Caregiver crisis is a medical emergency.</p>
          </div>
        </div>
      </div>

      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">Caregiver burnout is a state of physical, emotional, and mental exhaustion that can occur when caregivers don't get the help they need or try to do more than they're able. Studies show that <strong>40-70% of family caregivers</strong> have clinically significant symptoms of depression. Burnout is not a personal failure — it is the predictable result of an unsustainable situation. But it can be prevented and treated.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Signs of Caregiver Burnout</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-red-100 bg-red-50 p-4">
            <h4 className="font-semibold text-red-900 mb-2">Physical Signs</h4>
            <ul className="space-y-1 text-sm text-red-800">{["Constant exhaustion that doesn't improve with rest", "Frequent illness (weakened immune system)", "Changes in sleep patterns (too much or too little)", "Changes in appetite and weight", "Physical symptoms with no medical cause (headaches, stomach problems)", "Neglecting your own medical care"].map(s => <li key={s} className="flex items-start gap-2"><AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{s}</li>)}</ul>
          </div>
          <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
            <h4 className="font-semibold text-orange-900 mb-2">Emotional & Behavioral Signs</h4>
            <ul className="space-y-1 text-sm text-orange-800">{["Feeling hopeless, helpless, or trapped", "Increasing irritability, anger, or resentment", "Withdrawing from friends and activities you once enjoyed", "Feeling like caregiving has taken over your entire life", "Feeling that nothing you do makes a difference", "Using alcohol or medications to cope", "Thoughts of harming yourself or the person you care for"].map(s => <li key={s} className="flex items-start gap-2"><AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{s}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Preventing and Recovering from Burnout</h2>
        <div className="space-y-3">
          {[
            { title: "Accept help — and ask for it specifically", desc: "When people offer to help, say yes. When they don't offer, ask specifically: \"Could you sit with Mom for 2 hours on Saturday so I can go to the gym?\" Specific requests are easier to fulfill than general ones." },
            { title: "Use respite care regularly", desc: "Regular breaks are not a luxury — they are a medical necessity. Even a few hours per week can prevent burnout. See our Respite Care guide for options." },
            { title: "Maintain your own healthcare", desc: "Caregivers who neglect their own health often become unable to provide care. Keep your own medical appointments, take your medications, and address your health concerns." },
            { title: "Connect with other caregivers", desc: "Caregiver support groups (in-person and online) provide validation, practical advice, and the comfort of knowing you're not alone. Many caregivers say their support group saved their lives." },
            { title: "Set limits on what you can do", desc: "You cannot do everything. Identify what only you can do and what can be delegated or left undone. Perfectionism is the enemy of sustainable caregiving." },
            { title: "Seek professional mental health support", desc: "A therapist who specializes in caregiver issues can provide strategies for managing stress, processing grief, and maintaining your sense of self. Many offer telehealth appointments." },
          ].map(s => (
            <div key={s.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Self-Care Practices for Caregivers</h2>
        <p className="text-gray-700 mb-4">Self-care doesn't have to be elaborate or expensive. The most effective self-care practices are simple, consistent, and fit into your life as it actually is.</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { category: "Physical", practices: ["Walk for 20-30 minutes daily", "Prioritize 7-8 hours of sleep", "Eat regular, nutritious meals", "Stay hydrated", "Stretch or do gentle yoga", "Keep your own medical appointments"] },
            { category: "Emotional", practices: ["Journal your feelings", "Call a friend who listens without judgment", "Attend a caregiver support group", "Allow yourself to cry when you need to", "Celebrate small wins", "Practice self-compassion"] },
            { category: "Mental", practices: ["Read something unrelated to caregiving", "Watch a movie or TV show you enjoy", "Pursue a hobby, even briefly", "Meditate or practice mindfulness", "Limit news and social media", "Spend time in nature"] },
          ].map(c => (
            <div key={c.category} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{c.category} Self-Care</h4>
              <ul className="space-y-1">{c.practices.map(p => <li key={p} className="text-xs text-gray-600 flex items-start gap-1.5"><CheckCircle className="h-3 w-3 text-green-500 shrink-0 mt-0.5" />{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Mental Health Resources for Caregivers</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "988 Suicide & Crisis Lifeline", url: "988lifeline.org", desc: "Call or text 988 if you are in crisis. Available 24/7. For caregivers experiencing suicidal thoughts or thoughts of harming the person they care for." },
            { name: "NAMI Helpline", url: "nami.org", desc: "1-800-950-NAMI (6264) — mental health information and referrals for caregivers. Monday–Friday 10am–10pm ET." },
            { name: "Psychology Today Therapist Finder", url: "psychologytoday.com/us/therapists", desc: "Find a therapist who specializes in caregiver stress, grief, or family caregiving." },
            { name: "Caregiver Support Groups", url: "caregiveraction.org", desc: "Find in-person and online support groups for caregivers through the Caregiver Action Network." },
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
        guideId="caregivers-burnout-self-care"
        guideTitle="Caregiver Burnout & Self-Care"
        guideHref="/caregivers/burnout"
        hubName="Caregivers Hub"
        accentColor="oklch(0.55 0.15 200)"
    relatedProfessionals={[
      { label: "Therapist (Caregiver Burnout)", searchQuery: "therapist caregiver burnout stress", description: "Therapists specializing in caregiver mental health" },
      { label: "Psychiatrist", searchQuery: "psychiatrist depression anxiety", description: "Psychiatrists who treat caregiver depression and anxiety" },
      { label: "Support Group Facilitator", searchQuery: "caregiver support group", description: "Facilitators of caregiver support groups" },
      { label: "Social Worker (Mental Health)", searchQuery: "social worker mental health caregiver", description: "Social workers who provide mental health support to caregivers" },
    ]}
      />
    </HubLayout>
  );
}
