// VOORBEELDEN: dit is geen werk van D.W. Install. Vervang tekst en foto door een eigen project
// en zet `bevestigd` op true. Een lege lijst verbergt het projectenblok op de homepage.
export interface Project {
  slug: string;
  bevestigd: boolean;
  titel: string;
  dienst: string;
  pand: string;
  foto: string;
  alt: string;
  kort: string;
  situatie: string;
  uitvoering: string[];
}

export const projecten: Project[] = [
  {
    slug: 'verbouwing-jaren-dertig-woning',
    bevestigd: false,
    titel: 'Nieuwe elektra in een jaren dertig woning',
    dienst: 'stopcontacten-en-bedrading',
    pand: 'Woonhuis',
    foto: 'project-woonhuis',
    alt: 'Woonkamer met gele fauteuil, staande lamp en houten vloer',
    kort: 'Bedrading vernieuwd tijdens de verbouwing van de begane grond.',
    situatie: 'Beschrijf hier hoe de installatie eruitzag en wat de klant wilde. Bijvoorbeeld: oude bedrading, te weinig stopcontacten en een verbouwing die al gepland stond.',
    uitvoering: ['Welke leidingen en groepen zijn aangelegd', 'Hoeveel stopcontacten, schakelaars en lichtpunten', 'Wat het werk bijzonder of lastig maakte'],
  },
  {
    slug: 'laadpunt-op-eigen-oprit',
    bevestigd: false,
    titel: 'Laadpunt op eigen oprit',
    dienst: 'laadpaal',
    pand: 'Twee-onder-een-kapwoning',
    foto: 'project-laadpunt',
    alt: 'Laadstekker in een elektrische auto',
    kort: 'Een laadpunt met eigen groep, van meterkast tot oprit.',
    situatie: 'Beschrijf hier de wens van de klant en de aansluiting die er lag. Bijvoorbeeld: een elektrische auto op komst en een meterkast zonder vrije groep.',
    uitvoering: ['Welk type laadpunt en welke groep', 'Hoe de kabel van meterkast naar oprit loopt', 'Hoe het vermogen met de rest van het huis wordt verdeeld'],
  },
  {
    slug: 'verlichting-koffiebar',
    bevestigd: false,
    titel: 'Verlichting in een koffiebar',
    dienst: 'zakelijk',
    pand: 'Horeca',
    foto: 'project-koffiebar',
    alt: 'Koffiebar met hanglampen boven een houten toonbank',
    kort: 'Sfeerlicht boven de bar en genoeg stroom voor de apparatuur.',
    situatie: 'Beschrijf hier het pand en de vraag van de ondernemer. Bijvoorbeeld: te weinig groepen voor de koffiemachine en te weinig licht aan de bar.',
    uitvoering: ['Welke lichtpunten zijn aangelegd', 'Hoe de groepen zijn verdeeld', 'Hoe het werk is gepland rond de openingstijden'],
  },
];
