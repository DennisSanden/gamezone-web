---
title: "Kommandon"
description: "De viktigaste spelar-, settlement-, företags- och territoriekommandona."
category: "Kommandon"
order: 1
updatedAt: "2026-12-10"
infoboxTitle: "Kommandon"
infobox:
  huvudmeny: "/gz menu"
  marketwatch: "/marketwatch"
---

## Bra kommandon att känna till

- `/settlement upgrade` visar nästa nivå, materialkrav och nivåbonus.
- `/settlement inventory register` registrerar settlementets inlämningskista.
- `/event join` används för att anmäla dig till event.
- `/gz menu` öppnar huvudmenyn.
- `/produktion` visar settlementets industriella produktion och inkomster.

## Huvudmeny

```text
/gz menu
```

## Level & XP

```text
/level
```

Visar din nuvarande Character Level, total Character XP, progress mot nästa level och nästa förmåga som går att låsa upp.

Läs hela guiden på sidan [Level & XP](/wiki/experience/experience).

## Patreon

`/patreon` öppnar en meny med samtliga supporterförmåner och exklusiva Survival Level 6-bonusar. Aktiva Patreons kan välja namnfärg med `/patreon färger` eller exempelvis `/patreon guld`. [Läs Patreon-guiden](/wiki/commands/patreon).

## Daily Rewards

```text
/daily
/gz daily
```

Öppnar Daily Rewards där du kan hämta dagens Coins och ett slumpmässigt item. Belöningarna ökar från dag 1 till den stora jackpot-belöningen på dag 7. Läs hela guiden på sidan [Daily Rewards](/wiki/economy/daily-rewards).

## Discordkoppling

```text
/discord
```

Ger dig en verifieringskod som används för att koppla ditt Minecraftkonto till Discord. När du fått koden skriver du `/verify <kod>` på GameZones Discord. Kopplingen används bland annat för settlementroller och privata settlementkanaler.

Whitelist görs separat på Discord med `/whitelist <Minecraftnamn>` innan du ansluter till servern. Läs hela guiden på sidan [Minecraft & Discord](/wiki/discord/kom-igang).

## Twitch

```text
/twitch <Twitch-namn>
```

Länkar ditt Twitchkonto till din Minecraftspelare. Titta sedan på en registrerad GameZone-streamer för att få **5 000 GZ Coins per godkänd 20-minutersperiod**, plus ett slumpmässigt item från Daily Rewards dag 1 till 4. Timtaket är 45 000 Coins och dygnstaket 90 000 Coins. Läs Twitch-guiden för aktuella villkor och gränser. Läs hela guiden på sidan [Twitch](/wiki/commands/twitch).

## Teleport

```text
/spawn
```

`/spawn` teleporterar dig till serverns spawn när du befinner dig i ditt eget settlement.

När du är vid spawn kan du ringa i **klockan på fontänen** för att teleporteras hem till ditt settlement igen. Om settlementet har satt en egen hemteleport med `/settlement setspawn` används den platsen. Annars används settlementets registrerade centrum.

Spawn har också en **Random Teleporter**. Kliv in i vattnet för att skickas till en säker slumpmässig plats i vildmarken som är giltig för settlementplacering. Har du inget settlement kan du inte använda `/spawn` för att komma tillbaka därifrån.

## VoteDay

```text
/voteday
```

Kan användas på natten för att rösta om att hoppa fram till dag. Det krävs **51 % av alla spelare som är online**, avrundat uppåt. Varje spelare kan rösta en gång per natt och röster från spelare som lämnar servern tas bort. När gränsen nås hoppas natten över direkt.

## Settlement

### Översikt och medlemmar

```text
/settlements
/settlement menu
/settlement info
/settlement members
/settlement upgrade
/settlement treasury
```

### Skapa och hantera settlement

```text
/settlement create <namn>
/settlement join <settlement>
/settlement leave
/settlement kick <spelare>
/settlement lord <spelare>
/settlement promote <spelare>
/settlement demote <spelare>
/settlement setrole <spelare> <roll>
/settlement permissions
/settlement transfer <spelare>
/settlement rename <nytt namn>
/settlement tax <procent>
/settlement setspawn
```

`/settlement lord <spelare>` utser en medlem till Lord. Ett settlement kan ha **maximalt två Lords samtidigt**, eller fyra från nivå 12, utöver settlementets King.

Rollerna i fallande rang är King, Lord, Knight, Citizen och Peasant. `promote` och `demote` ändrar rollen ett steg. `setrole` tilldelar en specifik underordnad roll. King använder `/settlement permissions` för att konfigurera de övriga rollernas rättigheter. Läs [Titlar och ledarskap](/wiki/settlements/titlar-och-ledarskap).

`/settlement transfer <spelare>` överför King-rollen till en av settlementets Lords.

### Invånarplots

