"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-2xl items-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-[2rem] p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Something went wrong</p>
        <h2 className="mt-4 text-3xl font-black tracking-tight text-white">We hit a rendering issue.</h2>
        <p className="mt-4 text-sm leading-7 text-white/65">Use the retry button to refresh the page shell and recover the storefront state.</p>
        <div className="mt-6 flex gap-3">
          <Button variant="primary" onClick={reset}>
            Retry
          </Button>
        </div>
      </div>
    </div>
  );
}
