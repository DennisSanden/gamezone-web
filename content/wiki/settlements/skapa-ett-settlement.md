---
title: "Skapa ett settlement"
description: "Grunda ett nytt samhälle, välj kategori och börja utveckla en egen plats i GameZone-världen."
category: "Settlements"
order: 1
updatedAt: "2026-12-08"
infoboxTitle: "Skapa settlement"
infobox:
  kommando: "/settlement create <namn>"
  startnivå: "1, Enstöring"
  kostnad: "0 Coins"
---

## Skapa ett settlement

Ett settlement är en spelarstyrd bosättning med medlemmar, gemensam ekonomi, skyddad mark och möjlighet att utvecklas genom 50 nivåer.

Skapa ett settlement genom att skriva:

`/settlement create <namn>`

Exempel: `/settlement create Röstånga`

När kommandot har godkänts öppnas en meny där du väljer settlementets produktionskategori. Där visas också den **aktuella produktionsbonusen** för varje kategori. Stadens centrum placeras där du står när settlementet skapas, så välj platsen noggrant.

> [!IMPORTANT]
> Endast resurser inom settlementets valda kategori ger Coins från produktion. Läs mer under [Produktionskategorier](/wiki/categories/produktion).

## Innan du skapar settlementet

Kontrollera att:

- du inte redan tillhör ett settlement
- namnet inte används av ett aktivt settlement och följer serverns regler
- platsen ligger tillräckligt långt från andra settlements
- platsen passar även när settlementet växer

Det kostar för närvarande inga Coins att skapa ett settlement. Namn från settlements som inte längre finns aktivt blir lediga och kan användas igen.

## Efter att settlementet skapats

Grundaren blir automatiskt **King** och kan börja bjuda in eller godkänna medlemmar, registrera inventory och utveckla settlementet.

Öppna settlementets funktioner genom `/gz menu` eller `/settlement menu`.

### Registrera settlement inventory

Titta på en kista och skriv:

`/settlement inventory register`

Den registrerade kistan fungerar som settlementets **inlämningskista för uppgraderingar**. Alla settlementmedlemmar kan mata in resurser som behövs för nästa nivå. Godkända items förbrukas direkt och sparas som permanent uppgraderingsprogress. Items som inte behövs för den aktuella uppgraderingen accepteras inte.

Du kan se registrerade kistor med `/settlement inventory list` och ta bort en registrering med `/settlement inventory remove` medan du tittar på kistan. Kistan är inte tänkt som vanlig förvaring och reliker ska inte förvaras där.

### Välj settlementets hemteleport

Settlementets King kan välja var medlemmarna ska hamna när de använder klockan vid spawn. Ställ dig på den önskade platsen och skriv:

`/settlement setspawn`

Platsen måste ligga inom settlementets territorium. Om ingen egen spawn har satts används settlementets registrerade centrum. Läs mer på sidan [Settlement spawn](/wiki/settlements/settlement-spawn).

### Uppgradera settlementet

Öppna `/gz menu`, välj **Settlement** och sedan **Uppgradering**, eller använd `/settlement upgrade`. Alla settlementmedlemmar kan se kraven och aktuell materialprogress. När ett materialkrav blir helt färdigt får online-medlemmarna i settlementet ett meddelande och ett kort pling. Själva uppgraderingen kan genomföras när settlementet har rätt Coins, alla material och eventuella övriga krav.

### Köpa bygglicenser

När settlementet låser upp nya byggnader köps licenserna i `/gz menu` → **Settlements** → **Byggnader**. Där ser du vilka byggnader som är tillgängliga, vad licensen kostar och om nivåkravet är uppfyllt.

Efter köpet placeras byggnaden i världen med `/building place <byggnad>`. Läs hela guiden på sidan [Fysiska byggnader](/wiki/buildings/fysiska-byggnader).

### Köpa mer territorium

När settlementet behöver mer plats används:

1. `/territory mark`
2. `/territory preview`
3. `/territory buy`

Köpet betalas med Coins från stadskassan.

### Ändra namn eller kategori

King eller en medlem med rätt namnbytesbehörighet kan byta settlementets namn med `/settlement rename <nytt namn>`. King eller en medlem med rätt kategoribehörighet kan byta produktionskategori via `/gz menu`.

Båda ändringarna kostar **50 000 Coins** från stadskassan. Läs hela guiden på sidan [Ändra namn och kategori](/wiki/settlements/andra-namn-och-kategori).