```text
/settlement pos1
/settlement pos2
/settlement assign <spelare>
```

King och medlemmar med rätt plotbehörighet kan markera två hörn inom settlementets territorium och tilldela området till en invånare. Den tilldelade invånaren får ensamrätt att bygga, riva och hantera kistor inom plotten.

Läs hela guiden på sidan [Invånarplots](/wiki/settlements/invanarplots).

### Government & Policies

```text
/settlement government status
/settlement government democracy
/settlement government election start
/settlement government election vote <spelare>
/settlement government referendum start
/settlement government referendum vote yes
/settlement government referendum vote no
/settlement policy list
/settlement policy active
/settlement policy activate <policy>
/settlement policy deactivate <policy>
```

Alla settlements börjar som diktatur. King kan ändra till demokrati, där aktiva invånare kan starta King-val. Ett val pågår i 24 timmar och följs av 7 dagars cooldown.

Policies hanteras normalt från settlementets menyer. King kan ändra dem och kan delegera policybehörighet till andra roller via `/settlement permissions`. Commands ovan finns kvar som fallback. Fler policyplatser låses upp vid settlement level 5 och 15.

Bland policies finns bland annat Open Borders, Supplier, Banking Management och **Item Maniac**. Connected Realm finns inte längre.

Läs mer på [Government](/wiki/settlements/government) och [Policies](/wiki/settlements/policies).




### Handelspartners

```text
/company trade list
/company trade request <företag>
/company trade accept <företag>
/company trade remove <företag>
```

Owner och Manager kan hantera företagets handelsavtal. Funktionen finns också i `/gz menu` under **Company → Handelspartners**. När ett aktivt partnerskap avslutas gäller **24 timmars cooldown** innan en ny partner kan väljas.


### Market och prisjakt

```text
/market
/market <item>
/market köp <antal> <item> <maxpris per styck>
/market annonser
```

`/market` öppnar MarketWatch. `/market <item>` visar upp till tre billigaste aktiva butiker som har itemet i lager. Företag kan dessutom skapa köpannonser med `/market köp` och alla spelare kan se aktiva annonser med `/market annonser`. En köpannons gäller i 6 timmar och ett företag kan skapa högst en ny annons var sjätte timme.

Exempel:

```text
/market beef
/market oak_log
```


### Rikskontrakt

```text
/contracts
```

Öppnar settlementets fem Rikskontrakt för den aktuella veckan. Settlementet måste vara minst **Level 3**. Ett kontrakt kan vara aktivt åt gången. Leveranser görs i de globala **Rikskistorna i The Capitol**.

Läs hela guiden på sidan [Rikskontrakt](/wiki/settlements/rikskontrakt).

### Settlement spawn

```text
/settlement setspawn
```

`/settlement setspawn` sparar platsen där du står som settlementets hemteleport. När en medlem använder klockan vid spawn teleporteras spelaren till den sparade platsen.

Endast settlementets **King** kan använda kommandot. Platsen måste ligga inom settlementets eget territorium. Om ingen egen spawn har satts används settlementets registrerade centrum.

Läs hela guiden på sidan [Settlement spawn](/wiki/settlements/settlement-spawn).

### Stadskassan

```text
/settlement deposit <belopp>
/settlement withdraw <belopp>
/settlement send <spelare> <belopp>
```

`/settlement deposit <belopp>` sätter in Coins från ditt eget saldo i stadskassan. Alla aktiva settlementmedlemmar kan använda kommandot.

`/settlement withdraw <belopp>` tar ut Coins från stadskassan till den egna spelarens saldo. Endast King eller en medlem med rätt treasury-behörighet kan använda kommandot. Standardavgiften är **7,5 procent**, eller **2,5 procent** om settlementet har aktiv Myntförvaring.

`/settlement send <spelare> <belopp>` skickar Coins från stadskassan till en aktiv invånare i samma settlement. Endast King eller en medlem med rätt treasury-behörighet kan använda kommandot. Samma treasuryavgift används, **7,5 procent** som standard eller **2,5 procent** med aktiv Myntförvaring.

Läs hela guiden på sidan [Stadskassan och stadsskatt](/wiki/economy/stadskassan).



### Settlement inventory

```text
/settlement inventory register
/settlement inventory remove
/settlement inventory list
```

## Byggnader

**Bygglicenser köps i `/gz menu` → Settlements → Byggnader.** Byggkommandona nedan används efter köpet för att placera och hantera den fysiska byggnaden.

```text
/building info
/building place <byggnad>
/building status
/building complete
/building cancel
/building outline
/building revalidate <byggnad>
/building relocate <byggnad>
/building relocate <byggnad> confirm
/building relocate cancel <byggnad>
```

