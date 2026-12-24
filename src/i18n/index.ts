import { PHRASES_CORE } from './phrasesCore';
import { PHRASES_PUBLIC } from './phrasesPublic';
import { PHRASES_PORTAL } from './phrasesPortal';
import { PHRASES_DEEP } from './phrasesDeepContent';
import { PHRASES_DASHBOARDS } from './phrasesDashboards';
import { PHRASES_PUBLIC_EXTRA } from './phrasesPublicExtra';
import { PHRASES_DATA } from './phrasesData';
import { PHRASES_PUBLIC_LONG } from './phrasesPublicLong';
import { PHRASES_PUBLIC_BULLETS } from './phrasesPublicBullets';
import { PHRASES_LIVE_FIXES } from './phrasesLiveFixes';
import type { PhraseEntry } from './domTranslator';

export const ALL_PHRASES: Record<string, PhraseEntry> = {
  ...PHRASES_CORE,
  ...PHRASES_PUBLIC,
  ...PHRASES_PORTAL,
  ...PHRASES_DEEP,
  ...PHRASES_DASHBOARDS,
  ...PHRASES_PUBLIC_EXTRA,
  ...PHRASES_DATA,
  ...PHRASES_PUBLIC_LONG,
  ...PHRASES_PUBLIC_BULLETS,
  ...PHRASES_LIVE_FIXES,
};

export { buildDict, startDomTranslation, translateSubtree } from './domTranslator';
export type { LangCode, PhraseEntry, TranslatorDict } from './domTranslator';
