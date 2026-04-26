export function MovieCardSkeleton() {
  return (
    <div className="card animate-pulse">
      <div className="shimmer-bg aspect-[2/3] w-full" />
      <div className="p-4 space-y-3">
        <div className="shimmer-bg h-5 rounded w-3/4" />
        <div className="shimmer-bg h-4 rounded w-1/2" />
        <div className="shimmer-bg h-4 rounded w-2/3" />
        <div className="shimmer-bg h-10 rounded w-full mt-2" />
      </div>
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cinema-black">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-cinema-red/20 rounded-full" />
          <div className="absolute inset-0 border-4 border-transparent border-t-cinema-red rounded-full animate-spin" />
        </div>
        <p className="text-gray-400 text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  );
}

export function Spinner({ size = 'md' }) {
  const s = { sm: 'w-4 h-4 border-2', md: 'w-6 h-6 border-2', lg: 'w-10 h-10 border-4' }[size];
  return (
    <div className={`${s} border-white/20 border-t-white rounded-full animate-spin inline-block`} />
  );
}
