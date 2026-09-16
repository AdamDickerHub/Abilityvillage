// Veterans Mental Health Hub Page
import { Link } from "wouter";
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import GuideActions from "@/components/GuideActions";

import {
  Brain, Home, DollarSign, Car, Briefcase, Scale, Heart,
  Users, Globe, Building2, Phone, ExternalLink, AlertTriangle,
  CheckCircle, ChevronRight, Shield, Lightbulb, Clock
} from "lucide-react";
import SEO from "@/components/SEO";

const VETERANS_NAV: HubNavItem[] = [
  { label: "Veterans Resource Hub", href: "/veterans", icon: Home },
  { label: "Mental Health", href: "/veterans/mental-health", icon: Brain },
  { label: "Benefits & Compensation", href: "/veterans/benefits", icon: DollarSign },
  { label: "Housing & Homelessness", href: "/veterans/housing", icon: Building2 },
  { label: "Transportation", href: "/veterans/transportation", icon: Car },
  { label: "Employment", href: "/veterans/employment", icon: Briefcase },
  { label: "Legal Rights", href: "/veterans/legal", icon: Scale },
  { label: "Women Veterans", href: "/veterans/women", icon: Heart },
  { label: "Caregiver Support", href: "/veterans/caregivers", icon: Users },
  { label: "International Resources", href: "/veterans/international", icon: Globe },
];

const HUB_COLOR = "oklch(0.45 0.12 260)";
const HUB_BG = "oklch(0.97 0.02 260)";

