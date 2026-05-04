import type {
  RiotAccount,
  RiotSummoner,
  RiotLeagueEntry,
  RiotMatch,
  RiotChampionMastery,
  RiotCurrentGame,
} from "@/types/riot";

// ─── Region routing helpers ───────────────────────────────────────────────────

/** Platform region to cluster region mapping for match/account APIs */
const PLATFORM_TO_CLUSTER: Record<string, string> = {
  EUW1: "europe",
  EUN1: "europe",
  TR1: "europe",
  RU: "europe",
  NA1: "americas",
  BR1: "americas",
  LA1: "americas",
  LA2: "americas",
  KR: "asia",
  JP1: "asia",
  OC1: "sea",
  SG2: "sea",
  TW2: "sea",
  VN2: "sea",
};

function clusterFor(region: string): string {
  return PLATFORM_TO_CLUSTER[region.toUpperCase()] ?? "europe";
}

function platformBase(region: string): string {
  return `https://${region.toLowerCase()}.api.riotgames.com`;
}

function clusterBase(region: string): string {
  return `https://${clusterFor(region)}.api.riotgames.com`;
}

// ─── Base fetch wrapper ───────────────────────────────────────────────────────

async function riotFetch<T>(
  url: string,
  revalidate: number
): Promise<T | null> {
  const apiKey = process.env.RIOT_API_KEY;
  if (!apiKey) throw new Error("RIOT_API_KEY environment variable is not set");

  const res = await fetch(url, {
    headers: { "X-Riot-Token": apiKey },
    next: { revalidate },
  });

  if (res.status === 404) return null;

  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(`Riot API ${res.status}: ${text} — ${url}`);
  }

  return res.json() as Promise<T>;
}

// ─── Account / Summoner ───────────────────────────────────────────────────────

/** Resolve PUUID + game name/tag from Riot ID */
export async function getPuuid(
  name: string,
  tag: string,
  region: string
): Promise<RiotAccount | null> {
  const url = `${clusterBase(region)}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`;
  return riotFetch<RiotAccount>(url, 300);
}

/** Get summoner profile (summonerId, profileIconId, level) from PUUID */
export async function getSummoner(
  puuid: string,
  region: string
): Promise<RiotSummoner | null> {
  const url = `${platformBase(region)}/lol/summoner/v4/summoners/by-puuid/${puuid}`;
  return riotFetch<RiotSummoner>(url, 300);
}

// ─── Ranked Data ──────────────────────────────────────────────────────────────

/** Get all ranked queue entries for a player by PUUID */
export async function getLeagueEntries(
  puuid: string,
  region: string
): Promise<RiotLeagueEntry[]> {
  const url = `${platformBase(region)}/lol/league/v4/entries/by-puuid/${puuid}`;
  return (await riotFetch<RiotLeagueEntry[]>(url, 300)) ?? [];
}

/** Extract the RANKED_SOLO_5x5 entry, or null if unranked */
export function getSoloEntry(
  entries: RiotLeagueEntry[]
): RiotLeagueEntry | null {
  return entries.find((e) => e.queueType === "RANKED_SOLO_5x5") ?? null;
}

// ─── Match History ────────────────────────────────────────────────────────────

/**
 * Get recent ranked match IDs for a PUUID.
 * queueId 420 = Ranked Solo/Duo
 */
export async function getMatchIds(
  puuid: string,
  region: string,
  count = 15
): Promise<string[]> {
  const url = `${clusterBase(region)}/lol/match/v5/matches/by-puuid/${puuid}/ids?queue=420&count=${count}`;
  return (await riotFetch<string[]>(url, 600)) ?? [];
}

/** Get full match details */
export async function getMatch(
  matchId: string,
  region: string
): Promise<RiotMatch | null> {
  const url = `${clusterBase(region)}/lol/match/v5/matches/${matchId}`;
  return riotFetch<RiotMatch>(url, 600);
}

// ─── Champion Mastery ─────────────────────────────────────────────────────────

/** Get top N champion masteries for a PUUID */
export async function getTopChampions(
  puuid: string,
  region: string,
  count = 3
): Promise<RiotChampionMastery[]> {
  const url = `${platformBase(region)}/lol/champion-mastery/v4/champion-masteries/by-puuid/${puuid}/top?count=${count}`;
  return (await riotFetch<RiotChampionMastery[]>(url, 300)) ?? [];
}

// ─── Active Game (Spectator) ──────────────────────────────────────────────────

/**
 * Check if a summoner is currently in a ranked game.
 * Returns null if not in game (404 response).
 * Note: revalidate=0 for near-real-time in-game status.
 */
export async function getActiveGame(
  puuid: string,
  region: string
): Promise<RiotCurrentGame | null> {
  const url = `${platformBase(region)}/lol/spectator/v5/active-games/by-summoner/${puuid}`;
  return riotFetch<RiotCurrentGame>(url, 60);
}

// ─── Champion name lookup (Data Dragon) ───────────────────────────────────────

let championDataCache: Record<string, string> | null = null;

export async function getChampionNameMap(): Promise<Record<string, string>> {
  if (championDataCache) return championDataCache;

  const versionsRes = await fetch(
    "https://ddragon.leagueoflegends.com/api/versions.json",
    { next: { revalidate: 3600 } }
  );
  const versions: string[] = await versionsRes.json();
  const latest = versions[0];

  const dataRes = await fetch(
    `https://ddragon.leagueoflegends.com/cdn/${latest}/data/en_US/champion.json`,
    { next: { revalidate: 3600 } }
  );
  const data = await dataRes.json();

  // Build a map of championId (number) → name string
  const map: Record<string, string> = {};
  for (const champ of Object.values(data.data) as Array<{
    key: string;
    name: string;
    id: string;
  }>) {
    map[champ.key] = champ.id; // champ.id is the key used for Data Dragon images
  }

  championDataCache = map;
  return map;
}
