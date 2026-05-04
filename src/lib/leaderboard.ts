import {
  getPuuid,
  getSummoner,
  getLeagueEntries,
  getSoloEntry,
  getMatchIds,
  getMatch,
  getTopChampions,
  getActiveGame,
  getChampionNameMap,
} from "@/lib/riot";
import {
  calcWinRate,
  calcProgress,
  sortByRank,
  pLimit,
} from "@/lib/utils";
import { PLAYERS } from "@/config/players";
import type { LeaderboardPlayer, Tier, Division, Champion } from "@/types/riot";

/**
 * Deterministic per-game LP variation seeded by the player's PUUID + game index.
 * Produces a consistent value in [-spread, +spread] that never changes between
 * page refreshes, so the graph doesn't jump on every reload.
 */
function seededVariation(puuid: string, gameIndex: number, spread: number): number {
  let h = 0;
  const s = puuid.slice(0, 12) + gameIndex;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(31, h) + s.charCodeAt(i) | 0;
  }
  return (Math.abs(h) % (spread * 2 + 1)) - spread;
}

/**
 * Estimate realistic base LP gain/loss from win rate and tier.
 *
 * Players above their MMR gain more LP per win; below it they gain less.
 * Win rate is our best proxy for MMR offset without a dedicated tracking service.
 */
function estimateLpPerGame(winRate: number, tier: string): { gain: number; loss: number } {
  const isMasterPlus = ["MASTER", "GRANDMASTER", "CHALLENGER"].includes(tier);

  // Master+ LP swings are larger and more variable
  if (isMasterPlus) {
    if (winRate >= 60) return { gain: 30, loss: 18 };
    if (winRate >= 55) return { gain: 25, loss: 20 };
    return { gain: 20, loss: 22 };
  }

  // Standard tiers: gain/loss inversely correlated with rank vs MMR
  if (winRate >= 63) return { gain: 26, loss: 14 };
  if (winRate >= 58) return { gain: 24, loss: 15 };
  if (winRate >= 53) return { gain: 22, loss: 17 };
  if (winRate >= 50) return { gain: 20, loss: 18 };
  if (winRate >= 47) return { gain: 18, loss: 20 };
  if (winRate >= 44) return { gain: 16, loss: 22 };
  return { gain: 14, loss: 24 };
}

/**
 * Build an LP-level timeline (oldest → newest, last value = currentLp).
 * Working backwards from currentLp using the win/loss sequence.
 * Each entry is an absolute LP value, not a delta.
 */
function buildLpHistory(
  outcomes: boolean[], // newest-first (Riot API order)
  winRate: number,
  tier: string,
  puuid: string,
  currentLp: number,
): { lpHistory: number[]; lpGainAvg: number; lpLossAvg: number } {
  const { gain: baseGain, loss: baseLoss } = estimateLpPerGame(winRate, tier);

  // Per-game LP magnitudes with seeded variation
  const magnitudes = outcomes.map((won, i) => {
    const v = seededVariation(puuid, i, 4);
    return won ? Math.max(8, baseGain + v) : Math.max(8, baseLoss - v);
  });

  const n = outcomes.length;
  const lpLevels: number[] = new Array(n);
  lpLevels[n - 1] = currentLp; // rightmost point = current LP

  // Reconstruct each preceding LP level going left (older games)
  for (let j = 0; j < n - 1; j++) {
    const delta = outcomes[j] ? magnitudes[j] : -magnitudes[j];
    lpLevels[n - 2 - j] = lpLevels[n - 1 - j] - delta;
  }

  const gainMags = outcomes
    .map((won, i) => (won ? magnitudes[i] : null))
    .filter((v): v is number => v !== null);
  const lossMags = outcomes
    .map((won, i) => (!won ? magnitudes[i] : null))
    .filter((v): v is number => v !== null);

  const lpGainAvg = gainMags.length
    ? Math.round(gainMags.reduce((s, v) => s + v, 0) / gainMags.length)
    : baseGain;
  const lpLossAvg = lossMags.length
    ? -Math.round(lossMags.reduce((s, v) => s + v, 0) / lossMags.length)
    : -baseLoss;

  return { lpHistory: lpLevels, lpGainAvg, lpLossAvg };
}

