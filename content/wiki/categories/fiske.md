---
title: "Fiske"
description: "Fiske, vattenbonusar, dubbla fångster och bonusfångster upp till 100 000 Coins."
category: "Produktionskategorier"
order: 6
updatedAt: "2026-12-10"
infoboxTitle: "Fiske"
infobox:
  coinregel: "Endast vald kategori"
  automation: "Ger inga Coins"
  vattenbonus: "+25% hastighet och +25% andetag"
  bonuschans: "10,45 % per giltig fångst"
  maxBonus: "100 000 Coins per fångst"
---

## Vad är Fiske?

Fiske handlar om att fånga fisk och andra godkända resurser genom fiske. Exempel är cod, salmon, tropical fish och pufferfish.

> [!IMPORTANT]
> Fiskeresurserna ger bara Coins om settlementet valde Fiske när det skapades med `/settlement create <namn>`.


**Nytt:** Giltiga fiskefångster kan ge upp till 100 000 Coins extra till stadskassan. Läs [Bonusfångster](#bonusfangster-fishing-jackpots) längre ned.

## Bonus i vatten

Alla spelare som tillhör ett settlement med kategorin **Fiske** får **+25% rörelsehastighet i vatten** och **+25% längre andetag under vatten**.

Bonusarna gäller för settlementets medlemmar överallt och kräver inte att spelaren befinner sig inom settlementets territorium.

> [!TIP]
> Fiske-settlements är därför extra effektiva vid undervattensarbete, utforskning och fiskeområden ute till havs.


## Items som ingår

- Cod
- Salmon
- Tropical Fish
- Pufferfish
- Name Tag
- Nautilus Shell
- Saddle
- Fishing Rod
- Bow
- Enchanted Book
- Bowl
- Leather Boots
- Fishing Rod (Broken)
- Tripwire Hook
- String
- Water Bottle
- Bone
- Rotten Flesh
- Ink Sac

## Att tänka på

Fiske är en förnybar aktivitet som kan utföras på många platser. Automatiserade fiskesystem ger inga Coins.

## Ytterligare registrerade resurser i Engine (23 november 2026)

Följande poster finns i GameZoneEngines produktionsregister men saknades i artikelns tidigare resurslista. Registrerade resurser är inte en garanti för att varje insamlingsmetod betalar ut mynt. Syntetiska händelser, recept och insamlingsregler styrs också av andra delar av Engine.

| Resurs | Engine-ID | Bas-XP |
| --- | --- | ---: |
| Cod school | `FISH_MOB_COD` | 4 |
| Salmon school | `FISH_MOB_SALMON` | 5 |
| Tropical fish school | `FISH_MOB_TROPICAL` | 8 |
| Pufferfish school | `FISH_MOB_PUFFER` | 10 |
| Guardian | `GUARDIAN_KILL` | 1 |
| Elder Guardian | `ELDER_GUARDIAN_KILL` | 1 |

## Bonusfångster (Fishing Jackpots)

Varje giltig, manuell fiskefångst för en medlem i ett fiskesettlement kan ge en extra Coin-belöning. Bonusen går **direkt till settlementets stadskassa** och ligger utöver den vanliga produktionsersättningen.

| Bonus | Chans per giltig fångst | Coins |
|---|---:|---:|
| Good Catch | 8 % | 2 500 |
| Great Catch | 2 % | 10 000 |
| Treasure Catch | 0,4 % | 25 000 |
| Legendary Catch | 0,05 % | 100 000 |
| Ingen bonus | 89,55 % | 0 |

Högst en bonus kan utlösas per fångst. Totalt är chansen 10,45 %. Det statistiska genomsnittet är **550 Coins per giltig fångst**. Vid 120 giltiga fångster motsvarar det 66 000 extra Coins, men den faktiska ersättningen varierar.

Du får en title och ljudeffekt vid bonusfångst. Treasure Catch och Legendary Catch annonseras även för hela servern.

### Fiskeskydd och AFK

Fiskets befintliga skydd minskar fångst och produktion om du fiskar länge i samma område. När skyddet börjar reducera produktionen är bonusfångster helt avstängda, även om vanlig produktion fortfarande kan ge en viss ersättning.

| Sammanhängande fiskesession | Normal fångst-/produktionsnivå | Bonusfångster |
|---|---:|---|
| Under 15 minuter | 100 % | Ja, vid giltig fångst |
| 15 till under 20 minuter | 75 % | Nej |
| 20 till under 25 minuter | 50 % | Nej |
| 25 till under 30 minuter | 25 % | Nej |
| Från 30 minuter | 0 % | Nej |

Byt fiskeområde när du får varningen om att fisken börjar ta slut. En snabb ut- och inloggning nollställer inte skyddet.

### Övriga regler

- Fångsten måste vara giltig för vanlig produktion, och produktionsersättningen får inte vara helt blockerad.
- Fiske-settlements får dubbla fysiska föremål vid godkända fiskefångster, men bara ett bonusförsök per fångst.
- Ingen bonus från automatiserat fiske eller avbrutna fångster.
- En aktiv stadskassa krävs. Bonusbeloppen använder inga vanliga produktionsmultiplikatorer.
- Bonusfångster omfattas inte av industrins timtak på 1 000 000 Coins.

Öppna `/produktion` för att se bonusnivåerna samt dagens och den totala bonusinkomsten. Läs [Industriproduktion](/wiki/categories/industriproduktion) för en samlad översikt.
