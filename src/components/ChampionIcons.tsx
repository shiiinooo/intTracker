import Image from "next/image";
import { championIconUrl } from "@/lib/utils";
import type { Champion } from "@/types/riot";

interface Props {
  champions: Champion[];
  size?: number;
}

export default function ChampionIcons({ champions, size = 28 }: Props) {
  if (!champions || champions.length === 0) {
    return <span className="text-xs text-gray-600">—</span>;
  }

  return (
    <div className="flex items-center gap-1">
      {champions.map((champ) => (
        <div
          key={champ.championId}
          className="relative group shrink-0 rounded overflow-hidden border border-gray-700"
          style={{ width: size, height: size }}
          title={`${champ.championName} (${(champ.mastery / 1000).toFixed(0)}k mastery)`}
        >
          <Image
            src={championIconUrl(champ.championName)}
            alt={champ.championName}
            fill
            className="object-cover"
            unoptimized
          />
          {/* Tooltip on hover */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block z-10 pointer-events-none">
            <div className="rounded bg-gray-900 border border-gray-700 px-2 py-1 text-xs whitespace-nowrap shadow-xl">
              <p className="font-medium text-white">{champ.championName}</p>
              <p className="text-gray-400">
                {(champ.mastery / 1000).toFixed(0)}k mastery
              </p>
              {(champ.recentWins > 0 || champ.recentLosses > 0) && (
                <p className="text-gray-400">
                  <span className="text-green-400">{champ.recentWins}W</span>
                  {" / "}
                  <span className="text-red-400">{champ.recentLosses}L</span>
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
