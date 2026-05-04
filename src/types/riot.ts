// ─── Tier / Division Enums ────────────────────────────────────────────────────

export type Tier =
  | "IRON"
  | "BRONZE"
  | "SILVER"
  | "GOLD"
  | "PLATINUM"
  | "EMERALD"
  | "DIAMOND"
  | "MASTER"
  | "GRANDMASTER"
  | "CHALLENGER"
  | "UNRANKED";

export type Division = "I" | "II" | "III" | "IV" | "N/A";

// ─── Player Config (static, edit src/config/players.ts) ───────────────────────

export interface PlayerConfig {
  name: string;   // Riot ID game name  e.g. "NattyNatt"
  tag: string;    // Riot ID tagline (without #)  e.g. "EUW"
  region: string; // Platform routing region  e.g. "EUW1"
}

// ─── Enriched Leaderboard Entry ───────────────────────────────────────────────

export interface Champion {
  championId: number;
  championName: string;
  mastery: number;
  recentWins: number;
  recentLosses: number;
}

export interface LeaderboardPlayer {
  rank: number;
  puuid: string;
  summonerId: string;
  gameName: string;
  tagLine: string;
  region: string;        // platform region e.g. "EUW1"
  profileIconId: number;
  tier: Tier;
  division: Division;
  leaguePoints: number;
  wins: number;
  losses: number;
  winRate: number;       // 0–100
  lpHistory: number[];   // LP delta per recent game e.g. [+21, -18, +19]
  lpGainAvg: number;     // avg LP gained on a win
  lpLossAvg: number;     // avg LP lost on a defeat
  topChampions: Champion[];
  inGame: boolean;
  progress: number;      // 0–100 (LP/100 for non-master; pure LP for master+)
  error?: boolean;       // true when data could not be fetched
}

// ─── Raw Riot API Response Shapes ─────────────────────────────────────────────

export interface RiotAccount {
  puuid: string;
  gameName: string;
  tagLine: string;
}

export interface RiotSummoner {
  id: string;           // summonerId
  accountId: string;
  puuid: string;
  profileIconId: number;
  revisionDate: number;
  summonerLevel: number;
}

export interface RiotLeagueEntry {
  leagueId: string;
  summonerId: string;
  queueType: string;    // "RANKED_SOLO_5x5"
  tier: string;
  rank: string;         // "I" | "II" | "III" | "IV"
  leaguePoints: number;
  wins: number;
  losses: number;
  hotStreak: boolean;
  veteran: boolean;
  freshBlood: boolean;
  inactive: boolean;
}

export interface RiotMatchParticipant {
  puuid: string;
  summonerName: string;
  championName: string;
  championId: number;
  win: boolean;
  kills: number;
  deaths: number;
  assists: number;
  totalMinionsKilled: number;
  neutralMinionsKilled: number;
  gameEndedInEarlySurrender: boolean;
}

export interface RiotMatch {
  metadata: {
    matchId: string;
    participants: string[];
  };
  info: {
    gameCreation: number;
    gameDuration: number;
    gameMode: string;
    queueId: number;    // 420 = Ranked Solo
    participants: RiotMatchParticipant[];
  };
}

export interface RiotChampionMastery {
  puuid: string;
  championId: number;
  championLevel: number;
  championPoints: number;
  lastPlayTime: number;
}

// ─── Active Game ──────────────────────────────────────────────────────────────

export interface RiotCurrentGameParticipant {
  summonerId: string;
  puuid: string;
  championId: number;
}

export interface RiotCurrentGame {
  gameId: number;
  gameMode: string;
  gameStartTime: number;
  participants: RiotCurrentGameParticipant[];
}
