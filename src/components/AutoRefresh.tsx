"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface Props {
  intervalMs?: number;
}

/** Silently refreshes server component data on a timer. */
export default function AutoRefresh({ intervalMs = 300_000 }: Props) {
  const router = useRouter();

  useEffect(() => {
    const id = setInterval(() => {
      router.refresh();
    }, intervalMs);

    return () => clearInterval(id);
  }, [router, intervalMs]);

  return null;
}
