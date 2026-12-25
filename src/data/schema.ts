import { bedrijf } from './bedrijf';

// Alleen bevestigde gegevens gaan mee naar zoekmachines.
const als = (g: { waarde: string; bevestigd: boolean }) => (g.bevestigd ? g.waarde : undefined);

export const bedrijfSchema = {
  '@type': 'Electrician',
  '@id': `${bedrijf.website.waarde}/#bedrijf`,
  name: bedrijf.naam,
  url: bedrijf.website.waarde,
  image: `${bedrijf.website.waarde}/og.jpg`,
  telephone: als(bedrijf.telefoon),
  email: als(bedrijf.email),
  address: {
    '@type': 'PostalAddress',
    streetAddress: bedrijf.straat,
    postalCode: als(bedrijf.postcode),
    addressLocality: bedrijf.plaats,
    addressCountry: 'NL',
  },
};
