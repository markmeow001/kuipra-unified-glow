/** The shape of a service and of its copy in one language. */
interface ServiceLocale {
  /** Short service name: navigation, cards, breadcrumbs and llms.txt. */
  name: string;
  /** Page H1: the service and the city, in the words people search with. */
  heading: string;
  /** Opening sentence that stands on its own: who, where, for whom, what. */
  lede: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  intro: string;
  pains: string[];
  deliverables: string[];
  process: { title: string; body: string }[];
  faq: { q: string; a: string }[];
}

export interface Service {
  slug: string;
  /** Value matching the homepage contact-form "service" select option. */
  formValue: string;
  /** Related journal article slugs (language-neutral). */
  related: string[];
  /** Journal slug of a client case study that shows this service at work. */
  caseStudy?: string;
  en: ServiceLocale;
  zh: ServiceLocale;
}
