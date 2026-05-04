import Image from "next/image";
import TierBadge from "./TierBadge";
import WinRateBar from "./WinRateBar";
import ChampionIcons from "./ChampionIcons";
import TrendSparkline from "./TrendSparkline";
import { profileIconUrl, cn } from "@/lib/utils";
import type { LeaderboardPlayer } from "@/types/riot";

const RANK_STYLES: Record<number, string> = {
  1: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  2: "bg-gray-400/10 text-gray-300 border-gray-500/30",
  3: "bg-amber-700/20 text-amber-600 border-amber-700/30",
};

interface Props { player: LeaderboardPlayer }

export default function LeaderboardCard({ player }: Props) {
  const rankStyle =
    RANK_STYLES[player.rank] ??
    "bg-gray-100 dark:bg-gray-800/60 text-gray-500 border-gray-200 dark:border-gray-700/30";

  return (
    <div className={cn(
      "rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#16181d] p-4 space-y-3 transition-colors hover:border-gray-300 dark:hover:border-gray-700 shadow-sm dark:shadow-none",
      player.error && "opacity-60"
    )}>
      <div className="flex items-center gap-3">
        <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold", rankStyle)}>
          {player.rank}
        </span>

        <div className="relative shrink-0">
          <Image
            src={profileIconUrl(player.profileIconId)}
            alt={player.gameName}
            width={40} height={40}
            className="rounded-full border border-gray-200 dark:border-gray-700"
            unoptimized
          />
          {player.inGame && (
            <span className="absolute -bottom-1 -right-1 rounded-full bg-green-500 border border-white dark:border-gray-900 px-1 text-[9px] font-bold leading-4 text-white">
              IG
            </span>
          )}
          {player.error && (
            <span className="absolute -bottom-1 -right-1 rounded-full bg-red-500 border border-white dark:border-gray-900 px-1 text-[9px] font-bold leading-4 text-white">
              !
            </span>
          )}
        </div>

        <div className="flex flex-col leading-tight min-w-0">
          <span className="font-semibold text-gray-900 dark:text-gray-100 truncate">{player.gameName}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">#{player.tagLine}</span>
        </div>

        <div className="ml-auto">
          <TierBadge tier={player.tier} division={player.division} lp={player.leaguePoints} size="sm" showLP />
        </div>
      </div>

      <WinRateBar wins={player.wins} losses={player.losses} winRate={player.winRate} />

      <div className="flex items-center justify-between">
        <TrendSparkline data={player.lpHistory} width={90} height={32} />
        <ChampionIcons champions={player.topChampions} size={24} />
      </div>

      <div className="flex gap-4 text-xs">
        <span className="text-green-500 dark:text-green-400">+{player.lpGainAvg} on win</span>
        <span className="text-red-500 dark:text-red-400">{player.lpLossAvg} on loss</span>
      </div>
    </div>
  );
}
