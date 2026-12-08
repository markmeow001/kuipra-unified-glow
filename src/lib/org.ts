// One schema.org identity for Kuipra across every page. The homepage
// (public/index.html) declares the full MarketingAgency node under this @id;
// every other JSON-LD block that mentions Kuipra points at the same @id so
// search engines and AI crawlers merge them into a single entity.
export const ORG_ID = 'https://www.kuipra.ca/#organization';

// Keep in sync with the sameAs list in public/index.html.
export const ORG_SAME_AS = [
  'https://www.facebook.com/kuipra',
  'https://www.instagram.com/kuipra_communications/',
];
