---
title: "Industriproduktion och passiva inkomster"
description: "Djurhållningsbidrag, komposter, kolkraftverk, fiskebonusar och produktionsmenyn."
category: "Produktionskategorier"
order: 0.5
updatedAt: "2026-12-10"
infoboxTitle: "The Industrial Revolution"
infobox:
  kommando: "/produktion"
  mottagare: "Settlementets stadskassa"
  timtak: "1 000 000 Coins per settlement"
  anläggningar: "Max 3 per typ"
  offline: "Ingen offlineproduktion"
relatedArticles:
  - category: "categories"
    article: "boskap"
    title: "Boskap"
  - category: "categories"
    article: "jordbruk"
    title: "Jordbruk och komposter"
  - category: "categories"
    article: "gruvdrift"
    title: "Gruvdrift och kolkraftverk"
  - category: "categories"
    article: "fiske"
    title: "Fiske och bonusfångster"
  - category: "economy"
    article: "stadskassan"
    title: "Stadskassan och stadsskatt"
---

Industriproduktion gör det möjligt att bygga upp ett settlements ekonomi genom djurhållning, förädling av organiska råvaror och energiproduktion. Fiske har dessutom särskilda bonusfångster. Systemen kompletterar den vanliga yrkesproduktionen och ger resurserna ett nytt användningsområde.

> [!IMPORTANT]
> **100 % av de nya belöningarna går direkt till settlementets stadskassa.** Det är inte en personlig inkomst och beloppen påverkas inte av vanliga produktionsmultiplikatorer. Ni behöver en aktiv stadskassa. Produktion kräver att spelaren befinner sig i Survival och är berättigad till vanlig produktion, inte exempelvis i ett event, en dungeon eller utvecklarläge.

## Välj ditt produktionssystem

| Kategori | Inkomstkälla | Ersättning | Utbetalning |
|---|---|---|---|
| [Boskap](/wiki/categories/boskap) | Godkända matningar av vuxna djur | 1 500 Coins per matning | Heltimme |
| [Jordbruk](/wiki/categories/jordbruk) | Registrerade kompostkistor | Upp till 120 000 per kista | Heltimme |
| [Gruvdrift](/wiki/categories/gruvdrift) | Registrerade kolkraftverk | Upp till 119 232 per ugn | Heltimme |
| [Fiske](/wiki/categories/fiske) | Giltiga bonusfångster | 2 500 till 100 000 per bonus | Direkt |

### Boskap: mata djuren

Mata vuxna djur i ditt settlement med vanligt högerklick och rätt foder. Varje godkänd matning ger 1 500 Coins vid nästa heltimme. När djuret kan matas igen enligt Minecrafts eller RoseStackers normala regler kan det ge ett nytt bidrag. Det finns sex bidragsgrupper med högst 80 godkända matningar per grupp och timme, totalt 480. Kor och Mooshrooms delar en grupp. Läs [Boskap](/wiki/categories/boskap) för fodertabellen och regler för stackade djur.

### Jordbruk: bygg komposter

Titta på en vanlig kista eller dubbelkista och använd `/compost`. Fyll den med godkända grödor eller frön. En kompost förbrukar upp till 864 items och ger högst 120 000 Coins per timme. En grön etikett ovanför kistan visar status och beräknad ersättning. Ni kan registrera tre komposter. Läs [Jordbruk](/wiki/categories/jordbruk) för hela prislistan.

### Gruvdrift: bygg kolkraftverk

Titta på en släckt vanlig ugn med tomma in- och utmatningsplatser och använd `/kolkraft`. Fyll bränsleplatsen med kol eller kolblock. Ni kan registrera tre kraftverk. Läs [Gruvdrift](/wiki/categories/gruvdrift) för bränslepriser och hur ni ansluter en hopper.

### Fiske: fånga en jackpot

Giltiga manuella fångster kan ge Good, Great, Treasure eller Legendary Catch. Den största bonusen är 100 000 Coins. Fiskeskyddet blockerar samtliga bonusfångster så fort det börjar reducera produktionen. Läs [Fiske](/wiki/categories/fiske) för chanser, belöningar och skyddsregler.

## Timtak och inkomstexempel

Djurhållningsbidrag, komposter och kolkraftverk har ett gemensamt tak på **1 000 000 Coins per settlement och timme**. En ny budget gäller vid nästa heltimme. Det är inte ett dygnstak eller ett tak per spelare eller anläggning.

