import type { PlayerConfig } from "@/types/riot";

/**
 * Edit this list to add or remove players from the leaderboard.
 * - name: Riot ID game name (case-sensitive)
 * - tag: Riot ID tagline WITHOUT the # (e.g. "EUW" for "NattyNatt#EUW")
 * - region: Platform routing region ("EUW1", "NA1", "KR", "EUW1", etc.)
 */
export const PLAYERS: PlayerConfig[] = [
  { name: "shiinoo", tag: "EUW", region: "EUW1" },
  { name: "TheXblackghost", tag: "EUW", region: "EUW1" },
  { name: "6MOSAL9", tag: "EUW", region: "EUW1" },
  { name: "brahimthebot", tag: "225", region: "EUW1" },
  { name: "Υ  Α  Σ  U  Ο", tag: "1877", region: "EUW1" },
  { name: "VieGoNext", tag: "GOat", region: "EUW1" },
  { name: "Musashi", tag: "9393", region: "EUW1" },
  { name: "1OneShot23", tag: "0000", region: "EUW1" },
  // Add more players here ↓
];

/** Site configuration */
export const SITE_CONFIG = {
  title: process.env.SITE_TITLE ?? "Discord Leaderboard",
  discordServerName: process.env.DISCORD_SERVER_NAME ?? "My Discord Server",
  revalidateSeconds: Number(process.env.REVALIDATE_SECONDS ?? 300),
};
