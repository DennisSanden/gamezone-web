import { cache } from "react";
import { getEngineApiUrl } from "@/lib/engine-api-url";

type MaterialRow = { material: string; amount: number; kind: string; variant: string | null; distinctVariants: number };
export type EngineUpgrade = { currentLevel: number; nextLevel: number; coins: number; materials: MaterialRow[] };

export const getEngineUpgradeRequirements = cache(async (): Promise<Map<number, EngineUpgrade> | null> => {
    const base = getEngineApiUrl();
    if (!base) return null;
    try {
        const response = await fetch(`${base}/api/v1/settlements/upgrade-requirements`, {
            next: { revalidate: 60 }, signal: AbortSignal.timeout(3000),
        });
        if (!response.ok) return null;
        const data = await response.json();
        if (data.status !== "success" || !Array.isArray(data.result) || data.result.length !== 49) return null;
        const result = new Map<number, EngineUpgrade>();
        for (const row of data.result) {
            if (!Number.isInteger(row.currentLevel) || row.currentLevel < 1 || row.currentLevel > 49 || row.nextLevel !== row.currentLevel + 1 || !Number.isSafeInteger(row.coins) || row.coins < 0 || !Array.isArray(row.materials) || !row.materials.length || !row.materials.every((m: MaterialRow) => typeof m.material === "string" && /^[A-Z0-9_]+$/.test(m.material) && Number.isSafeInteger(m.amount) && m.amount > 0 && typeof m.kind === "string")) return null;
            result.set(row.currentLevel, row);
        }
        return result.size === 49 ? result : null;
    } catch { return null; }
});
