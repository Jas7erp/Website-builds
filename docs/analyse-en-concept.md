# D.W. Install: analyse en designconcept

## 1. Wat is er bekend over het bedrijf?

De bedrijfspagina op purmerend0299.nl is nagelezen. De andere gidsen zijn alleen via zoekfragmenten bekeken.
Geen van deze gegevens is door D.W. Install zelf bevestigd.

| Gegeven | Gevonden | Bron | Zekerheid |
|---|---|---|---|
| Naam | D.W. Install | opdracht, alle gidsen | zeker |
| Adres | Yellowstone 30 | opdracht, Telefoonboek.nl, purmerend0299.nl | zeker |
| Plaats | Purmerend, wijk Weidevenne, postcodegebied 1448 | Telefoonboek.nl, purmerend0299.nl | vrijwel zeker (postcodeletters XX lijken afgeschermd) |
| Activiteit | Elektrotechnische bouwinstallatie (SBI 43.21) | purmerend0299.nl, oozo.nl | vrijwel zeker |
| Rubriek | Alarminstallaties | purmerend0299.nl | indeling van de gids, navragen |
| Pand | Woonfunctie, dus waarschijnlijk werk vanuit huis | purmerend0299.nl | navragen of bezoek gewenst is |
| KvK-nummer | 37147159 | purmerend0299.nl | te bevestigen |
| Telefoon | 06-24601931 | Telefoonboek.nl, installatiebedrijf-gids.nl | te bevestigen |

**Tegenstrijdig:** oozo.nl en installatiebedrijf-gids.nl noemen Kraailookstraat 16 (1441 PJ), vermoedelijk een ouder
adres. Als start wordt zowel 2009 als 2013 genoemd. De website noemt daarom geen oprichtingsjaar.

### Wat ontbreekt

- E-mailadres, volledige postcode, btw-nummer, openingstijden, domeinnaam
- Eigen dienstenlijst, werkgebied en eventuele storingsdienst
- Certificeringen of erkenningen
- Foto's van eigen werk, van de vakman en van de bus
- Uitgevoerde projecten en klantbeoordelingen
- Het originele logobestand (nu nagetekend van een foto van de bus)

Beoordelingen zijn niet gevonden. Op de bus lijkt een webadres te staan dat op `l.nl` eindigt, mogelijk dwinstall.nl.
Dat is niet te lezen en ook niet via zoeken gevonden.

### Hoe de website daarmee omgaat

Alles wat niet bevestigd is, staat in `src/data/` met `bevestigd: false`. In de conceptversie is dat zichtbaar
gemarkeerd. Zodra `concept` op `false` gaat, **weigert de build** zolang er nog iets onbevestigd is. Zo kan een
verkeerd telefoonnummer of een verzonnen project niet per ongeluk online komen.

De diensten zijn een **voorstel** op basis van wat binnen elektrotechnische bouwinstallatie gebruikelijk is.
Beoordelingen en certificeringen staan er bewust niet op.

## 2. Doelgroep

| Wie | Situatie | Wat moet de site doen? |
|---|---|---|
| Huiseigenaar met een klus | Inductie, laadpaal, verbouwing, oude meterkast | Uitleggen wat er nodig is, offerte makkelijk maken |
| Huiseigenaar met een storing | Stroom valt uit, vaak op de telefoon | Direct bellen, zelf eerst veilig controleren |
| Ondernemer of verhuurder | Winkel, praktijk, kantoor, huurwoning | Laten zien dat zakelijk werk kan, duidelijk contact |
| Aannemer | Zoekt elektricien voor een project | Snel bedrijfsgegevens en contact vinden |

## 3. Markt en positionering

In Purmerend zijn tientallen elektriciens te vinden, veelal via vergelijkers als Werkspot, Slimster en Zoofy. Die
verkopen de aanvraag door aan meerdere bedrijven. Zoekvragen gaan vooral over groepenkast, laadpaal, extra groep en
storing.

**Positie:** de elektricien uit Purmerend zelf. Rechtstreeks contact in plaats van een tussenpartij, en heldere uitleg
in gewone taal. Dit is te onderbouwen zonder claims te verzinnen.

### Wat we van grote installatiebedrijven leren

Feenstra, Hoppenbrouwers en Kemkens zijn in de browser bekeken op 25 december 2026. Unica toonde een botcontrole; daar
zijn alleen de gepubliceerde teksten gebruikt. We nemen principes over, geen ontwerpen.

