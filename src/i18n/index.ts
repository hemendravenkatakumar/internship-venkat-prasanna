import { PHRASES_CORE } from './phrasesCore';
import { PHRASES_PUBLIC } from './phrasesPublic';
import { PHRASES_PORTAL } from './phrasesPortal';
import { PHRASES_DEEP } from './phrasesDeepContent';
import type { PhraseEntry } from './domTranslator';

export const ALL_PHRASES: Record<string, PhraseEntry> = {
  ...PHRASES_CORE,
  ...PHRASES_PUBLIC,
  ...PHRASES_PORTAL,
  ...PHRASES_DEEP,
};

export { buildDict, startDomTranslation, translateSubtree } from './domTranslator';
export type { LangCode, PhraseEntry, TranslatorDict } from './domTranslator';
