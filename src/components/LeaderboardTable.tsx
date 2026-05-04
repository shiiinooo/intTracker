import Image from "next/image";
import TierBadge from "./TierBadge";
import TrendSparkline from "./TrendSparkline";
import WinRateBar from "./WinRateBar";
import ChampionIcons from "./ChampionIcons";
import { profileIconUrl, regionLabel, cn } from "@/lib/utils";
import type { LeaderboardPlayer } from "@/types/riot";

const RANK_STYLES: Record<number, string> = {
  1: "text-yellow-400 font-bold",
  2: "text-gray-400 dark:text-gray-300 font-semibold",
  3: "text-amber-600 font-semibold",
};

interface Props { players: LeaderboardPlayer[] }

export default function LeaderboardTable({ players }: Props) {
  return (
    <div className="hidden lg:block w-full overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-800 text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            <th className="py-3 px-4 text-left w-10">#</th>
            <th className="py-3 px-4 text-left">Player</th>
            <th className="py-3 px-4 text-left w-16">Server</th>
            <th className="py-3 px-4 text-left w-52">Rank</th>
            <th className="py-3 px-4 text-left w-28">Trend</th>
            <th className="py-3 px-4 text-left w-40">W / L · Progress</th>
            <th className="py-3 px-4 text-left w-28">LP Gains</th>
            <th className="py-3 px-4 text-left w-28">Top Champs</th>
          </tr>
        </thead>
        <tbody>
          {players.map((player) => (
            <TableRow key={`${player.gameName}-${player.tagLine}`} player={player} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TableRow({ player }: { player: LeaderboardPlayer }) {
  const rankStyle = RANK_STYLES[player.rank] ?? "text-gray-400 dark:text-gray-500";

  return (
    <tr className={cn(
      "border-b border-gray-100 dark:border-gray-800/50 transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.02]",
      player.error && "opacity-60"
    )}>
      <td className="py-3 px-4">
        <span className={cn("text-base", rankStyle)}>{player.rank}</span>
      </td>

      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <Image
              src={profileIconUrl(player.profileIconId)}
              alt={player.gameName}
              width={36} height={36}
              className="rounded-full border border-gray-200 dark:border-gray-700"
              unoptimized
            />
            {player.inGame && (
              <span className="absolute -bottom-1 -right-1 rounded-full bg-green-500 border border-white dark:border-gray-900 px-1 text-[9px] font-bold leading-4 text-white whitespace-nowrap">
                IG
              </span>
            )}
            {player.error && (
              <span className="absolute -bottom-1 -right-1 rounded-full bg-red-500 border border-white dark:border-gray-900 px-1 text-[9px] font-bold leading-4 text-white">
                !
              </span>
            )}
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-medium text-gray-900 dark:text-gray-100">{player.gameName}</span>
            <span className="text-xs text-gray-400 dark:text-gray-500">#{player.tagLine}</span>
          </div>
        </div>
      </td>

      <td className="py-3 px-4">
        <span className="rounded bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
          {regionLabel(player.region)}
        </span>
      </td>

      <td className="py-3 px-4">
        <TierBadge tier={player.tier} division={player.division} lp={player.leaguePoints} size="md" showLP />
      </td>

      <td className="py-3 px-4">
        <TrendSparkline data={player.lpHistory} width={130} height={44} />
      </td>

      <td className="py-3 px-4">
        <WinRateBar wins={player.wins} losses={player.losses} winRate={player.winRate} />
      </td>

      <td className="py-3 px-4">
        <div className="flex flex-col text-xs gap-0.5">
          <span className="text-green-500 dark:text-green-400">+{player.lpGainAvg} on win</span>
          <span className="text-red-500 dark:text-red-400">{player.lpLossAvg} on loss</span>
        </div>
      </td>

      <td className="py-3 px-4">
        <ChampionIcons champions={player.topChampions} size={28} />
      </td>
    </tr>
  );
}