| Bedrijf | Wat werkt | Vertaling naar D.W. Install |
|---|---|---|
| Feenstra | Servicebalk boven het menu, "Direct naar", eigen bus en mensen in beeld | Balk met plaats, storingshulp en telefoon. Keuzebalk "Waar gaat het om?" onder de hero |
| Hoppenbrouwers | Grote foto's met tekst erin, donkerblauw, veel wit | Projecten als grote beelden, wissel tussen wit, lichtgrijs en donkerblauw |
| Kemkens | Dienstkeuze direct onder de hero, één knopkleur, contact op vaste plekken | Okergeel is alleen voor de belangrijkste actie, offerteknop in kop, hero, dienst en slot |
| Unica | Zakelijke toon, projecten als bewijs | Rustige typografie, projecten met een eigen pagina |

**Verschil:** deze bedrijven winnen op schaal (vestigingen, reviews, keurmerken). D.W. Install wint op nabijheid: u
spreekt de vakman zelf. Cijfers, sterren en keurmerken staan er niet op zolang ze niet aangetoond zijn.

## 4. Structuur

```
/                   hero, keuzebalk, introductie, groepenkast (diensten), waarom, projecten, werkwijze, vragen, offerte
/diensten           overzicht
/diensten/[dienst]  6 pagina's: uitleg, wanneer nodig, wat we doen, vragen, offerte met dienst vooringevuld
/projecten          portfolio
/projecten/[naam]   grote foto, situatie, uitvoering, volgend project
/over-ons           introductie, visie, werkwijze
/contact            gegevens, route, contactformulier
/offerte            offerteaanvraag
/stroomstoring      controlelijst: wat kunt u zelf veilig nagaan?
/privacy            privacyverklaring
```

Extra ten opzichte van de opdracht: losse dienstpagina's (vindbaarheid per dienst), stroomstoringshulp, vaste bel- en
offerteknop op mobiel, veelgestelde vragen, LocalBusiness-gegevens voor zoekmachines en de publicatiecontrole.

## 5. Designconcept: de groepenkast

Een groepenkast is het hart van elke elektrische installatie en het visitekaartje van een elektricien: netjes, logisch,
alles gelabeld. Dat is ook het idee achter de site.

- **Herkenbaar element.** De diensten staan als groepen in een kast. Een dienst openen zet de schakelaar om. Drie
  installatiedraden (bruin, blauw, groen-geel) verbinden de stappen van de werkwijze.
- **Logo.** Een huilende wolf voor een maan van horizontale strepen, zoals op de bus en het poloshirt. Het embleem in
  `src/assets/wolf.svg` is nagetekend van een foto. De letters op de bus zijn deels bedekt en niet nagemaakt: de naam
  staat in het lettertype van de site.
- **Kleur.** Wit en donkerblauw, met het blauw van de logoletters voor links en vlakken. Okergeel is het accent, uit de
  werkkleding op de hero-foto, en is voorbehouden aan de belangrijkste knoppen. Bruin, lichtblauw en groen-geel komen
  alleen in de installatiedraden voor. Het logoblauw is van een foto geschat.
- **Typografie.** Archivo, een stevige schreefloze letter. Koppen in de bredere snede, lopende tekst normaal.
- **Vorm.** Eén kleine afronding (4 px), zoals een inbouwkast. Schaduw alleen waar iets echt boven de pagina ligt: keuzebalk,
  groepenkast en formulier.
- **Beweging.** De draden trekken door tijdens het scrollen. Secties komen rustig in beeld, schakelaars klikken om,
  projectfoto's groeien door naar de detailpagina. Alles staat uit bij `prefers-reduced-motion`.

| Token | Waarde | Gebruik |
|---|---|---|
| `--wit` | `#FFFFFF` | paginavlak |
| `--kast` | `#F2F4F9` | afwisselende secties |
| `--nacht` | `#0C1538` | hero, paginakop, voettekst |
| `--merk` | `#2B369F` | links, offerteblok, logo |
| `--accent` | `#F9AB1D` | belangrijkste knoppen, iconen op donker |
| `--bruin`, `--blauw`, `--aarde`, `--geel` | `#7A4A2B`, `#2F7FD0`, `#1D7A48`, `#F0CF1D` | alleen draden |

## 6. Techniek

Astro (statische pagina's, geen framework in de browser), gewone CSS, zelf gehoste lettertypen. Paginaovergangen,
scrollanimaties, mobiel menu en uitklappers gebruiken standaard browserfuncties. Geen cookies, geen tracking en geen
ingesloten kaarten, dus ook geen cookiebanner.
