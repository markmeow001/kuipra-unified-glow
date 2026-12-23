/**
 * What every service page shows in addition to the service's own copy:
 * the company facts block, the questions all services share, and the
 * articles it links to.
 */
import {
  COMPANY,
  COMPANY_NAME,
  EMAIL,
  FOUNDED,
  PHONE,
  type Lang,
  type TeamMember,
} from '../data/company.ts';
import type { Service } from '../data/services';

export interface FactRow {
  label: string;
  value: string;
  /** Set when the value should be a link (phone, email). */
  href?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

const FACT_LABELS: Record<Lang, Record<'area' | 'languages' | 'founded' | 'team' | 'phone' | 'email', string>> = {
  en: {
    area: 'Service area',
    languages: 'Languages',
    founded: 'Founded',
    team: 'Team',
    phone: 'Phone',
    email: 'Email',
  },
  zh: {
    area: '服務區域',
    languages: '工作語言',
    founded: '成立年份',
    team: '團隊',
    phone: '電話',
    email: 'Email',
  },
};

const withRole = (lang: Lang) =>
  ({ name, role }: TeamMember): string =>
    lang === 'zh' ? `${name}（${role}）` : `${name} (${role})`;

/** Rows of the "At a glance" block, in display order. */
export function serviceFacts(lang: Lang): FactRow[] {
  const company = COMPANY[lang];
  const label = FACT_LABELS[lang];
  return [
    { label: label.area, value: company.serviceArea },
    { label: label.languages, value: company.languages },
    { label: label.founded, value: FOUNDED },
    {
      label: label.team,
      value: company.team.map(withRole(lang)).join(lang === 'zh' ? '、' : ', '),
    },
    { label: label.phone, value: PHONE.display, href: PHONE.href },
    { label: label.email, value: EMAIL, href: `mailto:${EMAIL}` },
  ];
}

/**
 * Questions every service page answers. The area answers restate
 * COMPANY[lang].serviceArea as a sentence: keep the two in step.
 */
function sharedFaq(lang: Lang): FaqItem[] {
  const [lead, ...others] = COMPANY[lang].team;
  if (lang === 'zh') {
    return [
      {
        q: '你們服務哪些地區？',
        a: `${COMPANY_NAME} 位於大溫哥華，服務溫哥華、本拿比、列治文、素里與 BC 省各地的商家，也支援全加拿大遠端合作。`,
      },
      {
        q: 'Kuipra 的團隊有哪些人？',
        a: `${COMPANY_NAME} 由${lead.role} ${lead.name} 帶領，團隊成員還有 ${others
          .map(withRole(lang))
          .join('和 ')}。團隊中英雙語，涵蓋策略、內容、設計與開發。`,
      },
    ];
  }
  return [
    {
      q: 'Which areas do you serve?',
      a: `${COMPANY_NAME} is based in Greater Vancouver and works with businesses in Vancouver, Burnaby, Richmond, Surrey and across BC, with remote collaboration Canada-wide.`,
    },
    {
      q: 'Who is on the Kuipra team?',
      a: `${COMPANY_NAME} is led by ${lead.role} ${lead.name}, with ${others
        .map(withRole(lang))
        .join(' and ')}. The team is bilingual and covers strategy, content, design and development.`,
    },
  ];
}

/** The service's own questions, followed by the ones all services share. */
export function serviceFaq(service: Service, lang: Lang): FaqItem[] {
  return [...service[lang].faq, ...sharedFaq(lang)];
}

/** How many article cards the related row holds. */
const RELATED_MAX = 4;

export interface ServicePosts<P> {
  /** The client case study, when the service has one and it is live. */
  caseStudy?: P;
  /** The service's own picks first, then the newest other articles. */
  related: P[];
}

/**
 * Chooses the articles a service page links to, from the live posts of its
 * language (newest first). An article missing from that list is left out,
 * so a scheduled or draft article is never linked.
 */
export function pickServicePosts<P extends { id: string }>(
  service: Pick<Service, 'related' | 'caseStudy'>,
  lang: Lang,
  livePosts: readonly P[],
): ServicePosts<P> {
  const find = (slug: string) => livePosts.find((post) => post.id === `${lang}/${slug}`);
  const caseStudy = service.caseStudy ? find(service.caseStudy) : undefined;
  const named = service.related
    .map(find)
    .filter((post): post is P => post !== undefined && post !== caseStudy);
  const others = livePosts.filter((post) => post !== caseStudy && !named.includes(post));
  return { caseStudy, related: [...named, ...others].slice(0, RELATED_MAX) };
}
