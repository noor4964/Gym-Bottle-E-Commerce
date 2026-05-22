"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Heart,
  Home,
  Menu,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  X,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/use-store";
import type { Product } from "@/types/product";
import { Badge, Button, Input, PremiumAccordion, Separator } from "@/components/ui";

export function SectionHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl space-y-4">
      <Badge className="border-cyan-400/20 bg-cyan-400/10 text-cyan-200">{eyebrow}</Badge>
      <div className="space-y-3">
        <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-5xl">{title}</h2>
        <p className="max-w-2xl text-sm leading-7 text-white/65 sm:text-base">{description}</p>
      </div>
    </div>
  );
}

export function AnimatedButton({ children, className, ...props }: React.ComponentProps<typeof Button>) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Button className={className} {...props}>
        {children}
      </Button>
    </motion.div>
  );
}

export function ReviewCard({
  review,
  className,
}: {
  review: { name: string; role: string; rating: number; avatar: string; quote: string };
  className?: string;
}) {
  return (
    <article className={cn("glass-panel rounded-3xl p-6", className)}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Image src={review.avatar} alt={review.name} width={48} height={48} className="rounded-full" />
          <div>
            <h3 className="font-semibold text-white">{review.name}</h3>
            <p className="text-sm text-white/50">{review.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-cyan-300">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={cn("h-4 w-4", index < review.rating ? "fill-current" : "opacity-25")}
            />
          ))}
        </div>
      </div>
      <p className="mt-5 text-sm leading-7 text-white/75">“{review.quote}”</p>
    </article>
  );
}

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return <PremiumAccordion items={items} />;
}

