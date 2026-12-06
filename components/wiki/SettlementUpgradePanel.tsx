import { getSettlementLevelBonus } from "./settlement-bonuses";
import Link from "next/link";

import {
    getSettlementUpgrade,
    type SettlementUpgradeKey,
} from "./settlement-upgrades";

import styles from "./SettlementUpgradePanel.module.css";
import { getEngineUpgradeRequirements } from "@/lib/wiki/engine-upgrade-requirements";

type SettlementUpgradePanelProps = {
    upgradeKey: SettlementUpgradeKey;
};

export default async function SettlementUpgradePanel({
    upgradeKey,
}: SettlementUpgradePanelProps) {
    const upgrade = getSettlementUpgrade(upgradeKey);

    if (!upgrade) {
        return null;
    }

    const engine = (await getEngineUpgradeRequirements())?.get(upgrade.currentLevel.level);
    const fallback = upgrade.upgradeCost.materials;
    const materials = engine ? engine.materials.map((row, i) => {
        const id = row.material.toLowerCase().replaceAll("_", "-");
        const old = fallback.find(item => item.id.replace(/-\d+$/, "") === id);
        const name = row.material.toLowerCase().split("_").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
        return { id: `${id}-${i}`, name: row.kind === "EGG" ? "Egg (alla färger)" : row.kind === "EXACT" ? name : `${name}${row.variant ? ` (${row.variant})` : ""}${row.distinctVariants > 1 ? `, ${row.distinctVariants} olika varianter` : ""}`, amount: row.amount, icon: old?.icon ?? "◆", texture: old?.texture };
    }) : fallback;
    const coins = engine ? `${engine.coins.toLocaleString("sv-SE")} Coins` : upgrade.upgradeCost.coins;
    const hasMaterials = materials.length > 0;
    const unlockedBonus = getSettlementLevelBonus(upgrade.nextLevel.level);

    return (
        <section
            className={styles.panel}
            aria-label={`Krav för uppgradering från ${upgrade.currentLevel.name} till ${upgrade.nextLevel.name}`}
        >
            <header className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>Upplåsningskrav</span>

                    <div className={styles.levelPath}>
                        <span className={styles.currentLevel}>
                            {upgrade.currentLevel.name}
                        </span>

                        <span className={styles.arrow} aria-hidden="true">
                            →
                        </span>

                        <Link
                            className={styles.nextLevel}
                            href={upgrade.nextLevel.href}
                        >
                            {upgrade.nextLevel.name}
                        </Link>
                    </div>
                </div>

                <span className={styles.levelBadge}>
                    Nivå {upgrade.nextLevel.level}
                </span>
            </header>

            <div className={styles.content}>
                <section className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h3>Krav för att låsa upp {upgrade.nextLevel.name}</h3>
                    </div>

                    <div className={styles.upgradeCost}>
                        <div className={styles.coinCost}>
                            <span className={styles.costType}>Coins</span>
                            <strong>{coins}</strong>
                        </div>

                        {hasMaterials && (
                            <div className={styles.materialCost}>
                                <div className={styles.materialHeader}>
                                    <span>Items, {materials.length} olika krav</span>
                                    <small>{engine ? "Krav från Engine" : "Reservlista, Engine kunde inte nås"}</small>
                                </div>

                                <div className={styles.materialGrid}>
                                    {materials.map((material) => (
                                        <div
                                            className={styles.materialItem}
                                            key={material.id}
                                        >
                                            <div className={styles.materialIdentity}>
                                                {material.texture ? (
                                                    <span
                                                        className={styles.materialEmoji}
                                                        aria-hidden="true"
                                                    >
                                                        <img
                                                            className={styles.materialBlockIcon}
                                                            src={material.texture}
                                                            alt=""
                                                        />
                                                    </span>
                                                ) : (
                                                    <span
                                                        className={styles.materialEmoji}
                                                        aria-hidden="true"
                                                    >
                                                        {material.icon}
                                                    </span>
                                                )}

                                                <span className={styles.materialName}>
                                                    {material.name}
                                                </span>
                                            </div>

                                            <strong className={styles.materialAmount}>
                                                ×{material.amount}
                                            </strong>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {unlockedBonus && (
                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h3>{unlockedBonus.milestone ? "Stor milstolpe" : "Ny nivåbonus"}, nivå {upgrade.nextLevel.level}</h3>
                        </div>
                        <p>{unlockedBonus.description}</p>
                    </section>
                )}
            </div>
        </section>
    );
}