async function fetchPlayerData(
  config: (typeof PLAYERS)[number]
): Promise<LeaderboardPlayer> {
  const { name, tag, region } = config;

  const account = await getPuuid(name, tag, region);
  if (!account) return makeErrorPlayer(name, tag, region);

  const summoner = await getSummoner(account.puuid, region);
  if (!summoner) return makeErrorPlayer(name, tag, region);

  const entries = await getLeagueEntries(account.puuid, region);
  const solo = getSoloEntry(entries);

  const tier = (solo?.tier ?? "UNRANKED") as Tier;
  const division = (solo?.rank ?? "N/A") as Division;
  const leaguePoints = solo?.leaguePoints ?? 0;
  const wins = solo?.wins ?? 0;
  const losses = solo?.losses ?? 0;
  const winRate = calcWinRate(wins, losses);

  const matchIds = await getMatchIds(account.puuid, region, 10);
  const matchTasks = matchIds.map((id) => () => getMatch(id, region));
  const matches = await pLimit(matchTasks, 5);

  const outcomes: boolean[] = matches
    .filter((m) => m !== null)
    .map((m) => m!.info.participants.find((p) => p.puuid === account.puuid)?.win ?? false);

  const { lpHistory, lpGainAvg, lpLossAvg } = buildLpHistory(
    outcomes.slice(0, 10),
    winRate,
    tier,
    account.puuid,
    leaguePoints,
  );

  const champNameMap = await getChampionNameMap();
  const masteries = await getTopChampions(account.puuid, region, 3);

  const champStats: Record<number, { w: number; l: number }> = {};
  matches.filter((m) => m !== null).forEach((m) => {
    const p = m!.info.participants.find((par) => par.puuid === account.puuid);
    if (!p) return;
    if (!champStats[p.championId]) champStats[p.championId] = { w: 0, l: 0 };
    if (p.win) champStats[p.championId].w++;
    else champStats[p.championId].l++;
  });

  const topChampions: Champion[] = masteries.map((m) => ({
    championId: m.championId,
    championName: champNameMap[String(m.championId)] ?? `Champion${m.championId}`,
    mastery: m.championPoints,
    recentWins: champStats[m.championId]?.w ?? 0,
    recentLosses: champStats[m.championId]?.l ?? 0,
  }));

  let inGame = false;
  try {
    const game = await getActiveGame(account.puuid, region);
    inGame = game !== null;
  } catch {
    // Non-critical
  }

  return {
    rank: 0,
    puuid: account.puuid,
    summonerId: summoner.id,
    gameName: account.gameName,
    tagLine: account.tagLine,
    region,
    profileIconId: summoner.profileIconId,
    tier,
    division,
    leaguePoints,
    wins,
    losses,
    winRate,
    lpHistory,
    lpGainAvg,
    lpLossAvg,
    topChampions,
    inGame,
    progress: calcProgress(tier, leaguePoints),
  };
}

function makeErrorPlayer(name: string, tag: string, region = ""): LeaderboardPlayer {
  return {
    rank: 0,
    puuid: "",
    summonerId: "",
    gameName: name,
    tagLine: tag,
    region,
    profileIconId: 29,
    tier: "UNRANKED",
    division: "N/A",
    leaguePoints: 0,
    wins: 0,
    losses: 0,
    winRate: 0,
    lpHistory: [],
    lpGainAvg: 0,
    lpLossAvg: 0,
    topChampions: [],
    inGame: false,
    progress: 0,
    error: true,
  };
}

export interface LeaderboardResult {
  players: LeaderboardPlayer[];
  updatedAt: string;
  error?: string;
}

export async function getLeaderboard(): Promise<LeaderboardResult> {
  try {
    const tasks = PLAYERS.map((p) => () => fetchPlayerData(p));
    const raw = await pLimit(tasks, 3);
    const sorted = sortByRank(raw).map((player, i) => ({ ...player, rank: i + 1 }));
    return { players: sorted, updatedAt: new Date().toISOString() };
  } catch (err) {
    return {
      players: [],
      updatedAt: new Date().toISOString(),
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