King och medlemmar med rätt byggbehörighet använder byggkommandona för att placera, kontrollera, färdigställa, reparera och flytta settlementets fysiska byggnader. Läs hela guiden på sidan [Fysiska byggnader](/wiki/buildings/fysiska-byggnader).

## Företag

```text
/company
/company create <företagsnamn>
/company rename <nytt namn>
/company namnbyte <nytt namn>
/company members
/company kick <spelare>
/company license
/company leave
/company salary <spelare> <procent>
/company salaries
/company chest register <pris>
/company chest info
/company chest pause
/company chest resume
/company chest remove
/company chests
/company add manager <spelare>
```

## Shopping Plot

```text
/shoppingplot buy
/shoppingplot sell
/shoppingplot info
/shoppingplot rent <företagsägare> <procent>
/shoppingplot unrent <spelare>
/shoppingplot tenants
```

Shopping Plots kan ha en separat dygnshyra som dras från **företagskontot** varje dag klockan 18:00. Om betalningen misslyckas försöker systemet dra dubbel hyra nästa dag. Misslyckas även den betalningen sägs plotten upp.

## Territorium

```text
/territory mark
/territory preview
/territory buy
/territory clear
```

## Riksvägar

Riksvägar öppnas för alla när de godkänts av servern.

```text
/road create <namn>
/road setpoint
/road complete
/road cancel
/road list
```

`/road setpoint` kan användas flera gånger för att låta vägen följa svängar. När vägen är färdig registreras sträckan med `/road complete`.

Läs reglerna och hur hastighetsbonusen fungerar på sidan [Riksvägar](/wiki/settlements/riksvagar).

## Spelarhandel

```text
/trade <spelare>
/trade accept
/trade deny
```

`/trade <spelare>` skickar en trade-förfrågan till en spelare inom 5 block. Mottagaren kan acceptera eller neka direkt genom de klickbara alternativen i chatten, eller använda `/trade accept` och `/trade deny`.

Trade-fönstret låter båda spelarna erbjuda items och Coins. Handeln kräver dubbel bekräftelse innan något flyttas. Läs hela guiden på sidan [Spelarhandel](/wiki/economy/trade).

## Duell

```text
/duel <spelare>
/duel accept
/duel deny
```

En utmaning gäller i **30 sekunder**. När den accepteras teleporteras båda spelarna till duellarenan. Dödligt damage avslutar duellen som en eliminering i stället för en vanlig survivaldöd. Förloraren betalar **5 % av sitt aktuella Coin-saldo** direkt till vinnaren. Om förloraren lämnar arenan räknas det också som förlust och samma 5-procentsöverföring görs. Vinster och förluster sparas i duellstatistiken.

Läs hela guiden på sidan [Dueller](/wiki/events/dueller).

## Dungeons och GameZone-nycklar

```text
/gzdungeon menu
/gzdungeon join <kod>
/gzdungeon status
/gzdungeon leaderboard
/dg join <kod>
```

Dungeonlobbyn kräver en **Dungeon Credit** från ledaren. Deltagare kan ansluta gratis med lobbykoden. Läs [Dungeons och Dungeon Credits](/wiki/dungeons/kom-igang).

Admin kan hantera särskilda lootkistor med `/nyckel lock`, `/nyckel unlock`, `/nyckel info` och `/nyckel give <spelare> [antal]`. Spelare använder signerade GameZone-nycklar genom att högerklicka på en låst kista. Läs [GameZone-nycklar och kistor](/wiki/dungeons/nyckelkistor).

## BlueMap

`/map` visar serverns karta: [map.gamezonemc.se](https://map.gamezonemc.se).

## PvP-zonen

```text
/pvp stats
/pvp kills
/pvp deaths
```

Visar din egen zonstatistik och topplistor för kills respektive deaths. Zonen har öppen PvP och all vistelse sker på egen risk. Läs [PvP-zonen](/wiki/events/pvp-zonen) och [serverreglerna](/regler#pvp).

## Industriproduktion

```text
/produktion
/compost
/compost remove
/compost list
/compost info
/compost stats
/compost locate
/kolkraft
/kolkraft remove
/kolkraft list
/kolkraft info
/kolkraft stats
/kolkraft locate
```

`/produktion` öppnar produktionsmenyn för ditt settlement. Titta på en kista eller dubbelkista och använd `/compost` för att registrera en kompost, eller på en vanlig släckt ugn och använd `/kolkraft` för ett kolkraftverk. Behörig settlementledning kan även avregistrera blocket med `remove`. Underkommandona `list`, `info`, `stats` och `locate` öppnar samma produktionsöversikt.

Boskapsbidrag registreras genom vanlig lyckad matning med godkänt foder på vuxna djur. När djuret kan matas igen kan nästa matning ge ett nytt bidrag. Fiskebonusar utlöses vid giltiga manuella fångster. Läs [Industriproduktion](/wiki/categories/industriproduktion) för samtliga regler.
