# League of Legends Discord Leaderboard

A real-time ranked leaderboard for your private Discord group, powered by the Riot Games API and deployed on Vercel.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FYOUR_USERNAME%2FYOUR_REPO&env=RIOT_API_KEY&envDescription=Your%20Riot%20Games%20API%20key&envLink=https%3A%2F%2Fdeveloper.riotgames.com)

---

## Features

- Live rank, LP, win rate, and champion data from Riot Games API
- LP trend sparkline for the last 15 ranked games
- In-game indicator when a player is currently in a ranked match
- Auto-refreshes every 5 minutes
- Fully responsive — desktop table + mobile cards
- Zero database — players defined in a single config file
- Deploys to Vercel in one click

---

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO
cd YOUR_REPO
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your Riot API key:

```
RIOT_API_KEY=RGAPI-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

Get a key at [developer.riotgames.com](https://developer.riotgames.com). Development keys expire every 24 hours — apply for a Personal App key for permanent use.

### 3. Add your players

Edit `src/config/players.ts`:

```ts
export const PLAYERS = [
  { name: "YourName", tag: "EUW", region: "EUW1" },
  { name: "FriendName", tag: "EUW", region: "EUW1" },
];
```

| Field    | Description                                        | Example   |
|----------|----------------------------------------------------|-----------|
| `name`   | Riot ID game name (case-sensitive)                 | `NattyNatt` |
| `tag`    | Riot ID tagline **without** the `#`                | `EUW`     |
| `region` | Platform routing region                            | `EUW1`    |

**Region codes:** `EUW1`, `EUN1`, `NA1`, `KR`, `BR1`, `JP1`, `OC1`, `TR1`, `RU`

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploying to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Add environment variable `RIOT_API_KEY` in project settings
4. Click **Deploy**

The site auto-deploys on every push to `main`.

### Recommended settings

| Setting | Value |
|---|---|
| Framework | Next.js (auto-detected) |
| Node version | 20.x |
| Region | `cdg1` (Paris — closest to EUW) |

---

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `RIOT_API_KEY` | Yes | — | Riot Games API key |
| `REVALIDATE_SECONDS` | No | `300` | Cache TTL in seconds |
| `SITE_TITLE` | No | `Discord Leaderboard` | Page header title |
| `DISCORD_SERVER_NAME` | No | `My Discord Server` | Subtitle server name |

---

## Tech Stack

- **Next.js 14** (App Router) with TypeScript
- **Tailwind CSS** for styling
- **Recharts** for LP trend sparklines
- **Riot Games API** for live data
- **Vercel** for deployment and edge caching

---

## Riot API Key Notes

- **Development key**: expires every 24 hours. Fine for testing.
- **Production key**: apply at [developer.riotgames.com](https://developer.riotgames.com) under "Personal App". Typically approved quickly for non-commercial use.

> This app qualifies as a **Personal App** (private, non-commercial, friend group use).

---

*Not affiliated with Riot Games. League of Legends is a trademark of Riot Games, Inc.*
