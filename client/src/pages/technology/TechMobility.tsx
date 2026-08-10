/* Ability Village — Mobility & Daily Living Technology Guide */
import HubLayout, { HubNavItem } from "@/components/HubLayout";
import { Link } from "wouter";
import { Accessibility, ArrowRight, CheckCircle, DollarSign, Home, Zap } from "lucide-react";
import SEO from "@/components/SEO";

const WHEELCHAIRS = [
  { name: "Permobil M3 Corpus", type: "Power Wheelchair", desc: "Advanced power wheelchair with tilt, recline, elevating seat, and standing function. Medicaid-fundable with physician documentation. Ideal for users with complex seating needs.", link: "https://www.permobil.com/en-us/products/power-wheelchairs/permobil-m3-corpus" },
  { name: "Quantum Q6 Edge 3", type: "Power Wheelchair", desc: "Mid-wheel drive power wheelchair with iLevel seat elevation. Raises user to standing height for transfers and social interaction. Pride Mobility.", link: "https://www.pridemobility.com/quantum-power-chairs/q6-edge-3/" },
  { name: "Quickie Iris", type: "Manual Wheelchair", desc: "Lightweight rigid manual wheelchair. Titanium frame. Highly adjustable for active users. Under 15 lbs. Medicaid-fundable.", link: "https://www.sunrisemedical.com/manual-wheelchairs/quickie/rigid-wheelchairs/quickie-iris" },
  { name: "TiLite Aero X", type: "Manual Wheelchair", desc: "Ultra-lightweight aluminum rigid wheelchair. Highly customizable. Popular among active manual wheelchair users.", link: "https://www.tilite.com/wheelchairs/aero-x/" },
  { name: "Segway Ninebot Scooter", type: "Mobility Scooter", desc: "3-wheel mobility scooter for people with limited walking ability. Disassembles for transport. Covered by Medicare Part B for qualifying conditions.", link: "https://www.amazon.com/s?k=mobility+scooter&tag=specialnee06a-20" },
];

const SMART_HOME = [
  { name: "Amazon Echo (Alexa)", price: "From $29.99", desc: "Voice-controlled smart home hub. Controls lights, locks, thermostats, and appliances by voice. Works with thousands of smart home devices.", link: "https://www.amazon.com/s?k=amazon+echo&tag=specialnee06a-20" },
  { name: "Google Nest Hub", price: "From $49.99", desc: "Smart display with Google Assistant. Voice and touch control. Displays visual information alongside voice responses.", link: "https://www.amazon.com/s?k=google+nest+hub&tag=specialnee06a-20" },
  { name: "Philips Hue Smart Bulbs", price: "From $14.99", desc: "Voice-controlled smart lighting. Adjustable brightness and color. Works with Alexa, Google, and Apple HomeKit.", link: "https://www.amazon.com/s?k=philips+hue+smart+bulbs&tag=specialnee06a-20" },
  { name: "August Smart Lock", price: "From $79.99", desc: "Keyless smart lock. Unlock by voice, app, or auto-unlock when you arrive home. Works with Alexa and Google.", link: "https://www.amazon.com/s?k=august+smart+lock&tag=specialnee06a-20" },
  { name: "Nest Learning Thermostat", price: "$129.99", desc: "Smart thermostat with voice control and auto-scheduling. Reduces energy costs. Works with Alexa and Google.", link: "https://www.amazon.com/s?k=nest+thermostat&tag=specialnee06a-20" },
];

const SWITCH_ACCESS = [
  { name: "Tecla-e Switch Interface", desc: "Connects external switches to smartphones and tablets. Enables switch access to any app for users who cannot use touchscreens.", link: "https://gettecla.com" },
  { name: "Ablenet Blue2 Bluetooth Switch", desc: "Wireless Bluetooth switch interface. Connects up to 2 switches to iOS, Android, Mac, and Windows devices.", link: "https://www.ablenetinc.com/blue2-bluetooth-switch" },
  { name: "Jouse3 Joystick Mouse", desc: "Mouth-operated joystick mouse. Replaces standard mouse for users with no hand function. USB connection.", link: "https://compusult.com/jouse3" },
  { name: "QuadJoy Mouth Mouse", desc: "Sip-and-puff joystick mouse for users with quadriplegia. Provides full mouse control through mouth movements.", link: "https://www.quadjoy.com" },
  { name: "EyeGaze Edge", desc: "Eye gaze communication system. Controls computer by looking at the screen. For users with ALS, SMA, and other conditions affecting hand function.", link: "https://www.eyegaze.com" },
];

