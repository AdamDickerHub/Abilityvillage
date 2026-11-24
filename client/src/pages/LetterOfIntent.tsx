/*
 * Letter of Intent Interactive Builder — /letter-of-intent
 * Step-by-step form for parents of individuals with disabilities
 * to create a comprehensive Letter of Intent (LOI) document.
 * Saves to localStorage, generates printable HTML output.
 */
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ChevronRight, ChevronLeft, CheckCircle, Download, Printer,
  User, Heart, Home, Stethoscope, GraduationCap, Briefcase,
  Users, AlertTriangle, FileText, Info, Save, Eye,
  Phone, Mail, MapPin, Clock, Shield, Smile, Baby
} from "lucide-react";
import SEO from "@/components/SEO";

// ── Types ──────────────────────────────────────────────────────────────────────

interface LOIData {
  // Section 1: About Your Child
  childName: string;
  childDOB: string;
  childSSN: string;
  childDiagnosis: string;
  childOtherDiagnoses: string;
  childPersonality: string;
  childStrengths: string;
  childChallenges: string;
  childFears: string;
  childJoys: string;
  childCommunicationStyle: string;
  childCommunicationDevices: string;

  // Section 2: Daily Routines
  morningRoutine: string;
  bedtimeRoutine: string;
  mealPreferences: string;
  foodAllergies: string;
  selfCareAbilities: string;
  mobilityNeeds: string;
  sleepNeeds: string;
  behaviorTriggers: string;
  calmingStrategies: string;

  // Section 3: Medical Information
  primaryPhysician: string;
  primaryPhysicianPhone: string;
  psychiatrist: string;
  psychiatristPhone: string;
  therapists: string;
  currentMedications: string;
  medicationSchedule: string;
  allergies: string;
  medicalEquipment: string;
  hospitalPreference: string;
  dnrStatus: string;
  insuranceInfo: string;

  // Section 4: Education & Day Programs
  currentSchool: string;
  schoolContact: string;
  iepSummary: string;
  learningStyle: string;
  dayProgram: string;
  vocationalGoals: string;
  importantSkills: string;

  // Section 5: Social & Community
  closeFriends: string;
  favoriteActivities: string;
  communityPrograms: string;
  religiousPreferences: string;
  importantRelationships: string;
  petInfo: string;

  // Section 6: Housing & Living
  currentLiving: string;
  housingPreferences: string;
  importantRoommates: string;
  staffQualities: string;
  thingsToAvoid: string;

  // Section 7: Legal & Financial
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  successorGuardian: string;
  successorGuardianPhone: string;
  sntTrustee: string;
  sntTrusteePhone: string;
  ableAccount: string;
  benefitsSummary: string;
  importantDocuments: string;

  // Section 8: Emergency & End of Life
  emergencyContact1: string;
  emergencyContact1Phone: string;
  emergencyContact2: string;
  emergencyContact2Phone: string;
  emergencyProcedures: string;
  endOfLifeWishes: string;
  funeralPreferences: string;

  // Section 9: Parent's Message
  parentMessage: string;
  parentName: string;
  parentDate: string;
}

const EMPTY_LOI: LOIData = {
  childName: "", childDOB: "", childSSN: "", childDiagnosis: "", childOtherDiagnoses: "",
  childPersonality: "", childStrengths: "", childChallenges: "", childFears: "", childJoys: "",
  childCommunicationStyle: "", childCommunicationDevices: "",
  morningRoutine: "", bedtimeRoutine: "", mealPreferences: "", foodAllergies: "",
  selfCareAbilities: "", mobilityNeeds: "", sleepNeeds: "", behaviorTriggers: "", calmingStrategies: "",
  primaryPhysician: "", primaryPhysicianPhone: "", psychiatrist: "", psychiatristPhone: "",
  therapists: "", currentMedications: "", medicationSchedule: "", allergies: "",
  medicalEquipment: "", hospitalPreference: "", dnrStatus: "", insuranceInfo: "",
  currentSchool: "", schoolContact: "", iepSummary: "", learningStyle: "",
  dayProgram: "", vocationalGoals: "", importantSkills: "",
  closeFriends: "", favoriteActivities: "", communityPrograms: "", religiousPreferences: "",
  importantRelationships: "", petInfo: "",
  currentLiving: "", housingPreferences: "", importantRoommates: "", staffQualities: "", thingsToAvoid: "",
  guardianName: "", guardianPhone: "", guardianEmail: "", successorGuardian: "", successorGuardianPhone: "",
  sntTrustee: "", sntTrusteePhone: "", ableAccount: "", benefitsSummary: "", importantDocuments: "",
  emergencyContact1: "", emergencyContact1Phone: "", emergencyContact2: "", emergencyContact2Phone: "",
  emergencyProcedures: "", endOfLifeWishes: "", funeralPreferences: "",
  parentMessage: "", parentName: "", parentDate: "",
};

