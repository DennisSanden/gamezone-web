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
---

## Vad är Jordbruk?

Jordbruk handlar om odling och skörd. Exempel är wheat, carrot, potato, beetroot, pumpkin, sugar cane och bread.

> [!IMPORTANT]
> Grödorna ger bara Coins om settlementet valde Jordbruk när det skapades med `/settlement create <namn>`.


**Nytt:** Registrera upp till tre komposter med `/compost` och omvandla grödor till Coins. Läs [Kompostanläggningar](#kompostanlaggningar) längre ned.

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
2. Titta på kistan och skriv `/compost`. Registrering kräver behörig settlementledning och aktiv stadskassa.
3. Fyll kistan med godkända råvaror. Det vanliga kistgränssnittet fungerar precis som vanligt.
4. Öppna `/produktion` för att kontrollera koordinater, beräknad ersättning och materialförbrukning.

En dubbelkista räknas som **en** kompost. Båda halvorna måste ligga inom settlementet och vara laddade och lediga vid registreringen. Högst tre komposter kan registreras per settlement.

### Råvaror och ersättning

| Råvara | Coins per item | Coins per stack (64) |
|---|---:|---:|
| Bambu | 30 | 1 920 |
| Melonskiva | 30 | 1 920 |
| Kelp | 37,5 | 2 400 |
| Kaktus | 45 | 2 880 |
| Sockerrör | 60 | 3 840 |
| Söta bär | 60 | 3 840 |
| Morot | 75 | 4 800 |
| Potatis | 75 | 4 800 |
| Rödbeta | 93 | 5 952 |
| Vete | 93 | 5 952 |
| Lysbär | 93 | 5 952 |
| Pumpa | 112,5 | 7 200 |
| Bröd | 112,5 | 7 200 |
| Kakaobönor | 130,5 | 8 352 |
| Chorus Fruit | 150 | 9 600 |
| Sjögurka | 150 | 9 600 |

Den sammanlagda ersättningen för varje kompost avrundas nedåt till hela Coins. Föremål med särskild itemmetadata och övriga material räknas inte.

### Kapacitet och automatisering

| Gräns | En kompost | Tre komposter |
|---|---:|---:|
| Max förbrukning per timme | 1 728 items | 5 184 items |
| Max ersättning per timme | 120 000 Coins | 360 000 Coins |
| Lager i enkelkista (items som stackar till 64) | 1 728 | 5 184 |
| Lager i dubbelkista (items som stackar till 64) | 3 456 | 10 368 |

Dubbelkistor ökar lagringsutrymmet, inte timproduktionen. Material utöver förbruknings- eller ersättningstaket ligger kvar till nästa timme. Även vid automatisk påfyllning gäller samma tak.

Exempel: tre komposter med tillräckligt mycket bambu kan ge 155 520 Coins per timme. Med vete kan de nå knappt 360 000 Coins per timme (119 970 per kompost med enbart vete). Exakt belopp beror på materialmixen och hela föremål.

> [!IMPORTANT]
> Minst en behörig medlem måste vara online vid heltimmen och när anläggningen bearbetas. Kistans chunks måste vara laddade. Om anläggningen hoppas över förbrukas inga råvaror.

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
