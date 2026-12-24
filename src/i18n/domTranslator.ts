/**
 * React-safe DOM Phrase Translator
 * Translates all visible text nodes, SVG chart <text> labels, and form attributes
 * (placeholder, title, aria-label) across every route, both dashboards, modals, tabs,
 * and dynamic state changes without breaking React reconciliation.
 *
 * - Stores original English text in WeakMaps so switching en <-> te <-> hi <-> en
 *   always restores the exact original English text.
 * - Tracks the last text written by the translator so dynamic React updates
 *   refresh the baseline cleanly instead of getting overwritten by stale text.
 * - Handles exact matches, case-insensitive matches, numbered/punctuated labels,
 *   AND dynamic compound templates ("Industry: ...", "Work Order #...", "2 of 4 requests completed", etc.).
 */

export type LangCode = 'en' | 'te' | 'hi';

export interface PhraseEntry {
  te: string;
  hi: string;
}

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'CODE',
  'PRE',
  'TEXTAREA',
  'PATH',
  'RECT',
  'CIRCLE',
  'LINE',
  'POLYLINE',
  'POLYGON',
]);

// Elements whose *attributes* (placeholder, title, aria-label) must still translate
const SKIP_ATTR_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'CODE',
  'PRE',
  'PATH',
  'RECT',
  'CIRCLE',
  'LINE',
  'POLYLINE',
  'POLYGON',
]);

const ATTRS = ['placeholder', 'title', 'aria-label'] as const;

const originalTextMap = new WeakMap<Text, string>();
const lastWrittenTextMap = new WeakMap<Text, string>();
const originalAttrMap = new WeakMap<Element, Map<string, string>>();
const lastWrittenAttrMap = new WeakMap<Element, Map<string, string>>();

function normalize(str: string): string {
  return str.replace(/\s+/g, ' ').trim();
}

function shouldSkipText(str: string): boolean {
  if (!str || str.length < 2) return true;
  if (!/[A-Za-z]{2,}/.test(str)) return true;
  if (/^[\w.+-]+@[\w.-]+\.\w+$/.test(str)) return true;
  if (/^(https?:\/\/|mailto:|tel:|\/images\/)/i.test(str)) return true;
  if (/^37[A-Z0-9]{13}$/.test(str)) return true;
  return false;
}

function isInsideSkipped(node: Node | null): boolean {
  let el: Element | null = node instanceof Element ? node : node?.parentElement ?? null;
  while (el) {
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.getAttribute('data-no-translate') === 'true') return true;
    if (el.getAttribute('contenteditable') === 'true') return true;
    el = el.parentElement;
  }
  return false;
}

export interface TranslatorDict {
  lang: 'te' | 'hi';
  exact: Map<string, string>;
  lower: Map<string, string>;
}

export function buildDict(
  entries: Record<string, PhraseEntry>,
  lang: 'te' | 'hi',
  contextEn?: Record<string, string>,
  contextTarget?: Record<string, string>
): TranslatorDict {
  const exact = new Map<string, string>();
  const lower = new Map<string, string>();

  const register = (en: string, target: string) => {
    const enNorm = normalize(en);
    const tNorm = target?.trim();
    if (!enNorm || !tNorm || enNorm === tNorm) return;
    if (!/[A-Za-z]{2,}/.test(enNorm)) return;
    exact.set(enNorm, tNorm);
    const l = enNorm.toLowerCase();
    if (!lower.has(l)) lower.set(l, tNorm);
  };

  if (contextEn && contextTarget) {
    for (const key of Object.keys(contextEn)) {
      const enVal = contextEn[key];
      const targetVal = contextTarget[key];
      if (enVal && targetVal) {
        register(enVal, targetVal);
      }
    }
  }

  for (const [en, pair] of Object.entries(entries)) {
    if (pair && pair[lang]) {
      register(en, pair[lang]);
    }
  }

  return { lang, exact, lower };
}

