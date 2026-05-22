"use client";

import { motion } from "framer-motion";

export function HomeVisualShowcase() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="grid gap-6 rounded-[2.25rem] border border-white/10 bg-[#0f0f10]/90 p-6 lg:grid-cols-[0.95fr_1.05fr] lg:p-8"
      >
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/80">Editorial spotlight</p>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
            Designed like a campaign, not a catalog.
          </h2>
          <p className="max-w-xl text-sm leading-7 text-white/65">
            The homepage now uses larger surface transitions, stronger visual rhythm, and motion-led storytelling to make every product feel more premium and intentional.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: "Hover states", value: "Layered image transitions" },
            { label: "Motion", value: "Soft spring movement" },
            { label: "Visual depth", value: "Glow, glass, contrast" },
            { label: "Conversion", value: "Strong CTAs and clarity" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-panel rounded-[1.5rem] p-5"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-white/40">{item.label}</p>
              <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
        className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-black/40"
      >
        <div className="flex items-center gap-4 border-b border-white/10 px-6 py-4 text-xs uppercase tracking-[0.32em] text-white/35">
          <span className="h-2 w-2 rounded-full bg-cyan-300" />
          Premium motion strip
        </div>
        <div className="flex gap-4 overflow-hidden px-6 py-5">
          {[
            { category: "Insulated", name: "HydroFlex Pro", price: 58, rating: 4.9 },
            { category: "Steel", name: "TitanFlow Bottle", price: 64, rating: 4.8 },
            { category: "Lightweight", name: "NitroHydrate", price: 46, rating: 4.7 },
            { category: "Lifestyle", name: "ApexSteel Flask", price: 52, rating: 4.9 },
          ].map((item) => (
            <motion.div
              key={item.name}
              animate={{ x: [0, -24, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              className="min-w-[260px] rounded-[1.5rem] border border-white/10 bg-white/5 p-4"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/75">{item.category}</p>
              <p className="mt-2 text-lg font-semibold text-white">{item.name}</p>
              <p className="mt-1 text-sm text-white/50">${item.price} · {item.rating.toFixed(1)} rating</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
