import Image from "next/image";
import { profileIconUrl, tierColor } from "@/lib/utils";
import type { LeaderboardPlayer } from "@/types/riot";

interface Props { player: LeaderboardPlayer }

export default function TopPlayerBanner({ player }: Props) {
  const isMasterPlus = ["MASTER", "GRANDMASTER", "CHALLENGER"].includes(player.tier);
  const tierName = isMasterPlus
    ? player.tier.charAt(0) + player.tier.slice(1).toLowerCase()
    : `${player.tier.charAt(0)}${player.tier.slice(1).toLowerCase()} ${player.division}`;

  const glowColor =
    player.tier === "CHALLENGER"  ? "rgba(200,155,60,0.25)"
    : player.tier === "GRANDMASTER" ? "rgba(218,79,79,0.2)"
    : player.tier === "MASTER"      ? "rgba(156,110,220,0.2)"
    : player.tier === "DIAMOND"     ? "rgba(80,130,220,0.18)"
    : "rgba(100,180,120,0.15)";

  const progressPct = isMasterPlus
    ? Math.min(100, Math.round((player.leaguePoints / 1500) * 100))
    : Math.min(100, player.leaguePoints);

  return (
    <div
      className="relative mb-6 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0f1014] shadow-sm dark:shadow-none"
      style={{ boxShadow: `0 0 60px 0 ${glowColor}, inset 0 0 60px 0 ${glowColor}` }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{ background: `radial-gradient(ellipse 60% 80% at 20% 50%, ${glowColor} 0%, transparent 70%)` }}
      />

      <div className="relative flex flex-col gap-6 px-6 py-6 sm:flex-row sm:items-center">
        {/* Crown + avatar */}
        <div className="flex shrink-0 flex-col items-center gap-1">
          <span className="text-2xl leading-none">👑</span>
          <div className="relative">
            <Image
              src={profileIconUrl(player.profileIconId)}
              alt={player.gameName}
              width={80} height={80}
              className="rounded-full border-2 border-yellow-500/60 shadow-lg"
              unoptimized
            />
            {player.inGame && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-green-500 border border-white dark:border-gray-900 px-2 text-[10px] font-bold leading-5 text-white">
                IN GAME
              </span>
            )}
          </div>
        </div>

        {/* Name + rank info */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-widest text-yellow-500/80 mb-1">
            #1 · Server Leader
          </p>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white leading-none tracking-tight truncate">
            {player.gameName}
            <span className="ml-1.5 text-base font-normal text-gray-400 dark:text-gray-500">
              #{player.tagLine}
            </span>
          </h2>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <div>
              <p className="text-[11px] uppercase tracking-wide text-gray-400 dark:text-gray-600 mb-0.5">Rank</p>
              <p className={`text-lg font-bold leading-none ${tierColor(player.tier)}`}>
                {tierName}
                <span className="ml-1.5 text-sm font-normal text-gray-400 dark:text-gray-400">
                  {player.leaguePoints} LP
                </span>
              </p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wide text-gray-400 dark:text-gray-600 mb-0.5">Win Rate</p>
              <p className={`text-lg font-bold leading-none ${
                player.winRate >= 55 ? "text-green-500 dark:text-green-400"
                : player.winRate >= 45 ? "text-yellow-500 dark:text-yellow-400"
                : "text-red-500 dark:text-red-400"
              }`}>
                {player.winRate}%
              </p>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-wide text-gray-400 dark:text-gray-600 mb-0.5">Record</p>
              <p className="text-lg font-bold leading-none">
                <span className="text-green-500 dark:text-green-400">{player.wins}W</span>
                <span className="text-gray-300 dark:text-gray-600 mx-1">/</span>
                <span className="text-red-500 dark:text-red-400">{player.losses}L</span>
              </p>
            </div>
          </div>

          {!isMasterPlus && (
            <div className="mt-3 max-w-xs">
              <div className="h-1 w-full rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-yellow-500/70 transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="mt-0.5 text-[10px] text-gray-400 dark:text-gray-600">
                {player.leaguePoints} / 100 LP
              </p>
            </div>
          )}
        </div>

        {/* Champion icons */}
        {player.topChampions.length > 0 && (
          <div className="hidden sm:flex shrink-0 flex-col items-center gap-2">
            <p className="text-[11px] uppercase tracking-wide text-gray-400 dark:text-gray-600">Top Champs</p>
            <div className="flex gap-2">
              {player.topChampions.slice(0, 3).map((champ) => (
                <div
                  key={champ.championId}
                  className="relative rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700"
                  style={{ width: 44, height: 44 }}
                  title={champ.championName}
                >
                  <Image
                    src={`https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/${champ.championName}.png`}
                    alt={champ.championName}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
