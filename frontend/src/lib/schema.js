import { FACEBOOK_URL, GOOGLE_PROFILE_URL, INSTAGRAM_URL, LINKEDIN_URL, YOUTUBE_URL, OG_IMAGE, PHONE_E164, SITE_URL } from './site';
import { SERVED_TOWNS } from './region';

const net = (price) => Number(String(price).replace(/\s/g, ''));

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#firma`,
  name: 'VisiLogo',
  url: SITE_URL,
  image: OG_IMAGE,
  logo: `${SITE_URL}/logo512.png`,
  telephone: PHONE_E164,
  priceRange: '290–6900 zł',
  description:
    'Strony internetowe i naprawa stron dla firm z całej Polski, zdalnie. Stała cena, bezpłatna diagnoza, opieka po starcie.',
  founder: { '@type': 'Person', name: 'Michał Pakuła' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kielce',
    addressRegion: 'świętokrzyskie',
    addressCountry: 'PL',
  },
  areaServed: [
    { '@type': 'Country', name: 'Polska' },
    { '@type': 'AdministrativeArea', name: 'województwo świętokrzyskie' },
    ...SERVED_TOWNS.map(([name]) => ({ '@type': 'City', name })),
  ],
  sameAs: [GOOGLE_PROFILE_URL, FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL, LINKEDIN_URL],
};

export const serviceSchema = ({ name, description, path, plans, area = { '@type': 'Country', name: 'Polska' } }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${SITE_URL}${path}`,
  provider: { '@id': `${SITE_URL}/#firma` },
  areaServed: area,
  offers: plans.map((plan) => ({
    '@type': 'Offer',
    name: plan.name,
    description: plan.desc,
    priceSpecification: { '@type': 'PriceSpecification', minPrice: net(plan.price), priceCurrency: 'PLN' },
    url: `${SITE_URL}/zamowienie/${plan.id}`,
  })),
});

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const crumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'VisiLogo', path: '/' }, ...items].map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});
