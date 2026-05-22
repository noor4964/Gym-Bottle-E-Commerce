"use client";

import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import { Button, Badge } from "@/components/ui";
import { useStore } from "@/store/use-store";
import { Separator } from "@/components/ui";

export default function CartPage() {
  const cart = useStore((state) => state.cart);
  const setQuantity = useStore((state) => state.setQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const clearCart = useStore((state) => state.clearCart);

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge className="border-cyan-400/20 bg-cyan-400/10 text-cyan-200">Cart</Badge>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Your premium cart</h1>
        </div>
        <Button variant="outline" className="border-white/10 bg-white/5" onClick={clearCart}>
          Clear cart
        </Button>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        <section className="space-y-4">
          {cart.length === 0 ? (
            <div className="glass-panel rounded-[2rem] p-10 text-center">
              <ShoppingBag className="mx-auto h-12 w-12 text-white/30" />
              <p className="mt-4 text-xl font-semibold text-white">Your cart is empty</p>
              <p className="mt-2 text-sm text-white/55">Add a bottle from the shop or product page to continue.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.slug}-${item.color}-${item.capacity}`} className="glass-panel rounded-[2rem] p-5">
                <div className="flex gap-4">
                  <div className="h-28 w-28 rounded-[1.25rem] bg-[#09090b] p-2">
                    <Image src={item.image} alt={item.name} width={104} height={104} className="h-full w-full object-contain" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold text-white">{item.name}</p>
                        <p className="text-sm text-white/50">{item.subtitle}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.24em] text-white/35">
                          {item.color} · {item.capacity}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.slug, item.color, item.capacity)}
                        className="rounded-full border border-white/10 bg-white/5 p-2 text-white/60 transition hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5">
                        <button
                          onClick={() => setQuantity(item.slug, item.color, item.capacity, item.quantity - 1)}
                          className="flex h-10 w-10 items-center justify-center text-white/70"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 px-2 text-center text-sm font-semibold text-white">{item.quantity}</span>
                        <button
                          onClick={() => setQuantity(item.slug, item.color, item.capacity, item.quantity + 1)}
                          className="flex h-10 w-10 items-center justify-center text-white/70"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-2xl font-black text-white">${item.price * item.quantity}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </section>

        <aside className="glass-panel h-fit rounded-[2rem] p-6 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Order summary</p>
          <div className="mt-4 space-y-3 text-sm text-white/65">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="text-lg font-black text-white">${subtotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
          </div>
          <Separator className="my-5" />
          <Button variant="primary" className="h-12 w-full">
            Checkout
          </Button>
          <p className="mt-3 text-center text-xs text-white/45">Frontend-only demo checkout state</p>
        </aside>
      </div>
    </div>
  );
}
