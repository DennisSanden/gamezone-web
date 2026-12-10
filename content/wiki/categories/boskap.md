---
title: "Boskap"
description: "Djurhållning, avel, djurgränser och djurhållningsbidrag på 1 500 Coins per godkänd matning."
category: "Produktionskategorier"
order: 3
updatedAt: "2026-12-10"
infoboxTitle: "Boskap"
infobox:
  coinregel: "Endast vald kategori"
  automation: "Manuell utfodring för bidrag"
  djurdrops: "+100% vid spelardöd"
  hastbonus: "+7,5% på hästar"
  uppvaxt: "4× snabbare"
  breeding: "Ger produktionsbelöning"
  boskapsbidrag: "1 500 Coins per matning"
  maxBidrag: "720 000 Coins/timme"
---

## Vad är Boskap?

Boskap handlar om att föda upp och ta hand om djur. Exempel på resurser är beef, leather, porkchop, chicken, egg, wool och mutton. Får, kor, grisar, hönor, kaniner och getter är därför viktiga delar av kategorin.

> [!IMPORTANT]
> Resurser från djur ger bara Coins om settlementet valde Boskap när det skapades med `/settlement create <namn>`. Automatiserad insamling ger inga Coins.

Varje godkänd matning av vuxna djur ger 1 500 Coins till stadskassan vid nästa heltimme. Läs [Djurhållningsbidrag](#djurhallningsbidrag) längre ned.

## Breeding och uppväxt

Djur som föds genom breeding växer upp **4× snabbare än normalt**. En unge som normalt behöver omkring 20 minuter blir därför vuxen efter ungefär **5 minuter**.

Breeding ger en rörlig produktionsbelöning. Produktionsbonusar och serverns överproduktionsskydd räknas därefter ovanpå grundvärdet.

> [!IMPORTANT]
> Boskapens Coin-värden är sänkta med **15 %** jämfört med tidigare balans. Den snabbare uppväxten gör att djur kan omsättas betydligt snabbare, medan den lägre Coin-nivån håller produktionen balanserad.

## Dubbel drop från djur

Spelare som tillhör ett settlement med kategorin **Boskap** får **+100% drops** när de själva dödar ett boskapsdjur. Det innebär att de vanliga drops som Minecraft räknar fram dubblas.

Bonusen gäller **kyckling, ko, mooshroom, gris, får och kanin**. Den appliceras efter vanliga dropberäkningar, vilket betyder att även resultatet från exempelvis Looting dubblas.

> [!IMPORTANT]
> Djuret måste dödas av spelaren själv. Djur som dör av exempelvis lava, fallskada, entity cramming eller automatiska slaktmaskiner får ingen dubbel drop. XP dubblas inte.

> [!TIP]
> Boskap är begränsat av hur många djur som får finnas i hela settlementet. Den dubbla droppen gör därför varje djur mer värdefullt utan att gården behöver innehålla fler levande entiteter.


## Bonus på hästar

Alla spelare som tillhör ett settlement med kategorin **Boskap** får **+7,5% hastighet när de rider häst**.

Bonusen ökar hästens egen rörelsehastighet med 7,5%, vilket betyder att hästar fortfarande behåller sina individuella skillnader. En snabb häst blir alltså fortfarande snabbare än en långsam häst.

Bonusen gäller överallt och kräver inte att spelaren rider inom settlementets territorium.


## Items som ingår

- Beef
- Cooked Beef
- Leather
- Milk Bucket
- Porkchop
- Cooked Porkchop
- Chicken
- Cooked Chicken
- Feather
- Egg
- White Wool
- Any Dyed Wool
- Mutton
- Cooked Mutton
- Rabbit
- Cooked Rabbit
- Rabbit Hide
- Rabbit Foot
- Honey Bottle
- Honeycomb

## Max antal djur

För att skydda serverns prestanda finns ett tak för hur många djur och vissa andra entiteter som får finnas samtidigt. **Inom ett settlement gäller gränsen för hela settlementet**, inte per chunk. I wilderness används samma gräns per chunk.

| Typ | Grundgräns | Boskapssettlement |
|---|---:|---:|
| Chicken | 40 | 80 |
| Cow / Mooshroom (delad gräns) | 40 | 80 |
| Sheep | 40 | 80 |
| Pig | 40 | 80 |
| Villager | 10 | 80 |
| Horse | 10 | 80 |
| Donkey | 10 | 80 |
| Mule | 10 | 80 |
| Llama | 10 | 80 |
| Camel | 10 | 80 |
| Bee | 40 | 80 |
| Rabbit | 40 | 80 |
| Goat | 40 | 80 |

Tabellen visar Engines standardinställningar för entitetsgränser. Boskapsbidraget har ett eget tak på 80 godkända matningar per bidragsberättigad djurgrupp och timme, oberoende av hur många djur som finns.

> [!TIP]
> Gränserna för breeding och äggkläckning räknas settlementbrett inom claimat territorium. RoseStackers logiska stackstorlek räknas också in.

## Getter

Att döda getter kan ge produktionsbelöning för spelare i Boskap.

## Djurhållningsbidrag

Att ta hand om levande boskap ger **1 500 Coins per godkänd matning av ett vuxet djur**. Bidraget betalas direkt till settlementets stadskassa vid nästa heltimme, inte till ditt personliga konto.

### Så utfodrar du

1. Du behöver tillhöra ett boskapssettlement med aktiv stadskassa och vara i Survival.
2. Håll rätt foder i handen.
3. **Högerklicka som vanligt** på ett vuxet djur inom ditt settlements territorium. Matningen måste lyckas och följer Minecrafts vanliga avelsregler.
4. När djuret kan matas igen kan nästa lyckade matning ge ett nytt bidrag.
5. Öppna `/produktion` för att se antalet godkända matningar och beräknat bidrag.

Ingen särskild matningsfunktion eller tangentkombination behövs. Minecrafts och RoseStackers normala väntetider gäller. Vid stackade djur räknas verifierad foderförbrukning, och flera medlemmar kan hjälpas åt att mata samma stack.

### Godkända djur och foder

| Djurgrupp | Godkänt foder | Max matningar/timme | Max Coins/timme |
|---|---|---:|---:|
| Kor och Mooshrooms tillsammans | Vete | 80 | 120 000 |
| Får | Vete | 80 | 120 000 |
| Getter | Vete | 80 | 120 000 |
| Grisar | Morötter, potatis, rödbetor | 80 | 120 000 |
| Höns | Vete-, rödbets-, melon-, pumpa- och torchflowerfrön samt pitcher pod | 80 | 120 000 |
| Kaniner | Morötter, gyllene morötter, maskrosor | 80 | 120 000 |
| **Totalt** | | **480** | **720 000** |

Hästar, bin och övriga djur ingår inte i djurhållningsbidraget.

### Räkneexempel

| Godkända matningar per timme | Coins/timme | 4 utbetalningar | 8 utbetalningar | 24 utbetalningar |
|---:|---:|---:|---:|---:|
| 1 | 1 500 | 6 000 | 12 000 | 36 000 |
| 40 | 60 000 | 240 000 | 480 000 | 1 440 000 |
| 80 | 120 000 | 480 000 | 960 000 | 2 880 000 |
| 240 | 360 000 | 1 440 000 | 2 880 000 | 8 640 000 |
| 480 | 720 000 | 2 880 000 | 5 760 000 | 17 280 000 |

Exemplen förutsätter motsvarande antal godkända matningar inför varje utbetalning och att alla villkor är uppfyllda. Samma djur kan bidra flera gånger när det kan matas igen. Max 80 matningar per djurgrupp och 480 totalt per settlement och timme. Till exempel kan 20 kor som matas fyra gånger vardera ge 120 000 Coins, om alla matningar lyckas.

### Regler för utbetalning

- Djuren ska vara vuxna, vid liv och inom rätt settlement när bidraget beräknas.
- Den som matade djuren måste vara online och fortfarande tillhöra boskapssettlementet vid utbetalningen.
- Samma djur kan bidra igen efter en lyckad ny matning enligt spelets normala regler. Misslyckade matningsförsök och upprepade klick utan foderförbrukning ger inget bidrag. Stackade djur räknas utifrån verifierad matning. Varje spelares bidrag registreras separat.
- Inget bidrag för oladdade djur, och ingen retroaktiv ersättning efter en omstart. Utfodringsregistreringar sparas inte mellan serveromstarter.
- Vid positiv utbetalning visas en samlad actionbar. Ett chattmeddelande bekräftar insättningen när den har bokförts i stadskassan. Ingen särskild bidragsnotis visas vid varje utfodring.

> [!TIP]
> Djurhållningsbidraget är ett komplement till vanlig boskapsproduktion. Det ger inga extra Engine-XP eller GameZone-nycklar och använder fasta belopp utan vanliga produktionsmultiplikatorer.

Läs [Industriproduktion](/wiki/categories/industriproduktion) för gemensamma regler och timtak.