const DAILY_LIVING = [
  { name: "Dycem Non-Slip Matting", category: "Kitchen", desc: "Non-slip material for stabilizing plates, cups, and devices. Essential for users with limited hand control.", link: "https://www.amazon.com/s?k=dycem+non+slip+mat&tag=specialnee06a-20" },
  { name: "Weighted Utensils", category: "Kitchen", desc: "Weighted forks, spoons, and knives that reduce tremor effects during eating. 6-8 oz weight provides proprioceptive feedback.", link: "https://www.amazon.com/s?k=weighted+utensils+tremor&tag=specialnee06a-20" },
  { name: "Button Hook & Zipper Pull", category: "Dressing", desc: "Adaptive dressing aids for people with limited hand dexterity. Enables independent dressing.", link: "https://www.amazon.com/s?k=button+hook+zipper+pull+disability&tag=specialnee06a-20" },
  { name: "Reacher Grabber Tool", category: "Daily Living", desc: "Long-handled grabber for picking up objects without bending. Essential for wheelchair users and people with limited mobility.", link: "https://www.amazon.com/s?k=reacher+grabber+tool+disability&tag=specialnee06a-20" },
  { name: "Shower Chair with Back", category: "Bathroom", desc: "Adjustable shower chair with back support and armrests. Non-slip feet. Essential for safe bathing for people with balance or mobility issues.", link: "https://www.amazon.com/s?k=shower+chair+with+back+arms&tag=specialnee06a-20" },
  { name: "Grab Bars (Stainless Steel)", category: "Bathroom", desc: "Wall-mounted grab bars for bathroom safety. ADA-compliant. Supports up to 500 lbs. Professional installation recommended.", link: "https://www.amazon.com/s?k=grab+bars+bathroom+ada&tag=specialnee06a-20" },
];

const VEHICLE_MODS = [
  { mod: "Hand Controls", desc: "Mechanical or electronic hand controls allow people who cannot use foot pedals to drive independently. Requires DMV assessment and training." },
  { mod: "Wheelchair Lifts & Ramps", desc: "Van lifts and ramps allow wheelchair users to enter and exit vehicles independently. Medicaid and VR may fund vehicle modifications." },
  { mod: "Reduced Effort Steering", desc: "Reduced effort power steering allows people with limited arm strength to steer safely. Requires assessment by a certified driver rehabilitation specialist." },
  { mod: "Left-Foot Accelerator", desc: "Allows people with right leg amputation or paralysis to accelerate with the left foot. Simple mechanical modification." },
  { mod: "Spinner Knob", desc: "Attaches to steering wheel for one-handed driving. Allows full steering control with one hand.", },
];

const TECH_NAV: HubNavItem[] = [
  { label: "Assistive Technology Hub", href: "/technology" },
  { label: "AAC Devices", href: "/technology/aac" },
  { label: "Hearing Technology", href: "/technology/hearing" },
  { label: "Vision Technology", href: "/technology/vision" },
  { label: "Mobility & Daily Living", href: "/technology/mobility" },
  { label: "Apps & Software", href: "/technology/apps" },
  { label: "AT in Schools", href: "/technology/schools" },
  { label: "Funding AT", href: "/technology/funding" },
];