function maybeTranslateTerm(term: string, dict: TranslatorDict): string {
  const clean = normalize(term);
  if (!clean) return term;
  return dict.exact.get(clean) ?? dict.lower.get(clean.toLowerCase()) ?? clean;
}

function translateDynamicPattern(norm: string, dict: TranslatorDict): string | null {
  const te = dict.lang === 'te';
  let m: RegExpMatchArray | null;

  // Dynamic prefixes with values
  if ((m = norm.match(/^Industry:\s*(.+)$/i))) {
    return `${te ? 'పరిశ్రమ' : 'उद्योग'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Sector:\s*(.+)$/i))) {
    return `${te ? 'విభాగం' : 'सेक्टर'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Model:\s*(.+)$/i))) {
    return `${te ? 'మోడల్' : 'मॉडल'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Category:\s*(.+)$/i))) {
    return `${te ? 'వర్గం' : 'श्रेणी'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Specs:\s*(.+)$/i))) {
    return `${te ? 'స్పెసిఫికేషన్లు' : 'विनिर्देश'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Location:\s*(.+)$/i))) {
    return `${te ? 'స్థలం' : 'स्थान'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Status:\s*(.+)$/i))) {
    return `${te ? 'స్థితి' : 'स्थिति'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Shift:\s*(.+)$/i))) {
    return `${te ? 'షిఫ్ట్' : 'शिफ्ट'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Due:\s*(.+)$/i))) {
    return `${te ? 'గడువు' : 'देय'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Examples:\s*(.+)$/i))) {
    return `${te ? 'ఉదాహరణలు' : 'उदाहरण'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Machine in\s+(.+)$/i))) {
    return te ? `${m[1]} లోని యంత్రం` : `${m[1]} में मशीन`;
  }
  if ((m = norm.match(/^Work Order\s*#(.+)$/i))) {
    return `${te ? 'వర్క్ ఆర్డర్' : 'वर्क ऑर्डर'} #${m[1]}`;
  }
  if ((m = norm.match(/^Contract\s*#(.+)$/i))) {
    return `${te ? 'ఒప్పందం' : 'अनुबंध'} #${m[1]}`;
  }
  if ((m = norm.match(/^Protocol\s*#(.+)$/i))) {
    return `${te ? 'ప్రోటోకాల్' : 'प्रोटोकॉल'} #${m[1]}`;
  }
  if ((m = norm.match(/^Engineer:\s*(.+)$/i))) {
    return `${te ? 'ఇంజనీర్' : 'इंजीनियर'}: ${m[1]}`;
  }
  if ((m = norm.match(/^(\d+)\s+of\s+(\d+)\s+requests completed$/i))) {
    return te
      ? `${m[2]} లో ${m[1]} అభ్యర్థనలు పూర్తయ్యాయి`
      : `${m[2]} में से ${m[1]} अनुरोध पूर्ण`;
  }
  if ((m = norm.match(/^(\d+)\s+tickets in progress$/i))) {
    return te ? `${m[1]} టికెట్లు పురోగతిలో ఉన్నాయి` : `${m[1]} टिकट प्रगति पर हैं`;
  }
  if ((m = norm.match(/^(\d+)\s+units in next 7 days$/i))) {
    return te ? `రాబోయే 7 రోజుల్లో ${m[1]} యూనిట్లు` : `अगले 7 दिनों में ${m[1]} यूनिट`;
  }
  if ((m = norm.match(/^(\d+)\s+registered units$/i))) {
    return te ? `${m[1]} నమోదిత యూనిట్లు` : `${m[1]} पंजीकृत यूनिट`;
  }
  if ((m = norm.match(/^(\d+)\s+awaiting schedule$/i))) {
    return te ? `షెడ్యూల్ కోసం ${m[1]} వేచి ఉన్నాయి` : `शेड्यूल की प्रतीक्षा में ${m[1]}`;
  }
  if ((m = norm.match(/^(\d+)\s+confirmed visit dates$/i))) {
    return te ? `${m[1]} నిర్ధారించిన సందర్శన తేదీలు` : `${m[1]} पुष्ट विज़िट तिथियां`;
  }
  if ((m = norm.match(/^(\d+)%\s+under allocated annual budget$/i))) {
    return te
      ? `కేటాయించిన వార్షిక బడ్జెట్ కంటే ${m[1]}% తక్కువ`
      : `आवंटित वार्षिक बजट से ${m[1]}% कम`;
  }
  if ((m = norm.match(/^Targeting\s*>\s*(\d+)%\s+scheduled preventive work$/i))) {
    return te
      ? `>${m[1]}% షెడ్యూల్ నివారణ పనుల లక్ష్యం`
      : `>${m[1]}% निर्धारित निवारक कार्य का लक्ष्य`;
  }
  if ((m = norm.match(/^Industry benchmark:\s*(.+)$/i))) {
    return `${te ? 'పరిశ్రమ బెంచ్‌మార్క్' : 'उद्योग बेंचमार्क'}: ${m[1]}`;
  }
  if ((m = norm.match(/^(\d[\d,]*)\s+hrs$/i))) {
    return `${m[1]} ${te ? 'గంటలు' : 'घंटे'}`;
  }
  if ((m = norm.match(/^Operating:\s*([\d,]+)\s*hrs$/i))) {
    return `${te ? 'పని గంటలు' : 'परिचालन'}: ${m[1]} ${te ? 'గంటలు' : 'घंटे'}`;
  }
  if ((m = norm.match(/^([+-]?\d+(?:\.\d+)?%)\s+this month$/i))) {
    return te ? `ఈ నెల ${m[1]}` : `इस माह ${m[1]}`;
  }
  if ((m = norm.match(/^([+-]?\d+)\s+mins$/i))) {
    return `${m[1]} ${te ? 'నిమిషాలు' : 'मिनट'}`;
  }
  if ((m = norm.match(/^Due in\s+(\d+)\s+Days$/i))) {
    return te ? `${m[1]} రోజుల్లో గడువు` : `${m[1]} दिनों में देय`;
  }
  if ((m = norm.match(/^(\d+)\s+days?$/i))) {
    return `${m[1]} ${te ? 'రోజులు' : 'दिन'}`;
  }
  if ((m = norm.match(/^(\d+)\s+years?$/i))) {
    return `${m[1]} ${te ? 'సంవత్సరాలు' : 'वर्ष'}`;
  }
  if ((m = norm.match(/^(\d+)\+\s+years?$/i))) {
    return `${m[1]}+ ${te ? 'సంవత్సరాలు' : 'वर्ष'}`;
  }
  if ((m = norm.match(/^Showing\s+(\d+)\s+of\s+(\d+)/i))) {
    return te ? `${m[2]} లో ${m[1]} చూపిస్తున్నాయి` : `${m[2]} में से ${m[1]} दिखाए जा रहे हैं`;
  }
  if ((m = norm.match(/^Next:\s*(.+)$/i))) {
    return `${te ? 'తదుపరి' : 'अगला'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Last:\s*(.+)$/i))) {
    return `${te ? 'చివరిది' : 'पिछला'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Total:\s*(.+)$/i))) {
    return `${te ? 'మొత్తం' : 'कुल'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Welcome,\s*(.+)$/i))) {
    return `${te ? 'స్వాగతం' : 'स्वागत है'}, ${m[1]}`;
  }
  if ((m = norm.match(/^Thank you,\s*(.+)$/i))) {
    return `${te ? 'ధన్యవాదాలు' : 'धन्यवाद'}, ${m[1]}`;
  }
  if ((m = norm.match(/^([A-Za-z]+):\s*([\d.]+)\s*hours?$/i))) {
    const mon = maybeTranslateTerm(m[1], dict);
    return `${mon}: ${m[2]} ${te ? 'గంటలు' : 'घंटे'}`;
  }
  if ((m = norm.match(/^([A-Za-z]+)\s+Baseline:$/i))) {
    return `${maybeTranslateTerm(m[1], dict)} ${te ? 'బేస్‌లైన్' : 'बेसलाइन'}:`;
  }
  if ((m = norm.match(/^([A-Za-z]+)\s+Current:$/i))) {
    return `${maybeTranslateTerm(m[1], dict)} ${te ? 'ప్రస్తుత' : 'वर्तमान'}:`;
  }
  if ((m = norm.match(/^([\d.]+)\s*hrs\s*\((\d+)%\s*reduction\)$/i))) {
    return te
      ? `${m[1]} గంటలు (${m[2]}% తగ్గుదల)`
      : `${m[1]} घंटे (${m[2]}% कमी)`;
  }
  if ((m = norm.match(/^Distribution of parts and field labor expenses for\s+(.+)$/i))) {
    return te
      ? `${maybeTranslateTerm(m[1], dict)} కోసం విడిభాగాలు మరియు ఫీల్డ్ శ్రమ వ్యయ పంపిణీ`
      : `${maybeTranslateTerm(m[1], dict)} के लिए पुर्जों और फील्ड श्रम खर्च का वितरण`;
  }
  if ((m = norm.match(/^Engineer:\s*(.+?)\s*\(Job Card\s*#([^)]+)\)$/i))) {
    return te
      ? `ఇంజనీర్: ${maybeTranslateTerm(m[1], dict)} (జాబ్ కార్డ్ #${m[2]})`
      : `इंजीनियर: ${maybeTranslateTerm(m[1], dict)} (जॉब कार्ड #${m[2]})`;
  }
  if ((m = norm.match(/^([+-]?\d+(?:\.\d+)?)\s*h$/i))) {
    return `${m[1]} ${te ? 'గం' : 'घं'}`;
  }
  if ((m = norm.match(/^Registered:\s*(.+)$/i))) {
    return `${te ? 'నమోదు' : 'पंजीकृत'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Last Serviced:\s*(.+)$/i))) {
    return `${te ? 'చివరి సర్వీస్' : 'पिछली सर्विस'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Next Service:\s*(.+)$/i))) {
    return `${te ? 'తదుపరి సర్వీస్' : 'अगली सर्विस'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Est\.\s*Visit:\s*(.+)$/i))) {
    return `${te ? 'అంచనా సందర్శన' : 'अनुमानित विज़िट'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Assigned:\s*(.+)$/i))) {
    return `${te ? 'కేటాయించబడింది' : 'नियुक्त'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Plant Code:\s*(.+)$/i))) {
    return `${te ? 'ప్లాంట్ కోడ్' : 'प्लांट कोड'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Updated:\s*(.+)$/i))) {
    return `${te ? 'నవీకరించబడింది' : 'अपडेट किया गया'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Logged:\s*(.+)$/i))) {
    return `${te ? 'నమోదు' : 'दर्ज'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Contact:\s*(.+)$/i))) {
    return `${te ? 'సంప్రదింపు' : 'संपर्क'}: ${maybeTranslateTerm(m[1], dict)}`;
  }
  if ((m = norm.match(/^Schedule Service Visit:\s*(.+)$/i))) {
    return `${te ? 'సర్వీస్ సందర్శన షెడ్యూల్' : 'सेवा विज़िट शेड्यूल करें'}: ${m[1]}`;
  }
  if ((m = norm.match(/^Schedule Visits\s*\((\d+)\)$/i))) {
    return `${te ? 'సందర్శనలను షెడ్యూల్ చేయండి' : 'विज़िट शेड्यूल करें'} (${m[1]})`;
  }
  if ((m = norm.match(/^View All\s*\((\d+)\)\s*(→)?$/i))) {
    return `${te ? 'అన్నీ చూడండి' : 'सभी देखें'} (${m[1]})${m[2] ? ' →' : ''}`;
  }
  if ((m = norm.match(/^Active & Historical Tickets\s*\((\d+)\)$/i))) {
    return `${te ? 'సక్రియ & గత టికెట్లు' : 'सक्रिय और पिछले टिकट'} (${m[1]})`;
  }
  if ((m = norm.match(/^Technician Ratings & Feedback\s*\((\d+)\)$/i))) {
    return `${te ? 'టెక్నీషియన్ రేటింగ్‌లు & అభిప్రాయాలు' : 'तकनीशियन रेटिंग और फीडबैक'} (${m[1]})`;
  }
  if ((m = norm.match(/^Plant Fleet\s*\((\d+)\s*Units?\)$/i))) {
    return `${te ? 'ప్లాంట్ ఫ్లీట్' : 'प्लांट फ्लीट'} (${m[1]} ${te ? 'యూనిట్లు' : 'यूनिट'})`;
  }
  if ((m = norm.match(/^(.+?)\s+Machinery Fleet Status$/i))) {
    return `${maybeTranslateTerm(m[1], dict)} ${te ? 'యంత్ర సముదాయ స్థితి' : 'मशीनरी फ्लीट स्थिति'}`;
  }
  if ((m = norm.match(/^(\d+)\s+Requests?$/i))) {
    return `${m[1]} ${te ? 'అభ్యర్థనలు' : 'अनुरोध'}`;
  }
  if ((m = norm.match(/^(\d+)\s+Unscheduled Tickets?$/i))) {
    return `${m[1]} ${te ? 'షెడ్యూల్ కాని టికెట్లు' : 'अनिर्धारित टिकट'}`;
  }
  if ((m = norm.match(/^(\d+)\s+Active Plants Serviced$/i))) {
    return `${m[1]} ${te ? 'సక్రియ ప్లాంట్లకు సేవలందించబడింది' : 'सक्रिय प्लांट सेवित'}`;
  }
  if ((m = norm.match(/^(\d+)\s+files?$/i))) {
    return `${m[1]} ${te ? 'ఫైళ్లు' : 'फ़ाइलें'}`;
  }
  if ((m = norm.match(/^(\d+)\s+mins?\s+ago$/i))) {
    return te ? `${m[1]} నిమిషాల క్రితం` : `${m[1]} मिनट पहले`;
  }
  if ((m = norm.match(/^(\d+)\s+hours?\s+ago$/i))) {
    return te ? `${m[1]} గంటల క్రితం` : `${m[1]} घंटे पहले`;
  }
  if ((m = norm.match(/^(\d+)\s+days?\s+ago$/i))) {
    return te ? `${m[1]} రోజుల క్రితం` : `${m[1]} दिन पहले`;
  }
  if ((m = norm.match(/^(\d+)\s+mins?\s*\(En Route with Service Van\s*#([^)]+)\)$/i))) {
    return te
      ? `${m[1]} నిమిషాలు (సర్వీస్ వ్యాన్ #${m[2]} తో మార్గంలో ఉన్నారు)`
      : `${m[1]} मिनट (सर्विस वैन #${m[2]} के साथ रास्ते में)`;
  }
  if ((m = norm.match(/^Showing\s+(\d+)\s+maintenance schedules?$/i))) {
    return te
      ? `${m[1]} నిర్వహణ షెడ్యూల్‌లు చూపిస్తున్నాయి`
      : `${m[1]} रखरखाव शेड्यूल दिखाए जा रहे हैं`;
  }
  if ((m = norm.match(/^(\d+)\s+require inspection$/i))) {
    return te ? `${m[1]} తనిఖీ అవసరం` : `${m[1]} को निरीक्षण की आवश्यकता`;
  }
  if ((m = norm.match(/^₹([\d,]+)\/hr$/i))) {
    return `₹${m[1]}/${te ? 'గం' : 'घं'}`;
  }
  if ((m = norm.match(/^(\d+)\s+to\s+(\d+)\s+Hours\s*(.*)$/i))) {
    const rest = m[3] ? ` ${maybeTranslateTerm(m[3], dict)}` : '';
    return te
      ? `${m[1]} నుండి ${m[2]} గంటలు${rest}`
      : `${m[1]} से ${m[2]} घंटे${rest}`;
  }
  if ((m = norm.match(/^(\d+)\s+Hours\s+Response$/i))) {
    return te ? `${m[1]} గంటల్లో స్పందన` : `${m[1]} घंटे में प्रतिक्रिया`;
  }
  if ((m = norm.match(/^(.+?)\s*\(([A-Z]{2,5}-\d{4}-\d{3,5})\)$/i))) {
    return `${maybeTranslateTerm(m[1], dict)} (${m[2]})`;
  }
  if ((m = norm.match(/^([A-Z]{2,5}-\d{2,4})\s+(.+)$/))) {
    const tr = dict.exact.get(m[2]) ?? dict.lower.get(m[2].toLowerCase());
    if (tr) return `${m[1]} ${tr}`;
  }
  if ((m = norm.match(/^((?:VPE|SKF|R|ATS|PLC)[-\w]*)\s+(.+)$/))) {
    const tr = dict.exact.get(m[2]) ?? dict.lower.get(m[2].toLowerCase());
    if (tr) return `${m[1]} ${tr}`;
  }

  // Handle comma-separated lists where parts are known terms (e.g. location tags)
  if (norm.includes(', ') && norm.length < 180) {
    const parts = norm.split(', ');
    if (parts.length >= 2 && parts.length <= 12) {
      let hits = 0;
      const mapped = parts.map((p) => {
        const clean = p.trim();
        const tr = dict.exact.get(clean) ?? dict.lower.get(clean.toLowerCase());
        if (tr) {
          hits++;
          return tr;
        }
        return clean;
      });
      if (hits >= Math.ceil(parts.length * 0.6)) {
        return mapped.join(', ');
      }
    }
  }

  return null;
}

function lookupPhrase(norm: string, dict: TranslatorDict): string | null {
  const direct = dict.exact.get(norm);
  if (direct) return direct;

  const byLower = dict.lower.get(norm.toLowerCase());
  if (byLower) return byLower;

  // Dynamic prefix/template match
  const dyn = translateDynamicPattern(norm, dict);
  if (dyn) return dyn;

  // Strip common leading numbering/emoji bullets and trailing punctuation (":", "*", "?", "!", "→", ",", "(")
  const match = norm.match(/^((?:\d+[.)]\s+)|(?:(?:⚠️|🚨|🔵|🟡|✅|📅|🌾|🧵|🥜|⚙️|•|-)\s+))?(.+?)(\s*[*:?!→,(]+)?$/);
  if (match) {
    const prefix = match[1] || '';
    const core = match[2].trim();
    const suffix = match[3] || '';
    if (core && core !== norm) {
      const hit = dict.exact.get(core) ?? dict.lower.get(core.toLowerCase());
      if (hit) return `${prefix}${hit}${suffix}`;
    }
  }

  // Handle "Label | Label" composite strings (common in badges/meta bars)
  if (norm.includes(' | ')) {
    const parts = norm.split(' | ');
    let changed = false;
    const mapped = parts.map((p) => {
      const t = lookupPhrase(p.trim(), dict);
      if (t) {
        changed = true;
        return t;
      }
      return p;
    });
    if (changed) return mapped.join(' | ');
  }

  return null;
}

function translateTextNode(node: Text, lang: LangCode, dict: TranslatorDict | null): void {
  if (isInsideSkipped(node)) return;

  const current = node.nodeValue ?? '';
  const lastWritten = lastWrittenTextMap.get(node);

  // When switching back to English, only revert nodes that THIS translator modified.
  // Otherwise, leave React's own t(...) updates untouched (prevents clobbering fresh English
  // after initial page load in te/hi!).
  if (lang === 'en' || !dict) {
    const original = originalTextMap.get(node);
    if (original !== undefined && lastWritten !== undefined && current === lastWritten && current !== original) {
      node.nodeValue = original;
    }
    originalTextMap.delete(node);
    lastWrittenTextMap.delete(node);
    return;
  }

  let original = originalTextMap.get(node);
  if (original === undefined || (lastWritten !== undefined && current !== lastWritten)) {
    original = current;
    originalTextMap.set(node, original);
  }

  const trimmed = normalize(original);
  if (shouldSkipText(trimmed)) return;

  const translated = lookupPhrase(trimmed, dict);
  if (!translated) return;

  const lead = original.match(/^\s*/)?.[0] ?? '';
  const trail = original.match(/\s*$/)?.[0] ?? '';
  const nextVal = `${lead}${translated}${trail}`;

  if (current !== nextVal) {
    node.nodeValue = nextVal;
    lastWrittenTextMap.set(node, nextVal);
  }
}

function translateElementAttrs(el: Element, lang: LangCode, dict: TranslatorDict | null): void {
  if (SKIP_ATTR_TAGS.has(el.tagName)) return;
  if (el.getAttribute('data-no-translate') === 'true') return;

  let origAttrs = originalAttrMap.get(el);
  let lastAttrs = lastWrittenAttrMap.get(el);

  for (const attr of ATTRS) {
    if (!el.hasAttribute(attr)) continue;
    const current = el.getAttribute(attr) ?? '';

    if (!origAttrs) {
      origAttrs = new Map();
      originalAttrMap.set(el, origAttrs);
    }
    if (!lastAttrs) {
      lastAttrs = new Map();
      lastWrittenAttrMap.set(el, lastAttrs);
    }

    const original = origAttrs.get(attr);
    const lastWritten = lastAttrs.get(attr);

    if (lang === 'en' || !dict) {
      if (original !== undefined && lastWritten !== undefined && current === lastWritten && current !== original) {
        el.setAttribute(attr, original);
      }
      origAttrs.delete(attr);
      lastAttrs.delete(attr);
      continue;
    }

    let baseline = original;
    if (baseline === undefined || (lastWritten !== undefined && current !== lastWritten)) {
      baseline = current;
      origAttrs.set(attr, baseline);
    }

    const trimmed = normalize(baseline);
    if (shouldSkipText(trimmed)) continue;

    const translated = lookupPhrase(trimmed, dict);
    if (!translated) continue;

    if (current !== translated) {
      el.setAttribute(attr, translated);
      lastAttrs.set(attr, translated);
    }
  }
}

export function translateSubtree(root: Node, lang: LangCode, dict: TranslatorDict | null): void {
  if (root instanceof Text) {
    translateTextNode(root, lang, dict);
    return;
  }

  if (root instanceof Element) {
    if (root.getAttribute('data-no-translate') === 'true') {
      return;
    }
    if (!SKIP_ATTR_TAGS.has(root.tagName)) {
      translateElementAttrs(root, lang, dict);
    }
    if (SKIP_TAGS.has(root.tagName)) {
      return;
    }
  }

  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT
  );

  let current = walker.nextNode();
  while (current) {
    if (current instanceof Text) {
      translateTextNode(current, lang, dict);
    } else if (current instanceof Element) {
      translateElementAttrs(current, lang, dict);
    }
    current = walker.nextNode();
  }
}

/**
 * Installs a live MutationObserver for the active language and returns a cleanup function.
 */
export function startDomTranslation(
  lang: LangCode,
  dict: TranslatorDict | null
): () => void {
  if (typeof document === 'undefined' || !document.body) {
    return () => {};
  }

  let isApplying = false;
  let queued = false;

  const applyAll = () => {
    if (isApplying) return;
    isApplying = true;
    try {
      observer.disconnect();
      translateSubtree(document.body, lang, dict);
    } finally {
      observer.observe(document.body, observerConfig);
      isApplying = false;
    }
  };

  const scheduleApply = () => {
    if (isApplying || queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      applyAll();
    });
  };

  const observerConfig: MutationObserverInit = {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['placeholder', 'title', 'aria-label'],
  };

  const observer = new MutationObserver(() => {
    if (lang !== 'en') {
      scheduleApply();
    }
  });

  observer.observe(document.body, observerConfig);
  applyAll();

  return () => {
    queued = false;
    observer.disconnect();
  };
}
