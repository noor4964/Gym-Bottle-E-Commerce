import type { Product } from "@/types/product";

export const categories = ["All", "Insulated", "Steel", "Lightweight", "Training", "Lifestyle"] as const;

export const products: Product[] = [
  {
    slug: "hydroflex-pro",
    name: "HydroFlex Pro",
    subtitle: "Precision hydration for serious sessions",
    description:
      "A sculpted stainless-steel bottle with a soft-touch grip, vacuum insulation, and a clean silhouette that feels as refined as it performs.",
    category: "Insulated",
    price: 58,
    compareAtPrice: 72,
    rating: 4.9,
    reviewCount: 184,
    images: ["/products/bottle-1.svg", "/products/bottle-2.svg", "/products/bottle-3.svg", "/products/bottle-4.svg"],
    colors: [
      { name: "Obsidian", value: "obsidian", hex: "#111827" },
      { name: "Glacier", value: "glacier", hex: "#cbd5e1" },
      { name: "Electric", value: "electric", hex: "#00bfff" },
    ],
    capacities: ["24 oz", "32 oz", "40 oz"],
    badges: ["Best Seller", "Gym Core"],
    features: ["Keeps drinks cold for 24 hours", "Leak-proof cap with one-handed flip", "Reinforced steel shell", "Soft matte surface for a premium grip"],
    specs: [
      { label: "Material", value: "18/8 Stainless Steel" },
      { label: "Insulation", value: "Double-wall vacuum" },
      { label: "Weight", value: "0.9 lb" },
    ],
    shipping: ["Free shipping over $75", "Delivered in 2-4 business days", "30-day no-hassle returns"],
    faq: [
      { question: "Is it dishwasher safe?", answer: "Yes, the body is dishwasher safe on the top rack. The lid is best rinsed by hand for long-term performance." },
      { question: "Will it fit in a gym bag?", answer: "Yes. The silhouette is optimized for standard bottle pockets and active carry." },
    ],
    reviews: [
      { name: "Maya R.", role: "CrossFit athlete", rating: 5, avatar: "/avatars/avatar-1.svg", quote: "Feels like a luxury accessory, but it performs like a serious training tool." },
      { name: "Jonah P.", role: "Coach", rating: 5, avatar: "/avatars/avatar-2.svg", quote: "The fit, finish, and durability are way above anything else in the gym." },
    ],
    lifestyle: "Built for early sessions, late lifts, and every rep in between.",
  },
  {
    slug: "titanflow-bottle",
    name: "TitanFlow Bottle",
    subtitle: "Heavy-duty endurance with a sculpted silhouette",
    description:
      "Bold geometry, superior thermal retention, and a durable finish that makes every desk, car, and bench look better.",
    category: "Steel",
    price: 64,
    compareAtPrice: 80,
    rating: 4.8,
    reviewCount: 152,
    images: ["/products/bottle-1.svg", "/products/bottle-2.svg", "/products/bottle-3.svg", "/products/bottle-4.svg"],
    colors: [
      { name: "Graphite", value: "graphite", hex: "#27272a" },
      { name: "Arctic", value: "arctic", hex: "#f8fafc" },
      { name: "Blue Steel", value: "blue-steel", hex: "#00bfff" },
    ],
    capacities: ["20 oz", "26 oz", "36 oz"],
    badges: ["Limited Drop", "Fan Favorite"],
    features: ["24-hour cold retention", "Impact-ready steel body", "Silicone base for quiet set-downs", "Luxury powder coat finish"],
    specs: [
      { label: "Material", value: "Recycled steel" },
      { label: "Finish", value: "Matte powder coat" },
      { label: "Grip", value: "Silicone base" },
    ],
    shipping: ["Free shipping over $75", "Delivered in 2-4 business days", "30-day returns"],
    faq: [
      { question: "Can it handle hot drinks?", answer: "Yes, the insulated shell keeps heat stable for coffee and tea on the go." },
      { question: "Does the finish scratch easily?", answer: "The coating is engineered for gym use, with excellent resistance to scuffs and sweat." },
    ],
    reviews: [{ name: "Alex T.", role: "Strength coach", rating: 5, avatar: "/avatars/avatar-3.svg", quote: "Looks like a product Apple would make for athletes." }],
    lifestyle: "For athletes who want the bottle to feel as engineered as the workout.",
  },
  {
    slug: "nitrohydrate",
    name: "NitroHydrate",
    subtitle: "Lightweight performance for relentless movement",
    description:
      "A fast, compact bottle designed for runners, commuters, and fast-paced training with a futuristic matte shell.",
    category: "Lightweight",
    price: 46,
    compareAtPrice: 56,
    rating: 4.7,
    reviewCount: 98,
    images: ["/products/bottle-1.svg", "/products/bottle-2.svg", "/products/bottle-3.svg", "/products/bottle-4.svg"],
    colors: [
      { name: "Midnight", value: "midnight", hex: "#0f172a" },
      { name: "Silver", value: "silver", hex: "#e4e4e7" },
      { name: "Pulse", value: "pulse", hex: "#00bfff" },
    ],
    capacities: ["18 oz", "24 oz"],
    badges: ["Runner Pick", "New"],
    features: ["Ultra-light carry profile", "Quick-sip performance cap", "Sweat-resistant texture", "Fits smaller bottle sleeves"],
    specs: [
      { label: "Material", value: "Lightweight alloy" },
      { label: "Lid", value: "Quick-sip cap" },
      { label: "Use case", value: "Run / HIIT / Travel" },
    ],
    shipping: ["Free shipping over $75", "Delivered in 2-4 business days", "30-day returns"],
    faq: [{ question: "Is this good for running?", answer: "Absolutely. The streamlined silhouette and low weight are ideal for movement-heavy training." }],
    reviews: [{ name: "Nina S.", role: "Marathon runner", rating: 5, avatar: "/avatars/avatar-4.svg", quote: "Feels featherlight but still premium in hand." }],
    lifestyle: "Made for motion, speed, and minimalist carry.",
  },
  {
    slug: "apexsteel-flask",
    name: "ApexSteel Flask",
    subtitle: "Iconic carry with a cinematic finish",
    description:
      "The premium flask version of performance hydration: elegant, compact, and unmistakably high-end.",
    category: "Lifestyle",
    price: 52,
    compareAtPrice: 66,
    rating: 4.9,
    reviewCount: 126,
    images: ["/products/bottle-1.svg", "/products/bottle-2.svg", "/products/bottle-3.svg", "/products/bottle-4.svg"],
    colors: [
      { name: "Carbon", value: "carbon", hex: "#1f2937" },
      { name: "Pearl", value: "pearl", hex: "#f8fafc" },
      { name: "Arc Blue", value: "arc-blue", hex: "#00bfff" },
    ],
    capacities: ["14 oz", "20 oz", "28 oz"],
    badges: ["Editor’s Choice", "Travel Ready"],
    features: ["Magnetic lid closure", "Elegant compact profile", "Premium brushed finish", "Perfect for desk-to-gym transitions"],
    specs: [
      { label: "Material", value: "Premium steel blend" },
      { label: "Finish", value: "Brushed matte" },
      { label: "Weight", value: "0.7 lb" },
    ],
    shipping: ["Free shipping over $75", "Delivered in 2-4 business days", "30-day returns"],
    faq: [{ question: "Is it leak proof in a bag?", answer: "Yes. The cap uses a sealed closure designed for commute and travel protection." }],
    reviews: [{ name: "Sarah K.", role: "Pilates instructor", rating: 5, avatar: "/avatars/avatar-5.svg", quote: "Minimal, beautiful, and feels far more expensive than the price tag." }],
    lifestyle: "For travel, studio, desk, and every polished moment in between.",
  },
  {
    slug: "velocity-core",
    name: "Velocity Core",
    subtitle: "Fast-access hydration for athletic routines",
    description:
      "Sport-tuned geometry, a quick-open top, and a stealth black profile that fits the modern training aesthetic.",
    category: "Training",
    price: 44,
    compareAtPrice: 54,
    rating: 4.7,
    reviewCount: 89,
    images: ["/products/bottle-1.svg", "/products/bottle-2.svg", "/products/bottle-3.svg", "/products/bottle-4.svg"],
    colors: [
      { name: "Shadow", value: "shadow", hex: "#09090b" },
      { name: "Steel", value: "steel", hex: "#d4d4d8" },
      { name: "Blue", value: "blue", hex: "#00bfff" },
    ],
    capacities: ["22 oz", "28 oz"],
    badges: ["Gym Essential", "Best Value"],
    features: ["Fast-open top", "Gym-bag friendly shape", "Grip-friendly body", "Minimal silhouette with high contrast branding"],
    specs: [
      { label: "Material", value: "Impact polymer + steel" },
      { label: "Cap", value: "Fast-open lid" },
      { label: "Use case", value: "Training / Everyday" },
    ],
    shipping: ["Free shipping over $75", "Delivered in 2-4 business days", "30-day returns"],
    faq: [{ question: "Is it BPA free?", answer: "Yes, all polymer components are BPA free and gym-safe." }],
    reviews: [{ name: "Chris M.", role: "Hybrid athlete", rating: 5, avatar: "/avatars/avatar-6.svg", quote: "The look is clean enough for a luxury brand, but it's built for sweat." }],
    lifestyle: "Designed for tempo, toughness, and everyday repetition.",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts() {
  return products.slice(0, 4);
}

export function getRelatedProducts(currentSlug: string) {
  return products.filter((product) => product.slug !== currentSlug).slice(0, 3);
}