export default function VeteransMentalHealth() {
  return (
    <>
    <SEO title="Veteran Mental Health — Veterans Resource Hub" description="Mental health resources for veterans — PTSD treatment, suicide prevention, and VA mental health services." url="/veterans/mental-health" 
        breadcrumbs={[
          { name: "Veterans Resource Hub", url: "https://abilityvillage.com/veterans" },
          { name: "Veteran Mental Health", url: "https://abilityvillage.com/veterans/mental-health" },
        ]}
      />
<HubLayout
      hubTitle="Veterans Mental Health"
      hubTagline="PTSD, TBI, depression, MST, suicide prevention, and pathways to care"
      hubColor={HUB_COLOR}
      hubBg={HUB_BG}
      hubIcon={Brain}
      navItems={VETERANS_NAV}
      rootLabel="Veterans Resource Hub"
      rootHref="/veterans"
    >
      {/* CRISIS BANNER */}
      <div className="rounded-2xl border-2 border-red-200 bg-red-50 p-5 mb-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-6 w-6 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-red-800 text-lg mb-1">If You Are in Crisis Right Now</h2>
            <p className="text-red-700 text-sm mb-3">You are not alone. Help is available 24/7, free and confidential.</p>
            <div className="flex flex-wrap gap-3">
              <a href="tel:988" className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors">
                <Phone className="h-4 w-4" /> Call or Text 988 (Press 1 for Veterans)
              </a>
              <a href="sms:838255" className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-xl font-semibold text-sm hover:bg-red-200 transition-colors">
                Text 838255
              </a>
              <a href="https://www.veteranscrisisline.net/get-help-now/chat/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-xl font-semibold text-sm hover:bg-red-200 transition-colors">
                <ExternalLink className="h-3.5 w-3.5" /> Chat Online
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* INTRO */}
      <div className="prose prose-gray max-w-none mb-8">
        <p className="text-gray-700 text-lg leading-relaxed">
          Mental health conditions are among the most common and serious challenges facing veterans today. An estimated <strong>30% of Vietnam veterans</strong>, <strong>20% of Gulf War veterans</strong>, and <strong>11–20% of post-9/11 veterans</strong> experience PTSD in a given year. Depression, traumatic brain injury, military sexual trauma, and substance use disorders affect hundreds of thousands more. Yet fewer than half of veterans who need mental health care seek it — often due to stigma, access barriers, or not knowing where to start.
        </p>
        <p className="text-gray-700 leading-relaxed">
          This guide covers every major mental health condition affecting veterans, the treatments that work, and exactly how to access care — whether through the VA, community providers, or peer support programs.
        </p>
      </div>

      {/* PTSD */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          <Brain className="h-6 w-6" style={{ color: HUB_COLOR }} />
          Post-Traumatic Stress Disorder (PTSD)
        </h2>
        <p className="text-gray-700 mb-4">
          PTSD develops after experiencing or witnessing life-threatening events such as combat, military sexual trauma, accidents, or natural disasters. It is not a sign of weakness — it is a normal brain response to abnormal experiences. PTSD is highly treatable, and most veterans who complete evidence-based treatment see significant improvement.
        </p>

        <h3 className="font-bold text-gray-900 mb-3">The Four Symptom Clusters</h3>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {[
            { title: "Re-experiencing", items: ["Flashbacks — reliving the trauma as if it's happening now", "Nightmares about the traumatic event", "Intrusive memories that appear without warning", "Intense distress when reminded of the trauma", "Physical reactions (racing heart, sweating) to reminders"] },
            { title: "Avoidance", items: ["Avoiding thoughts, feelings, or memories of the trauma", "Avoiding people, places, or activities that trigger memories", "Emotional numbing or feeling detached from others", "Loss of interest in activities once enjoyed", "Difficulty feeling positive emotions"] },
            { title: "Negative Thoughts & Mood", items: ["Persistent negative beliefs about yourself or the world", "Distorted blame of self or others for the trauma", "Persistent negative emotions (fear, horror, anger, guilt, shame)", "Feeling alienated or estranged from others", "Inability to remember important aspects of the trauma"] },
            { title: "Hyperarousal", items: ["Irritability or angry outbursts", "Reckless or self-destructive behavior", "Hypervigilance — being constantly on guard", "Exaggerated startle response", "Problems with concentration or sleep"] },
          ].map(cluster => (
            <div key={cluster.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2" style={{ color: HUB_COLOR }}>{cluster.title}</h4>
              <ul className="space-y-1">
                {cluster.items.map(item => (
                  <li key={item} className="text-sm text-gray-600 flex items-start gap-2">
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="font-bold text-gray-900 mb-3">Evidence-Based Treatments for PTSD</h3>
        <div className="space-y-3 mb-6">
          {[
            { name: "Cognitive Processing Therapy (CPT)", type: "First-Line", desc: "A 12-session therapy that helps you identify and change unhelpful thoughts related to the trauma. Highly effective — 60-80% of veterans see significant improvement. Available at all VA facilities and many Vet Centers.", available: "VA, Vet Centers, community providers" },
            { name: "Prolonged Exposure (PE)", type: "First-Line", desc: "Gradually helps you confront trauma-related memories, feelings, and situations you've been avoiding. Typically 8-15 sessions. One of the most researched PTSD treatments available.", available: "VA, Vet Centers, community providers" },
            { name: "EMDR (Eye Movement Desensitization and Reprocessing)", type: "Recommended", desc: "Uses guided eye movements while processing traumatic memories. Effective for many veterans, especially those who find it difficult to talk about trauma in detail.", available: "VA, private therapists (EMDR International Association)" },
            { name: "Medications", type: "Adjunct", desc: "Sertraline (Zoloft) and paroxetine (Paxil) are FDA-approved for PTSD. Prazosin helps with nightmares. Medications work best combined with therapy.", available: "VA prescribers, primary care, psychiatry" },
            { name: "Telehealth PTSD Treatment", type: "Available", desc: "The VA offers CPT and PE via video telehealth — equally effective as in-person treatment. Reduces transportation barriers and allows treatment from home.", available: "VA Video Connect app" },
          ].map(tx => (
            <div key={tx.name} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-1">
                <h4 className="font-semibold text-gray-900">{tx.name}</h4>
                <span className="shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: HUB_BG, color: HUB_COLOR }}>{tx.type}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{tx.desc}</p>
              <p className="text-xs text-gray-400">Available through: {tx.available}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TBI */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Traumatic Brain Injury (TBI)
        </h2>
        <p className="text-gray-700 mb-4">
          TBI is one of the signature injuries of post-9/11 conflicts, caused by blast exposure, falls, vehicle accidents, or direct blows to the head. An estimated <strong>414,000 service members</strong> sustained a TBI between 2000 and 2021. TBI and PTSD frequently co-occur, complicating diagnosis and treatment.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr style={{ backgroundColor: HUB_BG }}>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Severity</th>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Loss of Consciousness</th>
                <th className="text-left px-4 py-2 font-semibold text-gray-700">Common Symptoms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="bg-white"><td className="px-4 py-2 font-medium">Mild (concussion)</td><td className="px-4 py-2">0–30 minutes</td><td className="px-4 py-2">Headache, dizziness, memory problems, fatigue, mood changes</td></tr>
              <tr className="bg-gray-50"><td className="px-4 py-2 font-medium">Moderate</td><td className="px-4 py-2">30 min – 24 hours</td><td className="px-4 py-2">Confusion, cognitive difficulties, behavioral changes, sensory problems</td></tr>
              <tr className="bg-white"><td className="px-4 py-2 font-medium">Severe</td><td className="px-4 py-2">More than 24 hours</td><td className="px-4 py-2">Significant cognitive, physical, and behavioral impairments; may require long-term care</td></tr>
            </tbody>
          </table>
        </div>
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 mb-4">
          <h4 className="font-semibold text-blue-900 mb-2">VA Polytrauma System of Care</h4>
          <p className="text-sm text-blue-800">The VA operates the nation's largest integrated TBI rehabilitation system, with 5 Polytrauma Rehabilitation Centers (Tampa, Minneapolis, Palo Alto, Richmond, San Antonio), 23 Polytrauma Network Sites, and over 80 Polytrauma Support Clinic Teams. All veterans who served after September 11, 2001 are eligible for a TBI screening.</p>
        </div>
        <p className="text-sm text-gray-600">
          <strong>To access TBI care:</strong> Ask your VA primary care provider for a TBI screening. If you screen positive, you'll be referred to a polytrauma team for a comprehensive evaluation. Community care is also available if VA TBI services are not accessible.
        </p>
      </section>

      {/* MST */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Military Sexual Trauma (MST)
        </h2>
        <p className="text-gray-700 mb-4">
          Military sexual trauma (MST) refers to sexual assault or repeated, threatening sexual harassment that occurred during military service. The VA reports that <strong>1 in 4 women</strong> and <strong>1 in 100 men</strong> who use VA health care report experiencing MST. MST is strongly associated with PTSD, depression, substance use disorders, and other mental health conditions.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">VA MST Services — Free, No Documentation Required</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />Free mental health treatment for MST-related conditions</li>
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />No service-connection required — available to all veterans</li>
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />MST Coordinator at every VA medical center</li>
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />Specialized MST outpatient and residential programs</li>
              <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />Can request a same-gender provider</li>
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">How to Access MST Care</h4>
            <ol className="space-y-1 text-sm text-gray-600 list-decimal list-inside">
              <li>Contact your local VA medical center and ask to speak with the MST Coordinator</li>
              <li>You can also contact the VA's Women Veterans Call Center: <strong>1-855-829-6636</strong></li>
              <li>Walk-in mental health care is available at most VA facilities</li>
              <li>Vet Centers provide confidential counseling without requiring VA enrollment</li>
              <li>Community care is available if VA services aren't accessible</li>
            </ol>
          </div>
        </div>
      </section>

      {/* SUICIDE PREVENTION */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Suicide Prevention
        </h2>
        <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-5 mb-6">
          <h3 className="font-bold text-orange-900 mb-3">Crisis Resources — Available 24/7</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { name: "Veterans Crisis Line", contact: "988, Press 1 | Text 838255", desc: "Free, confidential support for veterans and their families" },
              { name: "Crisis Chat", contact: "veteranscrisisline.net/chat", desc: "Online chat with a crisis counselor" },
              { name: "Mission 22", contact: "mission22.com", desc: "Veteran suicide awareness and treatment programs" },
              { name: "22KILL", contact: "22kill.com", desc: "Mental health advocacy and peer support for veterans" },
              { name: "Headstrong Project", contact: "getheadstrong.org", desc: "Free mental health treatment for post-9/11 veterans" },
              { name: "Give an Hour", contact: "giveanhour.org", desc: "Free mental health care from volunteer providers" },
            ].map(r => (
              <div key={r.name} className="bg-white rounded-xl p-3 border border-orange-100">
                <div className="font-semibold text-gray-900 text-sm">{r.name}</div>
                <div className="text-orange-700 text-xs font-medium">{r.contact}</div>
                <div className="text-gray-500 text-xs mt-0.5">{r.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <h3 className="font-bold text-gray-900 mb-3">Warning Signs to Watch For</h3>
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl border border-red-100 bg-red-50 p-4">
            <h4 className="font-semibold text-red-800 mb-2">Immediate Warning Signs (Call 988 Now)</h4>
            <ul className="space-y-1 text-sm text-red-700">
              {["Talking about wanting to die or to kill themselves", "Looking for ways to kill themselves (weapons, pills)", "Talking about being a burden to others", "Saying goodbye to people as if they won't see them again", "Giving away prized possessions"].map(s => <li key={s} className="flex items-start gap-2"><AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{s}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-yellow-100 bg-yellow-50 p-4">
            <h4 className="font-semibold text-yellow-800 mb-2">Concerning Signs (Seek Help Soon)</h4>
            <ul className="space-y-1 text-sm text-yellow-700">
              {["Increased use of alcohol or drugs", "Withdrawing from friends, family, and activities", "Extreme mood swings", "Expressing hopelessness about the future", "Sleeping too little or too much", "Talking about feeling trapped or in unbearable pain"].map(s => <li key={s} className="flex items-start gap-2"><AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />{s}</li>)}
            </ul>
          </div>
        </div>

        <h3 className="font-bold text-gray-900 mb-3">Safety Planning</h3>
        <p className="text-sm text-gray-600 mb-3">A safety plan is a personalized plan created with a mental health provider that lists warning signs, coping strategies, and people to contact in a crisis. The <strong>Stanley-Brown Safety Planning Intervention</strong> is used by the VA and has been shown to reduce suicide attempts.</p>
        <p className="text-sm text-gray-600">Ask your VA provider or Vet Center counselor to help you create a safety plan. The <strong>VA Safety Planning app</strong> (available on iOS and Android) lets you keep your plan on your phone.</p>
      </section>

      {/* DEPRESSION & ANXIETY */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Depression and Anxiety in Veterans
        </h2>
        <p className="text-gray-700 mb-4">
          Major depressive disorder affects approximately <strong>14% of veterans</strong>, compared to 7% of the general population. Anxiety disorders, including generalized anxiety disorder and social anxiety, are also significantly more prevalent. Both conditions are highly treatable with therapy, medication, or a combination.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          {[
            { title: "Cognitive Behavioral Therapy (CBT)", desc: "The gold standard for depression and anxiety. Helps identify and change negative thought patterns. 12-20 sessions. Available at all VA facilities." },
            { title: "Antidepressant Medications", desc: "SSRIs and SNRIs are first-line medications. Usually take 4-6 weeks to show full effect. Work best combined with therapy." },
            { title: "Behavioral Activation", desc: "A structured approach to overcoming depression by gradually increasing engagement in meaningful activities. Can be self-guided or therapist-led." },
          ].map(t => (
            <div key={t.title} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2 text-sm">{t.title}</h4>
              <p className="text-xs text-gray-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW TO ACCESS CARE */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          How to Access VA Mental Health Care
        </h2>
        <div className="space-y-3 mb-6">
          {[
            { step: "1", title: "Enroll in VA Healthcare", desc: "If you haven't enrolled, call 1-877-222-8387 or visit VA.gov/health-care/apply. Most veterans who served on active duty are eligible. Enrollment is free." },
            { step: "2", title: "Contact Your VA Medical Center", desc: "Call your local VA and ask for the mental health clinic. You can request a same-day mental health appointment at most VA facilities — you don't need a referral." },
            { step: "3", title: "Walk-In Mental Health Care", desc: "All VA medical centers offer same-day mental health services for veterans in crisis or urgent need. You can walk in without an appointment." },
            { step: "4", title: "VA Telehealth", desc: "VA Video Connect allows you to meet with a mental health provider from your home. Available for therapy, medication management, and peer support." },
            { step: "5", title: "Community Care (MISSION Act)", desc: "If VA mental health care isn't accessible within 30 days or 60 minutes, you may be eligible to see a community provider at VA expense. Ask your VA care team about community care authorization." },
          ].map(s => (
            <div key={s.step} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex h-8 w-8 items-center justify-center rounded-full text-white font-bold text-sm shrink-0" style={{ backgroundColor: HUB_COLOR }}>{s.step}</div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="font-bold text-gray-900 mb-3">Vet Centers — Confidential Community Counseling</h3>
        <p className="text-sm text-gray-600 mb-3">
          Vet Centers are community-based counseling centers that provide readjustment counseling to combat veterans and their families. They offer individual and group therapy, MST counseling, bereavement counseling, and referral services — all <strong>free and confidential</strong>. You do not need to be enrolled in VA healthcare to use a Vet Center.
        </p>
        <p className="text-sm text-gray-600">
          <strong>Find a Vet Center:</strong> Call 1-877-927-8387 or visit va.gov/find-locations (select "Vet Center" as the facility type). There are over 300 Vet Centers across the USA.
        </p>
      </section>

      {/* SUBSTANCE USE */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Substance Use Disorder
        </h2>
        <p className="text-gray-700 mb-4">
          Veterans are at elevated risk for alcohol use disorder and other substance use disorders, often as a way of coping with PTSD, chronic pain, or depression. The VA offers comprehensive substance use treatment including detox, residential rehab, outpatient programs, and medication-assisted treatment (MAT) for opioid use disorder.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">VA Substance Use Treatment</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              {["Medically supervised detox", "Residential rehabilitation programs", "Intensive outpatient programs (IOP)", "Medication-assisted treatment (buprenorphine, methadone, naltrexone)", "Dual diagnosis treatment (SUD + PTSD/depression)", "Peer support specialists with lived experience"].map(i => <li key={i} className="flex items-start gap-2"><CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0 mt-0.5" />{i}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <h4 className="font-semibold text-gray-900 mb-2">Community Resources</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              {[
                "SAMHSA National Helpline: 1-800-662-4357 (free, 24/7)",
                "Alcoholics Anonymous: aa.org (veteran-specific meetings available)",
                "Veterans in Recovery (VIR) peer support groups",
                "SMART Recovery: smartrecovery.org",
                "Faces & Voices of Recovery: facesandvoicesofrecovery.org",
              ].map(i => <li key={i} className="flex items-start gap-2"><ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* GLOBAL RESOURCES */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          International Mental Health Resources for Veterans
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { country: "🇬🇧 United Kingdom", resources: ["Op COURAGE: The Veterans Mental Health and Wellbeing Service — NHS-funded, veteran-specific mental health care", "Combat Stress: 0800 138 1619 (24/7 helpline)", "Veterans' Gateway: 0808 802 1212", "Samaritans: 116 123 (24/7 crisis line)"] },
            { country: "🇨🇦 Canada", resources: ["Veterans Affairs Canada mental health services: 1-866-522-2122", "Operational Stress Injury Social Support (OSISS) peer support", "Wounded Warriors Canada: woundedwarriors.ca", "Crisis Services Canada: 1-833-456-4566"] },
            { country: "🇦🇺 Australia", resources: ["Open Arms Veterans & Families Counselling: 1800 011 046 (24/7)", "Beyond Blue: 1300 22 4636", "Soldier On: soldieron.org.au", "DVA mental health programs: dva.gov.au"] },
            { country: "🇮🇱 Israel", resources: ["Beit Halochem rehabilitation centers (5 locations)", "Ministry of Defense Rehabilitation Division: 03-737-1111", "ERAN crisis line: 1201 (24/7)", "NATAL trauma center: 1-800-363-363"] },
            { country: "🇳🇿 New Zealand", resources: ["Veterans' Affairs NZ: 0800 483 8372", "Lifeline: 0800 543 354 (24/7)", "Need to Talk? 1737 (text or call, 24/7)", "RSA New Zealand: rsa.org.nz"] },
            { country: "🌍 International", resources: ["NATO mental health resources for allied veterans", "International Society for Traumatic Stress Studies: istss.org", "PTSD Alliance: ptsdalliance.org", "Veterans Without Borders: veteranswithoutborders.org"] },
          ].map(c => (
            <div key={c.country} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">{c.country}</h4>
              <ul className="space-y-1">
                {c.resources.map(r => <li key={r} className="text-xs text-gray-600 flex items-start gap-1.5"><ChevronRight className="h-3 w-3 shrink-0 mt-0.5" style={{ color: HUB_COLOR }} />{r}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK LINKS */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Key Resources at a Glance
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { label: "Veterans Crisis Line", url: "https://www.veteranscrisisline.net", desc: "988 Press 1 | Text 838255" },
            { label: "VA Mental Health", url: "https://www.mentalhealth.va.gov", desc: "VA mental health services and resources" },
            { label: "Find a Vet Center", url: "https://www.va.gov/find-locations", desc: "300+ community counseling centers" },
            { label: "Make the Connection", url: "https://www.maketheconnection.net", desc: "Veterans sharing mental health stories" },
            { label: "Headstrong Project", url: "https://getheadstrong.org", desc: "Free mental health treatment for post-9/11 veterans" },
            { label: "Give an Hour", url: "https://giveanhour.org", desc: "Free mental health care from volunteer providers" },
          ].map(r => (
            <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm hover:shadow-md transition-all group">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg shrink-0" style={{ backgroundColor: HUB_BG }}>
                <ExternalLink className="h-4 w-4" style={{ color: HUB_COLOR }} />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm group-hover:underline">{r.label}</div>
                <div className="text-xs text-gray-500">{r.desc}</div>
              </div>
            </a>
          ))}
        </div>
      </section>
          <GuideActions
        guideId="veterans-mental-health"
        guideTitle="Veterans Mental Health"
        guideHref="/veterans/mental-health"
        hubName="Veterans Resource Hub"
        accentColor="oklch(0.45 0.12 260)"
    relatedProfessionals={[
      { label: "VA Mental Health Therapist", searchQuery: "VA mental health therapist", description: "Therapists specializing in veteran PTSD and trauma" },
      { label: "PTSD Specialist", searchQuery: "PTSD specialist veteran", description: "Clinicians with veteran-specific PTSD expertise" },
      { label: "Military Social Worker", searchQuery: "military social worker", description: "Social workers trained in veteran issues" },
      { label: "Psychiatrist (Veterans)", searchQuery: "psychiatrist veteran", description: "Psychiatrists who treat veteran mental health conditions" },
      { label: "Peer Support Specialist", searchQuery: "veteran peer support specialist", description: "Veterans trained to support other veterans" },
      { label: "Substance Abuse Counselor", searchQuery: "substance abuse counselor veteran", description: "Counselors for co-occurring addiction and PTSD" },
    ]}
      />
    </HubLayout>
    </>
  );
}
