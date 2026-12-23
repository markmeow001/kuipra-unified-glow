/**
 * The services Kuipra offers, in display order. Each service's copy lives
 * in its own file in this folder.
 */
import { brandStrategy } from './brand-strategy.ts';
import { chineseMarketing } from './chinese-marketing.ts';
import { contentCreation } from './content-creation.ts';
import { localSeoGeo } from './local-seo-geo.ts';
import { socialMediaManagement } from './social-media-management.ts';
import { webDesign } from './web-design.ts';
import type { Service } from './types.ts';

export type { Service } from './types.ts';

export const SERVICES: Service[] = [
  socialMediaManagement,
  contentCreation,
  brandStrategy,
  webDesign,
  localSeoGeo,
  chineseMarketing,
];
