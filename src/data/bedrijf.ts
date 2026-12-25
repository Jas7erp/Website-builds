// `concept: true` toont markeringen en houdt zoekmachines weg.
// Zet dit pas op `false` als alles hieronder klopt: de build stopt zolang er iets onbevestigd is.
export const concept = true;

export const bedrijf = {
  naam: 'D.W. Install',
  straat: 'Yellowstone 30',
  plaats: 'Purmerend',
  // Gevonden in online bedrijvengidsen, niet door D.W. Install bevestigd. Zie docs/analyse-en-concept.md.
  telefoon: { waarde: '06 24601931', bevestigd: false },
  kvk: { waarde: '37147159', bevestigd: false },
  // Niet gevonden.
  postcode: { waarde: '1448 [letters]', bevestigd: false },
  email: { waarde: '[e-mailadres]', bevestigd: false },
  btw: { waarde: '[btw-nummer]', bevestigd: false },
  bereikbaarheid: { waarde: '[openingstijden]', bevestigd: false },
  // Volledig webadres van de site, zonder slash aan het eind.
  website: { waarde: 'https://dwinstall.example', bevestigd: false },
  // Adres dat het formulier ontvangt (POST, multipart). Leeg = formulier controleert wel, maar verzendt niet.
  formulierUrl: { waarde: '', bevestigd: false },
  // Partij die formulieren verwerkt, genoemd in de privacyverklaring.
  formulierVerwerker: { waarde: '[naam van de formulierdienst of hostingpartij]', bevestigd: false },
  bewaartermijn: { waarde: '12 maanden', bevestigd: false },
};

export const telLink = `tel:+31${bedrijf.telefoon.waarde.replace(/\D/g, '').replace(/^0/, '')}`;

// Beloftes aan klanten. Alleen laten staan wat D.W. Install ook echt waarmaakt.
export const waarom = {
  bevestigd: false,
  punten: [
    { icoon: 'gesprek', titel: 'Rechtstreeks contact', tekst: 'U belt of mailt met D.W. Install zelf. Uw aanvraag gaat niet via een vergelijker naar andere bedrijven.' },
    { icoon: 'buurt', titel: 'Uit Purmerend', tekst: 'Gevestigd aan Yellowstone 30. Een vakman in de buurt, die de woningen hier kent.' },
    { icoon: 'uitleg', titel: 'Uitleg in gewone taal', tekst: 'U hoort wat er moet gebeuren, waarom dat nodig is en wat ook kan wachten.' },
    { icoon: 'label', titel: 'Netjes achtergelaten', tekst: 'Groepen gelabeld, installatie getest en de werkplek opgeruimd.' },
  ] as const,
};

export const werkwijze = {
  bevestigd: false,
  stappen: [
    { titel: 'U vertelt wat er speelt', tekst: 'Via het formulier of de telefoon. Een foto van de meterkast helpt vaak al op weg.' },
    { titel: 'We bekijken de situatie', tekst: 'Wat ligt er nu, wat is er nodig en waar moeten we rekening mee houden?' },
    { titel: 'U krijgt een offerte', tekst: 'Met een omschrijving van het werk en de prijs, zodat u weet waar u ja tegen zegt.' },
    { titel: 'We voeren het werk uit', tekst: 'Aangelegd, getest en uitgelegd. U weet daarna welke groep waarvoor is.' },
  ],
};
