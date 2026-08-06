// Parents: Emotional Support Hub Page
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Heart, BookOpen, DollarSign, Brain, Users, Globe, Baby, Scale, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import GuideActions from "@/components/GuideActions";


const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Hub", href: "/parents", icon: Home },
  { label: "Newly Diagnosed", href: "/parents/newly-diagnosed", icon: Baby },
  { label: "School & IEP Rights", href: "/parents/school-rights", icon: BookOpen },
  { label: "Therapy Guide", href: "/parents/therapy", icon: Brain },
  { label: "Financial Resources", href: "/parents/financial", icon: DollarSign },
  { label: "Emotional Support", href: "/parents/emotional", icon: Heart },
  { label: "Sibling Support", href: "/parents/siblings", icon: Users },
  { label: "Single Parents", href: "/parents/single-parents", icon: Scale },
  { label: "International Resources", href: "/parents/international", icon: Globe },
];
const HUB_COLOR = "oklch(0.55 0.15 140)";
const HUB_BG = "oklch(0.97 0.02 140)";

export default function ParentsEmotional() {
  return (
    <HubLayout hubTitle="Emotional Support for Parents" hubTagline="Grief, acceptance, marriage stress, mental health, and finding your community" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={PARENTS_NAV} rootLabel="Parents Hub" rootHref="/parents">
      <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5 mb-8">
        <p className="text-teal-800 text-sm leading-relaxed"><strong>Your wellbeing matters.</strong> You cannot pour from an empty cup. Taking care of your own emotional health is not selfish — it is essential for your child's wellbeing. This page is for you.</p>
      </div>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>The Emotional Reality of Parenting a Child with a Disability</h2>
        <p className="text-gray-700 mb-4">Research consistently shows that parents of children with disabilities experience higher rates of depression, anxiety, stress, and burnout than parents of typically developing children. This is not weakness — it is the natural response to an extraordinarily demanding situation.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          {[
            { title: "Chronic Grief", desc: "Unlike grief after a death, the grief of parenting a child with a disability is ongoing — triggered by milestones other children reach, transitions, and new challenges. This is called 'chronic sorrow' and it is normal." },
            { title: "Caregiver Burnout", desc: "Physical and emotional exhaustion from the demands of caregiving. Signs include irritability, withdrawal, feeling hopeless, and neglecting your own needs. Burnout requires active intervention." },
            { title: "Relationship Stress", desc: "Couples who have a child with a disability have higher divorce rates. The stress of caregiving, financial strain, and different coping styles can strain even strong relationships." },
            { title: "Isolation", desc: "Many parents of children with disabilities feel isolated — unable to participate in typical social activities, misunderstood by friends and family, and exhausted by the demands of caregiving." },
          ].map(e => (
            <div key={e.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{e.title}</h4>
              <p className="text-sm text-gray-600">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Getting Support</h2>
        <div className="space-y-3">
          {[
            { title: "Parent Support Groups", desc: "Connecting with other parents who truly understand your experience is one of the most powerful forms of support. Look for condition-specific groups, general special needs parent groups, and online communities." },
            { title: "Individual Therapy", desc: "A therapist who specializes in parenting children with disabilities or chronic illness can provide a safe space to process grief, develop coping strategies, and address depression and anxiety." },
            { title: "Couples Therapy", desc: "If your relationship is strained, couples therapy can help you and your partner communicate better, divide caregiving responsibilities more equitably, and maintain your connection." },
            { title: "Respite Care", desc: "Regular breaks from caregiving are essential for your mental health. Respite care can be provided by family members, friends, paid caregivers, or through formal respite programs." },
            { title: "Online Communities", desc: "Facebook groups, Reddit communities (r/specialneedsparents, condition-specific subreddits), and online forums provide 24/7 peer support from parents who understand your experience." },
          ].map(s => (
            <div key={s.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4>
              <p className="text-sm text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Mental Health Resources for Parents</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name: "NAMI (National Alliance on Mental Illness)", url: "nami.org", desc: "Mental health resources, support groups, and helpline: 1-800-950-NAMI (6264). Family support programs." },
            { name: "Psychology Today Therapist Finder", url: "psychologytoday.com/us/therapists", desc: "Find a therapist who specializes in parenting children with disabilities, caregiver stress, or chronic illness." },
            { name: "Family Caregiver Alliance", url: "caregiver.org", desc: "Resources specifically for family caregivers including parents. Fact sheets, webinars, and support groups." },
            { name: "Sibling Support Project", url: "siblingsupport.org", desc: "Resources for siblings of people with disabilities — also valuable for parents navigating sibling dynamics." },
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
        guideId="parents-emotional-support"
        guideTitle="Emotional Support for Parents"
        guideHref="/parents/emotional"
        hubName="Parents Hub"
        accentColor="oklch(0.55 0.15 140)"
    relatedProfessionals={[
      { label: "Therapist (Parenting Stress)", searchQuery: "therapist parenting stress special needs", description: "Therapists specializing in parenting children with disabilities" },
      { label: "Couples Therapist", searchQuery: "couples therapist disability parenting", description: "Couples therapists who work with special needs families" },
      { label: "Support Group Facilitator", searchQuery: "parent support group special needs", description: "Facilitators of parent support groups" },
      { label: "Social Worker (Family)", searchQuery: "social worker family support", description: "Social workers who support families of children with disabilities" },
    ]}
      />
    </HubLayout>
  );
}
