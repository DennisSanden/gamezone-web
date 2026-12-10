---
title: "Jordbruk"
description: "Grödor, odling, skörd och komposter som omvandlar organiska råvaror till Coins."
category: "Produktionskategorier"
order: 2
updatedAt: "2026-12-10"
infoboxTitle: "Jordbruk"
infobox:
  coinregel: "Endast vald kategori"
  automation: "Hoppers till komposter tillåtna"
  komposter: "Max 3 per settlement"
  maxKompost: "120 000 Coins/timme per kompost"
  forbrukning: "864 items/timme per kompost"
---

## Vad är Jordbruk?

Jordbruk handlar om odling och skörd. Exempel är wheat, carrot, potato, beetroot, pumpkin, sugar cane och bread.

> [!IMPORTANT]
> Grödorna ger bara Coins om settlementet valde Jordbruk när det skapades med `/settlement create <namn>`.


Registrera upp till tre komposter med `/compost` och omvandla grödor och frön till Coins. Läs [Kompostanläggningar](#kompostanlaggningar) längre ned.

## Items som ingår

- Vete
- Rödbeta
- Morot
- Potatis
- Melonskiva
- Pumpa
- Söta bär
- Lysbär
- Kakaobönor
- Sockerrör
- Bambu
- Kaktus
- Kelp
- Sjögurka
- Chorus Fruit
- Bröd

## Att tänka på

Jordbruk ger en planerad och förnybar produktion, men stora odlingar kräver plats. Automatiserad insamling ger inga vanliga produktions-Coins, men grödor kan användas i registrerade komposter även om de samlats in automatiskt.

## Kompostanläggningar

Komposter omvandlar organiska råvaror till Coins direkt i settlementets stadskassa. De kan fyllas manuellt eller via hoppers och betalar ut en gång per heltimme.

### Registrera en kompost

1. Placera en vanlig kista eller dubbelkista inom ditt jordbrukssettlement.
2. Titta på kistan och skriv `/compost`. Du behöver kompostbehörigheten i Government, tillgång till kistan och en aktiv stadskassa. Kistan får inte innehålla otillåtna föremål eller vara registrerad för någon annan funktion.
3. Fyll kistan med godkända råvaror eller frön. Komposten använder det vanliga kistgränssnittet och filtrerar bort otillåtna föremål vid påfyllning, även via hoppers.
4. Öppna `/produktion` för att kontrollera koordinater, beräknad ersättning och materialförbrukning.

En dubbelkista räknas som **en** kompost. Båda halvorna måste ligga inom settlementet och vara laddade och lediga vid registreringen. Högst tre komposter kan registreras per settlement.

### Råvaror och ersättning

| Råvara | Coins per item | Coins per stack (64) |
|---|---:|---:|
| Bambu | 60 | 3 840 |
| Melonskiva | 60 | 3 840 |
| Kelp | 75 | 4 800 |
| Kaktus | 90 | 5 760 |
| Sockerrör | 120 | 7 680 |
| Söta bär | 120 | 7 680 |
| Morot | 150 | 9 600 |
| Potatis | 150 | 9 600 |
| Rödbeta | 186 | 11 904 |
| Vete | 186 | 11 904 |
| Lysbär | 186 | 11 904 |
| Pumpa | 225 | 14 400 |
| Bröd | 225 | 14 400 |
| Kakaobönor | 261 | 16 704 |
| Chorus Fruit | 300 | 19 200 |
| Sjögurka | 300 | 19 200 |
| Vetefrön | 30 | 1 920 |
| Rödbetsfrön | 30 | 1 920 |
| Melonfrön | 30 | 1 920 |
| Pumpafrön | 30 | 1 920 |
| Torchflower Seeds | 30 | 1 920 |
| Pitcher Pod | 30 | 1 920 |

Endast föremålen i tabellen accepteras. Fröna ger ersättning i komposten även om de inte ger vanliga produktions-Coins. Föremål med särskild itemmetadata accepteras inte. Eventuella otillåtna föremål som redan ligger i en registrerad kompost lämnas orörda och kan tas ut.

### Kapacitet och automatisering

| Gräns | En kompost | Tre komposter |
|---|---:|---:|
| Max förbrukning per timme | 864 items (13,5 stacks) | 2 592 items (40,5 stacks) |
| Max ersättning per timme | 120 000 Coins | 360 000 Coins |
| Lager i enkelkista (items som stackar till 64) | 1 728 | 5 184 |
| Lager i dubbelkista (items som stackar till 64) | 3 456 | 10 368 |

Dubbelkistor ökar lagringsutrymmet, inte timproduktionen. Varje kompost förbrukar högst 864 items och betalar ut högst 120 000 Coins vid heltimmen. Material utöver något av taken ligger kvar till nästa timme. En full enkelkista räcker till minst två produktionsomgångar och en full dubbelkista till minst fyra, om allt innehåll är godkänt. Även vid automatisk påfyllning gäller samma tak.

### Räkneexempel per timme

| Råvara | Items per kompost | Coins per kompost | Coins för tre komposter |
|---|---:|---:|---:|
| Vetefrön | 864 | 25 920 | 77 760 |
| Bambu | 864 | 51 840 | 155 520 |
| Kelp | 864 | 64 800 | 194 400 |
| Morot | 800 | 120 000 | 360 000 |
| Vete | 645 | 119 970 | 359 910 |
| Pumpa | 533 | 119 925 | 359 775 |
| Chorus Fruit | 400 | 120 000 | 360 000 |

Exemplen förutsätter tillräckligt med material av en enda råvara i varje kompost. Vid blandat innehåll beror ersättningen på vilka hela föremål som kan förbrukas inom gränserna.

> [!IMPORTANT]
> Minst en behörig medlem måste vara online vid heltimmen och när anläggningen bearbetas. Kistans chunks måste vara laddade. Om anläggningen hoppas över förbrukas inga råvaror.

### Status och utbetalning

En grön text ovanför kistan visar att den är en kompost, om den är redo och beräknade Coins för nästa timme. Om den saknar godkända råvaror eller produktionen är pausad visas det i statusen. Nedräkningen till nästa utbetalning finns i `/produktion`. Insättningen i stadskassan bekräftas i chatten när den har bokförts.

### Kommandon och underhåll

| Kommando | Funktion |
|---|---|
| `/compost` | Registrera kistan du tittar på |
| `/compost remove` | Avregistrera kistan du tittar på |
| `/compost list` | Öppna produktionsöversikten |
| `/compost info` | Öppna produktionsöversikten |
| `/compost stats` | Öppna produktionsöversikten |
| `/compost locate` | Öppna produktionsöversikten med koordinater |
| `/produktion` | Öppna samma översikt direkt |

Om en registrerad kista rivs eller byggs om mellan enkel- och dubbelkista behöver den registreras igen. Använd separata kompostkistor för industrin så att ni inte av misstag förbrukar material som skulle användas till något annat.

Läs [Industriproduktion](/wiki/categories/industriproduktion) för gemensamma regler och timtak.