const STEPS = [
  { id: 0, title: "About Your Child", icon: Baby, color: "teal", desc: "Identity, personality, diagnosis, and what makes them unique." },
  { id: 1, title: "Daily Routines", icon: Clock, color: "blue", desc: "Morning, evening, meals, sleep, and behavioral strategies." },
  { id: 2, title: "Medical Information", icon: Stethoscope, color: "red", desc: "Doctors, medications, allergies, and medical equipment." },
  { id: 3, title: "Education & Day Programs", icon: GraduationCap, color: "purple", desc: "School, IEP summary, learning style, and vocational goals." },
  { id: 4, title: "Social & Community", icon: Smile, color: "orange", desc: "Friends, activities, community programs, and relationships." },
  { id: 5, title: "Housing & Living", icon: Home, color: "green", desc: "Living preferences, staff qualities, and things to avoid." },
  { id: 6, title: "Legal & Financial", icon: Shield, color: "indigo", desc: "Guardian, SNT trustee, benefits, and important documents." },
  { id: 7, title: "Emergency & End of Life", icon: AlertTriangle, color: "rose", desc: "Emergency contacts, procedures, and end-of-life wishes." },
  { id: 8, title: "Parent's Message", icon: Heart, color: "pink", desc: "A personal message to future caregivers from the heart." },
];

// ── Field Component ────────────────────────────────────────────────────────────

function Field({ label, hint, value, onChange, multiline = false, placeholder = "" }: {
  label: string; hint?: string; value: string;
  onChange: (v: string) => void; multiline?: boolean; placeholder?: string;
}) {
  return (
    <>
    <SEO title="Letter of Intent Builder — Ability Village" description="Create a personalized Letter of Intent for your child with a disability — a vital document for future caregivers and attorneys." url="/letter-of-intent" />
<div className="mb-5">
      <label className="block text-sm font-semibold text-gray-800 mb-1">{label}</label>
      {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}
      {multiline ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 resize-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
        />
      )}
    </div>
    </>
  );
}

// ── Step Forms ─────────────────────────────────────────────────────────────────

function StepAboutChild({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <Field label="Full Legal Name" value={data.childName} onChange={v => update("childName", v)} placeholder="e.g. Michael James Smith" />
      <Field label="Date of Birth" value={data.childDOB} onChange={v => update("childDOB", v)} placeholder="MM/DD/YYYY" />
      <Field label="Social Security Number (last 4 digits only)" hint="For identification purposes — do not include full SSN in shared documents." value={data.childSSN} onChange={v => update("childSSN", v)} placeholder="e.g. XXX-XX-1234" />
      <Field label="Primary Diagnosis" value={data.childDiagnosis} onChange={v => update("childDiagnosis", v)} placeholder="e.g. Autism Spectrum Disorder (Level 2)" />
      <Field label="Other Diagnoses or Co-occurring Conditions" value={data.childOtherDiagnoses} onChange={v => update("childOtherDiagnoses", v)} placeholder="e.g. ADHD, Anxiety, Epilepsy" />
      <Field label="Personality & Character" hint="Describe who they are as a person — not just their diagnosis." value={data.childPersonality} onChange={v => update("childPersonality", v)} multiline placeholder="e.g. Michael is a warm, curious young man who loves trains and has a wonderful sense of humor. He is deeply loyal to people he trusts..." />
      <Field label="Strengths & Abilities" value={data.childStrengths} onChange={v => update("childStrengths", v)} multiline placeholder="e.g. Excellent memory for facts, strong visual learner, loves to help others..." />
      <Field label="Challenges & Vulnerabilities" value={data.childChallenges} onChange={v => update("childChallenges", v)} multiline placeholder="e.g. Difficulty with transitions, sensory sensitivities to loud sounds, struggles with abstract language..." />
      <Field label="Fears & Dislikes" hint="What causes distress or anxiety?" value={data.childFears} onChange={v => update("childFears", v)} multiline placeholder="e.g. Loud unexpected noises, crowded spaces, changes to routine without warning..." />
      <Field label="Joys & Passions" hint="What brings them happiness and comfort?" value={data.childJoys} onChange={v => update("childJoys", v)} multiline placeholder="e.g. Thomas the Tank Engine, swimming, music (especially classical), visiting grandma..." />
      <Field label="Communication Style" hint="How do they communicate? Verbal, non-verbal, AAC?" value={data.childCommunicationStyle} onChange={v => update("childCommunicationStyle", v)} multiline placeholder="e.g. Uses 2-3 word phrases verbally, supplements with PECS cards. Understands much more than he can express. Always give him time to respond — do not rush him." />
      <Field label="Communication Devices or Supports" value={data.childCommunicationDevices} onChange={v => update("childCommunicationDevices", v)} placeholder="e.g. Proloquo2Go on iPad, PECS binder, visual schedule board" />
    </div>
  );
}

