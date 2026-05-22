export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-7xl items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="glass-panel w-full max-w-xl rounded-[2rem] p-8">
        <div className="h-4 w-24 animate-pulse rounded-full bg-white/10" />
        <div className="mt-6 h-10 w-3/4 animate-pulse rounded-2xl bg-white/10" />
        <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-white/10" />
        <div className="mt-3 h-4 w-5/6 animate-pulse rounded-full bg-white/10" />
      </div>
    </div>
  );
}
