/**
 * Shared 10 Major Industrial Service Categories
 * Used across Service Request, Customer Registration, and Review Submission forms
 * so every visitor immediately recognizes the right category based on their products or equipment.
 */

export interface MajorIndustryCategory {
  id: string;
  number: number;
  label: string;
  labelTe: string;
  labelHi: string;
  examples: string;
  examplesTe: string;
  examplesHi: string;
  symptomPlaceholder: string;
}

export const MAJOR_INDUSTRY_CATEGORIES: MajorIndustryCategory[] = [
  {
    id: 'rice-mills',
    number: 1,
    label: 'Rice Mills & Rice Processing Industries',
    labelTe: 'రైస్ మిల్స్ & రైస్ ప్రాసెసింగ్ పరిశ్రమలు',
    labelHi: 'राइस मिलें और चावल प्रसंस्करण उद्योग',
    examples: 'Hullers, paddy separators, polishers, Sortex color sorters, bucket elevators',
    examplesTe: 'హల్లర్లు, ప్యాడీ సెపరేటర్లు, పాలిషర్లు, సార్టెక్స్ కలర్ సార్టర్లు, బకెట్ ఎలివేటర్లు',
    examplesHi: 'हलर, पैडी सेपरेटर, पॉलिशर, सॉर्टेक्स कलर सॉर्टर, बकेट एलीवेटर',
    symptomPlaceholder: 'e.g. Sortex sensor fault / Elevator belt slipping / Polisher bearing noise',
  },
  {
    id: 'textile',
    number: 2,
    label: 'Textile Industries',
    labelTe: 'టెక్స్‌టైల్ పరిశ్రమలు',
    labelHi: 'टेक्सटाइल उद्योग',
    examples: 'Spinning frames, weaving looms, auto-coners, VFDs, humidification systems',
    examplesTe: 'స్పిన్నింగ్ ఫ్రేమ్‌లు, వీవింగ్ లూమ్‌లు, ఆటో-కోనర్లు, VFDలు, హ్యూమిడిఫికేషన్ సిస్టమ్స్',
    examplesHi: 'स्पिनिंग फ्रेम, वीविंग लूम, ऑटो-कोनर, VFD, ह्यूमिडिफिकेशन सिस्टम',
    symptomPlaceholder: 'e.g. Loom drive belt slip / Motor overheating / Lint choking control panel',
  },
  {
    id: 'cashew',
    number: 3,
    label: 'Cashew Processing Industries',
    labelTe: 'జీడిపప్పు ప్రాసెసింగ్ పరిశ్రమలు',
    labelHi: 'काजू प्रसंस्करण उद्योग',
    examples: 'Steam cookers, automatic cutting machines, borma dryers, peeling drums, packing units',
    examplesTe: 'స్టీమ్ కుక్కర్లు, కటింగ్ యంత్రాలు, బోర్మా డ్రయర్లు, పీలింగ్ డ్రమ్ములు, ప్యాకింగ్ యూనిట్లు',
    examplesHi: 'स्टीम कुकर, कटिंग मशीन, बोरमा ड्रायर, पीलिंग ड्रम, पैकिंग यूनिट',
    symptomPlaceholder: 'e.g. Cutter blade misalignment / Borma heating drop / Steam valve leak',
  },
  {
    id: 'food-edible-oils',
    number: 4,
    label: 'Food Processing & Edible Oil Industries',
    labelTe: 'ఫుడ్ ప్రాసెసింగ్ & తినదగిన నూనెల పరిశ్రమలు',
    labelHi: 'खाद्य प्रसंस्करण और खाद्य तेल उद्योग',
    examples: 'Solvent extraction plants, centrifuges, heat exchangers, deodorizers, packaging lines',
    examplesTe: 'సాల్వెంట్ ఎక్స్‌ట్రాక్షన్ ప్లాంట్లు, సెంట్రిఫ్యూజ్‌లు, హీట్ ఎక్స్ఛేంజర్లు, ప్యాకేజింగ్ లైన్లు',
    examplesHi: 'सॉल्वेंट एक्सट्रैक्शन प्लांट, सेंट्रीफ्यूज, हीट एक्सचेंजर, पैकेजिंग लाइन',
    symptomPlaceholder: 'e.g. Centrifuge imbalance / Mechanical seal leak / Vacuum pressure loss',
  },
  {
    id: 'steel-metal',
    number: 5,
    label: 'Steel & Metal Industries',
    labelTe: 'స్టీల్ & మెటల్ పరిశ్రమలు',
    labelHi: 'स्टील और धातु उद्योग',
    examples: 'Rolling mills, heavy gearboxes, cooling water pumps, overhead cranes, switchgear',
    examplesTe: 'రోలింగ్ మిల్స్, భారీ గేర్‌బాక్స్‌లు, కూలింగ్ వాటర్ పంపులు, ఓవర్‌హెడ్ క్రేన్లు, స్విచ్‌గేర్',
    examplesHi: 'रोलिंग मिल, भारी गियरबॉक्स, कूलिंग वॉटर पंप, ओवरहेड क्रेन, स्विचगियर',
    symptomPlaceholder: 'e.g. Gearbox tooth wear / Cooling pump cavitation / Crane panel trip',
  },
  {
    id: 'paper',
    number: 6,
    label: 'Paper Manufacturing Industries',
    labelTe: 'పేపర్ తయారీ పరిశ్రమలు',
    labelHi: 'कागज निर्माण उद्योग',
    examples: 'Pulp rollers, calendar stacks, hydraulic web tensioners, slurry & condensate pumps',
    examplesTe: 'పల్ప్ రోలర్లు, క్యాలెండర్ స్టాక్‌లు, హైడ్రాలిక్ టెన్షనర్లు, స్లరీ & కండెన్సేట్ పంపులు',
    examplesHi: 'पल्प रोलर, कैलेंडर स्टैक, हाइड्रोलिक टेंशनर, स्लरी और कंडेनसेट पंप',
    symptomPlaceholder: 'e.g. Roller bearing overheating / Hydraulic pressure drift / Slurry pump wear',
  },
  {
    id: 'oil-gas-energy',
    number: 7,
    label: 'Oil, Gas & Energy Industries',
    labelTe: 'ఆయిల్, గ్యాస్ & ఎనర్జీ పరిశ్రమలు',
    labelHi: 'तेल, गैस और ऊर्जा उद्योग',
    examples: 'Boilers, LPG systems, turbines, steam piping, high-pressure valves & burners',
    examplesTe: 'బాయిలర్లు, LPG సిస్టమ్స్, టర్బైన్లు, స్టీమ్ పైపింగ్, హై-ప్రెషర్ వాల్వ్‌లు & బర్నర్లు',
    examplesHi: 'बॉयलर, LPG सिस्टम, टरबाइन, स्टीम पाइपिंग, उच्च-दाब वाल्व और बर्नर',
    symptomPlaceholder: 'e.g. Steam trap leak / Gas valve pressure drop / Boiler feed pump fault',
  },
  {
    id: 'dairy',
    number: 8,
    label: 'Dairy & Milk Processing Industries',
    labelTe: 'డెయిరీ & పాల ప్రాసెసింగ్ పరిశ్రమలు',
    labelHi: 'डेयरी और दूध प्रसंस्करण उद्योग',
    examples: 'Pasteurizers, homogenizers, ammonia blast chillers, sanitary stainless pumps',
    examplesTe: 'పాశ్చరైజర్లు, హోమోజనైజర్లు, అమ్మోనియా బ్లాస్ట్ చిల్లర్లు, శానిటరీ స్టెయిన్‌లెస్ పంపులు',
    examplesHi: 'पाश्चराइज़र, होमोजेनाइज़र, अमोनिया ब्लास्ट चिलर, सैनिटरी स्टेनलेस पंप',
    symptomPlaceholder: 'e.g. Ammonia leak / Homogenizer seal failure / Chiller compressor trip',
  },
  {
    id: 'industrial-machinery',
    number: 9,
    label: 'Industrial Machinery & Equipment',
    labelTe: 'పారిశ్రామిక యంత్రాలు & పరికరాలు',
    labelHi: 'औद्योगिक मशीनरी और उपकरण',
    examples: 'Air compressors, pneumatic tools, refrigerated air dryers, motors, conveyors & gear drives',
    examplesTe: 'ఎయిర్ కంప్రెసర్లు, న్యూమాటిక్ టూల్స్, ఎయిర్ డ్రయర్లు, మోటార్లు, కన్వేయర్లు & గేర్ డ్రైవ్‌లు',
    examplesHi: 'एयर कंप्रेसर, न्यूमैटिक टूल्स, एयर ड्रायर, मोटर, कन्वेयर और गियर ड्राइव',
    symptomPlaceholder: 'e.g. Compressor oil carryover / Air dryer fault / Shaft misalignment',
  },
  {
    id: 'battery-power',
    number: 10,
    label: 'Battery & Power Systems',
    labelTe: 'బ్యాటరీ & పవర్ సిస్టమ్స్',
    labelHi: 'बैटरी और पावर सिस्टम',
    examples: 'Industrial battery banks, UPS & DC power systems, MCC panels, inverters & wiring',
    examplesTe: 'పారిశ్రామిక బ్యాటరీ బ్యాంకులు, UPS & DC పవర్ సిస్టమ్స్, MCC ప్యానెల్లు, ఇన్వర్టర్లు & వైరింగ్',
    examplesHi: 'औद्योगिक बैटरी बैंक, UPS और DC पावर सिस्टम, MCC पैनल, इन्वर्टर और वायरिंग',
    symptomPlaceholder: 'e.g. MCC breaker trip / Inverter overload / Battery bank voltage drop',
  },
];

export const OTHER_CATEGORY_LABEL = 'Other Industrial Facility';

export function getCategoryByLabel(label: string): MajorIndustryCategory | undefined {
  return MAJOR_INDUSTRY_CATEGORIES.find((c) => c.label === label);
}

/**
 * Maps any of the 10 major registration/service categories to one of the 4
 * supported Customer Dashboard industry template keys.
 */
export function mapCategoryToDashboardIndustry(
  category?: string
): 'Rice Mills' | 'Textile & Cloth Industries' | 'Cashew Processing' | 'General Manufacturing' {
  if (!category) return 'General Manufacturing';
  const lower = category.toLowerCase();
  if (lower.includes('rice')) return 'Rice Mills';
  if (lower.includes('textile') || lower.includes('cloth') || lower.includes('spinning') || lower.includes('weaving')) {
    return 'Textile & Cloth Industries';
  }
  if (lower.includes('cashew')) return 'Cashew Processing';
  return 'General Manufacturing';
}