function StepDailyRoutines({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <Field label="Morning Routine" hint="Step-by-step description of a typical morning." value={data.morningRoutine} onChange={v => update("morningRoutine", v)} multiline placeholder="e.g. 7:00 AM — wake up (do not rush), 7:15 — shower (prefers cool water), 7:30 — breakfast (always cereal first, then toast)..." />
      <Field label="Bedtime Routine" hint="What helps them wind down and sleep well?" value={data.bedtimeRoutine} onChange={v => update("bedtimeRoutine", v)} multiline placeholder="e.g. 8:30 PM — bath, 9:00 — 30 min of preferred TV (Thomas), 9:30 — lights out with white noise machine on..." />
      <Field label="Meal Preferences & Eating Habits" value={data.mealPreferences} onChange={v => update("mealPreferences", v)} multiline placeholder="e.g. Prefers foods that don't touch on the plate. Eats best when given 5-minute warning before mealtime. Favorite foods: mac & cheese, chicken nuggets, apples..." />
      <Field label="Food Allergies & Dietary Restrictions" value={data.foodAllergies} onChange={v => update("foodAllergies", v)} placeholder="e.g. Peanut allergy (carries EpiPen), lactose intolerant, gluten-free diet" />
      <Field label="Self-Care Abilities" hint="What can they do independently vs. what requires support?" value={data.selfCareAbilities} onChange={v => update("selfCareAbilities", v)} multiline placeholder="e.g. Can dress himself with visual prompts, needs assistance with buttons. Brushes teeth independently but needs reminders. Requires full assistance with shaving." />
      <Field label="Mobility & Physical Needs" value={data.mobilityNeeds} onChange={v => update("mobilityNeeds", v)} placeholder="e.g. Uses manual wheelchair, needs transfer assistance, wears AFOs" />
      <Field label="Sleep Needs & Patterns" value={data.sleepNeeds} onChange={v => update("sleepNeeds", v)} placeholder="e.g. Needs 9-10 hours, often wakes at 3 AM, white noise machine essential" />
      <Field label="Behavior Triggers" hint="What situations or sensory inputs cause distress or meltdowns?" value={data.behaviorTriggers} onChange={v => update("behaviorTriggers", v)} multiline placeholder="e.g. Unexpected changes to schedule, fire alarms, being touched without warning, waiting more than 10 minutes..." />
      <Field label="Calming Strategies" hint="What helps when they are upset or overwhelmed?" value={data.calmingStrategies} onChange={v => update("calmingStrategies", v)} multiline placeholder="e.g. Deep pressure vest, quiet room with dimmed lights, his weighted blanket, listening to classical music, being near a trusted person without talking..." />
    </div>
  );
}

function StepMedical({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <Field label="Primary Physician Name" value={data.primaryPhysician} onChange={v => update("primaryPhysician", v)} placeholder="Dr. Jane Smith" />
        <Field label="Primary Physician Phone" value={data.primaryPhysicianPhone} onChange={v => update("primaryPhysicianPhone", v)} placeholder="(555) 123-4567" />
        <Field label="Psychiatrist / Neurologist" value={data.psychiatrist} onChange={v => update("psychiatrist", v)} placeholder="Dr. Robert Jones" />
        <Field label="Psychiatrist Phone" value={data.psychiatristPhone} onChange={v => update("psychiatristPhone", v)} placeholder="(555) 234-5678" />
      </div>
      <Field label="Therapists (OT, PT, SLP, ABA, etc.)" value={data.therapists} onChange={v => update("therapists", v)} multiline placeholder="e.g. OT: Sarah Lee (555-3456) — weekly Tuesdays; SLP: Mark Chen (555-4567) — biweekly; ABA: Sunshine Therapy (555-5678)..." />
      <Field label="Current Medications" hint="Include dosage and timing." value={data.currentMedications} onChange={v => update("currentMedications", v)} multiline placeholder="e.g. Risperidone 0.5mg — morning with food; Melatonin 3mg — 30 min before bed; Sertraline 25mg — morning..." />
      <Field label="Medication Administration Notes" hint="Any special instructions for giving medications?" value={data.medicationSchedule} onChange={v => update("medicationSchedule", v)} multiline placeholder="e.g. Must be given with food or causes nausea. Crush and mix with applesauce if needed. Never give Benadryl — causes paradoxical reaction." />
      <Field label="Allergies (Medical)" value={data.allergies} onChange={v => update("allergies", v)} placeholder="e.g. Penicillin (rash), latex (anaphylaxis), shellfish" />
      <Field label="Medical Equipment & Supplies" value={data.medicalEquipment} onChange={v => update("medicalEquipment", v)} placeholder="e.g. EpiPen (always carry), CPAP machine, AFOs, hearing aids (right ear)" />
      <Field label="Preferred Hospital" value={data.hospitalPreference} onChange={v => update("hospitalPreference", v)} placeholder="e.g. Children's Hospital of Philadelphia — familiar with his history" />
      <Field label="DNR / Advanced Directive Status" value={data.dnrStatus} onChange={v => update("dnrStatus", v)} placeholder="e.g. No DNR. Full resuscitation. Document on file with Dr. Smith." />
      <Field label="Insurance Information" value={data.insuranceInfo} onChange={v => update("insuranceInfo", v)} placeholder="e.g. Medicaid (ID: 123456789), secondary: Blue Cross (ID: 987654321)" />
    </div>
  );
}

