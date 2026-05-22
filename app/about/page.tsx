import { Badge, Separator } from "@/components/ui";

const values = [
  "Luxury without clutter",
  "Athletic function first",
  "Minimal, premium, futuristic",
  "Built for repeat use",
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <Badge className="border-cyan-400/20 bg-cyan-400/10 text-cyan-200">About</Badge>
      <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-tight text-white sm:text-6xl">
        We design hydration gear that feels like performance equipment and luxury object design at the same time.
      </h1>
      <p className="mt-6 max-w-3xl text-base leading-8 text-white/65">
        ApexHydrate is a frontend concept store for premium gym water bottles. The experience is crafted to feel cinematic, highly editable, and ready to convert from the first scroll.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {values.map((value) => (
          <div key={value} className="glass-panel rounded-[1.5rem] p-5 text-sm font-medium text-white/80">
            {value}
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="glass-panel rounded-[2rem] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Mission</p>
          <p className="mt-4 text-lg leading-8 text-white/75">
            Make hydration feel premium enough to match the rest of a serious athlete&apos;s kit.
          </p>
        </div>
        <div className="glass-panel rounded-[2rem] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Approach</p>
          <p className="mt-4 text-lg leading-8 text-white/75">
            Dark surfaces, electric blue accents, bold type, and high-contrast photography framing create a premium conversion path.
          </p>
        </div>
      </div>

      <Separator className="my-10" />

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Premium visual direction", value: "Apple meets Nike" },
          { label: "Athletic utility", value: "Built for training" },
          { label: "Frontend stack", value: "Next.js, Tailwind, Motion" },
        ].map((item) => (
          <div key={item.label} className="glass-panel rounded-[1.5rem] p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-white/40">{item.label}</p>
            <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
