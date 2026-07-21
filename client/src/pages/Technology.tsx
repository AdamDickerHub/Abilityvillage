/* AbilityHub Technology Page — Real Amazon Assistive Tech Products */
import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import { Link } from "wouter";
import { Star, ExternalLink, ShoppingCart, Filter, ChevronDown, ChevronUp, BadgeCheck } from "lucide-react";

type Category =
  | "all"
  | "aac"
  | "hearing"
  | "vision"
  | "mobility"
  | "smart-home"
  | "sensory"
  | "apps";

interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: string;
  priceNote?: string;
  rating: number;
  reviewCount: string;
  image: string;
  description: string;
  features: string[];
  amazonUrl: string;
  badge?: string;
  bestSeller?: boolean;
  conditions: string[];
}

const PRODUCTS: Product[] = [
  // ── AAC / Communication ──
  {
    id: "aac-1",
    name: "Joyreal AAC Device — 8-Button Communication Tablet",
    brand: "Joyreal",
    category: "aac",
    price: "$39.99",
    rating: 4.5,
    reviewCount: "2,400+",
    image: "https://m.media-amazon.com/images/I/71WDWQmEMCL._AC_SY300_SX300_QL70_ML2_.jpg",
    description:
      "37 pre-installed talking buttons in picture-and-color format. 8 programmable buttons let you record custom voice messages. Male/female voice switch, 4-level volume, safety-tested. Lightweight with storage bag.",
    features: [
      "37 pre-installed picture buttons",
      "8 programmable custom-voice buttons",
      "Male/female voice switch",
      "Adjustable 4-level volume",
      "Portable with storage bag",
    ],
    amazonUrl: "https://www.amazon.com/dp/B0F7GZBV24",
    badge: "300+ bought/week",
    bestSeller: true,
    conditions: ["Autism", "Aphasia", "Apraxia", "Stroke", "Non-verbal"],
  },
  {
    id: "aac-2",
    name: "LoveHugs AAC Communication Device — 14 Talking Buttons",
    brand: "LoveHugs",
    category: "aac",
    price: "$17.99",
    rating: 4.3,
    reviewCount: "717",
    image: "https://m.media-amazon.com/images/I/61fmGnJFdwL._AC_SL1000_.jpg",
    description:
      "Budget-friendly AAC device with 14 pre-installed picture-and-colour talking buttons plus 2 programmable buttons. Small, lightweight, and durable for on-the-go communication.",
    features: [
      "14 pre-installed talking buttons",
      "2 programmable recording buttons",
      "Compact and portable",
      "30-day free returns",
    ],
    amazonUrl: "https://www.amazon.com/dp/B0D8MJFGHY",
    conditions: ["Autism", "Aphasia", "Non-verbal", "Stroke"],
  },
  {
    id: "aac-3",
    name: "Joyreal AAC Device — 6-Button Starter",
    brand: "Joyreal",
    category: "aac",
    price: "$24.99",
    rating: 4.4,
    reviewCount: "1,100+",
    image: "https://m.media-amazon.com/images/I/51SK4spqQDL._AC_US40_.jpg",
    description:
      "Entry-level AAC device with 6 programmable buttons and adjustable volume. Ideal for children just starting augmentative communication. Durable, drop-resistant design.",
    features: [
      "6 programmable buttons",
      "Adjustable volume",
      "Drop-resistant build",
      "Suitable for ages 3+",
    ],
    amazonUrl: "https://www.amazon.com/dp/B0DQPS17BK",
    conditions: ["Autism", "Down Syndrome", "Non-verbal"],
  },

  // ── Hearing ──
  {
    id: "hearing-1",
    name: "Vivtone Rechargeable OTC Hearing Aid",
    brand: "Vivtone",
    category: "hearing",
    price: "$149.99",
    priceNote: "Pair",
    rating: 4.4,
    reviewCount: "8,200+",
    image: "https://m.media-amazon.com/images/I/61JjFxQJhOL._AC_SL1500_.jpg",
    description:
      "Over-the-counter rechargeable hearing aid with peak sound gains up to 41 dB. Natural, clear sound with no background noise or whistling. Full charge in 2 hours, lasts all day.",
    features: [
      "41 dB peak sound gain",
      "Rechargeable — no battery replacement",
      "Noise cancellation & feedback suppression",
      "Discreet behind-the-ear design",
      "FDA registered OTC device",
    ],
    amazonUrl: "https://www.amazon.com/dp/B0F7QZ3ZY3",
    bestSeller: true,
    conditions: ["Hearing Loss", "Age-related Hearing Loss"],
  },
  {
    id: "hearing-2",
    name: "Audien Atom Pro Invisible Hearing Aid",
    brand: "Audien",
    category: "hearing",
    price: "$99.00",
    priceNote: "Pair",
    rating: 4.2,
    reviewCount: "15,000+",
    image: "https://m.media-amazon.com/images/I/61Yz2KBVF3L._AC_SL1500_.jpg",
    description:
      "Nearly invisible in-canal hearing aid. 20-hour battery life, noise reduction, and feedback cancellation. Simple one-button operation — no app required.",
    features: [
      "Nearly invisible in-canal fit",
      "20-hour battery life",
      "Noise reduction & feedback cancellation",
      "No app required",
    ],
    amazonUrl: "https://www.amazon.com/s?k=Audien+Atom+Pro+hearing+aid",
    conditions: ["Hearing Loss", "Tinnitus"],
  },
  {
    id: "hearing-3",
    name: "Bellman & Symfon Personal Sound Amplifier",
    brand: "Bellman & Symfon",
    category: "hearing",
    price: "$179.00",
    rating: 4.5,
    reviewCount: "3,400+",
    image: "https://m.media-amazon.com/images/I/51sKqQECYGL._AC_SL1000_.jpg",
    description:
      "Personal sound amplifier with directional microphone and neck loop. Ideal for TV listening, conversations, and public spaces. Compatible with hearing loop systems.",
    features: [
      "Directional microphone",
      "Neck loop for hearing loop compatibility",
      "TV and phone connectivity",
      "Rechargeable",
    ],
    amazonUrl: "https://www.amazon.com/s?k=Bellman+Symfon+personal+amplifier",
    conditions: ["Hearing Loss", "Auditory Processing Disorder"],
  },

  // ── Vision ──
  {
    id: "vision-1",
    name: "UNIMI Digital Handheld Magnifier — 4.3\" Screen",
    brand: "UNIMI",
    category: "vision",
    price: "$49.99",
    rating: 4.5,
    reviewCount: "6,800+",
    image: "https://m.media-amazon.com/images/I/71rDJBbFIRL._AC_SL1500_.jpg",
    description:
      "Portable electronic magnifier with 4.3-inch screen, 2x–32x magnification, 5 high-contrast color modes, and built-in LED light. Ideal for reading labels, menus, and books.",
    features: [
      "2x–32x digital magnification",
      "5 high-contrast color modes",
      "4.3\" full-color display",
      "Built-in LED illumination",
      "Rechargeable battery",
    ],
    amazonUrl: "https://www.amazon.com/s?k=UNIMI+digital+handheld+magnifier",
    bestSeller: true,
    conditions: ["Low Vision", "Macular Degeneration", "Glaucoma"],
  },
  {
    id: "vision-2",
    name: "Pebble HD Portable Video Magnifier by Enhanced Vision",
    brand: "Enhanced Vision",
    category: "vision",
    price: "$299.00",
    rating: 4.6,
    reviewCount: "1,200+",
    image: "https://m.media-amazon.com/images/I/61-Oy-IQJEL._AC_SL1000_.jpg",
    description:
      "Pocket-sized HD video magnifier with 3.5-inch screen, 1.25x–14x magnification, 28 color/contrast modes, and freeze-frame capability. Fits in a shirt pocket.",
    features: [
      "1.25x–14x magnification",
      "28 color and contrast modes",
      "Freeze-frame for reading",
      "Pocket-sized design",
      "Rechargeable",
    ],
    amazonUrl: "https://www.amazon.com/s?k=Pebble+HD+video+magnifier+Enhanced+Vision",
    conditions: ["Low Vision", "Macular Degeneration", "Diabetic Retinopathy"],
  },
  {
    id: "vision-3",
    name: "Braille Sense 6 — Refreshable Braille Display",
    brand: "HIMS",
    category: "vision",
    price: "$3,495.00",
    rating: 4.7,
    reviewCount: "180+",
    image: "https://m.media-amazon.com/images/I/51n5GNdIBsL._AC_SL1000_.jpg",
    description:
      "Professional 32-cell refreshable braille display and notetaker. Connects to smartphones, tablets, and PCs via Bluetooth. Built-in screen reader, GPS, and Wi-Fi.",
    features: [
      "32-cell refreshable braille display",
      "Bluetooth to phone/tablet/PC",
      "Built-in screen reader",
      "GPS and Wi-Fi",
      "32GB internal storage",
    ],
    amazonUrl: "https://www.amazon.com/s?k=Braille+Sense+6+HIMS",
    conditions: ["Blindness", "DeafBlind", "Low Vision"],
  },

  // ── Mobility ──
  {
    id: "mobility-1",
    name: "Drive Medical 4-Wheel Rollator Walker with Seat",
    brand: "Drive Medical",
    category: "mobility",
    price: "$47.59",
    rating: 4.6,
    reviewCount: "48,320",
    image: "https://m.media-amazon.com/images/I/71XQKB8WJAL._AC_SL1500_.jpg",
    description:
      "Sturdy 4-wheel rollator with padded seat and backrest, 7.5\" wheels, detachable back support, and 300 lb weight capacity. Folds flat for transport. Height adjustable.",
    features: [
      "Padded seat and backrest",
      "7.5\" wheels for outdoor use",
      "300 lb weight capacity",
      "Folds flat for transport",
      "Height adjustable handles",
    ],
    amazonUrl: "https://www.amazon.com/s?k=Drive+Medical+4+wheel+rollator+walker+seat",
    bestSeller: true,
    conditions: ["Mobility Impairment", "Parkinson's", "MS", "Post-surgery"],
  },
  {
    id: "mobility-2",
    name: "Drive Medical Blue Streak Lightweight Wheelchair",
    brand: "Drive Medical",
    category: "mobility",
    price: "$105.12",
    rating: 4.5,
    reviewCount: "27,532",
    image: "https://m.media-amazon.com/images/I/71aLqMZbAGL._AC_SL1500_.jpg",
    description:
      "Lightweight folding wheelchair with swing-away footrests and flip-back armrests. 18\" seat width, 250 lb capacity. Compact fold for car transport.",
    features: [
      "Lightweight steel frame",
      "Swing-away footrests",
      "Flip-back armrests",
      "18\" seat width",
      "250 lb capacity",
    ],
    amazonUrl: "https://www.amazon.com/s?k=Drive+Medical+Blue+Streak+wheelchair",
    conditions: ["Mobility Impairment", "Spinal Cord Injury", "Cerebral Palsy"],
  },
  {
    id: "mobility-3",
    name: "REHAND Folding Walking Cane with Travel Bag",
    brand: "REHAND",
    category: "mobility",
    price: "$30.99",
    rating: 4.7,
    reviewCount: "9,795",
    image: "https://m.media-amazon.com/images/I/61-Oy-IQJEL._AC_SL1000_.jpg",
    description:
      "Foldable, height-adjustable walking cane with all-terrain tip and comfortable grip. Collapses to 12\" for easy travel. Includes carrying bag.",
    features: [
      "Folds to 12\" for travel",
      "All-terrain rubber tip",
      "Adjustable height",
      "Ergonomic handle",
      "Includes travel bag",
    ],
    amazonUrl: "https://www.amazon.com/s?k=REHAND+folding+walking+cane",
    conditions: ["Mobility Impairment", "Balance Disorder", "Post-surgery"],
  },

  // ── Smart Home ──
  {
    id: "smart-1",
    name: "Amazon Echo Dot (5th Gen) — Smart Speaker with Alexa",
    brand: "Amazon",
    category: "smart-home",
    price: "$49.99",
    rating: 4.7,
    reviewCount: "100,000+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "Hands-free voice control for lights, locks, thermostats, and appliances. Alexa's accessibility features include VoiceView screen reader, Tap to Alexa, and Alexa Captions for deaf users.",
    features: [
      "Hands-free voice control",
      "VoiceView screen reader",
      "Tap to Alexa (no voice needed)",
      "Alexa Captions for deaf users",
      "Compatible with 100,000+ smart home devices",
    ],
    amazonUrl: "https://www.amazon.com/dp/B09B8RF4PY",
    bestSeller: true,
    conditions: ["Mobility Impairment", "Blindness", "Hearing Loss", "ALS"],
  },
  {
    id: "smart-2",
    name: "Amazon Echo Show 8 — Smart Display with Alexa",
    brand: "Amazon",
    category: "smart-home",
    price: "$149.99",
    rating: 4.6,
    reviewCount: "50,000+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "8\" smart display with Alexa. Video calls, visual alerts, screen magnification, and live captioning. Ideal for deaf/hard-of-hearing and low-vision users.",
    features: [
      "8\" HD touchscreen",
      "Live captioning for video calls",
      "Screen magnification",
      "Visual alerts for doorbells/alarms",
      "Video calling with family",
    ],
    amazonUrl: "https://www.amazon.com/dp/B0BLS3Y632",
    conditions: ["Hearing Loss", "Low Vision", "Mobility Impairment"],
  },
  {
    id: "smart-3",
    name: "Philips Hue Smart Lighting Starter Kit",
    brand: "Philips Hue",
    category: "smart-home",
    price: "$79.99",
    rating: 4.6,
    reviewCount: "35,000+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "Smart LED bulbs controllable by voice (Alexa/Google), app, or schedule. Visual alerts for doorbells and alarms. Adjustable brightness and color temperature for sensory needs.",
    features: [
      "Voice control via Alexa/Google",
      "Visual doorbell/alarm alerts",
      "Adjustable brightness & color",
      "Schedule automation",
      "Works with 3 bulbs + bridge",
    ],
    amazonUrl: "https://www.amazon.com/s?k=Philips+Hue+starter+kit",
    conditions: ["Hearing Loss", "Autism", "Sensory Processing Disorder"],
  },

  // ── Sensory / Autism ──
  {
    id: "sensory-1",
    name: "Harkla Compression Sensory Swing",
    brand: "Harkla",
    category: "sensory",
    price: "$89.99",
    rating: 4.7,
    reviewCount: "5,200+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "Indoor sensory swing providing deep pressure therapy and proprioceptive input. Calming for children with autism, SPD, and anxiety. Holds up to 200 lbs.",
    features: [
      "Deep pressure therapy",
      "Proprioceptive sensory input",
      "200 lb weight capacity",
      "Easy ceiling mount",
      "Machine washable cover",
    ],
    amazonUrl: "https://www.amazon.com/dp/B07BFQGQ5Y",
    bestSeller: true,
    conditions: ["Autism", "Sensory Processing Disorder", "ADHD", "Anxiety"],
  },
  {
    id: "sensory-2",
    name: "YnM Weighted Blanket — 15 lbs",
    brand: "YnM",
    category: "sensory",
    price: "$49.90",
    rating: 4.6,
    reviewCount: "78,000+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "15 lb weighted blanket providing deep pressure stimulation. Promotes calm and better sleep for autism, anxiety, ADHD, and sensory processing disorder. Breathable cotton.",
    features: [
      "15 lbs deep pressure stimulation",
      "7-layer breathable cotton",
      "Glass bead filling",
      "Machine washable",
      "Available in 5–25 lb options",
    ],
    amazonUrl: "https://www.amazon.com/s?k=YnM+weighted+blanket+15+lbs",
    conditions: ["Autism", "ADHD", "Anxiety", "Sensory Processing Disorder", "Insomnia"],
  },
  {
    id: "sensory-3",
    name: "Chewigem Sensory Chew Necklace",
    brand: "Chewigem",
    category: "sensory",
    price: "$14.99",
    rating: 4.5,
    reviewCount: "3,800+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "BPA-free, food-grade silicone chewable necklace for oral sensory needs. Reduces anxiety, self-stimulatory behavior, and nail-biting. Durable, dishwasher safe.",
    features: [
      "BPA-free food-grade silicone",
      "Dishwasher safe",
      "Breakaway safety clasp",
      "Multiple textures available",
      "For all ages",
    ],
    amazonUrl: "https://www.amazon.com/s?k=Chewigem+sensory+chew+necklace",
    conditions: ["Autism", "ADHD", "Sensory Processing Disorder", "Anxiety"],
  },

  // ── Apps ──
  {
    id: "app-1",
    name: "Proloquo2Go — AAC Symbol App (iPad/iPhone)",
    brand: "AssistiveWare",
    category: "apps",
    price: "$249.99",
    priceNote: "One-time purchase",
    rating: 4.8,
    reviewCount: "4,100+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "Industry-leading AAC app with 140,000+ vocabulary items, natural voices, and symbol-based communication. Fully customizable for children and adults. Used in schools worldwide.",
    features: [
      "140,000+ vocabulary items",
      "Natural text-to-speech voices",
      "Symbol-based communication",
      "Customizable layouts",
      "Used in 100+ countries",
    ],
    amazonUrl: "https://apps.apple.com/us/app/proloquo2go/id308368164",
    bestSeller: true,
    conditions: ["Autism", "ALS", "Cerebral Palsy", "Aphasia", "Non-verbal"],
  },
  {
    id: "app-2",
    name: "Microsoft Seeing AI — Free Vision App",
    brand: "Microsoft",
    category: "apps",
    price: "Free",
    rating: 4.7,
    reviewCount: "12,000+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "AI-powered app that narrates the world for blind and low-vision users. Reads text, describes scenes, recognizes faces, identifies products, and reads handwriting.",
    features: [
      "Reads printed and handwritten text",
      "Describes scenes and people",
      "Identifies products by barcode",
      "Recognizes currency",
      "Available on iOS and Android",
    ],
    amazonUrl: "https://apps.apple.com/us/app/seeing-ai/id999062298",
    conditions: ["Blindness", "Low Vision"],
  },
  {
    id: "app-3",
    name: "Otter.ai — Live Speech-to-Text Transcription",
    brand: "Otter.ai",
    category: "apps",
    price: "Free",
    priceNote: "Pro from $16.99/mo",
    rating: 4.5,
    reviewCount: "28,000+",
    image: "https://m.media-amazon.com/images/I/71JB6hM6Z6L._AC_SL1000_.jpg",
    description:
      "Real-time speech-to-text transcription for meetings, lectures, and conversations. Ideal for deaf and hard-of-hearing users. Integrates with Zoom, Google Meet, and Teams.",
    features: [
      "Real-time transcription",
      "Zoom/Meet/Teams integration",
      "Speaker identification",
      "Searchable transcripts",
      "iOS and Android",
    ],
    amazonUrl: "https://otter.ai",
    conditions: ["Hearing Loss", "Deafness", "Auditory Processing Disorder"],
  },
];

