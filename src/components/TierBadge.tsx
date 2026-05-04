"use client";

import { useState } from "react";
import { tierColor } from "@/lib/utils";
import type { Tier, Division } from "@/types/riot";
import { cn } from "@/lib/utils";

interface Props {
  tier: Tier;
  division: Division;
  lp: number;
  size?: "sm" | "md" | "lg";
  showLP?: boolean;
}

const sizes = { sm: 32, md: 48, lg: 72 };

const TIER_BG: Partial<Record<Tier, string>> = {
  CHALLENGER:  "bg-yellow-400/20 text-yellow-300 border-yellow-500/40",
  GRANDMASTER: "bg-red-500/20   text-red-400   border-red-500/40",
  MASTER:      "bg-purple-500/20 text-purple-400 border-purple-500/40",
  DIAMOND:     "bg-blue-500/20  text-blue-400   border-blue-500/40",
  EMERALD:     "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
  PLATINUM:    "bg-cyan-500/20  text-cyan-400   border-cyan-500/40",
  GOLD:        "bg-yellow-600/20 text-yellow-500 border-yellow-600/40",
  SILVER:      "bg-gray-400/20  text-gray-300   border-gray-500/40",
  BRONZE:      "bg-amber-700/20 text-amber-600  border-amber-700/40",
  IRON:        "bg-gray-600/20  text-gray-500   border-gray-600/40",
};

// OPGG has tight-cropped, clearly visible rank medal images
function emblemUrl(tier: Tier): string {
  return `https://opgg-static.akamaized.net/images/medals_new/${tier.toLowerCase()}.png`;
}

export default function TierBadge({
  tier,
  division,
  lp,
  size = "md",
  showLP = true,
}: Props) {
  const [imgFailed, setImgFailed] = useState(false);
  const px = sizes[size];

  const isMasterPlus = ["MASTER", "GRANDMASTER", "CHALLENGER"].includes(tier);
  const isUnranked = tier === "UNRANKED";

  const tierText = isUnranked
    ? "Unranked"
    : isMasterPlus
    ? tier.charAt(0) + tier.slice(1).toLowerCase()
    : `${tier.charAt(0)}${tier.slice(1).toLowerCase()} ${division}`;

  return (
    <div className="flex items-center gap-2.5">
      {!isUnranked && (
        <div className="shrink-0" style={{ width: px, height: px }}>
          {!imgFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={emblemUrl(tier)}
              alt={tier}
              width={px}
              height={px}
              style={{ width: px, height: px, objectFit: "contain" }}
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div
              className={cn(
                "flex items-center justify-center rounded border text-xs font-bold w-full h-full",
                TIER_BG[tier] ?? "bg-gray-700 text-gray-300 border-gray-600"
              )}
            >
              {tier.charAt(0)}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col leading-none">
        <span className={cn("font-semibold text-sm", tierColor(tier))}>
          {tierText}
        </span>
        {showLP && !isUnranked && (
          <span className="text-xs text-gray-400 mt-0.5">{lp} LP</span>
        )}
      </div>
    </div>
  );
}