function StepEducation({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <Field label="Current School or Program" value={data.currentSchool} onChange={v => update("currentSchool", v)} placeholder="e.g. Lincoln High School, Special Education Department" />
      <Field label="School Contact" value={data.schoolContact} onChange={v => update("schoolContact", v)} placeholder="e.g. Case Manager: Ms. Johnson (555-6789), Principal: Mr. Davis" />
      <Field label="IEP Summary" hint="Key goals, accommodations, and services from the current IEP." value={data.iepSummary} onChange={v => update("iepSummary", v)} multiline placeholder="e.g. Goals: functional communication, daily living skills, pre-vocational skills. Services: 30 hrs/week special ed, 1 hr/week OT, 1 hr/week SLP. Accommodations: extended time, sensory breaks, visual schedules..." />
      <Field label="Learning Style" hint="How does your child learn best?" value={data.learningStyle} onChange={v => update("learningStyle", v)} multiline placeholder="e.g. Visual learner — responds well to pictures and written instructions. Needs tasks broken into small steps. Learns best in quiet environments with minimal distractions." />
      <Field label="Day Program / Adult Services" hint="For adults, describe current day program or employment." value={data.dayProgram} onChange={v => update("dayProgram", v)} placeholder="e.g. Attends Sunrise Day Program M-F 9-3, focuses on life skills and community integration" />
      <Field label="Vocational Goals & Employment History" value={data.vocationalGoals} onChange={v => update("vocationalGoals", v)} multiline placeholder="e.g. Enjoys sorting and organizing tasks. Has worked at local grocery store bagging groceries (job coach supported). Goal: supported employment in a structured environment." />
      <Field label="Important Skills to Maintain & Build" value={data.importantSkills} onChange={v => update("importantSkills", v)} multiline placeholder="e.g. Continue to build on reading skills (currently 3rd grade level). Maintain cooking skills — can make simple meals with supervision. Practice money handling and community safety." />
    </div>
  );
}

function StepSocial({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <Field label="Close Friends & Meaningful Relationships" value={data.closeFriends} onChange={v => update("closeFriends", v)} multiline placeholder="e.g. Best friend: Tommy (from school, call monthly), pen pal: Sarah (writes letters). Loves seeing his cousin Jake at family gatherings." />
      <Field label="Favorite Activities & Hobbies" value={data.favoriteActivities} onChange={v => update("favoriteActivities", v)} multiline placeholder="e.g. Swimming (Special Olympics team), watching Thomas the Tank Engine, building LEGO, listening to classical music, visiting the zoo..." />
      <Field label="Community Programs & Memberships" value={data.communityPrograms} onChange={v => update("communityPrograms", v)} placeholder="e.g. Special Olympics swimming, Best Buddies chapter, local YMCA adaptive program" />
      <Field label="Religious / Spiritual Preferences" value={data.religiousPreferences} onChange={v => update("religiousPreferences", v)} placeholder="e.g. Catholic — attends Mass monthly, enjoys the music. Faith is important to our family." />
      <Field label="Important People in Their Life" hint="Who should always be kept in contact with?" value={data.importantRelationships} onChange={v => update("importantRelationships", v)} multiline placeholder="e.g. Grandma Rose (calls every Sunday — do not miss this), Aunt Maria (visits monthly), neighbor Mrs. Chen (she bakes his favorite cookies)..." />
      <Field label="Pets" value={data.petInfo} onChange={v => update("petInfo", v)} placeholder="e.g. Has a dog named Buddy (golden retriever) — they are very bonded. Buddy is part of his calming routine." />
    </div>
  );
}

function StepHousing({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <Field label="Current Living Situation" value={data.currentLiving} onChange={v => update("currentLiving", v)} placeholder="e.g. Lives at home with parents, has own bedroom, familiar with neighborhood" />
      <Field label="Housing Preferences & Needs" hint="What kind of living environment would work best?" value={data.housingPreferences} onChange={v => update("housingPreferences", v)} multiline placeholder="e.g. Prefers a small, quiet home (no more than 3 housemates). Needs own bedroom. Must be close to public transit. Familiar neighborhood preferred. Should NOT be in a high-stimulation environment." />
      <Field label="Preferred Housemates / People to Live With" value={data.importantRoommates} onChange={v => update("importantRoommates", v)} placeholder="e.g. Gets along well with calm, quiet individuals. Does not do well with aggressive behaviors." />
      <Field label="Qualities Needed in Support Staff" hint="What kind of person would work best with your child?" value={data.staffQualities} onChange={v => update("staffQualities", v)} multiline placeholder="e.g. Patient, consistent, uses positive reinforcement. Must be calm — does not respond well to raised voices. Should be interested in trains and willing to engage with his interests. Must follow his routines exactly." />
      <Field label="Things to Avoid / Non-Negotiables" hint="What must never happen in his/her care?" value={data.thingsToAvoid} onChange={v => update("thingsToAvoid", v)} multiline placeholder="e.g. Never use physical restraint — he will escalate. Never skip his bedtime routine. Never give him peanuts. Never change his room arrangement without preparing him first. Never use sarcasm — he takes it literally." />
    </div>
  );
}

function StepLegal({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <Info aria-hidden="true" focusable="false" className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">This section contains sensitive legal and financial information. Keep this document secure and share only with trusted individuals and professionals.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <Field label="Current Guardian Name" value={data.guardianName} onChange={v => update("guardianName", v)} placeholder="Full legal name" />
        <Field label="Guardian Phone" value={data.guardianPhone} onChange={v => update("guardianPhone", v)} placeholder="(555) 123-4567" />
        <Field label="Guardian Email" value={data.guardianEmail} onChange={v => update("guardianEmail", v)} placeholder="email@example.com" />
        <div />
        <Field label="Successor Guardian Name" value={data.successorGuardian} onChange={v => update("successorGuardian", v)} placeholder="Full legal name" />
        <Field label="Successor Guardian Phone" value={data.successorGuardianPhone} onChange={v => update("successorGuardianPhone", v)} placeholder="(555) 234-5678" />
        <Field label="Special Needs Trust Trustee" value={data.sntTrustee} onChange={v => update("sntTrustee", v)} placeholder="Name or institution" />
        <Field label="SNT Trustee Phone" value={data.sntTrusteePhone} onChange={v => update("sntTrusteePhone", v)} placeholder="(555) 345-6789" />
      </div>
      <Field label="ABLE Account Information" value={data.ableAccount} onChange={v => update("ableAccount", v)} placeholder="e.g. ABLE account at PA ABLE (account #12345), used for therapy copays and assistive technology" />
      <Field label="Benefits Summary" hint="SSI, Medicaid, SNAP, housing vouchers, etc." value={data.benefitsSummary} onChange={v => update("benefitsSummary", v)} multiline placeholder="e.g. SSI: $943/month (direct deposit to Chase account), Medicaid: PA Medicaid ID 123456, SNAP: $200/month, Section 8 voucher (Housing Authority of Philadelphia)..." />
      <Field label="Important Documents & Where to Find Them" value={data.importantDocuments} onChange={v => update("importantDocuments", v)} multiline placeholder="e.g. Birth certificate: fireproof safe in master bedroom. Guardianship order: with attorney John Smith (555-7890). SNT documents: with trustee. SSI award letter: filing cabinet, top drawer. Passport: safe deposit box at Chase Bank." />
    </div>
  );
}

