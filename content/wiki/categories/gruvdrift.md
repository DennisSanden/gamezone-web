---
title: "Gruvdrift"
description: "Mineraler, malm, smelting och kolkraftverk som omvandlar kol till Coins."
category: "Produktionskategorier"
order: 1
updatedAt: "2026-12-10"
infoboxTitle: "Gruvdrift"
infobox:
  coinregel: "Endast vald kategori"
  automation: "Hoppers till kolkraftverk tillåtna"
  kolkraftverk: "Max 3 per settlement"
  maxKolkraft: "119 232 Coins/timme per ugn"
---

## Vad är Gruvdrift?

Gruvdrift passar settlements som vill utforska grottor, bryta malm och leta efter värdefulla mineraler. Exempel är coal, raw iron, raw copper, raw gold, redstone, lapis lazuli, emeralds och diamonds.

> [!IMPORTANT]
> Resurserna ger bara Coins om settlementet valde Gruvdrift när det skapades med `/settlement create <namn>`.


**Nytt:** Registrera upp till tre kolkraftverk med `/kolkraft` och omvandla kol till Coins. Läs [Kolkraftverk](#kolkraftverk) längre ned.

## Items som ingår

- Kolmalm
- Deepslate Kolmalm
- Järnmalm
- Deepslate Järnmalm
- Kopparmalm
- Deepslate Kopparmalm
- Guldmalm
- Deepslate Guldmalm
- Redstonemalm
- Deepslate Redstonemalm
- Lapis Lazuli-malm
- Deepslate Lapis Lazuli-malm
- Smaragdmalm
- Deepslate Smaragdmalm
- Diamantmalm
- Deepslate Diamantmalm
- Ancient Debris
- Järntacka, när den tas ut efter smelting
- Koppartacka, när den tas ut efter smelting
- Guldtacka, när den tas ut efter smelting

## Att tänka på

Gruvdrift kan ge värdefulla resurser men fynden beror på tur och områdets tillgångar. Automatiserad insamling ger inga vanliga produktions-Coins. Registrerade kolkraftverk är ett separat system där automatisk påfyllning är tillåten.

## Smelting ger också Coins

Gruvdrift får nu produktion för tackor som spelaren själv tar ut ur en furnace eller blast furnace. Det gäller:

- Iron Ingot
- Copper Ingot
- Gold Ingot

Belöningen räknas när en spelare **tar ut det färdigsmälta resultatet**. Automatiska uttag med hopper ger därför inte produktionscoins. Vanliga regler för produktionskategori, bonusar, tak och skatt gäller fortfarande.

> [!NOTE]
> Att crafta ingots från exempelvis nuggets eller storage blocks ger inte samma smelting-belöning. Funktionen är kopplad till faktisk furnace-extraction.

## Ytterligare registrerade resurser i Engine (23 november 2026)

Följande poster finns i GameZoneEngines produktionsregister men saknades i artikelns tidigare resurslista. Registrerade resurser är inte en garanti för att varje insamlingsmetod betalar ut mynt. Syntetiska händelser, recept och insamlingsregler styrs också av andra delar av Engine.

| Resurs | Engine-ID | Bas-XP |
| --- | --- | ---: |
| Nether Quartz Ore | `NETHER_QUARTZ_ORE` | 2 |
| Nether Gold Ore | `NETHER_GOLD_ORE` | 2 |
| Netherite Scrap | `NETHERITE_SCRAP` | 0 |

## Kolkraftverk

Ett kolkraftverk är en registrerad vanlig ugn som omvandlar kol och kolblock till Coins. Utbetalningen sker vid heltimmen och går direkt till settlementets stadskassa.

### Registrera ett kraftverk

1. Placera en vanlig **Furnace** inom ditt gruvdriftssettlement. Blast furnaces och smokers kan inte registreras.
2. Kontrollera att ugnen är släckt och att inmatnings- och resultatplatserna är tomma.
3. Titta på ugnen och skriv `/kolkraft`. Registrering kräver behörig settlementledning och aktiv stadskassa.
4. Lägg kol eller kolblock i ugnens **bränsleplats**. Anslut vid behov en hopper från sidan för automatisk påfyllning.

Högst tre kolkraftverk kan registreras per settlement. En registrerad ugn används endast för kolkraft och kan inte användas till vanlig smelting.

### Bränsle och ersättning

| Bränsle | Coins per item | Coins per stack (64) |
|---|---:|---:|
| Kol | 207 | 13 248 |
| Kolblock | 1 863 | 119 232 |
| Träkol | Ej godkänt | 0 |

Kolblock är värda exakt nio gånger så mycket som vanligt kol. Kraftverket förbrukar upp till 64 bränsleföremål och ger högst 119 232 Coins per timme. Föremål med särskild itemmetadata är inte godkända.

### Räkneexempel

| Bränsle i varje ugn | En ugn/timme | Tre ugnar/timme |
|---|---:|---:|
| 16 kol | 3 312 | 9 936 |
| 64 kol | 13 248 | 39 744 |
| 16 kolblock | 29 808 | 89 424 |
| 32 kolblock | 59 616 | 178 848 |
| 64 kolblock | 119 232 | 357 696 |

Tre fulla ugnar med kolblock kan alltså ge **357 696 Coins per timme** och förbrukar 192 kolblock, motsvarande 1 728 kol. För fyra sådana utbetalningar krävs 768 kolblock och ersättningen blir 1 430 784 Coins.

### Automatisera kraftverket

En hopper från sidan kan mata in kol eller kolblock i bränsleplatsen. Påfyllning ovanifrån är blockerad eftersom den skulle använda ugnens vanliga smältplats. Bränslet ligger kvar i ugnen tills Engine bearbetar timproduktionen. Att koppla på ett större bränslelager ökar inte timtaket.

> [!IMPORTANT]
> Minst en behörig medlem måste vara online vid heltimmen och när anläggningen bearbetas. Ugnen måste finnas i en laddad chunk. Ingen ersättning eller bränsleförbrukning sker för en anläggning som hoppas över.

### Kommandon

| Kommando | Funktion |
|---|---|
| `/kolkraft` | Registrera ugnen du tittar på |
| `/kolkraft remove` | Avregistrera ugnen du tittar på |
| `/kolkraft list` | Öppna produktionsöversikten |
| `/kolkraft info` | Öppna produktionsöversikten |
| `/kolkraft stats` | Öppna produktionsöversikten |
| `/kolkraft locate` | Öppna produktionsöversikten med koordinater |
| `/produktion` | Öppna samma översikt direkt |

Avregistrera ugnen om ni vill återgå till vanlig smelting. Läs [Industriproduktion](/wiki/categories/industriproduktion) för gemensamma regler och timtak.
