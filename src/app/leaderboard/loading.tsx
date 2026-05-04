export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-8 w-64 rounded-lg bg-gray-800 animate-pulse" />
        <div className="mt-2 h-4 w-40 rounded-lg bg-gray-800 animate-pulse" />
      </div>

      {/* Stats bar skeleton */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg border border-gray-800 bg-[#0f1014] px-4 py-3"
          >
            <div className="h-3 w-16 rounded bg-gray-800 animate-pulse" />
            <div className="mt-2 h-6 w-24 rounded bg-gray-800 animate-pulse" />
          </div>
        ))}
      </div>

      {/* Table skeleton (desktop) */}
      <div className="hidden lg:block rounded-xl border border-gray-800 bg-[#0f1014] overflow-hidden">
        <div className="border-b border-gray-800 h-10 px-4 flex items-center gap-4">
          {[10, 160, 60, 120, 90, 120, 100, 90].map((w, i) => (
            <div key={i} className="h-3 rounded bg-gray-800 animate-pulse" style={{ width: w }} />
          ))}
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="border-b border-gray-800/50 h-[60px] px-4 flex items-center gap-4"
          >
            <div className="h-4 w-6 rounded bg-gray-800 animate-pulse" />
            <div className="h-9 w-9 rounded-full bg-gray-800 animate-pulse" />
            <div className="h-4 w-32 rounded bg-gray-800 animate-pulse" />
            <div className="h-4 w-16 rounded bg-gray-800 animate-pulse ml-4" />
            <div className="h-6 w-28 rounded bg-gray-800 animate-pulse ml-4" />
            <div className="h-8 w-20 rounded bg-gray-800 animate-pulse ml-4" />
            <div className="h-4 w-28 rounded bg-gray-800 animate-pulse ml-4" />
            <div className="h-4 w-24 rounded bg-gray-800 animate-pulse ml-4" />
            <div className="h-7 w-24 rounded bg-gray-800 animate-pulse ml-4" />
          </div>
        ))}
      </div>

      {/* Card skeleton (mobile) */}
      <div className="space-y-3 lg:hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-gray-800 bg-[#16181d] p-4 space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gray-800 animate-pulse" />
              <div className="h-10 w-10 rounded-full bg-gray-800 animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-28 rounded bg-gray-800 animate-pulse" />
                <div className="h-3 w-16 rounded bg-gray-800 animate-pulse" />
              </div>
              <div className="h-8 w-24 rounded bg-gray-800 animate-pulse" />
            </div>
            <div className="h-3 w-full rounded-full bg-gray-800 animate-pulse" />
            <div className="flex items-center justify-between">
              <div className="h-8 w-20 rounded bg-gray-800 animate-pulse" />
              <div className="flex gap-1">
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="h-6 w-6 rounded bg-gray-800 animate-pulse" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