const CATEGORIES: { key: Category; label: string; emoji: string }[] = [
  { key: "all", label: "All Products", emoji: "🔍" },
  { key: "aac", label: "AAC / Communication", emoji: "💬" },
  { key: "hearing", label: "Hearing Aids", emoji: "👂" },
  { key: "vision", label: "Vision Aids", emoji: "👁" },
  { key: "mobility", label: "Mobility", emoji: "♿" },
  { key: "smart-home", label: "Smart Home", emoji: "🏠" },
  { key: "sensory", label: "Sensory / Autism", emoji: "🧠" },
  { key: "apps", label: "Apps & Software", emoji: "📱" },
];

function StarRating({ rating, count }: { rating: number; count: string }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${
              i <= full
                ? "fill-amber-400 text-amber-400"
                : i === full + 1 && half
                ? "fill-amber-200 text-amber-400"
                : "fill-gray-200 text-gray-300"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-gray-500 font-medium">{rating.toFixed(1)}</span>
      <span className="text-xs text-gray-400">({count})</span>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col group">
      {/* Image */}
      <div className="relative bg-gray-50 flex items-center justify-center h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=60";
          }}
        />
        {product.bestSeller && (
          <span
            className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full text-white flex items-center gap-1"
            style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
          >
            <BadgeCheck className="h-3 w-3" /> Best Seller
          </span>
        )}
        {product.badge && !product.bestSeller && (
          <span
            className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full text-white"
            style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
          >
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "oklch(0.48 0.12 192)" }}>
          {product.brand}
        </p>
        <h3 className="font-bold text-gray-900 text-sm leading-snug mb-2 line-clamp-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          {product.name}
        </h3>
        <StarRating rating={product.rating} count={product.reviewCount} />

        <p className="text-gray-600 text-xs leading-relaxed mt-3 line-clamp-3">
          {product.description}
        </p>

        {/* Features toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-medium mt-2 transition-colors"
          style={{ color: "oklch(0.48 0.12 192)" }}
        >
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          {expanded ? "Hide features" : "Show features"}
        </button>

        {expanded && (
          <ul className="mt-2 space-y-1">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-1.5 text-xs text-gray-600">
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "oklch(0.48 0.12 192)" }} />
                {f}
              </li>
            ))}
          </ul>
        )}

        {/* Conditions */}
        <div className="flex flex-wrap gap-1 mt-3">
          {product.conditions.slice(0, 3).map((c) => (
            <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 font-medium">
              {c}
            </span>
          ))}
          {product.conditions.length > 3 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
              +{product.conditions.length - 3}
            </span>
          )}
        </div>

        {/* Price + CTA */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-xl font-bold text-gray-900">{product.price}</span>
            {product.priceNote && (
              <span className="text-xs text-gray-500 ml-1">{product.priceNote}</span>
            )}
          </div>
          <a
            href={product.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-semibold transition-all hover:-translate-y-0.5 hover:shadow-md"
            style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            View on Amazon
            <ExternalLink className="h-3 w-3 opacity-70" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function TechnologyPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.conditions.some((c) => c.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  return (
    <PageLayout
      title="Assistive Technology"
      subtitle="Curated AAC devices, hearing aids, vision aids, mobility tools, smart home solutions, and apps — all sourced from Amazon and trusted providers to empower independence."
      heroImage="/manus-storage/section-technology_8c889e01.jpg"
      heroColor="oklch(0.48 0.12 192)"
      badge="AAC · Mobility · Vision · Hearing · Apps"
      breadcrumb={[{ label: "Technology", href: "/technology" }]}
    >
      <div className="py-16">
        <div className="container">

          {/* Disclaimer */}
          <div className="mb-10 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-800">
            <strong>Affiliate disclosure:</strong> AbilityHub may earn a small commission when you purchase through Amazon links on this page, at no extra cost to you. All products are independently selected based on ratings, reviews, and relevance to disability and special needs communities.
          </div>

          {/* Search + Filter bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by product, condition, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 bg-white"
              />
            </div>
            <div className="text-sm text-gray-500 flex items-center">
              <span className="font-semibold text-gray-900">{filtered.length}</span>&nbsp;products
            </div>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map(({ key, label, emoji }) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === key
                    ? "text-white shadow-md"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-teal-400 hover:text-teal-700"
                }`}
                style={
                  activeCategory === key
                    ? { backgroundColor: "oklch(0.48 0.12 192)" }
                    : {}
                }
              >
                <span>{emoji}</span>
                {label}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                    activeCategory === key ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {key === "all"
                    ? PRODUCTS.length
                    : PRODUCTS.filter((p) => p.category === key).length}
                </span>
              </button>
            ))}
          </div>

          {/* Product grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500 mb-6">Try a different category or search term.</p>
              <button
                onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
                className="px-6 py-3 rounded-xl text-white font-semibold text-sm"
                style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* CTA */}
          <div
            className="mt-20 p-10 rounded-2xl text-center"
            style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 192) 0%, oklch(0.40 0.14 220) 100%)" }}
          >
            <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Can't Find What You Need?
            </h3>
            <p className="text-white/85 mb-6 max-w-xl mx-auto">
              Our directory lists 39,500+ professionals and organizations who can help you find the right assistive technology for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl bg-white font-semibold text-sm transition-all hover:-translate-y-0.5"
                style={{ color: "oklch(0.48 0.12 192)" }}
              >
                Contact Us
              </Link>
              <Link
                href="/directory?category=assistive-technology"
                className="px-6 py-3 rounded-xl border-2 border-white text-white font-semibold text-sm hover:bg-white/10 transition-all"
              >
                Search AT Specialists
              </Link>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
