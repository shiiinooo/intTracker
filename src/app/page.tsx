import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-gray-50 dark:bg-[#0a0b0e]">

      {/* ── Navbar ── */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6">
        <Image
          src="/logo.png"
          alt="intTracker"
          width={180}
          height={52}
          className="object-contain"
          priority
        />
        <ThemeToggle />
      </nav>

      {/* ── Hero text ── */}
      <div className="relative z-20 mx-auto mt-16 max-w-3xl px-6 text-center sm:mt-24">
        <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl">
          Track Your{" "}
          <span className="text-[#f87171]">Feeding</span>{" "}
          Friends
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-500 dark:text-gray-400 leading-relaxed">
          A real-time League of Legends ranked leaderboard for your Discord group.
          See who&apos;s climbing, who&apos;s tilted, and never let them forget it.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/leaderboard"
            className="inline-flex items-center gap-2 rounded-xl bg-gray-900 dark:bg-white px-8 py-3.5 text-sm font-bold text-white dark:text-gray-900 shadow-xl transition hover:bg-gray-700 dark:hover:bg-gray-100 active:scale-95"
          >
            View Leaderboard
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <a
            href="https://discord.gg/w8uX7YNgG"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-transparent px-8 py-3.5 text-sm font-bold text-gray-600 dark:text-gray-300 transition hover:border-gray-500 hover:text-gray-900 dark:hover:text-white active:scale-95"
          >
            <DiscordIcon />
            Join the Server
          </a>
        </div>
      </div>

      {/* ── Decorative full-width sparklines ── */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[55vh]">
        <svg
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Green gradient fill */}
            <linearGradient id="greenFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
            </linearGradient>
            {/* Red gradient fill */}
            <linearGradient id="redFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f87171" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#f87171" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Green line — climbing player */}
          <path
            d="M-20,380 C80,370 140,200 280,160 C380,130 420,220 520,180 C600,148 640,60 760,40 C860,22 900,100 1000,80 C1100,60 1160,20 1460,10"
            stroke="#4ade80"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M-20,380 C80,370 140,200 280,160 C380,130 420,220 520,180 C600,148 640,60 760,40 C860,22 900,100 1000,80 C1100,60 1160,20 1460,10 L1460,400 L-20,400 Z"
            fill="url(#greenFill)"
          />

          {/* Red line — int-er */}
          <path
            d="M-20,80 C80,90 160,240 300,280 C400,308 460,200 560,240 C660,275 700,360 820,370 C920,378 980,300 1080,320 C1180,340 1280,390 1460,395"
            stroke="#f87171"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M-20,80 C80,90 160,240 300,280 C400,308 460,200 560,240 C660,275 700,360 820,370 C920,378 980,300 1080,320 C1180,340 1280,390 1460,395 L1460,400 L-20,400 Z"
            fill="url(#redFill)"
          />
        </svg>
      </div>

      {/* ── Bottom strip ── */}
      <div className="relative z-20 mt-auto border-t border-gray-200 dark:border-white/5 px-8 py-4 text-center text-xs text-gray-400 dark:text-gray-700">
        Not affiliated with Riot Games · Data from Riot Games API
      </div>

    </main>
  );
}

function DiscordIcon() {
  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.056a19.9 19.9 0 005.993 3.03.077.077 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}
