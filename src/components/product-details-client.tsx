"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Minus, Plus, ShieldCheck, Truck, RotateCcw, Sparkles } from "lucide-react";
import { ProductGallery, FAQAccordion, ReviewCard, ProductCard } from "@/components/site";
import { Button, Badge } from "@/components/ui";
import { getRelatedProducts } from "@/data/products";
import type { Product } from "@/types/product";
import { useStore } from "@/store/use-store";
import { cn } from "@/lib/utils";

export function ProductDetailsClient({ product }: { product: Product }) {
  const router = useRouter();
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedCapacity, setSelectedCapacity] = useState(product.capacities[0]);
  const [quantity, setQuantity] = useState(1);
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const isWishlisted = wishlist.includes(product.slug);
  const relatedProducts = getRelatedProducts(product.slug);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {product.badges.map((badge) => (
                <Badge key={badge} className="border-cyan-400/20 bg-cyan-400/10 text-cyan-200">
                  {badge}
                </Badge>
              ))}
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">{product.name}</h1>
            <p className="max-w-2xl text-base leading-8 text-white/65 sm:text-lg">{product.description}</p>
          </div>
          <ProductGallery images={product.images} title={product.name} />
          <div className="grid gap-4 sm:grid-cols-3">
            {product.specs.map((spec) => (
              <div key={spec.label} className="glass-panel rounded-3xl p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-white/40">{spec.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:sticky lg:top-24"
        >
          <div className="glass-panel rounded-[2rem] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.45)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-white/40">From</p>
                <div className="mt-2 flex items-end gap-3">
                  <p className="text-4xl font-black text-white">${product.price}</p>
                  <p className="pb-1 text-sm text-white/45 line-through">${product.compareAtPrice}</p>
                </div>
              </div>
              <button
                onClick={() => toggleWishlist(product.slug)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition",
                  isWishlisted ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300" : "border-white/10 bg-white/5 text-white/70",
                )}
              >
                <Sparkles className="mr-2 inline h-4 w-4" />
                {isWishlisted ? "Saved" : "Wishlist"}
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <OptionGroup
                label="Color"
                values={product.colors.map((color) => color.name)}
                selected={selectedColor}
                onChange={setSelectedColor}
                colors={product.colors}
              />
              <OptionGroup
                label="Capacity"
                values={product.capacities}
                selected={selectedCapacity}
                onChange={setSelectedCapacity}
              />

              <div>
                <p className="mb-3 text-sm font-medium text-white/70">Quantity</p>
                <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5">
                  <button
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    className="flex h-11 w-11 items-center justify-center text-white/70"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-10 px-2 text-center text-sm font-semibold text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity((current) => current + 1)}
                    className="flex h-11 w-11 items-center justify-center text-white/70"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  variant="primary"
                  className="h-12 flex-1"
                  onClick={() => {
                    for (let index = 0; index < quantity; index += 1) {
                      addToCart(product, { color: selectedColor, capacity: selectedCapacity });
                    }
                  }}
                >
                  Add to cart
                </Button>
                <Button variant="outline" className="h-12 flex-1 border-white/10 bg-white/5" onClick={() => router.push("/shop")}>
                  Continue shopping
                </Button>
              </div>
            </div>

            <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 text-sm text-white/65">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 text-cyan-300" /> BPA free, leak proof, and gym safe
              </div>
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 text-cyan-300" /> Fast shipping on every order
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-4 w-4 text-cyan-300" /> 30-day easy returns
              </div>
            </div>
          </div>
        </motion.aside>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="glass-panel rounded-[2rem] p-6">
          <h2 className="text-2xl font-black text-white">Why it stands out</h2>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-white/70">
            {product.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-5">
          <div className="glass-panel rounded-[2rem] p-6">
            <h2 className="text-2xl font-black text-white">Shipping & care</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {product.shipping.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="glass-panel rounded-[2rem] p-6">
            <h2 className="text-2xl font-black text-white">FAQ</h2>
            <div className="mt-4">
              <FAQAccordion items={product.faq} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 space-y-6">
        <h2 className="text-3xl font-black tracking-tight text-white">Customer reviews</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {product.reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
      </div>

      <div className="mt-16 space-y-6" id="related-products">
        <h2 className="text-3xl font-black tracking-tight text-white">Related products</h2>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.slug} product={relatedProduct} />
          ))}
        </div>
      </div>
    </div>
  );
}

function OptionGroup({
  label,
  values,
  selected,
  onChange,
  colors,
}: {
  label: string;
  values: string[];
  selected: string;
  onChange: (value: string) => void;
  colors?: { name: string; hex: string }[];
}) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium text-white/70">{label}</p>
      <div className="flex flex-wrap gap-3">
        {values.map((value) => {
          const color = colors?.find((entry) => entry.name === value);
          return (
            <button
              key={value}
              onClick={() => onChange(value)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
                selected === value
                  ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300"
                  : "border-white/10 bg-white/5 text-white/70",
              )}
            >
              {color ? <span className="h-3 w-3 rounded-full" style={{ background: color.hex }} /> : null}
              {value}
            </button>
          );
        })}
      </div>
    </div>
  );
}
