/**
 * Company facts shown on the About page and on every service page.
 *
 * Both homepages (public/index.html and scripts/generate-zh-homepage.mjs)
 * carry their own copies of the founding year, service area, team, phone
 * and email, so a change here has to be made there as well.
 */
export type Lang = 'en' | 'zh';

export interface TeamMember {
  name: string;
  role: string;
}

export interface CompanyFacts {
  basedIn: string;
  serviceArea: string;
  languages: string;
  /** The first member leads the company. */
  team: TeamMember[];
}

export const COMPANY_NAME = 'Kuipra Communications';
export const FOUNDED = '2025';
export const EMAIL = 'info@kuipra.ca';
export const PHONE = { display: '672-964-1888', href: 'tel:+16729641888' };

export const COMPANY: Record<Lang, CompanyFacts> = {
  en: {
    basedIn: 'Greater Vancouver, British Columbia, Canada',
    serviceArea:
      'Vancouver, Burnaby, Richmond, Surrey and across BC — with remote collaboration Canada-wide',
    languages: 'English, Traditional and Simplified Chinese',
    team: [
      { name: 'Charlene Ling', role: 'Principal Consultant' },
      { name: 'Robert Chu', role: 'Principal Creative Strategist' },
      { name: 'Josh Hung', role: 'Visual Lead & Creative Producer' },
    ],
  },
  zh: {
    basedIn: '大溫哥華地區，BC 省，加拿大',
    serviceArea: '溫哥華、本拿比、列治文、素里與 BC 省各地；支援全加拿大遠端合作',
    languages: '英文、繁體中文、簡體中文',
    team: [
      { name: 'Charlene Ling', role: '首席顧問' },
      { name: 'Robert Chu', role: '首席創意策略師' },
      { name: 'Josh Hung', role: '視覺總監 / 創意製片' },
    ],
  },
};
