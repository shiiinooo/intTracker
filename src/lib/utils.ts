import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { LeaderboardPlayer, Tier, Division } from "@/types/riot";

// ─── Tailwind class merge helper ──────────────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Tier sorting ─────────────────────────────────────────────────────────────

const TIER_ORDER: Record<Tier, number> = {
  CHALLENGER: 10,
  GRANDMASTER: 9,
  MASTER: 8,
  DIAMOND: 7,
  EMERALD: 6,
  PLATINUM: 5,
  GOLD: 4,
  SILVER: 3,
  BRONZE: 2,
  IRON: 1,
  UNRANKED: 0,
};

const DIVISION_ORDER: Record<Division, number> = {
  "N/A": 4,
  I: 4,
  II: 3,
  III: 2,
  IV: 1,
};

export function tierToNumber(tier: Tier): number {
  return TIER_ORDER[tier] ?? 0;
}

export function divisionToNumber(division: Division): number {
  return DIVISION_ORDER[division] ?? 0;
}

/**
 * Sort LeaderboardPlayer[] by Tier → Division → LP descending.
 * Unranked players are placed at the bottom.
 */
export function sortByRank(players: LeaderboardPlayer[]): LeaderboardPlayer[] {
  return [...players].sort((a, b) => {
    const tierDiff = tierToNumber(b.tier) - tierToNumber(a.tier);
    if (tierDiff !== 0) return tierDiff;
    const divDiff = divisionToNumber(b.division) - divisionToNumber(a.division);
    if (divDiff !== 0) return divDiff;
    return b.leaguePoints - a.leaguePoints;
  });
}

// ─── Win rate ─────────────────────────────────────────────────────────────────

export function calcWinRate(wins: number, losses: number): number {
  const total = wins + losses;
  if (total === 0) return 0;
  return Math.round((wins / total) * 100);
}

// ─── LP averages from win/loss sequences ─────────────────────────────────────

/**
 * Given an array of LP deltas (positive = win, negative = loss),
 * returns average LP gained on wins and average LP lost on losses.
 */
export function calcLpAverages(lpHistory: number[]): {
  lpGainAvg: number;
  lpLossAvg: number;
} {
  const wins = lpHistory.filter((lp) => lp > 0);
  const losses = lpHistory.filter((lp) => lp < 0);

  const lpGainAvg =
    wins.length > 0
      ? Math.round(wins.reduce((s, v) => s + v, 0) / wins.length)
      : 0;

  const lpLossAvg =
    losses.length > 0
      ? Math.round(losses.reduce((s, v) => s + v, 0) / losses.length)
      : 0;

  return { lpGainAvg, lpLossAvg };
}

// ─── LP progress bar ──────────────────────────────────────────────────────────

/**
 * Convert tier/LP to a 0–100 progress value.
 * Master+ tiers use raw LP (capped at some visual max).
 */
export function calcProgress(tier: Tier, lp: number): number {
  if (["MASTER", "GRANDMASTER", "CHALLENGER"].includes(tier)) {
    return Math.min(100, Math.round((lp / 1000) * 100));
  }
  return Math.min(100, lp);
}

// ─── Win rate colour ──────────────────────────────────────────────────────────

export function winRateColor(winRate: number): string {
  if (winRate >= 55) return "text-green-400";
  if (winRate >= 45) return "text-yellow-400";
  return "text-red-400";
}

export function winRateBarColor(winRate: number): string {
  if (winRate >= 55) return "bg-green-500";
  if (winRate >= 45) return "bg-yellow-500";
  return "bg-red-500";
}

// ─── Tier display helpers ─────────────────────────────────────────────────────

export function tierLabel(tier: Tier, division: Division): string {
  if (["MASTER", "GRANDMASTER", "CHALLENGER"].includes(tier)) {
    return tier.charAt(0) + tier.slice(1).toLowerCase();
  }
  if (tier === "UNRANKED") return "Unranked";
  return `${tier.charAt(0)}${tier.slice(1).toLowerCase()} ${division}`;
}

export function tierColor(tier: Tier): string {
  const colors: Partial<Record<Tier, string>> = {
    CHALLENGER: "text-yellow-300",
    GRANDMASTER: "text-red-400",
    MASTER: "text-purple-400",
    DIAMOND: "text-blue-400",
    EMERALD: "text-emerald-400",
    PLATINUM: "text-cyan-400",
    GOLD: "text-yellow-500",
    SILVER: "text-gray-300",
    BRONZE: "text-amber-700",
    IRON: "text-gray-500",
    UNRANKED: "text-gray-600",
  };
  return colors[tier] ?? "text-gray-400";
}

// ─── Region display ───────────────────────────────────────────────────────────

/** Shorten platform region to a readable badge label. e.g. "EUW1" → "EUW" */
export function regionLabel(region: string): string {
  return region
    .toUpperCase()
    .replace(/1$/, "")   // EUW1 → EUW, NA1 → NA, KR1 → KR
    .replace(/(\d+)$/, "") // strip any trailing digits
    || region.toUpperCase();
}

// ─── Data Dragon ──────────────────────────────────────────────────────────────

const DD_VERSION = "14.24.1";
const DD_BASE = `https://ddragon.leagueoflegends.com/cdn/${DD_VERSION}`;

export function profileIconUrl(iconId: number): string {
  return `${DD_BASE}/img/profileicon/${iconId}.png`;
}

export function championIconUrl(championName: string): string {
  return `${DD_BASE}/img/champion/${championName}.png`;
}

export function tierEmblemUrl(tier: Tier): string {
  if (tier === "UNRANKED") return "/emblems/unranked.png";
  return `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/images/ranked-emblem/emblem-${tier.toLowerCase()}.png`;
}

// ─── Concurrency limiter ──────────────────────────────────────────────────────

/**
 * Run an array of async tasks with a maximum concurrency.
 */
export async function pLimit<T>(
  tasks: (() => Promise<T>)[],
  concurrency: number
): Promise<T[]> {
  const results: T[] = [];
  let index = 0;

  async function worker() {
    while (index < tasks.length) {
      const current = index++;
      results[current] = await tasks[current]();
      // Small delay to stay within Riot dev key limits (100 req / 2 min)
      if (index < tasks.length) await new Promise((r) => setTimeout(r, 150));
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}

// ─── Relative time ────────────────────────────────────────────────────────────

export function relativeTime(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}