export default function TechMobilityPage() {
  return (
    <>
      <SEO
        title="Mobility & Daily Living Technology — Ability Village"
        description="Power wheelchairs, smart home devices, switch access, adaptive vehicles, and daily living aids for people with physical disabilities. Funding guides included."
        url="/technology/mobility"
        keywords="power wheelchair, smart home disability, switch access, adaptive vehicle, daily living aids, mobility technology"
        breadcrumbs={[
          { name: "Assistive Technology", url: "/technology" },
          { name: "Mobility & Daily Living", url: "/technology/mobility" },
        ]}
      />
      <HubLayout hubTitle="Mobility & Daily Living" hubTagline="Power wheelchairs, smart home controls, switch access devices, adaptive vehicles, and daily living aids that empower physical independence." hubColor="oklch(0.65 0.15 55)" hubBg="oklch(0.97 0.02 55)" hubIcon={Accessibility} navItems={TECH_NAV} rootLabel="Assistive Technology" rootHref="/technology">
        {/* Wheelchairs & Scooters */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Wheelchairs & Mobility Scooters</h2>
          <p className="text-gray-600 mb-6">Power and manual wheelchairs and scooters for people with mobility impairments. Many are covered by Medicaid and Medicare Part B with proper documentation.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WHEELCHAIRS.map(({ name, type, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.65_0.15_55)] transition-colors">{name}</h3>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full ml-2 flex-shrink-0" style={{ backgroundColor: "oklch(0.96 0.04 55)", color: "oklch(0.65 0.15 55)" }}>{type}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Smart Home */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Smart Home Technology</h2>
          <p className="text-gray-600 mb-6">Voice-controlled smart home devices allow people with physical disabilities to control their environment independently — lights, locks, thermostats, and more.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SMART_HOME.map(({ name, price, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[oklch(0.65_0.15_55)] transition-colors text-sm">{name}</h3>
                  <span className="text-xs font-semibold ml-2 flex-shrink-0" style={{ color: "oklch(0.65 0.15 55)" }}>{price}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Switch Access */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Switch Access & Computer Control</h2>
          <p className="text-gray-600 mb-6">Switch access devices allow people with severe physical disabilities to control computers, tablets, and smartphones using minimal movement.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SWITCH_ACCESS.map(({ name, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[oklch(0.65_0.15_55)] transition-colors">{name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Daily Living Aids */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Daily Living Aids</h2>
          <p className="text-gray-600 mb-6">Adaptive equipment for kitchen, bathroom, dressing, and daily tasks. Many items are available on Amazon and covered by Medicaid waivers.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DAILY_LIVING.map(({ name, category, desc, link }) => (
              <a key={name} href={link} target="_blank" rel="noopener noreferrer" className="group p-4 rounded-xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-sm text-gray-900 group-hover:text-[oklch(0.65_0.15_55)] transition-colors">{name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "oklch(0.96 0.04 55)", color: "oklch(0.65 0.15 55)" }}>{category}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Vehicle Modifications */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Adaptive Vehicle Modifications</h2>
          <p className="text-gray-600 mb-6">Vehicle modifications enable people with physical disabilities to drive independently. Vocational Rehabilitation and some Medicaid waivers fund vehicle modifications.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VEHICLE_MODS.map(({ mod, desc }) => (
              <div key={mod} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.65 0.15 55)" }} />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{mod}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4">Find a Certified Driver Rehabilitation Specialist (CDRS) at <a href="https://www.aded.net" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "oklch(0.65 0.15 55)" }}>aded.net</a>.</p>
        </section>

        {/* Funding */}
        <section className="p-6 rounded-2xl" style={{ backgroundColor: "oklch(0.97 0.02 55)" }}>
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="h-6 w-6" style={{ color: "oklch(0.65 0.15 55)" }} />
            <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "oklch(0.22 0.06 240)" }}>Funding Mobility AT</h2>
          </div>
          <ul className="space-y-2 mb-4">
            {[
              "Medicaid covers power wheelchairs as durable medical equipment (DME) with a physician's prescription and documentation of medical necessity",
              "Medicare Part B covers 80% of approved DME including power wheelchairs, manual wheelchairs, and scooters",
              "Vocational Rehabilitation funds mobility AT and vehicle modifications for adults who are working or seeking employment",
              "State Medicaid waivers often cover home modifications, vehicle modifications, and daily living aids",
              "United Cerebral Palsy, Easter Seals, and other nonprofits provide equipment grants for people who don't qualify for public funding",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.65 0.15 55)" }} />
                {tip}
              </li>
            ))}
          </ul>
          <Link href="/technology/funding" className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "oklch(0.65 0.15 55)" }}>
            Full AT Funding Guide <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </HubLayout>
    </>
  );
}