export function NewsletterCTA() {
  const [email, setEmail] = useState("");

  return (
    <section className="glass-panel rounded-[2rem] p-6 sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">Private access</p>
          <h3 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
            Join the drop list for limited colorways and early access.
          </h3>
          <p className="max-w-xl text-sm leading-7 text-white/65">
            Get product launches, athlete stories, and premium training gear updates before the public launch.
          </p>
        </div>
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            className="bg-black/25"
          />
          <Button variant="primary" className="h-12 px-6">
            Join now
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-black tracking-tight text-white">ApexHydrate</p>
            <p className="mt-2 max-w-sm text-sm text-white/55">
              Premium gym bottles engineered for athletes who want performance without sacrificing design.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/70">
            <Link href="/shop" className="transition hover:text-cyan-300">
              Shop
            </Link>
            <Link href="/about" className="transition hover:text-cyan-300">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-cyan-300">
              Contact
            </Link>
            <Link href="/cart" className="transition hover:text-cyan-300">
              Cart
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>Designed for training, travel, and elevated daily ritual.</p>
          <p>© 2026 ApexHydrate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const [hovered, setHovered] = useState(false);
  const wishlist = useStore((state) => state.wishlist);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const addToCart = useStore((state) => state.addToCart);
  const isWishlisted = wishlist.includes(product.slug);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111111] shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#09090b]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,191,255,0.24),transparent_55%)] opacity-80" />
          <motion.div animate={{ scale: hovered ? 1.06 : 1 }} transition={{ duration: 0.35 }} className="absolute inset-0">
            <Image
              src={hovered ? product.images[1] : product.images[0]}
              alt={product.name}
              fill
              className="object-contain p-6"
            />
          </motion.div>
          <div className="absolute left-4 top-4 flex gap-2">
            {product.badges.slice(0, 2).map((badge) => (
              <Badge key={badge} className="border-white/10 bg-black/40 text-white/80 backdrop-blur">
                {badge}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={`/product/${product.slug}`}>
              <h3 className="text-lg font-semibold text-white transition group-hover:text-cyan-300">{product.name}</h3>
            </Link>
            <p className="mt-1 text-sm text-white/50">{product.subtitle}</p>
          </div>
          <button
            onClick={() => toggleWishlist(product.slug)}
            aria-label="Toggle wishlist"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:border-cyan-400/40 hover:bg-cyan-400/10",
              isWishlisted && "border-cyan-400/50 bg-cyan-400/15 text-cyan-300",
            )}
          >
            <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
          </button>
        </div>
        <div className="flex items-center gap-2 text-sm text-white/60">
          <Star className="h-4 w-4 fill-cyan-300 text-cyan-300" />
          <span>{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount})</span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-white/40">From</p>
            <p className="text-2xl font-black text-white">${product.price}</p>
          </div>
          <Button
            variant="outline"
            className="border-white/10 bg-white/5"
            onClick={() => addToCart(product, { color: product.colors[0].name, capacity: product.capacities[0] })}
          >
            <ShoppingBag className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24">
      <div className="absolute inset-0 grid-fade opacity-40" />
      <motion.div
        animate={{ opacity: [0.45, 0.75, 0.45], scale: [1, 1.03, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-24 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[140px]"
      />
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-10 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
        <div className="relative z-10 flex flex-col justify-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Badge className="w-fit border-cyan-400/20 bg-cyan-400/10 text-cyan-200">
              Engineered for elite hydration
            </Badge>
          </motion.div>
          <div className="space-y-5">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="max-w-4xl text-5xl font-black tracking-tight text-white text-glow sm:text-7xl lg:text-[5.6rem] lg:leading-[0.94]"
            >
              Hydrate Harder.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="max-w-2xl text-base leading-8 text-white/65 sm:text-lg"
            >
              Engineered for athletes, designed for performance, and finished with the kind of minimal luxury that feels at home in the gym, on the commute, or on the desk.
            </motion.p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/shop">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/shop#featured">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Explore Collection
                <Sparkles className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Cold retention", value: "24h" },
              { label: "Leak proof", value: "100%" },
              { label: "Athlete rated", value: "4.9/5" },
            ].map((metric) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="glass-panel rounded-3xl p-4"
              >
                <p className="text-3xl font-black text-white">{metric.value}</p>
                <p className="mt-1 text-sm text-white/50">{metric.label}</p>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-white/60">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-cyan-300" /> BPA free materials
            </span>
            <span className="inline-flex items-center gap-2">
              <Zap className="h-4 w-4 text-cyan-300" /> Built for training intensity
            </span>
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-full max-w-[560px]"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(circle_at_center,rgba(0,191,255,0.28),transparent_62%)] blur-3xl" />
            <motion.div
              animate={{ rotate: [0, 3, 0, -3, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel relative overflow-hidden rounded-[2.5rem] border-white/10 p-4 shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
            >
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_24%,transparent_74%,rgba(0,0,0,0.32))]" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#09090b]">
                <Image src="/products/bottle-1.svg" alt="HydroFlex Pro bottle" fill priority className="object-contain p-8" />
                <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute left-4 top-6 rounded-3xl border border-white/10 bg-black/45 px-4 py-3 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/45">Premium finish</p>
                  <p className="mt-1 text-sm font-semibold text-white">Electro-blue collection</p>
                </motion.div>
                <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-6 right-4 rounded-3xl border border-white/10 bg-black/45 px-4 py-3 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.28em] text-white/45">Athlete favorite</p>
                  <p className="mt-1 text-sm font-semibold text-white">Built for heavy sessions</p>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 bottom-16 hidden w-56 rounded-[1.75rem] border border-white/10 bg-black/50 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur lg:block"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/80">Drop alert</p>
              <p className="mt-2 text-lg font-semibold text-white">Limited colorway restock</p>
              <p className="mt-2 text-sm leading-6 text-white/55">A cinematic product card preview with motion, glass, and premium contrast.</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-14 hidden w-44 rounded-[1.75rem] border border-white/10 bg-black/50 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur lg:block"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-white/45">Temperature</p>
              <p className="mt-2 text-3xl font-black text-white">24h</p>
              <p className="mt-1 text-sm text-white/55">Cold retention</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <motion.div whileHover={{ scale: 1.01 }} className="glass-panel overflow-hidden rounded-[2rem] p-4">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#09090b]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,191,255,0.24),transparent_55%)]" />
          <Image src={activeImage} alt={title} fill className="object-contain p-8 transition duration-500" />
        </div>
      </motion.div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image) => (
          <button
            key={image}
            onClick={() => setActiveImage(image)}
            className={`overflow-hidden rounded-2xl border p-2 transition ${
              activeImage === image ? "border-cyan-400/60 bg-cyan-400/10" : "border-white/10 bg-white/5"
            }`}
          >
            <div className="relative aspect-square rounded-xl bg-[#09090b]">
              <Image src={image} alt={title} fill className="object-contain p-2" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function CartDrawer() {
  const isOpen = useStore((state) => state.isCartOpen);
  const closeCart = useStore((state) => state.closeCart);
  const cart = useStore((state) => state.cart);
  const setQuantity = useStore((state) => state.setQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const clearCart = useStore((state) => state.clearCart);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
        >
          <motion.aside
            initial={{ x: 420 }}
            animate={{ x: 0 }}
            exit={{ x: 420 }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
            className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l border-white/10 bg-[#0f0f10]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-lg font-black text-white">Cart</p>
                <p className="text-sm text-white/50">Your training essentials</p>
              </div>
              <Button variant="ghost" size="icon" onClick={closeCart}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {cart.length === 0 ? (
                <div className="glass-panel rounded-[1.75rem] p-8 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-white/30" />
                  <p className="mt-4 text-lg font-semibold text-white">Your cart is empty</p>
                  <p className="mt-2 text-sm text-white/55">Add a bottle to unlock premium hydration.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.slug}-${item.color}-${item.capacity}`} className="glass-panel rounded-[1.75rem] p-4">
                    <div className="flex gap-4">
                      <div className="relative h-24 w-24 overflow-hidden rounded-2xl bg-[#09090b]">
                        <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-semibold text-white">{item.name}</p>
                              <p className="text-sm text-white/50">{item.subtitle}</p>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.slug, item.color, item.capacity)}
                              className="text-white/35 transition hover:text-white"
                              aria-label="Remove item"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/35">
                            {item.color} · {item.capacity}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center rounded-full border border-white/10 bg-white/5">
                            <button onClick={() => setQuantity(item.slug, item.color, item.capacity, item.quantity - 1)} className="flex h-10 w-10 items-center justify-center text-white/70">
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold text-white">{item.quantity}</span>
                            <button onClick={() => setQuantity(item.slug, item.color, item.capacity, item.quantity + 1)} className="flex h-10 w-10 items-center justify-center text-white/70">
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-lg font-black text-white">${item.price * item.quantity}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-white/10 px-5 py-5">
              <div className="flex items-center justify-between text-white/70">
                <span>Subtotal</span>
                <span className="text-xl font-black text-white">${subtotal}</span>
              </div>
              <Separator className="my-4" />
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1 border-white/10 bg-white/5" onClick={clearCart}>
                  Clear
                </Button>
                <Button variant="primary" className="flex-1">
                  Checkout
                </Button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const cart = useStore((state) => state.cart);
  const wishlist = useStore((state) => state.wishlist);
  const openCart = useStore((state) => state.openCart);
  const openMobileMenu = useStore((state) => state.openMobileMenu);
  const mobileMenuOpen = useStore((state) => state.isMobileMenuOpen);
  const closeMobileMenu = useStore((state) => state.closeMobileMenu);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  return (
    <div className="relative min-h-screen bg-[#0b0b0b] text-white">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-70">
        <div className="absolute left-[-8%] top-[-10%] h-[28rem] w-[28rem] rounded-full bg-cyan-400/10 blur-[140px]" />
        <div className="absolute right-[-10%] top-[18%] h-[28rem] w-[28rem] rounded-full bg-white/5 blur-[160px]" />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-transparent transition-all duration-300",
          scrolled ? "glass-panel border-white/10" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-sm font-black text-cyan-300 shadow-[0_0_30px_rgba(0,191,255,0.22)]">AH</span>
            <div>
              <p className="text-sm font-black tracking-[0.28em] text-white">APEXHYDRATE</p>
              <p className="text-xs text-white/45">Premium hydration system</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 lg:flex">
            {[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition hover:bg-white/8 hover:text-cyan-300",
                  pathname === item.href ? "bg-white/10 text-cyan-300" : "text-white/70",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden border border-white/10 bg-white/5 lg:inline-flex" onClick={() => router.push("/shop")} aria-label="Search products">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="relative border border-white/10 bg-white/5" onClick={() => router.push("/shop#saved")} aria-label="Wishlist">
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 ? <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-black">{wishlist.length}</span> : null}
            </Button>
            <Button variant="ghost" size="icon" className="relative border border-white/10 bg-white/5" onClick={openCart} aria-label="Cart">
              <ShoppingBag className="h-4 w-4" />
              {cart.length > 0 ? <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-bold text-black">{cart.reduce((count, item) => count + item.quantity, 0)}</span> : null}
            </Button>
            <Button variant="ghost" size="icon" className="border border-white/10 bg-white/5 lg:hidden" onClick={openMobileMenu} aria-label="Open menu">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">{children}</main>
      <Footer />

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/85 px-2 py-2 backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-xl grid-cols-4 gap-2">
          <MobileNavItem href="/" icon={<Home className="h-4 w-4" />} label="Home" active={pathname === "/"} />
          <MobileNavItem href="/shop" icon={<Store className="h-4 w-4" />} label="Shop" active={pathname === "/shop"} />
          <MobileNavItem href="/shop#saved" icon={<Heart className="h-4 w-4" />} label="Saved" active={false} />
          <button onClick={openCart} className="flex h-14 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/5 text-[11px] text-white/60">
            <ShoppingBag className="h-4 w-4" />
            Cart
          </button>
        </div>
      </nav>

      <CartDrawer />

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
            onClick={closeMobileMenu}
          >
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 220, damping: 28 }}
              className="glass-panel absolute left-0 top-0 flex h-full w-[88%] max-w-sm flex-col border-l-0 border-t-0 border-b-0"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 p-5">
                <div>
                  <p className="text-lg font-black text-white">Menu</p>
                  <p className="text-sm text-white/50">Premium navigation</p>
                </div>
                <Button variant="ghost" size="icon" onClick={closeMobileMenu} aria-label="Close menu">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1 space-y-2 p-4">
                {[
                  { label: "Home", href: "/" },
                  { label: "Shop", href: "/shop" },
                  { label: "About", href: "/about" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-base font-medium text-white/80"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="border-t border-white/10 p-5 text-sm text-white/55">Hydration engineered for athletes. Built for the modern gym floor.</div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MobileNavItem({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        "flex h-14 flex-col items-center justify-center gap-1 rounded-2xl border px-2 text-[11px] transition",
        active ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300" : "border-white/10 bg-white/5 text-white/60",
      )}
    >
      {icon}
      {label}
    </Link>
  );
}
