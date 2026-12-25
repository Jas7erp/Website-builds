// Voorstel op basis van wat bij elektrotechnische bouwinstallatie (SBI 43.21) hoort.
// Zet `bevestigd` op true zodra D.W. Install de dienst levert, of verwijder de dienst.
export interface Dienst {
  slug: string;
  bevestigd: boolean;
  titel: string;
  kop: string;
  kort: string;
  intro: string;
  foto: string;
  alt: string;
  voordelen: string[];
  wanneer: string[];
  werk: { titel: string; tekst: string }[];
  vragen: { vraag: string; antwoord: string }[];
}

export const diensten: Dienst[] = [
  {
    slug: 'groepenkast',
    bevestigd: false,
    titel: 'Groepenkast',
    kop: 'Groepenkast vervangen of uitbreiden',
    kort: 'Een nieuwe kast, extra groepen of een aparte groep voor koken, laden of verwarmen.',
    intro: 'De groepenkast verdeelt en beveiligt alle stroom in uw pand. Is de kast verouderd of vol, dan is dat de eerste plek om aan te pakken.',
    foto: 'groepenkast',
    alt: 'Open verdeelkast met een rij automaten en gekleurde bedrading',
    voordelen: ['Overbelasting en lekstroom worden op tijd uitgeschakeld', 'Ruimte voor inductie, een laadpaal of een warmtepomp', 'U ziet direct welke groep waarvoor is'],
    wanneer: [
      'U hebt nog een kast met draaistoppen of zonder aardlekschakelaar',
      'U gaat elektrisch koken en hebt een kookgroep nodig',
      'Er komt een laadpaal, warmtepomp of zonnepanelen bij',
      'Eén groep valt regelmatig uit als er meer apparaten aanstaan',
    ],
    werk: [
      { titel: 'Kast vervangen', tekst: 'De oude kast eruit, een nieuwe met aardlekbeveiliging en voldoende groepen erin.' },
      { titel: 'Groepen toevoegen', tekst: 'Een extra groep of kookgroep in de bestaande kast, als daar ruimte voor is.' },
      { titel: 'Meten en labelen', tekst: 'Na het werk wordt de installatie getest en krijgt elke groep een duidelijke omschrijving.' },
    ],
    vragen: [
      { vraag: 'Hoe weet ik of mijn groepenkast verouderd is?', antwoord: 'Draaistoppen, een kast zonder aardlekschakelaar of een kast zonder vrije ruimte zijn duidelijke signalen. Maak een foto van de open meterkast en stuur die mee met uw aanvraag.' },
      { vraag: 'Moet de stroom eraf tijdens het vervangen?', antwoord: 'Ja. Bij het vervangen van de kast is er een deel van de dag geen stroom. Houd rekening met uw koelkast, internet en thuiswerken.' },
      { vraag: 'Heb ik een zwaardere aansluiting nodig?', antwoord: 'Dat hangt af van wat u tegelijk gebruikt. Een aansluiting met drie fasen vraagt u aan bij uw netbeheerder. De groepenkast moet daar dan op aangepast zijn.' },
    ],
  },
  {
    slug: 'stopcontacten-en-bedrading',
    bevestigd: false,
    titel: 'Stopcontacten en bedrading',
    kop: 'Stopcontacten, schakelaars en bedrading',
    kort: 'Aanleggen, verplaatsen of vernieuwen. Van één extra stopcontact tot een complete verbouwing.',
    intro: 'Op de juiste plek een stopcontact, een schakelaar waar u hem verwacht en leidingen die na de verbouwing onzichtbaar zijn.',
    foto: 'bedrading',
    alt: 'Twee inbouwdozen met gekleurde draden in een muur tijdens een verbouwing',
    voordelen: ['Geen verlengsnoeren en stekkerdozen meer nodig', 'Geaarde stopcontacten waar dat hoort', 'Leidingen netjes weggewerkt'],
    wanneer: [
      'U verbouwt een keuken, badkamer of zolder',
      'U gebruikt overal verlengsnoeren en stekkerdozen',
      'Stopcontacten zijn niet geaard of zitten los',
      'U wilt de bedrading in een ouder huis laten vernieuwen',
    ],
    werk: [
      { titel: 'Plan per ruimte', tekst: 'Vooraf bepalen waar stopcontacten, schakelaars en lichtpunten komen, voordat de muren dichtgaan.' },
      { titel: 'Leidingen en dozen', tekst: 'Sleuven, buizen en inbouwdozen, of opbouw waar hakken niet kan.' },
      { titel: 'Afmontage', tekst: 'Schakelaars en stopcontacten recht en in lijn geplaatst, nadat het stuc- en schilderwerk klaar is.' },
    ],
    vragen: [
      { vraag: 'Wanneer schakel ik een elektricien in bij een verbouwing?', antwoord: 'Zo vroeg mogelijk, in elk geval voordat er gestuukt wordt. Leidingen verplaatsen is daarna veel meer werk.' },
      { vraag: 'Kan een ongeaard stopcontact geaard worden?', antwoord: 'Vaak wel, maar dan moet er een aardedraad naar de meterkast lopen. Alleen het stopcontact vervangen is niet genoeg.' },
    ],
  },
  {
    slug: 'verlichting',
    bevestigd: false,
    titel: 'Verlichting',
    kop: 'Verlichting binnen en buiten',
    kort: 'Inbouwspots, dimmers, buitenlampen en lichtpunten op de plek waar u ze nodig hebt.',
    intro: 'Goed licht begint bij het lichtpunt en de schakelaar, niet bij de lamp. We leggen aan wat er in de kamer nodig is.',
    foto: 'verlichting',
    alt: 'Keuken met donkergroen eiland, twee hanglampen en ledlicht onder de kasten',
    voordelen: ['Licht precies waar u kookt, werkt of leest', 'Te dimmen of vanzelf aan en uit', 'Laag verbruik met ledlampen'],
    wanneer: [
      'U krijgt een nieuw plafond en wilt inbouwspots',
      'Uw ledlampen knipperen of zoemen aan de dimmer',
      'U wilt verlichting bij de voordeur, in de tuin of langs de oprit',
      'Een lichtpunt zit op de verkeerde plek',
    ],
    werk: [
      { titel: 'Spots en lichtpunten', tekst: 'Inbouwspots, wandlampen en hanglampen aansluiten of verplaatsen.' },
      { titel: 'Dimmers en sensoren', tekst: 'Een dimmer die bij uw ledlampen past, of licht dat aangaat als u binnenkomt.' },
      { titel: 'Buitenverlichting', tekst: 'Bekabeling en aansluitpunten die geschikt zijn voor buiten.' },
    ],
    vragen: [
      { vraag: 'Waarom knipperen mijn ledlampen aan de dimmer?', antwoord: 'Meestal past de dimmer niet bij het lage vermogen van ledlampen. Een dimmer die voor led bedoeld is, lost dat vaak op.' },
      { vraag: 'Kunnen inbouwspots in elk plafond?', antwoord: 'Er moet genoeg ruimte boven het plafond zijn en de spots moeten hun warmte kwijt kunnen. Bij een betonnen plafond is een verlaagd plafond of opbouw nodig.' },
    ],
  },
  {
    slug: 'laadpaal',
    bevestigd: false,
    titel: 'Laadpaal',
    kop: 'Laadpaal thuis of op de zaak',
    kort: 'Een laadpunt op eigen terrein, met een eigen groep en afgestemd op uw aansluiting.',
    intro: 'Een laadpaal vraagt urenlang veel vermogen. Daarom begint de installatie niet bij de paal, maar in de meterkast.',
    foto: 'laadpaal',
    alt: 'Laadpunt aan een bakstenen gevel met een aangesloten auto op de oprit',
    voordelen: ['Sneller laden dan via een gewoon stopcontact', 'Een eigen beveiligde groep voor de auto', 'Minder kans op overbelasting met load balancing'],
    wanneer: [
      'U rijdt elektrisch of gaat dat binnenkort doen',
      'U laadt nu via een gewoon stopcontact',
      'U wilt laden zonder dat de hoofdzekering eruit gaat',
      'U wilt laadpunten voor medewerkers of bezoekers',
    ],
    werk: [
      { titel: 'Aansluiting controleren', tekst: 'Eén of drie fasen, vrije ruimte in de kast en de route van de kabel naar buiten.' },
      { titel: 'Eigen groep', tekst: 'De laadpaal krijgt een eigen beveiligde groep in de meterkast.' },
      { titel: 'Verdelen van vermogen', tekst: 'Met load balancing laadt de auto langzamer als u thuis veel stroom gebruikt.' },
    ],
    vragen: [
      { vraag: 'Kan een laadpaal op een aansluiting met één fase?', antwoord: 'Ja, laden gaat dan langzamer. Met drie fasen kan de auto sneller laden, als de auto dat zelf ook ondersteunt.' },
      { vraag: 'Kan het als ik aan de openbare weg parkeer?', antwoord: 'Een eigen laadpaal hoort op eigen terrein. Voor een openbare laadpaal informeert u bij de gemeente.' },
    ],
  },
  {
    slug: 'storing',
    bevestigd: false,
    titel: 'Storing',
    kop: 'Storing opsporen en verhelpen',
    kort: 'Een groep die steeds uitvalt of een stopcontact dat het niet meer doet. We zoeken de oorzaak.',
    intro: 'Een groep die uitvalt, doet precies wat hij moet doen: uitschakelen voordat het misgaat. De vraag is waardoor.',
    foto: 'storing',
    alt: 'Handen die met een multimeter de spanning op een stopcontact meten',
    voordelen: ['U weet wat de oorzaak was', 'Geen onderdelen vervangen die nog goed zijn', 'Duidelijk wat nu moet en wat kan wachten'],
    wanneer: [
      'De aardlekschakelaar springt er steeds uit',
      'Een deel van het huis heeft geen stroom',
      'Een stopcontact of schakelaar wordt warm of knettert',
      'Het licht flikkert zonder duidelijke reden',
    ],
    werk: [
      { titel: 'Meten', tekst: 'Per groep nagaan waar het probleem zit, in plaats van op goed geluk onderdelen vervangen.' },
      { titel: 'Herstellen', tekst: 'De kapotte verbinding, kabel of het onderdeel vervangen.' },
      { titel: 'Uitleggen', tekst: 'U hoort wat de oorzaak was en of er nog iets aandacht nodig heeft.' },
    ],
    vragen: [
      { vraag: 'Wat kan ik zelf controleren?', antwoord: 'Vaak kunt u zelf achterhalen welke groep of welk apparaat de oorzaak is. Volg daarvoor de controlelijst bij stroomstoring.' },
      { vraag: 'Een stopcontact wordt warm. Kan ik wachten?', antwoord: 'Nee. Haal de stekkers eruit, zet de groep uit en gebruik het stopcontact niet meer totdat het is nagekeken.' },
    ],
  },
  {
    slug: 'zakelijk',
    bevestigd: false,
    titel: 'Zakelijk',
    kop: 'Elektra voor winkel, praktijk en kantoor',
    kort: 'Aanleg, uitbreiding en aanpassing van de installatie in kleine bedrijfspanden.',
    intro: 'Een nieuwe indeling, meer werkplekken of andere verlichting. We stemmen het werk af op de uren waarop u open bent.',
    foto: 'zakelijk',
    alt: 'Lichte kantoorruimte met zitplekken en een staande lamp',
    voordelen: ['Genoeg groepen voor uw apparatuur', 'Werk gepland rond uw openingstijden', 'Laag verbruik met ledverlichting'],
    wanneer: [
      'U opent of verhuist een winkel, praktijk of kantoor',
      'Er komen werkplekken of machines bij',
      'U wilt de verlichting vervangen door led',
      'U verhuurt woningen en wilt de elektra op orde hebben',
    ],
    werk: [
      { titel: 'Nieuwe inrichting', tekst: 'Stroom, verlichting en aansluitpunten volgens de indeling van uw pand.' },
      { titel: 'Uitbreiden', tekst: 'Extra groepen en kabelgoten voor apparatuur of werkplekken.' },
      { titel: 'Verlichting vervangen', tekst: 'Oude armaturen eruit, ledverlichting erin.' },
    ],
    vragen: [
      { vraag: 'Kan het werk buiten openingstijden?', antwoord: 'Geef bij uw aanvraag aan wanneer het pand beschikbaar is. Dan houden we daar in de planning en de offerte rekening mee.' },
      { vraag: 'Wat hebt u nodig voor een offerte?', antwoord: 'Een plattegrond of schets, foto’s van de meterkast en een lijst van wat er moet komen. Hoe concreter, hoe preciezer de offerte.' },
    ],
  },
];
