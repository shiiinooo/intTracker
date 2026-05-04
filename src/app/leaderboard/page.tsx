import Link from "next/link";
import LeaderboardTable from "@/components/LeaderboardTable";
import LeaderboardCard from "@/components/LeaderboardCard";
import TopPlayerBanner from "@/components/TopPlayerBanner";
import AutoRefresh from "@/components/AutoRefresh";
import LiveDot from "@/components/LiveDot";
import ThemeToggle from "@/components/ThemeToggle";
import { SITE_CONFIG } from "@/config/players";
import { getLeaderboard } from "@/lib/leaderboard";

export const revalidate = 300;

export default async function LeaderboardPage() {
  const data = await getLeaderboard();
  const updatedAt = new Date(data.updatedAt);

  const hasError = !!data.error && data.players.length === 0;
  const inGameCount = data.players.filter((p) => p.inGame).length;

  return (
    <>
      <AutoRefresh intervalMs={SITE_CONFIG.revalidateSeconds * 1000} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <header className="mb-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white hover:opacity-80 transition">
                intTracker
              </Link>
              {SITE_CONFIG.discordServerName && (
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {SITE_CONFIG.discordServerName} · League of Legends Ranked
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-500">
              {inGameCount > 0 && (
                <span className="rounded-full bg-green-100 dark:bg-green-900/40 border border-green-300 dark:border-green-700/40 px-2 py-0.5 text-green-600 dark:text-green-400 font-medium">
                  {inGameCount} in game
                </span>
              )}
              <div className="flex items-center gap-1.5">
                <LiveDot />
                <span>
                  Updated{" "}
                  {updatedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              <ThemeToggle />
            </div>
          </div>

          {/* Error banner */}
          {hasError && (
            <div className="mt-4 rounded-lg border border-red-200 dark:border-red-800/50 bg-red-50 dark:bg-red-950/30 px-4 py-3 text-sm text-red-600 dark:text-red-400">
              <strong>Unable to fetch live data.</strong>{" "}
              {data.error ??
                "No players found. Check your RIOT_API_KEY and players config."}
            </div>
          )}
        </header>

        {/* ── Top player celebration ── */}
        {data.players.length > 0 && (
          <TopPlayerBanner player={data.players[0]} />
        )}

        {/* ── Desktop table ── */}
        {data.players.length > 0 && (
          <div className="mt-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0f1014] overflow-hidden shadow-sm dark:shadow-none">
            <LeaderboardTable players={data.players} />
          </div>
        )}

        {/* ── Mobile cards ── */}
        {data.players.length > 0 && (
          <div className="mt-4 space-y-3 lg:hidden">
            {data.players.map((player) => (
              <LeaderboardCard
                key={`${player.gameName}-${player.tagLine}`}
                player={player}
              />
            ))}
          </div>
        )}

        {/* ── Empty state ── */}
        {data.players.length === 0 && !hasError && (
          <div className="mt-16 text-center text-gray-500 dark:text-gray-600">
            <p className="text-lg">No players configured.</p>
            <p className="mt-1 text-sm">
              Add players to{" "}
              <code className="rounded bg-gray-100 dark:bg-gray-800 px-1 text-gray-500 dark:text-gray-400">
                src/config/players.ts
              </code>
            </p>
          </div>
        )}

        {/* ── Footer ── */}
        <footer className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-6 text-center text-xs text-gray-400 dark:text-gray-700">
          Data provided by Riot Games API · Not affiliated with Riot Games ·
          Auto-refreshes every{" "}
          {Math.round(SITE_CONFIG.revalidateSeconds / 60)} minutes
        </footer>
      </main>
    </>
  );
}