| System | Max per timme | 4 utbetalningar | 8 utbetalningar |
|---|---:|---:|---:|
| Boskap (480 matningar) | 720 000 | 2 880 000 | 5 760 000 |
| Jordbruk (3 komposter) | 360 000 | 1 440 000 | 2 880 000 |
| Gruvdrift (3 ugnar) | 357 696 | 1 430 784 | 2 861 568 |

Dessa är teoretiska maxvärden vid full drift. Komposternas faktiska inkomst beror på råvarornas värde, mängd och avrundning. Varje settlement har en vald produktionskategori, så tabellens maxvärden är inte tre samtidiga inkomster för ett normalt settlement.

Om timtaket nås förbrukas inga ytterligare råvaror. Fiskebonusar och ordinarie yrkesproduktion ligger utanför detta särskilda timtak.

## Produktionsmenyn

Öppna menyn med `/produktion`. Den anpassas automatiskt efter settlementets produktionskategori.

| Information | Vad den visar |
|---|---|
| Klocka | Tid till nästa heltimme, eller direkt vid fiskebonus, samt kassans status |
| Timtak | Utbetalt och kvarvarande budget för aktuell timomgång (inte för fiske) |
| Inkomst | Senaste timmen för passiv produktion, dagens och total registrerad ersättning för yrkets system |
| Boskap | Godkända matningar inför nästa utbetalning, ersättning per matning och beräknat bidrag |
| Jordbruk och gruvdrift | Registrerade anläggningar, koordinater, uppskattad ersättning och materialförbrukning |
| Fiske | Bonusnivåerna, sannolikheterna och beloppen |

Siffrorna för nästa utbetalning är uppskattningar. Råvaror, djur, onlinekrav och anläggningarnas status kan ändras innan utbetalningen genomförs. Vid heltimmen bearbetas produktionen i en kö, så en kort fördröjning kan förekomma. Ett chattmeddelande bekräftar de passiva inkomsterna när de har bokförts i stadskassan.

## Automatisering och onlinekrav

- Komposter och kolkraftverk får fyllas med hoppers. En dubbelkista ger mer lagerplats men inte högre timproduktion.
- Boskapsbidrag kräver manuell utfodring och den spelare som registrerade fodret måste vara online vid utbetalningen.
- För anläggningar måste minst en berättigad medlem i rätt settlement vara online vid heltimmen och när anläggningen bearbetas. Spelaren som registrerade anläggningen behöver inte vara den som är online.
- Djur och anläggningar måste vara tillgängliga i laddade chunks. Systemet laddar inte chunks för att driva produktion.
- Ingen retroaktiv utbetalning för missade timmar eller serverstopp. Registrerade anläggningar sparas vid normal omstart, men utfodring behöver registreras på nytt.
- Anläggningen måste fortfarande ligga inom rätt settlement och ha rätt produktionskategori. Vid ändrat kistformat kan en kompost behöva registreras på nytt.

> [!NOTE]
> Vanlig automatisk resursinsamling ger fortfarande inte ordinarie produktions-Coins. Kompost och kolkraft är separata system som uttryckligen tillåter automatiserad påfyllning.

## Om produktionen inte betalar ut

| Kontroll | Vad du kan göra |
|---|---|
| Rätt yrke och aktiv stadskassa? | Kontrollera ditt settlement och öppna `/produktion`. |
| Online vid heltimmen? | Se till att en berättigad medlem är online och att utfodraren är online för boskap. |
| Är anläggningen laddad? | Håll anläggningens chunks laddade genom normal spelaktivitet. |
| Giltiga råvaror? | Läs prislistan för ditt yrke. Specialföremål med metadata räknas inte. |
| Registrering och territorium? | Kontrollera koordinaterna i menyn. Registrera om vid ändrad kistform. |
| Utbetalning pausad eller laddar? | Kontrollera kassans status i menyn och kontakta serverpersonalen om problemet kvarstår. |

## Kommandon

| Kommando | Funktion |
|---|---|
| `/produktion` | Visa produktionsöversikten |
| `/compost` | Registrera komposten du tittar på |
| `/compost remove` | Avregistrera komposten |
| `/kolkraft` | Registrera kolkraftverket du tittar på |
| `/kolkraft remove` | Avregistrera kolkraftverket |
| `/compost list`, `/compost info`, `/compost stats`, `/compost locate` | Öppna produktionsöversikten |
| `/kolkraft list`, `/kolkraft info`, `/kolkraft stats`, `/kolkraft locate` | Öppna produktionsöversikten |

Registrering och avregistrering kräver behörig settlementledning. Läs [Stadskassan och stadsskatt](/wiki/economy/stadskassan) för att se hur de gemensamma pengarna kan användas.
