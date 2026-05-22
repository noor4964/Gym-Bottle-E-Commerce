"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpDown, Check, ChevronRight, Search, Sparkles, Star, X } from "lucide-react";
import { products, categories } from "@/data/products";
import { Button, Input, Badge } from "@/components/ui";
import { useStore } from "@/store/use-store";
import { cn } from "@/lib/utils";

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [sortBy, setSortBy] = useState("featured");
  const [previewProduct, setPreviewProduct] = useState<(typeof products)[number] | null>(null);
  const wishlist = useStore((state) => state.wishlist);
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlistedProducts = products.filter((product) => wishlist.includes(product.slug));

  const filteredProducts = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesSearch =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.subtitle.toLowerCase().includes(normalized) ||
        product.description.toLowerCase().includes(normalized);
      const matchesCategory = category === "All" || product.category === category;
      return matchesSearch && matchesCategory;
    });

    const sorted = [...list].sort((left, right) => {
      switch (sortBy) {
        case "price-asc":
          return left.price - right.price;
        case "price-desc":
          return right.price - left.price;
        case "rating":
          return right.rating - left.rating;
        default:
          return 0;
      }
    });

    return sorted;
  }, [category, search, sortBy]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(0,191,255,0.14),rgba(17,17,17,0.95)_38%,rgba(0,0,0,0.96))] px-6 py-8 shadow-[0_30px_90px_rgba(0,0,0,0.4)] sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,191,255,0.18),transparent_35%),radial-gradient(circle_at_left,rgba(255,255,255,0.06),transparent_28%)]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="space-y-6">
            <Badge className="border-cyan-400/20 bg-cyan-400/10 text-cyan-200">Shop</Badge>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-5xl font-black tracking-tight text-white text-glow sm:text-7xl lg:text-[5.6rem] lg:leading-[0.95]">
                Explore the collection.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
                Rebuilt with the same premium visual language as the homepage: dark glass surfaces, electric blue accents, stronger depth, and a quick-preview buying flow.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Cinematic visuals", value: "Glass + blur" },
                { label: "Fast buying", value: "Preview + cart" },
                { label: "Athletic focus", value: "Performance first" },
              ].map((item) => (
                <div key={item.label} className="glass-panel rounded-2xl px-4 py-3">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="glass-panel relative overflow-hidden rounded-[2rem] p-4"
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_20%,transparent_80%,rgba(0,0,0,0.22))]" />
            <div className="grid gap-4 sm:grid-cols-[0.95fr_1.05fr] sm:items-center">
              <div className="space-y-4 p-2">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/80">Featured preview</p>
                <h2 className="text-3xl font-black tracking-tight text-white">HydroFlex Pro</h2>
                <p className="text-sm leading-7 text-white/60">A luxury bottle presentation with a hover-style preview and the same premium contrast as the homepage.</p>
                <Button variant="primary" className="w-fit" onClick={() => setPreviewProduct(products[0])}>
                  Quick preview
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#09090b]">
                <Image src="/products/bottle-1.svg" alt="Featured bottle" fill className="object-contain p-6" />
                <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-white/70 backdrop-blur">
                  Best seller
                </div>
                <div className="absolute bottom-4 right-4 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200 backdrop-blur">
                  24h cold retention
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="mt-10 grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="glass-panel sticky top-24 h-fit rounded-[2rem] p-5 backdrop-blur-xl">
          <div className="space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search bottles"
                className="pl-11"
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-white/70">Categories</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      category === item
                        ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                        : "border-white/10 bg-white/5 text-white/65"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-white/70">Sort</p>
              <div className="space-y-2">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
                      sortBy === option.value
                        ? "border-cyan-400/40 bg-cyan-400/10 text-white"
                        : "border-white/10 bg-white/5 text-white/65"
                    }`}
                  >
                    {option.label}
                    <ArrowUpDown className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Badge className="border-white/10 bg-white/5 text-white/60">{filteredProducts.length} products</Badge>
            <p className="text-sm text-white/45">Searching across static mock catalog</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <motion.article
                key={product.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#09090b]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,191,255,0.24),transparent_55%)] opacity-90" />
                  <motion.div
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-contain p-8 transition duration-500 group-hover:scale-105 group-hover:blur-[0.2px]"
                    />
                  </motion.div>
                  <div className="absolute left-4 top-4 flex gap-2">
                    {product.badges.slice(0, 2).map((badge) => (
                      <span key={badge} className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] text-white/75 backdrop-blur">
                        {badge}
                      </span>
                    ))}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/45 px-3 py-3 backdrop-blur-xl">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.24em] text-white/40">From</p>
                      <p className="text-lg font-black text-white">${product.price}</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-white/10 bg-white/5" onClick={() => setPreviewProduct(product)}>
                      Preview
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white transition group-hover:text-cyan-300">{product.name}</h3>
                      <p className="mt-1 text-sm text-white/50">{product.subtitle}</p>
                    </div>
                    <button
                      onClick={() => toggleWishlist(product.slug)}
                      aria-label="Toggle wishlist"
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition hover:border-cyan-400/40 hover:bg-cyan-400/10",
                        wishlist.includes(product.slug) && "border-cyan-400/50 bg-cyan-400/15 text-cyan-300",
                      )}
                    >
                      <Sparkles className={cn("h-4 w-4", wishlist.includes(product.slug) && "fill-current")} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <Star className="h-4 w-4 fill-cyan-300 text-cyan-300" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span>({product.reviewCount})</span>
                  </div>
                  <p className="text-sm leading-7 text-white/55">{product.description}</p>
                  <div className="flex gap-3">
                    <Button
                      variant="primary"
                      className="flex-1"
                      onClick={() => addToCart(product, { color: product.colors[0].name, capacity: product.capacities[0] })}
                    >
                      Add to cart
                    </Button>
                    <Button variant="outline" className="border-white/10 bg-white/5" onClick={() => setPreviewProduct(product)}>
                      Preview
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <section id="saved" className="glass-panel rounded-[2rem] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Saved</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-white">Wishlist</h2>
              </div>
              <p className="text-sm text-white/45">{wishlistedProducts.length} saved products</p>
            </div>
            <div className="mt-6">
              {wishlistedProducts.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {wishlistedProducts.map((product) => (
                    <div key={product.slug} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-white/75">
                      <p className="text-base font-semibold text-white">{product.name}</p>
                      <p className="mt-1 text-sm text-white/50">${product.price} · {product.category}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-[1.5rem] border border-dashed border-white/15 bg-white/5 p-8 text-center text-white/55">
                  Save products with the heart icon to see them here.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      <AnimatePresence>
        {previewProduct ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xl"
            onClick={() => setPreviewProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              onClick={(event) => event.stopPropagation()}
              className="absolute left-1/2 top-1/2 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#0f0f10] shadow-[0_40px_120px_rgba(0,0,0,0.65)]"
            >
              <div className="grid lg:grid-cols-[1fr_0.95fr]">
                <div className="relative min-h-[420px] bg-[#09090b]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,191,255,0.24),transparent_55%)]" />
                  <Image src={previewProduct.images[0]} alt={previewProduct.name} fill className="object-contain p-10" />
                  <button
                    onClick={() => setPreviewProduct(null)}
                    aria-label="Close preview"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white/80 backdrop-blur"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-5 p-6 sm:p-8">
                  <div className="flex flex-wrap gap-2">
                    {previewProduct.badges.map((badge) => (
                      <Badge key={badge} className="border-cyan-400/20 bg-cyan-400/10 text-cyan-200">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/40">Quick preview</p>
                    <h2 className="text-4xl font-black tracking-tight text-white">{previewProduct.name}</h2>
                    <p className="text-sm leading-7 text-white/65">{previewProduct.description}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {previewProduct.colors.slice(0, 3).map((color) => (
                      <div key={color.name} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                        <span className="inline-flex h-3 w-3 rounded-full" style={{ background: color.hex }} />
                        <p className="mt-2 text-sm font-medium text-white">{color.name}</p>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-white/40">Price</p>
                      <p className="mt-2 text-3xl font-black text-white">${previewProduct.price}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-white/40">Rating</p>
                      <p className="mt-2 text-3xl font-black text-white">{previewProduct.rating.toFixed(1)}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      variant="primary"
                      className="h-12 flex-1"
                      onClick={() => {
                        addToCart(previewProduct, {
                          color: previewProduct.colors[0].name,
                          capacity: previewProduct.capacities[0],
                        });
                        setPreviewProduct(null);
                      }}
                    >
                      Add to cart
                    </Button>
                    <Link href={`/product/${previewProduct.slug}`} onClick={() => setPreviewProduct(null)} className="flex-1">
                      <Button variant="outline" className="h-12 w-full border-white/10 bg-white/5">
                        View full details
                      </Button>
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/55">
                    <Check className="h-4 w-4 text-cyan-300" />
                    Premium quick preview with blurred glass treatment and direct buying actions.
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