function StepEmergency({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
        <Field label="Emergency Contact 1 Name & Relationship" value={data.emergencyContact1} onChange={v => update("emergencyContact1", v)} placeholder="e.g. Maria Smith (sister)" />
        <Field label="Emergency Contact 1 Phone" value={data.emergencyContact1Phone} onChange={v => update("emergencyContact1Phone", v)} placeholder="(555) 123-4567" />
        <Field label="Emergency Contact 2 Name & Relationship" value={data.emergencyContact2} onChange={v => update("emergencyContact2", v)} placeholder="e.g. Robert Jones (family friend)" />
        <Field label="Emergency Contact 2 Phone" value={data.emergencyContact2Phone} onChange={v => update("emergencyContact2Phone", v)} placeholder="(555) 234-5678" />
      </div>
      <Field label="Emergency Procedures" hint="What should first responders and emergency staff know?" value={data.emergencyProcedures} onChange={v => update("emergencyProcedures", v)} multiline placeholder="e.g. Michael is non-verbal under stress — do not interpret silence as understanding. He may bolt if frightened. He responds to his name and to calm, slow speech. Show him a picture of where you're going. His medical alert bracelet lists his diagnosis and emergency contacts." />
      <Field label="End-of-Life Wishes" hint="What would your child want if facing a serious medical situation?" value={data.endOfLifeWishes} onChange={v => update("endOfLifeWishes", v)} multiline placeholder="e.g. We want Michael to be kept comfortable and pain-free above all else. He should never be alone. Family should be called immediately. His favorite music should be playing. Full resuscitation unless there is no hope of meaningful recovery — consult with Dr. Smith." />
      <Field label="Funeral & Memorial Preferences" hint="Optional — only if you wish to document this." value={data.funeralPreferences} onChange={v => update("funeralPreferences", v)} multiline placeholder="e.g. Catholic funeral Mass. Buried near family plot. His favorite Thomas the Tank Engine should be placed with him. His friends from Special Olympics should be invited." />
    </div>
  );
}

function StepMessage({ data, update }: { data: LOIData; update: (k: keyof LOIData, v: string) => void }) {
  return (
    <div>
      <div className="bg-teal-50 border border-teal-200 rounded-xl p-5 mb-6">
        <p className="text-sm text-teal-800 leading-relaxed">
          This is your opportunity to speak directly to the people who will care for your child after you are gone. Write from the heart — this letter may be the most important thing you ever write. Tell them who your child is, what you hope for their future, and what you want them to know.
        </p>
      </div>
      <Field
        label="Your Personal Message to Future Caregivers"
        hint="Write as much or as little as you wish. This is your voice — speak directly to the people who will love and care for your child."
        value={data.parentMessage}
        onChange={v => update("parentMessage", v)}
        multiline
        placeholder="To whoever is reading this letter — thank you for caring for my child. Michael is the greatest joy of my life, and I am trusting you with the most precious person I know..."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 mt-4">
        <Field label="Your Name" value={data.parentName} onChange={v => update("parentName", v)} placeholder="Full name" />
        <Field label="Date Written / Last Updated" value={data.parentDate} onChange={v => update("parentDate", v)} placeholder="e.g. July 2026" />
      </div>
    </div>
  );
}

// ── Progress Bar ───────────────────────────────────────────────────────────────

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round((current / (total - 1)) * 100);
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className="h-2 rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, backgroundColor: "oklch(0.48 0.12 192)" }}
      />
    </div>
  );
}

// ── Print/Preview ──────────────────────────────────────────────────────────────

