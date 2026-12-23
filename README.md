# KlasTools
Digitale tools voor in de klas, voor diverse vakken, inclusief docentenhandleiding.

Online: https://lhbeun.github.io/KlasTools/

## Structuur
- `index.html`: startpagina met vaktegels (Scheikunde en Natuurkunde linken naar Chemistrytools en PhysicsTools)
- `economie/index.html`: overzicht van de economietools
- `economie/wrap-en-roll.html`: de tool voor leerlingen (open)
- `economie/wrap-en-roll-docent.html`: docentenhandleiding (versleuteld)
- `science/index.html`: overzicht van de sciencetools
- `science/zuivelfabriek.html`, `science/kwekerij.html`: fabrieksspellen voor klas 2 (docentenhandleidingen: science/*-docent.html, versleuteld)

- `aardrijkskunde/de-nieuwe-wijk.html`: De Nieuwe Wijk, inrichting van een wijk (havo 4–5, domein E); handleiding `de-nieuwe-wijk-docent.html` (versleuteld)
- `aardrijkskunde/het-waterschap.html` en `aardrijkskunde/aan-de-rand-van-de-woestijn.html`: water in Nederland en woestijnvorming in de Sahel (havo/vwo); handleidingen versleuteld
- `maatschappijleer/een-land-kiest.html`: Een land kiest, verkiezingen en staatsvormen in een fictief land (4 havo/vwo, domein C); handleiding `een-land-kiest-docent.html` (versleuteld)
- `geschiedenis/de-tijdreiziger.html`: De Tijdreiziger, tijdvakken en kenmerkende aspecten (havo/vwo, onderbouwversie via klascode); handleiding `de-tijdreiziger-docent.html` (versleuteld)
- `biologie/lichaam-in-balans.html`: Het Lichaam in Balans, regeling en homeostase (havo/vwo, onderbouwversie via klascode); handleiding `lichaam-in-balans-docent.html` (versleuteld)
- `biologie/anatomisch-theater.html`: Anatomie van de mens, 3D-model van de mens met werkplaatsen (vwo bovenbouw); model: BodyParts3D (CC BY 4.0), handleiding volgt versleuteld
- `wiskunde/`: De Algenbloei (groeimodellen, wiskunde A), Functiedetective (functies, wiskunde B) en Durf of Stop (kansrekening, wiskunde A), elk met een GR-paneel en een versleutelde handleiding
- `nederlands/`: Aan Tafel! (argumentatie en drogredenen, havo/vwo 4–6) en De Eindredacteur (tekstverbanden en signaalwoorden, ook Engels, Duits en Frans), elk met een versleutelde handleiding
- `duits/`, `frans/`, `engels/`: Der Fall (naamvallen), Le Journal de Léa (passé composé en imparfait) en Breaking News (tijden), elk met een versleutelde handleiding

## Docentmateriaal versleutelen
De docentenhandleidingen staan versleuteld in de repo. De onversleutelde versies staan in `docent-bron/` (zelfde mappenstructuur). Die map staat in `.gitignore` en komt **nooit** in de repo; bewaar hem lokaal.

Nieuw wachtwoord of handleiding aangepast:

```
node versleutel.mjs NieuwWachtwoord
```

Het script versleutelt elk bestand in `docent-bron/` naar dezelfde plek in de repo (AES-GCM, sleutel via PBKDF2). Daarna committen en pushen. De pagina's ontsleutelen in de browser; dat werkt alleen via de online link (https).

Gemaakt door L.H. Beun.
- `economie/een-leven-lang.html`: Een Leven Lang (verzekeren, beleggen, belasting; havo/vwo bovenbouw); handleiding versleuteld
- `geschiedenis/het-kantelpunt.html`: Het Kantelpunt (staatsvormen, totalitaire staten, propaganda; havo/vwo); handleiding versleuteld
- `geschiedenis/schuivende-grenzen.html`: Grenzen van Europa door de tijd, historische kaart van Europa van 100 tot nu (havo/vwo bovenbouw); grenzen bewerkt naar historical-basemaps (GPL-3.0), talen naar Asher & Moseley via Glottography (CC BY 4.0)
