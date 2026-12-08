---
title: "Titlar och ledarskap"
description: "Settlementets fem roller, rollbehörigheter, ledarskapsbonusar och produktionstitlar."
category: "Settlements"
order: 3
updatedAt: "2026-12-08"
infoboxTitle: "Titlar"
relatedArticles:
  - category: "settlements"
    article: "government"
    title: "Government"
    description: "Diktatur, demokrati och hur en ny King utses."
  - category: "settlements"
    article: "policies"
    title: "Policies"
    description: "Settlementets valbara bonusar och specialiseringar."
infobox:
  roller: "King, Lord, Knight, Citizen, Peasant"
  ledning: "1 King och 2 Lords, upp till 4 från nivå 12"
  högstaTitelbonus: "+50 %"
  betalning: "Stadskassan"
---

## Settlementets roller

Varje settlement har fem roller, ordnade från högsta till lägsta rang.

| Roll | Funktion | Ledarskapsbonus |
| --- | --- | --- |
| King | Settlementets högsta ledare, full behörighet | Ja |
| Lord | Ledning under King | Ja |
| Knight | Förtroenderoll med valbara behörigheter | Nej |
| Citizen | Invånarroll med valbara behörigheter | Nej |
| Peasant | Grundroll för nya invånare | Nej |

Grundaren blir automatiskt King. Nya invånare börjar som Peasant. Befintliga Members har migrerats till Citizen.

Ett settlement har normalt **1 King och maximalt 2 Lords samtidigt**. Från **settlementnivå 12** höjs gränsen till **4 Lords**. Knight, Citizen och Peasant har ingen särskild rollgräns. Rådhus ger i stället en extra policyplats.

## Rollbehörigheter

King öppnar `/settlement permissions`, väljer Lord, Knight, Citizen eller Peasant i menyn och aktiverar eller avaktiverar önskade behörigheter. Varje settlement har sin egen konfiguration med 24 valbara rättigheter, exempelvis medlemsadministration, produktionstitlar, plots, stadskassa, skatt, byggnader, policies, allianser och rikskontrakt.

King har alltid full behörighet. Knight, Citizen och Peasant börjar utan delegerade administrativa rättigheter. Lord behåller tidigare individuella undantag för varje behörighet tills King ändrar motsvarande rollinställning, som därefter gäller hela rollen.

## Ändra en spelares roll

| Kommando | Funktion |
| --- | --- |
| `/settlement promote <spelare>` | Höj rollen ett steg |
| `/settlement demote <spelare>` | Sänk rollen ett steg |
| `/settlement setrole <spelare> <roll>` | Välj Lord, Knight, Citizen eller Peasant |
| `/settlement lord <spelare>` | Utse en Lord, enligt rollgränsen |
| `/settlement permissions` | Öppna rollbehörigheterna som King |

Den som har rätt att ändra roller får bara ändra underordnade medlemmar i samma settlement till en rang under sin egen. King kan inte tilldelas med dessa kommandon. Se [Government](/wiki/settlements/government) för överföring av kronan.

> [!IMPORTANT]
> King och Lords får en produktionsbonus som baseras på settlementets nivå. Bonusen gäller bara produktion som redan är berättigad till Coins, alltså resurser inom settlementets valda kategori.

## Bonus för King och Lords

King och Lords får **+1 % produktionsbonus per settlementnivå**. Bonusen växer alltså tillsammans med settlementet och når maximalt **+50 % på settlementnivå 50**.

| Settlementnivå | Produktionsbonus |
|---:|---:|
| 1 | +1 % |
| 10 | +10 % |
| 15 | +15 % |
| 25 | +25 % |
| 30 | +30 % |
| 40 | +40 % |
| 50 | +50 % |

## Produktionstitlar för invånare

Produktionstitlar är ett separat system från settlementets fem roller. Med rätt behörighet kan man belöna aktiva invånare genom att ge dem högre produktionstitlar. Knight, Citizen och Peasant får ingen ledarskapsbonus, men kan fortfarande omfattas av produktionstitlarnas bonusar. Ju högre titel en spelare har, desto större produktionsbonus får spelaren på godkänd produktion inom settlementets kategori.

Det kostar Coins att befordra en spelare. Titelnivå 2 kostar **100 000 Coins**, nivå 3 kostar **500 000 Coins**, nivå 4 kostar **1 500 000 Coins** och nivå 5 kostar **5 000 000 Coins**. Kostnaden dras från [stadskassan](/wiki/economy/stadskassan), inte från den befordrade spelarens privata saldo.

| Titelnivå | Produktionsbonus | Max antal spelare |       Kostnad |
|---:|---:|---:|--------------:|
| 1 | +0 % | Obegränsat |       0 Coins |
| 2 | +5 % | 5 |  100 000 Coins |
| 3 | +10 % | 3 |  500 000 Coins |
| 4 | +15 % | 2 | 1 500 000 Coins |
| 5 | +20 % | 1 | 5 000 000 Coins |

> [!NOTE]
> Platsgränserna gäller samtidigt inom settlementet. Ett settlement kan alltså ha högst fem spelare på titelnivå 2, tre på nivå 3, två på nivå 4 och en på nivå 5.

## Titlar för Gruvdrift

| Nivå | Titel |
|---:|---|
| 1 | Gruvarbetare |
| 2 | Gruvman |
| 3 | Gruvmästare |
| 4 | Bergsherre |
| 5 | Bergskung |

## Titlar för Skogsbruk

| Nivå | Titel |
|---:|---|
| 1 | Vedhuggare |
| 2 | Skogshuggare |
| 3 | Skogsvaktare |
| 4 | Skogsmästare |
| 5 | Riksskogsmästare |

## Titlar för Lantbruk

| Nivå | Titel |
|---:|---|
| 1 | Dräng |
| 2 | Bonde |
| 3 | Lantbrukare |
| 4 | Godsförvaltare |
| 5 | Jordsherre |

## Titlar för Fiske

| Nivå | Titel |
|---:|---|
| 1 | Matros |
| 2 | Båtsman |
| 3 | Styrman |
| 4 | Sjökapten |
| 5 | Admiral |

## Titlar för Byggmaterial

| Nivå | Titel |
|---:|---|
| 1 | Lärling |
| 2 | Murare |
| 3 | Byggmästare |
| 4 | Arkitekt |
| 5 | Riksmästare |

## Titlar för Boskap

| Nivå | Titel |
|---:|---|
| 1 | Herde |
| 2 | Djurskötare |
| 3 | Boskapsmästare |
| 4 | Stallmästare |
| 5 | Storstallmästare |

## Titlar för Alkemi

| Nivå | Titel |
|---:|---|
| 1 | Lärling |
| 2 | Bryggare |
| 3 | Alkemist |
| 4 | Magiker |
| 5 | Ärkealkemist |

## Bra att veta

En titel ändrar inte vilka resurser som ger Coins. Den förstärker bara inkomsten från resurser som redan tillhör settlementets valda kategori.

Läs mer om hur valutan används på sidan [Coins](/wiki/economy/coins) och hur settlementets gemensamma pengar fungerar på sidan [Stadskassan och stadsskatt](/wiki/economy/stadskassan).
