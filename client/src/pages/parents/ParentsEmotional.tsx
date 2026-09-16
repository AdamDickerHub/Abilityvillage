import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Home, Baby, BookOpen, Brain, DollarSign, Heart, Users, Scale, Globe, ExternalLink, CheckCircle, ChevronRight } from "lucide-react";
import SEO from "@/components/SEO";

const PARENTS_NAV: HubNavItem[] = [
  { label: "Parents Resource Hub", href: "/parents", icon: Home },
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
    <>
    <SEO title="Emotional Support for Parents — Parents Resource Hub" description="Emotional support and mental health resources for parents of children with disabilities." url="/parents/emotional" 
        breadcrumbs={[
          { name: "Parents Resource Hub", url: "https://abilityvillage.com/parents" },
          { name: "Emotional Support for Parents", url: "https://abilityvillage.com/parents/emotional" },
        ]}
      />
<HubLayout hubTitle="Emotional Support for Parents" hubTagline="Grief, burnout, self-care, finding community, and caring for yourself while caring for your child" hubColor={HUB_COLOR} hubBg={HUB_BG} hubIcon={Heart} navItems={PARENTS_NAV} rootLabel="Parents Resource Hub" rootHref="/parents">

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>The Emotional Journey</h2>
        <p className="text-gray-600 mb-5">Parenting a child with a disability is one of the most profound experiences a person can have.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Grief and Loss" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Grief and Loss</h4>
              <p className="text-xs text-gray-500 leading-relaxed">It's normal to grieve the life you imagined for your child. This grief is real and valid. It doesn't mean you love your child any less — it means you're human. Many parents describe a recurring grief that resurfaces at milestones.</p>
            </div>
            <div key="Chronic Stress and Burnout" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Chronic Stress and Burnout</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The demands of caregiving, advocacy, and navigating complex systems are relentless. Burnout is not a sign of weakness — it's a predictable response to an unsustainable situation. Recognizing it is the first step.</p>
            </div>
            <div key="Isolation" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Isolation</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many parents feel profoundly alone — even surrounded by family and friends who don't understand. Finding community with other parents who 'get it' is transformative.</p>
            </div>
            <div key="Post-Traumatic Growth" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Post-Traumatic Growth</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Many parents report that raising a child with a disability has made them more resilient, compassionate, and clear about what matters. The journey is hard — and it can also be deeply meaningful.</p>
            </div>
            <div key="Relationship Strain" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Relationship Strain</h4>
              <p className="text-xs text-gray-500 leading-relaxed">The stress of caregiving can strain marriages and partnerships. Couples who communicate openly, share the load, and maintain connection tend to fare better. Couples therapy can be invaluable.</p>
            </div>
            <div key="Advocacy Fatigue" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Advocacy Fatigue</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Fighting for your child's rights at school, with insurance, and in the community is exhausting. It's okay to take breaks, ask for help, and prioritize your battles.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Finding Support</h2>
        <p className="text-gray-600 mb-5">You don't have to do this alone.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Parent Support Groups" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Parent Support Groups</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Connecting with other parents of children with the same diagnosis is one of the most powerful things you can do. Find local groups through your diagnosis-specific organization, hospital, or school.</p>
            </div>
            <div key="Online Communities" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Online Communities</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Facebook groups, Reddit communities (r/specialneeds, r/autism, etc.), and online forums provide 24/7 peer support from parents around the world.</p>
            </div>
            <div key="Individual Therapy" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Individual Therapy</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Working with a therapist who understands disability and caregiving can be transformative. Look for therapists with experience in chronic illness, disability, or family systems.</p>
            </div>
            <div key="Respite Care" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Respite Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Temporary relief from caregiving. Essential for preventing burnout. Available through Medicaid waivers, state programs, and nonprofit organizations. Ask your case manager about options.</p>
            </div>
            <div key="Family Therapy" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Family Therapy</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Helps the whole family — including siblings — process the challenges and find new ways of relating to each other.</p>
            </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Self-Care That Actually Works</h2>
        <p className="text-gray-600 mb-5">Self-care isn't a luxury — it's a necessity.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div key="Sleep" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Sleep</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Prioritize sleep above almost everything else. Sleep deprivation impairs judgment, emotional regulation, and physical health. Ask for help so you can sleep.</p>
            </div>
            <div key="Physical Health" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Physical Health</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Your health matters. Keep your own medical appointments. Exercise when you can — even 20 minutes of walking helps.</p>
            </div>
            <div key="Boundaries" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Boundaries</h4>
              <p className="text-xs text-gray-500 leading-relaxed">It's okay to say no. To other people's needs, to non-essential commitments, to requests that drain you. Protecting your energy is not selfish.</p>
            </div>
            <div key="Joy" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Joy</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Deliberately seek out things that bring you joy — not just rest, but genuine pleasure. Your child needs a parent who is alive, not just surviving.</p>
            </div>
            <div key="Asking for Help" className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-sm text-gray-900 mb-1">Asking for Help</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Accepting help is a skill. Make a list of specific things people can do (meals, errands, childcare) and say yes when people offer.</p>
            </div>
        </div>
      </section>

    </HubLayout>
    </>
  );
}
