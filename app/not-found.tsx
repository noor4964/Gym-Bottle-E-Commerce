import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-3xl items-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-[2rem] p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">404</p>
        <h1 className="mt-4 text-4xl font-black tracking-tight text-white">This page does not exist.</h1>
        <p className="mt-4 text-sm leading-7 text-white/65">Return to the storefront to continue browsing premium hydration gear.</p>
        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 text-sm font-medium text-black shadow-[0_12px_40px_rgba(0,191,255,0.25)]"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
