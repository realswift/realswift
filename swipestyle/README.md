# SwipeStyle

Tinder-stijl swipe-app voor kleding en accessoires. Swipe rechts voor "leuk",
links voor "niet leuk" — de app onthoudt je voorkeuren per categorie en prijs.

## Wat dit is (en niet is)

Dit is een volledig werkende app met een **eigen productlijst (CSV)** als
databron. Zalando, Bol.com en Amazon geven geen vrije toegang tot hun
productcatalogus:

- **Bol.com** heeft een gratis **Open API**, maar vereist een partner-account
  en API-sleutel.
- **Amazon** heeft de **Product Advertising API**, die alleen werkt met een
  actief affiliate-account mét verkoopgeschiedenis.
- **Zalando** heeft geen publieke productcatalogus-API, enkel affiliate-feeds
  via netwerken zoals Awin, met goedkeuring vooraf.

De app is zo gebouwd dat je die koppeling later zelf kan toevoegen zonder de
rest van de app aan te passen — zie "Eigen productdata koppelen" hieronder.

## Starten

```bash
npm install
npm start
```

Scan de QR-code met de **Expo Go** app (iOS/Android) om de app op je eigen
telefoon te testen. `npm start` regenereert automatisch `src/data/products.json`
uit `data/products.csv` (via de `prestart` hook).

Andere commando's:

```bash
npm run android   # open in Android-emulator
npm run ios       # open in iOS-simulator (macOS nodig)
npm run web       # open in de browser
```

## Eigen productlijst gebruiken

Vervang `data/products.csv` door je eigen bestand met dezelfde kolommen:

| kolom       | verplicht | omschrijving                          |
|-------------|-----------|----------------------------------------|
| id          | ja        | unieke identifier                      |
| name        | ja        | productnaam                            |
| brand       | ja        | merk                                   |
| category    | ja        | categorie (bepaalt de filter-chips)    |
| price       | ja        | prijs als getal, bv. `49.99`           |
| currency    | nee       | valuta, default `EUR`                  |
| imageUrl    | ja        | URL naar productfoto                   |
| retailerUrl | nee       | link naar het product bij de retailer  |
| size        | nee       | maat                                   |
| description | nee       | korte omschrijving                     |

Regenereer daarna de data met:

```bash
npm run build:data
```

## Eigen productdata koppelen (Bol.com / Amazon / Zalando)

Alle productdata loopt door één functie: `src/data/loadProducts.ts` →
`getProducts(): Promise<Product[]>`. Die leest nu het lokale
`products.json`, maar je kan de inhoud vervangen door een `fetch()`-call naar
een echte API (bv. Bol.com Open API) zodra je een API-sleutel hebt — zolang
de functie een array van `Product` (zie `src/types.ts`) teruggeeft, hoeft er
verder niks in de app te veranderen.

## Hoe de voorkeuren-logica werkt

1. **Filters vooraf**: op het startscherm kies je categorieën en een
   max-prijs. Leeg = alle categorieën.
2. **Swipen**: rechts swipen (of het hartje) = leuk, links swipen (of het
   kruisje) = niet leuk. Elke like/dislike wordt opgeslagen.
3. **Voorkeuren-scherm**: toont per categorie hoeveel likes, de gemiddelde
   prijs en de prijsrange van je geliked producten, plus de volledige
   liked-lijst. Alles wordt lokaal bewaard (`AsyncStorage`) en blijft
   bestaan na het herstarten van de app. "Reset voorkeuren" wist alles.

## Projectstructuur

```
data/products.csv          bron-CSV (vervang dit door je eigen lijst)
scripts/generate-products.mjs   CSV -> src/data/products.json
src/data/loadProducts.ts   databron-laag (pluggable)
src/context/PreferencesContext.tsx   opslag + afgeleide statistieken
src/components/SwipeCard.tsx   swipe-kaart (gesture-handler + reanimated)
src/screens/                Filters-, Swipe- en Voorkeuren-scherm
src/navigation/RootNavigator.tsx   navigatie tussen schermen
```
