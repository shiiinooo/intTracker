import { winRateBarColor, winRateColor, cn } from "@/lib/utils";

interface Props {
  wins: number;
  losses: number;
  winRate: number;
  showText?: boolean;
}

export default function WinRateBar({ wins, losses, winRate, showText = true }: Props) {
  const barColor = winRateBarColor(winRate);
  const textColor = winRateColor(winRate);

  return (
    <div className="flex flex-col gap-1 min-w-[80px]">
      {showText && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-700 dark:text-gray-300">
            <span className="text-green-500 dark:text-green-400">{wins}W</span>
            <span className="text-gray-400 dark:text-gray-500 mx-0.5">/</span>
            <span className="text-red-500 dark:text-red-400">{losses}L</span>
          </span>
          <span className={cn("font-semibold ml-2", textColor)}>{winRate}%</span>
        </div>
      )}
      <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <div className={cn("h-full rounded-full transition-all", barColor)} style={{ width: `${winRate}%` }} />
      </div>
    </div>
  );
}