function generatePrintHTML(data: LOIData): string {
  const section = (title: string, fields: [string, string][]) => {
    const rows = fields.filter(([, v]) => v.trim()).map(([k, v]) =>
      `<div style="margin-bottom:12px"><strong style="color:#1e3a5f;font-size:13px">${k}</strong><p style="margin:4px 0 0;font-size:13px;line-height:1.6;white-space:pre-wrap">${v}</p></div>`
    ).join("");
    if (!rows) return "";
    return `<div style="margin-bottom:24px;page-break-inside:avoid"><h2 style="font-size:16px;font-weight:700;color:#0d7377;border-bottom:2px solid #0d7377;padding-bottom:6px;margin-bottom:12px">${title}</h2>${rows}</div>`;
  };

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Letter of Intent — ${data.childName}</title>
<style>body{font-family:Georgia,serif;max-width:800px;margin:0 auto;padding:40px;color:#222}@media print{body{padding:20px}}</style></head><body>
<div style="text-align:center;margin-bottom:32px;border-bottom:3px solid #0d7377;padding-bottom:24px">
  <h1 style="font-size:28px;font-weight:700;color:#1e3a5f;margin:0">Letter of Intent</h1>
  <p style="font-size:16px;color:#555;margin:8px 0 0">Prepared for the future care of <strong>${data.childName || "[Child's Name]"}</strong></p>
  ${data.parentDate ? `<p style="font-size:13px;color:#888;margin:4px 0 0">Last updated: ${data.parentDate}</p>` : ""}
</div>
<div style="background:#fff8e1;border:1px solid #f9a825;border-radius:8px;padding:16px;margin-bottom:24px;font-size:13px">
  <strong>Important:</strong> This Letter of Intent is a personal document, not a legal document. It does not replace a will, Special Needs Trust, or guardianship order. Please consult a disability-focused estate attorney for legal planning. Keep this document updated and share copies with your child's guardian, successor guardian, SNT trustee, and care team.
</div>
${section("About Your Child", [
  ["Full Legal Name", data.childName], ["Date of Birth", data.childDOB], ["SSN (last 4)", data.childSSN],
  ["Primary Diagnosis", data.childDiagnosis], ["Other Diagnoses", data.childOtherDiagnoses],
  ["Personality & Character", data.childPersonality], ["Strengths & Abilities", data.childStrengths],
  ["Challenges & Vulnerabilities", data.childChallenges], ["Fears & Dislikes", data.childFears],
  ["Joys & Passions", data.childJoys], ["Communication Style", data.childCommunicationStyle],
  ["Communication Devices", data.childCommunicationDevices],
])}
${section("Daily Routines", [
  ["Morning Routine", data.morningRoutine], ["Bedtime Routine", data.bedtimeRoutine],
  ["Meal Preferences", data.mealPreferences], ["Food Allergies", data.foodAllergies],
  ["Self-Care Abilities", data.selfCareAbilities], ["Mobility Needs", data.mobilityNeeds],
  ["Sleep Needs", data.sleepNeeds], ["Behavior Triggers", data.behaviorTriggers],
  ["Calming Strategies", data.calmingStrategies],
])}
${section("Medical Information", [
  ["Primary Physician", `${data.primaryPhysician}${data.primaryPhysicianPhone ? " — " + data.primaryPhysicianPhone : ""}`],
  ["Psychiatrist/Neurologist", `${data.psychiatrist}${data.psychiatristPhone ? " — " + data.psychiatristPhone : ""}`],
  ["Therapists", data.therapists], ["Current Medications", data.currentMedications],
  ["Medication Notes", data.medicationSchedule], ["Allergies", data.allergies],
  ["Medical Equipment", data.medicalEquipment], ["Preferred Hospital", data.hospitalPreference],
  ["DNR Status", data.dnrStatus], ["Insurance", data.insuranceInfo],
])}
${section("Education & Day Programs", [
  ["Current School/Program", data.currentSchool], ["School Contact", data.schoolContact],
  ["IEP Summary", data.iepSummary], ["Learning Style", data.learningStyle],
  ["Day Program", data.dayProgram], ["Vocational Goals", data.vocationalGoals],
  ["Important Skills", data.importantSkills],
])}
${section("Social & Community", [
  ["Close Friends", data.closeFriends], ["Favorite Activities", data.favoriteActivities],
  ["Community Programs", data.communityPrograms], ["Religious Preferences", data.religiousPreferences],
  ["Important Relationships", data.importantRelationships], ["Pets", data.petInfo],
])}
${section("Housing & Living", [
  ["Current Living Situation", data.currentLiving], ["Housing Preferences", data.housingPreferences],
  ["Preferred Housemates", data.importantRoommates], ["Staff Qualities Needed", data.staffQualities],
  ["Things to Avoid", data.thingsToAvoid],
])}
${section("Legal & Financial", [
  ["Guardian", `${data.guardianName}${data.guardianPhone ? " — " + data.guardianPhone : ""}${data.guardianEmail ? " — " + data.guardianEmail : ""}`],
  ["Successor Guardian", `${data.successorGuardian}${data.successorGuardianPhone ? " — " + data.successorGuardianPhone : ""}`],
  ["SNT Trustee", `${data.sntTrustee}${data.sntTrusteePhone ? " — " + data.sntTrusteePhone : ""}`],
  ["ABLE Account", data.ableAccount], ["Benefits", data.benefitsSummary],
  ["Important Documents", data.importantDocuments],
])}
${section("Emergency & End of Life", [
  ["Emergency Contact 1", `${data.emergencyContact1}${data.emergencyContact1Phone ? " — " + data.emergencyContact1Phone : ""}`],
  ["Emergency Contact 2", `${data.emergencyContact2}${data.emergencyContact2Phone ? " — " + data.emergencyContact2Phone : ""}`],
  ["Emergency Procedures", data.emergencyProcedures], ["End-of-Life Wishes", data.endOfLifeWishes],
  ["Funeral Preferences", data.funeralPreferences],
])}
${data.parentMessage ? `<div style="margin-bottom:24px;page-break-inside:avoid"><h2 style="font-size:16px;font-weight:700;color:#0d7377;border-bottom:2px solid #0d7377;padding-bottom:6px;margin-bottom:12px">A Message from ${data.parentName || "the Parent"}</h2><p style="font-size:14px;line-height:1.8;white-space:pre-wrap;font-style:italic">${data.parentMessage}</p><p style="margin-top:16px;font-size:13px">— ${data.parentName || ""}${data.parentDate ? ", " + data.parentDate : ""}</p></div>` : ""}
<div style="margin-top:40px;border-top:1px solid #ccc;padding-top:16px;font-size:12px;color:#888;text-align:center">
  Created with Ability Village Letter of Intent Builder — abilityvillage.com/letter-of-intent<br>
  This is a personal planning document, not a legal document. Consult a disability attorney for legal planning.
</div>
</body></html>`;
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function LetterOfIntentPage() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<LOIData>(EMPTY_LOI);
  const [saved, setSaved] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("abilityhub-loi");
      if (stored) setData(JSON.parse(stored));
    } catch { /* ignore */ }
  }, []);

  const update = (key: keyof LOIData, value: string) => {
    setData(prev => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const saveProgress = () => {
    try {
      localStorage.setItem("abilityhub-loi", JSON.stringify(data));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch { /* ignore */ }
  };

  const handlePrint = () => {
    const html = generatePrintHTML(data);
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(() => win.print(), 500);
    }
  };

  const goToStep = (s: number) => {
    setStep(s);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const filledFields = Object.values(data).filter(v => v.trim()).length;
  const totalFields = Object.keys(data).length;
  const completionPct = Math.round((filledFields / totalFields) * 100);

  const stepComponents = [
    <StepAboutChild data={data} update={update} />,
    <StepDailyRoutines data={data} update={update} />,
    <StepMedical data={data} update={update} />,
    <StepEducation data={data} update={update} />,
    <StepSocial data={data} update={update} />,
    <StepHousing data={data} update={update} />,
    <StepLegal data={data} update={update} />,
    <StepEmergency data={data} update={update} />,
    <StepMessage data={data} update={update} />,
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 pt-[88px]">
        {/* ── Hero ── */}
        <section className="py-12" style={{ background: "linear-gradient(135deg, oklch(0.25 0.08 260) 0%, oklch(0.30 0.10 220) 50%, oklch(0.28 0.12 192) 100%)" }}>
          <div className="container">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-1 w-8 rounded-full bg-teal-400" />
              <span className="text-sm font-semibold uppercase tracking-widest text-slate-300">Future Planning Tool</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Letter of Intent Builder
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-6 max-w-2xl">
              Create a comprehensive, printable Letter of Intent — the most important document you can leave for your child's future caregivers. Step-by-step, section by section. Your progress is saved automatically in your browser.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2">
                <FileText aria-hidden="true" focusable="false" className="h-4 w-4 text-teal-300" />
                <span className="text-sm text-white font-medium">9 sections</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2">
                <Save aria-hidden="true" focusable="false" className="h-4 w-4 text-teal-300" />
                <span className="text-sm text-white font-medium">Auto-saved to browser</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2">
                <Printer aria-hidden="true" focusable="false" className="h-4 w-4 text-teal-300" />
                <span className="text-sm text-white font-medium">Print or PDF anytime</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Disclaimer ── */}
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="container py-3">
            <div className="flex items-start gap-3">
              <AlertTriangle aria-hidden="true" focusable="false" className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">
                <strong>This is a personal planning document, not a legal document.</strong> It does not replace a will, Special Needs Trust, or guardianship order. Consult a{" "}
                <a href="https://www.specialneedsalliance.org/find-an-attorney" target="_blank" rel="noopener noreferrer" className="underline font-medium">disability-focused estate attorney</a>{" "}
                for legal planning.
              </p>
            </div>
          </div>
        </div>

        <div className="container py-10" ref={topRef}>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* ── Sidebar ── */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 sticky top-28">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
                    <span className="text-sm font-bold text-teal-600">{completionPct}%</span>
                  </div>
                  <ProgressBar current={filledFields} total={totalFields} />
                  <p className="text-xs text-gray-500 mt-1">{filledFields} of {totalFields} fields filled</p>
                </div>

                <div className="space-y-1 mb-4">
                  {STEPS.map((s, i) => {
                    const Icon = s.icon;
                    const isActive = step === i;
                    return (
                      <button
                        key={s.id}
                        onClick={() => goToStep(i)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-sm ${
                          isActive
                            ? "bg-teal-50 text-teal-700 font-semibold"
                            : "text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <Icon aria-hidden="true" focusable="false" className={`h-4 w-4 shrink-0 ${isActive ? "text-teal-600" : "text-gray-400"}`} />
                        <span className="leading-tight">{s.title}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <button
                    onClick={saveProgress}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      saved ? "bg-green-100 text-green-700" : "bg-teal-600 hover:bg-teal-700 text-white"
                    }`}
                  >
                    {saved ? <CheckCircle aria-hidden="true" focusable="false" className="h-4 w-4" /> : <Save aria-hidden="true" focusable="false" className="h-4 w-4" />}
                    {saved ? "Saved!" : "Save Progress"}
                  </button>
                  <button
                    onClick={handlePrint}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all"
                  >
                    <Printer aria-hidden="true" focusable="false" className="h-4 w-4" />
                    Print / Save PDF
                  </button>
                  <a
                    href="/manus-storage/letter-of-intent-template_4dcd60f1.pdf"
                    download="Letter-of-Intent-Template.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border-2 border-dashed border-teal-300 text-teal-700 hover:bg-teal-50 transition-all"
                  >
                    <Download aria-hidden="true" focusable="false" className="h-4 w-4" />
                    Download Blank Template
                  </a>
                  <p className="text-[10px] text-gray-400 text-center leading-relaxed">
                    Print &amp; fill by hand — 9-section PDF template
                  </p>
                </div>
              </div>
            </div>

            {/* ── Main Form ── */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
                {/* Step header */}
                <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-100">
                  <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center shrink-0">
                    {(() => { const Icon = STEPS[step].icon; return <Icon aria-hidden="true" focusable="false" className="h-6 w-6 text-teal-600" />; })()}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-teal-600 uppercase tracking-widest mb-1">
                      Section {step + 1} of {STEPS.length}
                    </div>
                    <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {STEPS[step].title}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">{STEPS[step].desc}</p>
                  </div>
                </div>

                {/* Step content */}
                {stepComponents[step]}

                {/* Navigation */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-6">
                  <button
                    onClick={() => goToStep(step - 1)}
                    disabled={step === 0}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft aria-hidden="true" focusable="false" className="h-4 w-4" />
                    Previous
                  </button>

                  <div className="flex items-center gap-2">
                    {STEPS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => goToStep(i)}
                        aria-label={`Go to section ${i + 1} of ${STEPS.length}: ${STEPS[i].title}`}
                        aria-current={i === step ? "step" : undefined}
                        className={`w-2 h-2 rounded-full transition-all ${i === step ? "bg-teal-500 w-4" : "bg-gray-300 hover:bg-gray-400"}`}
                      />
                    ))}
                  </div>

                  {step < STEPS.length - 1 ? (
                    <button
                      onClick={() => goToStep(step + 1)}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                      style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                    >
                      Next Section
                      <ChevronRight aria-hidden="true" focusable="false" className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handlePrint}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-all"
                    >
                      <Printer aria-hidden="true" focusable="false" className="h-4 w-4" />
                      Print / Save PDF
                    </button>
                  )}
                </div>
              </div>

              {/* Tips */}
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <Info aria-hidden="true" focusable="false" className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-blue-800 mb-1">Tips for this section</p>
                    <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                      {step === 0 && <>
                        <li>Write about your child as a person, not just their diagnosis.</li>
                        <li>Include what makes them laugh, what they love, and what they dream about.</li>
                        <li>Future caregivers will treasure this section most.</li>
                      </>}
                      {step === 1 && <>
                        <li>Be as specific as possible — "cereal first, then toast" is more helpful than "eats breakfast."</li>
                        <li>Include the exact words or phrases that help de-escalate a meltdown.</li>
                        <li>Describe what a "good day" looks like vs. a "hard day."</li>
                      </>}
                      {step === 2 && <>
                        <li>Include the name and phone number of every specialist, not just the primary doctor.</li>
                        <li>Note any medications that have been tried and failed — this prevents future harm.</li>
                        <li>Include the exact dosage and timing for every medication.</li>
                      </>}
                      {step === 3 && <>
                        <li>Attach a copy of the most recent IEP to this document.</li>
                        <li>Describe how your child learns, not just what they've learned.</li>
                      </>}
                      {step === 4 && <>
                        <li>Name specific people — "Tommy from school" is more useful than "has friends."</li>
                        <li>Include contact information for key relationships if possible.</li>
                      </>}
                      {step === 5 && <>
                        <li>Be direct about non-negotiables — this protects your child.</li>
                        <li>Describe the environment in sensory terms (noise level, lighting, space).</li>
                      </>}
                      {step === 6 && <>
                        <li>Keep this section updated — benefits and legal documents change.</li>
                        <li>Make sure your attorney and SNT trustee each have a copy.</li>
                      </>}
                      {step === 7 && <>
                        <li>Include specific instructions for first responders who may not know your child.</li>
                        <li>Consider a medical alert bracelet that references this document.</li>
                      </>}
                      {step === 8 && <>
                        <li>Write as if you are speaking directly to the person reading this letter.</li>
                        <li>There is no wrong way to write this — it is your voice, your love.</li>
                        <li>Update this letter every year, or after any major life change.</li>
                      </>}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Resources */}
          <div className="mt-12 border-t border-gray-200 pt-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Related Resources</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { href: "/planning-ahead", label: "Planning Ahead Guide", desc: "Complete proactive planning guide for parents." },
                { href: "/future-planning", label: "Future Planning & Estate", desc: "SNT, ABLE accounts, guardianship, and more." },
                { href: "/grants", label: "Grants & Financial Aid", desc: "Funding for therapy, equipment, and daily living." },
                { href: "/directory", label: "Find a Professional", desc: "Disability attorneys, financial planners, and more." },
              ].map(r => (
                <Link key={r.href} href={r.href} className="bg-white border border-gray-200 rounded-xl p-4 hover:border-teal-300 hover:shadow-sm transition-all group">
                  <div className="font-semibold text-gray-900 text-sm group-hover:text-teal-700 transition-colors mb-1">{r.label}</div>
                  <div className="text-xs text-gray-500">{r.desc}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
