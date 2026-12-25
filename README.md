# D.W. Install, website

Statische website in [Astro](https://astro.build). Analyse, doelgroep en designconcept staan in
[docs/analyse-en-concept.md](docs/analyse-en-concept.md).

```bash
npm install
npm run dev      # lokaal bekijken op http://localhost:4321
npm test         # bouwt de site, controleert links, metadata en de publicatiecontrole
npm run check    # typecontrole
npm run build    # resultaat in dist/
npm run artifact # voorbeeld als één pagina in artifact/, om in Claude te delen
```

Vereist Node 22.18 of nieuwer.

## Inhoud aanpassen

| Wat | Waar |
|---|---|
| Bedrijfsgegevens, beloftes, werkwijze | `src/data/bedrijf.ts` |
| Diensten | `src/data/diensten.ts` |
| Projecten | `src/data/projecten.ts` |
| Foto's | `src/assets/foto/`, de bestandsnaam is de naam in de data |

## Online zetten

1. Controleer elk gegeven met `bevestigd: false` en zet het op `true`, of verwijder het.
2. Vervang de voorbeeldprojecten. Een lege lijst verbergt het blok op de homepage.
3. Vul `website` in met het echte webadres.
4. Vul `formulierUrl` in met het adres dat formulieren ontvangt, bijvoorbeeld van een formulierdienst of eigen
   script. Het formulier stuurt een `POST` met `multipart/form-data` en verwacht een 2xx-antwoord. Het verborgen veld
   `website` is een spamval: gooi berichten weg waarin dat is ingevuld. Sluit een verwerkersovereenkomst met de dienst.
5. Zet `concept` op `false`. De build stopt met een lijst zolang er iets onbevestigd is. In de conceptversie staat
   `noindex` aan.
6. Plaats `dist/` bij een host die `/contact` naar `contact.html` vertaalt (Netlify, Cloudflare Pages en Vercel met
   `cleanUrls` doen dat). Laat de host `404.html` gebruiken voor onbekende adressen.

## Fotografie

`meterkast`, `over-ons`, `laadpaal`, `bedrading`, `licht-aan` en `storing` zijn met AI gemaakt in Canva. `licht-uit` is uit
`licht-aan` berekend: vervang ze altijd samen. `verlichting`, `zakelijk`, `kabel` en de projectfoto's komen van Unsplash.
In `kabel` is het merk op de handschoen weggewerkt; in `meterkast`, `over-ons` en `storing` zijn de mouwen blauw gemaakt.
Geen van de foto's toont werk van D.W. Install. Vervang ze bij
voorkeur door eigen foto's, te beginnen met de hero en de projecten.
