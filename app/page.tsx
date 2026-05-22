import { FAQAccordion, Hero, NewsletterCTA, ProductGrid, ReviewCard, SectionHeader } from "@/components/site";
import { Badge } from "@/components/ui";
import { products } from "@/data/products";
import { HomeVisualShowcase } from "@/components/home-visual-showcase";

export default function Home() {
  const benefitItems = ["BPA Free", "Temperature Control", "Leak Proof", "Durable Steel", "Gym Friendly"];
  const features = [
    "Large imagery with cinematic contrast and deep shadows",
    "Smooth motion on cards, hero, buttons, and cart interactions",
    "Minimal layout with strong typography and luxury spacing",
  ];
  const faqs = [
    {
      question: "What makes ApexHydrate premium?",
      answer:
        "ApexHydrate blends industrial-grade materials, sculpted forms, and a luxury finish so the product feels as elevated as it performs.",
    },
    {
      question: "Are the bottles good for daily use?",
      answer:
        "Yes. Every silhouette is engineered for commuting, lifting, running, and desk use with durable construction and ergonomic handling.",
    },
    {
      question: "Is this a real storefront?",
      answer:
        "This build is frontend-only with static mock products, cart and wishlist state, and premium motion-driven UI.",
    },
  ];

  return (
    <div className="space-y-24 pb-20 lg:space-y-32">
      <Hero />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8" id="featured">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Featured products"
            title="The bottles athletes actually want to carry."
            description="Designed like a luxury object. Built like performance equipment. Sold with a premium e-commerce experience that keeps the focus on the product."
          />
          <Badge className="border-white/10 bg-white/5 text-white/60">Static mock catalog</Badge>
        </div>
        <ProductGrid products={products.slice(0, 4)} />
      </section>

      <HomeVisualShowcase />

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Categories"
          title="Built for every training ritual."
          description="Choose a bottle shape that matches how you move, recover, and live."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {benefitItems.map((item) => (
            <div key={item} className="glass-panel rounded-[1.75rem] px-5 py-6 text-center text-sm font-medium text-white/85">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(0,191,255,0.22),rgba(17,17,17,0.96)_42%,rgba(0,0,0,0.95))] p-6 lg:grid-cols-[1fr_0.9fr] lg:p-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/80">Lifestyle banner</p>
            <h2 className="max-w-2xl text-3xl font-black tracking-tight text-white sm:text-5xl">
              Athlete visuals, gym aesthetics, and a brand language that feels cinematic.
            </h2>
            <p className="max-w-xl text-sm leading-7 text-white/70">
              The visual system uses dark surfaces, electric blue accents, and generous spacing to frame each bottle like a premium object rather than ordinary gear.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: "Leak proof", value: "Ready for bags and bench days" },
              { label: "Insulated", value: "Cold hydration all day" },
              { label: "Minimal", value: "Luxury object-first design" },
              { label: "Athletic", value: "Optimized for performance" },
            ].map((item) => (
              <div key={item.label} className="glass-panel rounded-[1.5rem] p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-white/40">{item.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Benefits"
          title="Built like equipment, styled like luxury."
          description="Every bottle is tuned for the realities of training while still feeling premium enough to sit on a shelf, desk, or camera frame."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {[
            "Keeps drinks cold for 24 hours",
            "One-handed sip and seal system",
            "Gym bag friendly silhouette",
            "Scratch-resistant finish",
            "Comfort grip for sweaty hands",
          ].map((item) => (
            <div key={item} className="glass-panel rounded-[1.5rem] p-5 text-sm leading-7 text-white/75">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Features"
          title="The product presentation is the product."
          description="Premium e-commerce is about confidence, clarity, and enough polish that every interaction feels intentional."
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {features.map((item) => (
            <div key={item} className="glass-panel rounded-[1.75rem] p-6 text-sm leading-7 text-white/75">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Reviews"
          title="Modern testimonial cards with real product energy."
          description="Social proof is presented like a premium editorial strip instead of a generic carousel."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              name: "Talia W.",
              role: "Performance coach",
              rating: 5,
              avatar: "/avatars/avatar-1.svg",
              quote: "The visual language is serious and expensive, which makes the product feel immediately trustworthy.",
            },
            {
              name: "Andre L.",
              role: "Athlete",
              rating: 5,
              avatar: "/avatars/avatar-2.svg",
              quote: "I wanted something that looked as premium as my training gear. This nails it.",
            },
            {
              name: "Keira S.",
              role: "Studio owner",
              rating: 5,
              avatar: "/avatars/avatar-3.svg",
              quote: "Minimal, elegant, and conversion-ready. It feels like a luxury fitness brand.",
            },
          ].map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black/40">
          <div className="flex items-center gap-4 border-b border-white/10 px-6 py-4 text-xs uppercase tracking-[0.32em] text-white/35">
            <span className="h-2 w-2 rounded-full bg-cyan-300" />
            Premium motion strip
          </div>
          <div className="grid gap-4 px-6 py-5 sm:grid-cols-2 xl:grid-cols-4">
            {products.slice(0, 4).map((product) => (
              <div key={product.slug} className="min-w-[260px] rounded-[1.5rem] border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/75">{product.category}</p>
                <p className="mt-2 text-lg font-semibold text-white">{product.name}</p>
                <p className="mt-1 text-sm text-white/50">${product.price} · {product.rating.toFixed(1)} rating</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Answer the buying questions before they happen."
          description="The accordion keeps the section polished and easy to scan on desktop and mobile."
        />
        <div className="mt-8 max-w-3xl">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <NewsletterCTA />
      </section>
    </div>
  );
}
