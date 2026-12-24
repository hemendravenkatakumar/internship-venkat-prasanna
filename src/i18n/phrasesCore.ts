import type { PhraseEntry } from './domTranslator';

/**
 * Core UI, Navigation, Footer, Auth (Login / Register / Forgot Password),
 * Statuses, Common Buttons, Form Fields, and Validation Messages.
 */
export const PHRASES_CORE: Record<string, PhraseEntry> = {
  // Brand & Header
  'VENKATA PRASANNA ENTERPRISES': {
    te: 'వెంకట ప్రసన్న ఎంటర్‌ప్రైజెస్',
    hi: 'वेंकट प्रसन्ना एंटरप्राइजेज',
  },
  'VENKATA PRASANNA': {
    te: 'వెంకట ప్రసన్న',
    hi: 'वेंकट प्रसन्ना',
  },
  'Enterprises • Industrial Services': {
    te: 'ఎంటర్‌ప్రైజెస్ • పారిశ్రామిక సేవలు',
    hi: 'एंटरप्राइजेज • औद्योगिक सेवाएं',
  },
  'Enterprises': {
    te: 'ఎంటర్‌ప్రైజెస్',
    hi: 'एंटरप्राइजेज',
  },
  'Venkata Prasanna': {
    te: 'వెంకట ప్రసన్న',
    hi: 'वेंकट प्रसन्ना',
  },
  'Venkata Prasanna Enterprises Home': {
    te: 'వెంకట ప్రసన్న ఎంటర్‌ప్రైజెస్ హోమ్',
    hi: 'वेंकट प्रसन्ना एंटरप्राइजेज होम',
  },
  'Venkata Prasanna Enterprises, Andhra Pradesh, India': {
    te: 'వెంకట ప్రసన్న ఎంటర్‌ప్రైజెస్, ఆంధ్రప్రదేశ్, భారతదేశం',
    hi: 'वेंकट प्रसन्ना एंटरप्राइजेज, आंध्र प्रदेश, भारत',
  },
  'Venkata Prasanna Enterprises • Industrial Service Management System Foundation': {
    te: 'వెంకట ప్రసన్న ఎంటర్‌ప్రైజెస్ • పారిశ్రామిక సేవా నిర్వహణ వ్యవస్థ',
    hi: 'वेंकट प्रसन्ना एंटरप्राइजेज • औद्योगिक सेवा प्रबंधन प्रणाली',
  },
  'Excellence in Every Service': {
    te: 'ప్రతి సేవలో శ్రేష్ఠత',
    hi: 'हर सेवा में उत्कृष्टता',
  },
  '24/7 Breakdown Support & Maintenance': {
    te: '24/7 బ్రేక్‌డౌన్ సపోర్ట్ & నిర్వహణ',
    hi: '24/7 ब्रेकडाउन सहायता और रखरखाव',
  },
  'Primary Navigation': {
    te: 'ప్రధాన నావిగేషన్',
    hi: 'मुख्य नेविगेशन',
  },
  'Mobile Navigation': {
    te: 'మొబైల్ నావిగేషన్',
    hi: 'मोबाइल नेविगेशन',
  },
  'Skip to main content': {
    te: 'ప్రధాన విషయానికి వెళ్ళండి',
    hi: 'मुख्य सामग्री पर जाएं',
  },
  'Close menu': {
    te: 'మెనూ మూసివేయి',
    hi: 'मेनू बंद करें',
  },
  'Close dialog': {
    te: 'డైలాగ్ మూసివేయి',
    hi: 'डायलॉग बंद करें',
  },
  'Open Navigation Menu': {
    te: 'నావిగేషన్ మెనూ తెరవండి',
    hi: 'नेविगेशन मेनू खोलें',
  },
  'Close Navigation Menu': {
    te: 'నావిగేషన్ మెనూ మూసివేయండి',
    hi: 'नेविगेशन मेनू बंद करें',
  },
  'Customer Portal': {
    te: 'కస్టమర్ పోర్టల్',
    hi: 'ग्राहक पोर्टल',
  },
  'Owner & Admin': {
    te: 'యజమాని & అడ్మిన్',
    hi: 'स्वामी और एडमिन',
  },
  'Industrial Portals': {
    te: 'పారిశ్రామిక పోర్టల్స్',
    hi: 'औद्योगिक पोर्टल',
  },
  'Go to My Dashboard': {
    te: 'నా డ్యాష్‌బోర్డ్‌కు వెళ్ళండి',
    hi: 'मेरे डैशबोर्ड पर जाएं',
  },
  'Customer / Staff Sign In': {
    te: 'కస్టమర్ / సిబ్బంది సైన్ ఇన్',
    hi: 'ग्राहक / स्टाफ साइन इन',
  },
  'Select Application Language': {
    te: 'అప్లికేషన్ భాషను ఎంచుకోండి',
    hi: 'एप्लिकेशन भाषा चुनें',
  },
  'Breadcrumb': {
    te: 'బ్రెడ్‌క్రంబ్',
    hi: 'ब्रेडक्रम्ब',
  },
  'VPE INDUSTRIAL': {
    te: 'VPE పారిశ్రామిక సేవలు',
    hi: 'VPE औद्योगिक सेवाएं',
  },

  // Login & Portal Auth (exact screenshot screen!)
  'Secure Customer Portal': {
    te: 'సురక్షిత కస్టమర్ పోర్టల్',
    hi: 'सुरक्षित ग्राहक पोर्टल',
  },
  'Client Authentication Gateway': {
    te: 'క్లయింట్ ప్రామాణీకరణ గేట్‌వే',
    hi: 'क्लाइंट प्रमाणीकरण गेटवे',
  },
  'Customer Portal Authentication': {
    te: 'కస్టమర్ పోర్టల్ ప్రామాణీకరణ',
    hi: 'ग्राहक पोर्टल प्रमाणीकरण',
  },
  'Sign in with your registered corporate work email or 10-digit mobile number to access facility work orders, track active dispatches, and download service logs.': {
    te: 'మీ ఫెసిలిటీ వర్క్ ఆర్డర్లను చూడటానికి, యాక్టివ్ డిస్పాచ్‌లను ట్రాక్ చేయడానికి మరియు సర్వీస్ లాగ్‌లను డౌన్‌లోడ్ చేయడానికి మీ నమోదిత కార్పొరేట్ ఇమెయిల్ లేదా 10-అంకెల మొబైల్ నంబర్‌తో సైన్ ఇన్ చేయండి.',
    hi: 'फ़ैसिलिटी वर्क ऑर्डर देखने, सक्रिय डिस्पैच ट्रैक करने और सेवा लॉग डाउनलोड करने के लिए अपने पंजीकृत कॉर्पोरेट कार्य ईमेल या 10-अंकों के मोबाइल नंबर से साइन इन करें।',
  },
  'Auth State Simulation:': {
    te: 'ప్రామాణీకరణ స్థితి అనుకరణ:',
    hi: 'प्रमाणीकरण स्थिति सिमुलेशन:',
  },
  'Form State Simulation:': {
    te: 'ఫారమ్ స్థితి అనుకరణ:',
    hi: 'फ़ॉर्म स्थिति सिमुलेशन:',
  },
  'Normal': {
    te: 'సాధారణం',
    hi: 'सामान्य',
  },
  'Loading': {
    te: 'లోడ్ అవుతోంది',
    hi: 'लोड हो रहा है',
  },
  'Loading...': {
    te: 'లోడ్ అవుతోంది...',
    hi: 'लोड हो रहा है...',
  },
  'Error State': {
    te: 'లోపం స్థితి',
    hi: 'त्रुटि स्थिति',
  },
  'Quick Demo Access (1-Click Instant Login by Industry)': {
    te: 'త్వరిత డెమో యాక్సెస్ (పరిశ్రమ వారీగా 1-క్లిక్ తక్షణ లాగిన్)',
    hi: 'त्वरित डेमो एक्सेस (उद्योग के अनुसार 1-क्लिक त्वरित लॉगिन)',
  },
  "Click any industry button below to preview that sector's personalized dashboard immediately, or use your standard login credentials.": {
    te: 'ఆ విభాగం యొక్క డ్యాష్‌బోర్డ్‌ను వెంటనే చూడటానికి దిగువ ఏదైనా పరిశ్రమ బటన్‌పై క్లిక్ చేయండి లేదా మీ సాధారణ లాగిన్ వివరాలను ఉపయోగించండి.',
    hi: 'उस सेक्टर का वैयक्तिकृत डैशबोर्ड तुरंत देखने के लिए नीचे किसी भी उद्योग बटन पर क्लिक करें, या अपने मानक लॉगिन क्रेडेंशियल का उपयोग करें।',
  },
  '🌾 Rice Mills': {
    te: '🌾 రైస్ మిల్స్',
    hi: '🌾 राइस मिलें',
  },
  '🧵 Textile Plant': {
    te: '🧵 టెక్స్‌టైల్ ప్లాంట్',
    hi: '🧵 टेक्सटाइल प्लांट',
  },
  '🥜 Cashew Processing': {
    te: '🥜 జీడిపప్పు ప్రాసెసింగ్',
    hi: '🥜 काजू प्रसंस्करण',
  },
  '⚙️ Manufacturing': {
    te: '⚙️ తయారీ రంగం',
    hi: '⚙️ विनिर्माण',
  },
  'Launch →': {
    te: 'ప్రారంభించండి →',
    hi: 'शुरू करें →',
  },
  'Customer & Client Facility Portal': {
    te: 'కస్టమర్ & క్లయింట్ ఫెసిలిటీ పోర్టల్',
    hi: 'ग्राहक और क्लाइंट फ़ैसिलिटी पोर्टल',
  },
  'Owner & Operations Admin Console': {
    te: 'యజమాని & ఆపరేషన్స్ అడ్మిన్ కన్సోల్',
    hi: 'स्वामी और संचालन एडमिन कंसोल',
  },
  'Access your facility dashboard, submit breakdown tickets, and inspect service history.': {
    te: 'మీ ఫెసిలిటీ డ్యాష్‌బోర్డ్‌ను యాక్సెస్ చేయండి, బ్రేక్‌డౌన్ టికెట్లు సమర్పించండి మరియు సర్వీస్ చరిత్రను పరిశీలించండి.',
    hi: 'अपना फ़ैसिलिटी डैशबोर्ड एक्सेस करें, ब्रेकडाउन टिकट जमा करें और सेवा इतिहास देखें।',
  },
  'Access operational dispatch command, scheduling, service records, and management.': {
    te: 'ఆపరేషనల్ డిస్పాచ్ కమాండ్, షెడ్యూలింగ్, సర్వీస్ రికార్డులు మరియు నిర్వహణను యాక్సెస్ చేయండి.',
    hi: 'संचालन डिस्पैच कमांड, शेड्यूलिंग, सेवा रिकॉर्ड और प्रबंधन एक्सेस करें।',
  },
  'Customer': {
    te: 'కస్టమర్',
    hi: 'ग्राहक',
  },
  'Engineer': {
    te: 'ఇంజనీర్',
    hi: 'इंजीनियर',
  },
  'Quick Demo Sign-In:': {
    te: 'త్వరిత డెమో సైన్-ఇన్:',
    hi: 'त्वरित डेमो साइन-इन:',
  },
  'Fill Venkat Prasanna customer demo account': {
    te: 'వెంకట ప్రసన్న కస్టమర్ డెమో ఖాతాను పూరించండి',
    hi: 'वेंकट प्रसन्ना ग्राहक डेमो खाता भरें',
  },
  'Fill Owner & Admin demo account': {
    te: 'యజమాని & అడ్మిన్ డెమో ఖాతాను పూరించండి',
    hi: 'स्वामी और एडमिन डेमो खाता भरें',
  },
  'Authentication Failed': {
    te: 'ప్రామాణీకరణ విఫలమైంది',
    hi: 'प्रमाणीकरण विफल रहा',
  },
  'Work Email or 10-Digit Mobile': {
    te: 'కార్యాలయ ఇమెయిల్ లేదా 10-అంకెల మొబైల్',
    hi: 'कार्य ईमेल या 10-अंकों का मोबाइल',
  },
  'Enter your registered corporate email or facility contact mobile': {
    te: 'మీ నమోదిత కార్పొరేట్ ఇమెయిల్ లేదా ఫెసిలిటీ సంప్రదింపు మొబైల్ నంబర్ నమోదు చేయండి',
    hi: 'अपना पंजीकृत कॉर्पोरेट ईमेल या फ़ैसिलिटी संपर्क मोबाइल दर्ज करें',
  },
  'e.g. manager@plant.com or 9876543210': {
    te: 'ఉదా. manager@plant.com లేదా 9876543210',
    hi: 'उदा. manager@plant.com या 9876543210',
  },
  'Password': {
    te: 'పాస్‌వర్డ్',
    hi: 'पासवर्ड',
  },
  'Hide password': {
    te: 'పాస్‌వర్డ్ దాచు',
    hi: 'पासवर्ड छिपाएं',
  },
  'Show password': {
    te: 'పాస్‌వర్డ్ చూపించు',
    hi: 'पासवर्ड दिखाएं',
  },
  'Remember my identifier on this device': {
    te: 'ఈ పరికరంలో నా వివరాలను గుర్తుంచుకో',
    hi: 'इस डिवाइस पर मेरी पहचान याद रखें',
  },
  'Forgot password?': {
    te: 'పాస్‌వర్డ్ మర్చిపోయారా?',
    hi: 'पासवर्ड भूल गए?',
  },
  'Encrypted Transport Security (TLS/HTTPS)': {
    te: 'ఎన్‌క్రిప్ట్ చేయబడిన ట్రాన్స్‌పోర్ట్ భద్రత (TLS/HTTPS)',
    hi: 'एन्क्रिप्टेड ट्रांसपोर्ट सुरक्षा (TLS/HTTPS)',
  },
  'Zero LocalStorage Storage': {
    te: 'లోకల్‌స్టోరేజ్‌లో పాస్‌వర్డ్ నిల్వ లేదు',
    hi: 'शून्य लोकलस्टोरेज संग्रहण',
  },
  'Zero Plaintext LocalStorage Storage': {
    te: 'సాదా టెక్స్ట్ లోకల్‌స్టోరేజ్ నిల్వ లేదు',
    hi: 'शून्य प्लेनटेक्स्ट लोकलस्टोरेज संग्रहण',
  },
  'No Plaintext Storage': {
    te: 'సాదా టెక్స్ట్ నిల్వ లేదు',
    hi: 'कोई प्लेनटेक्स्ट संग्रहण नहीं',
  },
  'Sign In to User Dashboard': {
    te: 'వినియోగదారు డ్యాష్‌బోర్డ్‌లోకి సైన్ ఇన్ చేయండి',
    hi: 'उपयोगकर्ता डैशबोर्ड में साइन इन करें',
  },
  'Sign In to Operations Console': {
    te: 'ఆపరేషన్స్ కన్సోల్‌లోకి సైన్ ఇన్ చేయండి',
    hi: 'संचालन कंसोल में साइन इन करें',
  },
  'Sign In to Customer Portal': {
    te: 'కస్టమర్ పోర్టల్‌లోకి సైన్ ఇన్ చేయండి',
    hi: 'ग्राहक पोर्टल में साइन इन करें',
  },
  'Sign In to Portal': {
    te: 'పోర్టల్‌లోకి సైన్ ఇన్ చేయండి',
    hi: 'पोर्टल में साइन इन करें',
  },
  'Work email or mobile number is required.': {
    te: 'కార్యాలయ ఇమెయిల్ లేదా మొబైల్ నంబర్ అవసరం.',
    hi: 'कार्य ईमेल या मोबाइल नंबर आवश्यक है।',
  },
  'Please enter a valid work email or 10-digit mobile number.': {
    te: 'దయచేసి చెల్లుబాటు అయ్యే కార్యాలయ ఇమెయిల్ లేదా 10-అంకెల మొబైల్ నంబర్ నమోదు చేయండి.',
    hi: 'कृपया एक वैध कार्य ईमेल या 10-अंकों का मोबाइल नंबर दर्ज करें।',
  },
  'Password is required.': {
    te: 'పాస్‌వర్డ్ అవసరం.',
    hi: 'पासवर्ड आवश्यक है।',
  },
  'Password must be at least 5 characters.': {
    te: 'పాస్‌వర్డ్ కనీసం 5 అక్షరాలు ఉండాలి.',
    hi: 'पासवर्ड कम से कम 5 अक्षरों का होना चाहिए।',
  },
  'Invalid work email/mobile or password. Please verify credentials.': {
    te: 'చెల్లని ఇమెయిల్/మొబైల్ లేదా పాస్‌వర్డ్. దయచేసి వివరాలను తనిఖీ చేయండి.',
    hi: 'अमान्य कार्य ईमेल/मोबाइल या पासवर्ड। कृपया क्रेडेंशियल जांचें।',
  },
  'New Customer Plant Profile?': {
    te: 'కొత్త కస్టమర్ ప్లాంట్ ప్రొఫైల్?',
    hi: 'नया ग्राहक प्लांट प्रोफ़ाइल?',
  },
  'Register your manufacturing mill or processing facility to establish an authorized service account for fast on-site dispatches and digital job cards.': {
    te: 'వేగవంతమైన ఆన్-సైట్ డిస్పాచ్‌లు మరియు డిజిటల్ జాబ్ కార్డుల కోసం అధికారిక సేవా ఖాతాను ఏర్పాటు చేయడానికి మీ తయారీ మిల్లు లేదా ప్రాసెసింగ్ ప్లాంట్‌ను నమోదు చేసుకోండి.',
    hi: 'त्वरित ऑन-साइट डिस्पैच और डिजिटल जॉब कार्ड के लिए अधिकृत सेवा खाता बनाने हेतु अपनी विनिर्माण मिल या प्रसंस्करण सुविधा पंजीकृत करें।',
  },
  'Register New Plant Account': {
    te: 'కొత్త ప్లాంట్ ఖాతాను నమోదు చేయండి',
    hi: 'नया प्लांट खाता पंजीकृत करें',
  },
  'Immediate Breakdown Dispatch': {
    te: 'తక్షణ బ్రేక్‌డౌన్ డిస్పాచ్',
    hi: 'तत्काल ब्रेकडाउन डिस्पैच',
  },
  'Experiencing a critical machine line shutdown? You can submit a direct service request ticket without logging into your portal account.': {
    te: 'ముఖ్యమైన మెషిన్ లైన్ ఆగిపోయిందా? మీ పోర్టల్ ఖాతాలోకి లాగిన్ అవ్వకుండానే నేరుగా సేవా అభ్యర్థన టికెట్ సమర్పించవచ్చు.',
    hi: 'क्या कोई महत्वपूर्ण मशीन लाइन बंद हो गई है? आप अपने पोर्टल खाते में लॉगिन किए बिना सीधे सेवा अनुरोध टिकट जमा कर सकते हैं।',
  },
  'Submit Emergency Service Ticket': {
    te: 'అత్యవసర సర్వీస్ టికెట్ సమర్పించండి',
    hi: 'आपातकालीन सेवा टिकट जमा करें',
  },
  'Enterprise Identity Architecture': {
    te: 'ఎంటర్‌ప్రైజ్ గుర్తింపు భద్రతా నిర్మాణం',
    hi: 'एंटरप्राइज़ पहचान सुरक्षा संरचना',
  },
  'Customer authentication uses encrypted credential transport (TLS). Session tokens are handled via secure HTTP-only cookies without storing passwords in client localStorage.': {
    te: 'కస్టమర్ ప్రామాణీకరణ ఎన్‌క్రిప్ట్ చేయబడిన TLS ట్రాన్స్‌పోర్ట్‌ను ఉపయోగిస్తుంది. పాస్‌వర్డ్‌లను బ్రౌజర్ localStorage లో నిల్వ చేయకుండా సురక్షిత HTTP-only కుకీల ద్వారా సెషన్ నిర్వహించబడుతుంది.',
    hi: 'ग्राहक प्रमाणीकरण एन्क्रिप्टेड TLS ट्रांसपोर्ट का उपयोग करता है। ब्राउज़र localStorage में पासवर्ड सहेजे बिना सुरक्षित HTTP-only कुकीज़ से सत्र संभाले जाते हैं।',
  },
  'Logout-Ready Session Termination Support': {
    te: 'సురక్షిత లాగౌట్ సెషన్ ముగింపు మద్దతు',
    hi: 'सुरक्षित लॉगआउट सत्र समाप्ति सहायता',
  },
  'Forgot Your Login Credentials?': {
    te: 'మీ లాగిన్ వివరాలు మర్చిపోయారా?',
    hi: 'अपने लॉगिन क्रेडेंशियल भूल गए?',
  },
  'Forgot Password tool': {
    te: 'పాస్‌వర్డ్ రీసెట్ సాధనం',
    hi: 'पासवर्ड रीसेट टूल',
  },
  'or contact our administration desk at': {
    te: 'లేదా మా అడ్మినిస్ట్రేషన్ డెస్క్‌ను సంప్రదించండి:',
    hi: 'या हमारे प्रशासन डेस्क से संपर्क करें:',
  },
  'Use the': {
    te: 'దీనిని ఉపయోగించండి:',
    hi: 'इसका उपयोग करें:',
  },

  // Forgot Password Modal
  'Reset Portal Password': {
    te: 'పోర్టల్ పాస్‌వర్డ్ రీసెట్ చేయండి',
    hi: 'पोर्टल पासवर्ड रीसेट करें',
  },
  'Enter your registered work email or 10-digit mobile number. Our identity service will send a secure password reset link or SMS verification code.': {
    te: 'మీ నమోదిత కార్యాలయ ఇమెయిల్ లేదా 10-అంకెల మొబైల్ నంబర్ నమోదు చేయండి. మా సేవ సురక్షిత పాస్‌వర్డ్ రీసెట్ లింక్ లేదా SMS కోడ్‌ను పంపుతుంది.',
    hi: 'अपना पंजीकृत कार्य ईमेल या 10-अंकों का मोबाइल नंबर दर्ज करें। हमारी सेवा एक सुरक्षित पासवर्ड रीसेट लिंक या SMS सत्यापन कोड भेजेगी।',
  },
  'Registered Work Email or Mobile': {
    te: 'నమోదిత కార్యాలయ ఇమెయిల్ లేదా మొబైల్',
    hi: 'पंजीकृत कार्य ईमेल या मोबाइल',
  },
  'Password resets require administrative authorization.': {
    te: 'పాస్‌వర్డ్ రీసెట్‌కు అడ్మినిస్ట్రేటివ్ అనుమతి అవసరం.',
    hi: 'पासवर्ड रीसेट के लिए प्रशासनिक अनुमति आवश्यक है।',
  },
  'Cancel': {
    te: 'రద్దు చేయండి',
    hi: 'रद्द करें',
  },
  'Send Reset Link': {
    te: 'రీసెట్ లింక్ పంపండి',
    hi: 'रीसेट लिंक भेजें',
  },
  'Reset Request Dispatched': {
    te: 'రీసెట్ అభ్యర్థన పంపబడింది',
    hi: 'रीसेट अनुरोध भेज दिया गया',
  },
  'Return to Login': {
    te: 'లాగిన్‌కు తిరిగి వెళ్ళండి',
    hi: 'लॉगिन पर वापस जाएं',
  },
  'If an active customer account matches': {
    te: 'సక్రియ కస్టమర్ ఖాతా సరిపోలితే',
    hi: 'यदि कोई सक्रिय ग्राहक खाता मेल खाता है',
  },
  ', password reset instructions and a verification code have been transmitted.': {
    te: ', పాస్‌వర్డ్ రీసెట్ సూచనలు మరియు ధృవీకరణ కోడ్ పంపబడ్డాయి.',
    hi: ', तो पासवर्ड रीसेट निर्देश और सत्यापन कोड भेज दिए गए हैं।',
  },

  // Register Page
  'Create Customer Plant Account': {
    te: 'కస్టమర్ ప్లాంట్ ఖాతాను సృష్టించండి',
    hi: 'ग्राहक प्लांट खाता बनाएं',
  },
  'Register Your Industrial Plant Account': {
    te: 'మీ పారిశ్రామిక ప్లాంట్ ఖాతాను నమోదు చేయండి',
    hi: 'अपना औद्योगिक प्लांट खाता पंजीकृत करें',
  },
  'Register your facility to book on-site services, track service tickets, and access machine maintenance logs.': {
    te: 'ఆన్-సైట్ సేవలు బుక్ చేయడానికి, సర్వీస్ టికెట్లు ట్రాక్ చేయడానికి మరియు యంత్ర నిర్వహణ లాగ్‌లను పొందడానికి మీ ప్లాంట్‌ను నమోదు చేయండి.',
    hi: 'ऑन-साइट सेवाएं बुक करने, सेवा टिकट ट्रैक करने और मशीन रखरखाव लॉग देखने के लिए अपनी सुविधा पंजीकृत करें।',
  },
  'Create an authorized customer profile to submit on-site machine service tickets, track technician dispatches, and access verified equipment maintenance logs.': {
    te: 'ఆన్-సైట్ మెషిన్ సర్వీస్ టికెట్లు సమర్పించడానికి, టెక్నీషియన్ డిస్పాచ్ ట్రాక్ చేయడానికి మరియు ధృవీకరించబడిన నిర్వహణ లాగ్‌లను చూడటానికి అధికారిక కస్టమర్ ప్రొఫైల్ సృష్టించండి.',
    hi: 'ऑन-साइट मशीन सेवा टिकट जमा करने, तकनीशियन डिस्पैच ट्रैक करने और सत्यापित रखरखाव लॉग देखने के लिए अधिकृत ग्राहक प्रोफ़ाइल बनाएं।',
  },
  'Customer Registration': {
    te: 'కస్టమర్ రిజిస్ట్రేషన్',
    hi: 'ग्राहक पंजीकरण',
  },
  'Corporate Account Onboarding': {
    te: 'కార్పొరేట్ ఖాతా ఆన్‌బోర్డింగ్',
    hi: 'कॉर्पोरेट खाता ऑनबोर्डिंग',
  },
  '1. Company & Plant Information': {
    te: '1. కంపెనీ & ప్లాంట్ సమాచారం',
    hi: '1. कंपनी और प्लांट की जानकारी',
  },
  '2. Authorized Contact Person': {
    te: '2. అధికారిక సంప్రదింపు వ్యక్తి',
    hi: '2. अधिकृत संपर्क व्यक्ति',
  },
  '3. Secure Portal Credentials': {
    te: '3. సురక్షిత పోర్టల్ లాగిన్ వివరాలు',
    hi: '3. सुरक्षित पोर्टल क्रेडेंशियल',
  },
  'Company / Mill / Facility Name': {
    te: 'కంపెనీ / మిల్లు / ప్లాంట్ పేరు',
    hi: 'कंपनी / मिल / प्लांट का नाम',
  },
  'Company / Mill / Plant Name': {
    te: 'కంపెనీ / మిల్లు / ప్లాంట్ పేరు',
    hi: 'कंपनी / मिल / प्लांट का नाम',
  },
  'Company / Plant': {
    te: 'కంపెనీ / ప్లాంట్',
    hi: 'कंपनी / प्लांट',
  },
  'Plant Location & Address': {
    te: 'ప్లాంట్ స్థలం & చిరునామా',
    hi: 'प्लांट स्थान और पता',
  },
  'GSTIN Number (Optional)': {
    te: 'GSTIN నంబర్ (ఐచ్ఛికం)',
    hi: 'GSTIN नंबर (वैकल्पिक)',
  },
  'Contact Person Name & Designation': {
    te: 'సంప్రదింపు వ్యక్తి పేరు & హోదా',
    hi: 'संपर्क व्यक्ति का नाम और पदनाम',
  },
  'Primary Contact Person & Title': {
    te: 'ప్రధాన సంప్రదింపు వ్యక్తి & హోదా',
    hi: 'प्राथमिक संपर्क व्यक्ति और पद',
  },
  'Mobile Contact Number': {
    te: 'మొబైల్ సంప్రదింపు నంబర్',
    hi: 'मोबाइल संपर्क नंबर',
  },
  'Create Password': {
    te: 'పాస్‌వర్డ్ సృష్టించండి',
    hi: 'पासवर्ड बनाएं',
  },
  'Confirm Password': {
    te: 'పాస్‌వర్డ్ నిర్ధారించండి',
    hi: 'पासवर्ड की पुष्टि करें',
  },
  'Complete Account Registration': {
    te: 'ఖాతా రిజిస్ట్రేషన్ పూర్తి చేయండి',
    hi: 'खाता पंजीकरण पूरा करें',
  },
  'Already have an account?': {
    te: 'ఇప్పటికే ఖాతా ఉందా?',
    hi: 'क्या पहले से खाता है?',
  },
  'Go to Customer Login': {
    te: 'కస్టమర్ లాగిన్‌కు వెళ్ళండి',
    hi: 'ग्राहक लॉगिन पर जाएं',
  },
  'Registration Application Received': {
    te: 'రిజిస్ట్రేషన్ దరఖాస్తు స్వీకరించబడింది',
    hi: 'पंजीकरण आवेदन प्राप्त हुआ',
  },
  'Registration Error': {
    te: 'రిజిస్ట్రేషన్ లోపం',
    hi: 'पंजीकरण त्रुटि',
  },
  'Register Another Plant Profile': {
    te: 'మరొక ప్లాంట్ ప్రొఫైల్ నమోదు చేయండి',
    hi: 'एक अन्य प्लांट प्रोफ़ाइल पंजीकृत करें',
  },
  'Customer Portal Capabilities': {
    te: 'కస్టమర్ పోర్టల్ సౌకర్యాలు',
    hi: 'ग्राहक पोर्टल क्षमताएं',
  },
  'Need Assistance with Registration?': {
    te: 'రిజిస్ట్రేషన్‌లో సహాయం కావాలా?',
    hi: 'पंजीकरण में सहायता चाहिए?',
  },
  'If your plant account has already been registered and verified, proceed to the sign-in portal.': {
    te: 'మీ ప్లాంట్ ఖాతా ఇప్పటికే నమోదు చేయబడి ధృవీకరించబడి ఉంటే, సైన్-ఇన్ పోర్టల్‌కు వెళ్ళండి.',
    hi: 'यदि आपका प्लांट खाता पहले ही पंजीकृत और सत्यापित हो चुका है, तो साइन-इन पोर्टल पर जाएं।',
  },
  'I acknowledge that I am an authorized facility representative and agree to VPE industrial service terms and field safety guidelines.': {
    te: 'నేను అధికారిక ఫెసిలిటీ ప్రతినిధిని అని మరియు VPE పారిశ్రామిక సేవా నిబంధనలు, భద్రతా మార్గదర్శకాలకు అంగీకరిస్తున్నానని ధృవీకరిస్తున్నాను.',
    hi: 'मैं स्वीकार करता हूँ कि मैं एक अधिकृत फ़ैसिलिटी प्रतिनिधि हूँ और VPE औद्योगिक सेवा शर्तों व सुरक्षा दिशानिर्देशों से सहमत हूँ।',
  },
  'Client credentials and facility machinery data are protected under enterprise-grade encryption protocols. Passwords are never stored in plaintext or accessible to client browsers.': {
    te: 'క్లయింట్ వివరాలు మరియు యంత్రాల డేటా ఎంటర్‌ప్రైజ్ స్థాయి ఎన్‌క్రిప్షన్‌తో రక్షించబడతాయి. పాస్‌వర్డ్‌లు ఎప్పుడూ సాదా టెక్స్ట్‌లో నిల్వ చేయబడవు.',
    hi: 'क्लाइंट क्रेडेंशियल और फ़ैसिलिटी मशीनरी डेटा एंटरप्राइज़-ग्रेड एन्क्रिप्शन प्रोटोकॉल से सुरक्षित रहते हैं। पासवर्ड कभी प्लेनटेक्स्ट में सहेजे नहीं जाते।',
  },
  'Min 8 characters, at least 1 uppercase, 1 lowercase, 1 number': {
    te: 'కనీసం 8 అక్షరాలు, 1 పెద్ద అక్షరం, 1 చిన్న అక్షరం, 1 సంఖ్య',
    hi: 'न्यूनतम 8 अक्षर, कम से कम 1 बड़ा, 1 छोटा अक्षर और 1 संख्या',
  },
  'Re-enter your password to confirm match': {
    te: 'నిర్ధారణ కోసం మీ పాస్‌వర్డ్‌ను మళ్ళీ నమోదు చేయండి',
    hi: 'पुष्टि के लिए अपना पासवर्ड दोबारा दर्ज करें',
  },
  'Used as your primary login identifier': {
    te: 'మీ ప్రధాన లాగిన్ గుర్తింపుగా ఉపయోగించబడుతుంది',
    hi: 'आपकी प्राथमिक लॉगिन पहचान के रूप में उपयोग किया जाता है',
  },
  '15-character GST identification for tax invoices': {
    te: 'పన్ను ఇన్‌వాయిస్‌ల కోసం 15-అక్షరాల GST సంఖ్య',
    hi: 'कर चालान के लिए 15-अक्षरों की GST पहचान',
  },
  '10-digit mobile number for dispatch coordination': {
    te: 'డిస్పాచ్ సమన్వయం కోసం 10-అంకెల మొబైల్ నంబర్',
    hi: 'डिस्पैच समन्वय के लिए 10-अंकों का मोबाइल नंबर',
  },
  'Full name is required.': {
    te: 'పూర్తి పేరు అవసరం.',
    hi: 'पूरा नाम आवश्यक है।',
  },
  'Select industry sector...': {
    te: 'పరిశ్రమ విభాగాన్ని ఎంచుకోండి...',
    hi: 'उद्योग सेक्टर चुनें...',
  },

  // Common Buttons, Labels, Statuses
  'Close': { te: 'మూసివేయి', hi: 'बंद करें' },
  'Dismiss': { te: 'తొలగించు', hi: 'हटाएं' },
  'Go Back': { te: 'వెనక్కి వెళ్ళండి', hi: 'वापस जाएं' },
  'Back to Website': { te: 'వెబ్‌సైట్‌కు తిరిగి వెళ్ళండి', hi: 'वेबसाइट पर वापस जाएं' },
  'Return to Home': { te: 'హోమ్‌కు తిరిగి వెళ్ళండి', hi: 'होम पर वापस जाएं' },
  'Return to Public Website': { te: 'పబ్లిక్ వెబ్‌సైట్‌కు వెళ్ళండి', hi: 'सार्वजनिक वेबसाइट पर लौटें' },
  'Page Not Found': { te: 'పేజీ కనుగొనబడలేదు', hi: 'पेज नहीं मिला' },
  'Error 404 • Resource Not Found': { te: 'లోపం 404 • పేజీ కనుగొనబడలేదు', hi: 'त्रुटि 404 • संसाधन नहीं मिला' },
  'The requested URL or operational endpoint does not exist on the Venkata Prasanna Enterprises portal.': {
    te: 'మీరు అడిగిన URL వెంకట ప్రసన్న ఎంటర్‌ప్రైజెస్ పోర్టల్‌లో లేదు.',
    hi: 'अनुरोधित URL वेंकट प्रसन्ना एंटरप्राइजेज पोर्टल पर उपलब्ध नहीं है।',
  },
  'Route URI:': { te: 'రూట్ URI:', hi: 'रूट URI:' },
  'View Details': { te: 'వివరాలు చూడండి', hi: 'विवरण देखें' },
  'View Full Details': { te: 'పూర్తి వివరాలు చూడండి', hi: 'पूरा विवरण देखें' },
  'Request Service': { te: 'సర్వీస్ అభ్యర్థించండి', hi: 'सेवा का अनुरोध करें' },
  'Request a Service': { te: 'సర్వీస్ అభ్యర్థించండి', hi: 'सेवा का अनुरोध करें' },
  'Request Repair': { te: 'మరమ్మతు అభ్యర్థించండి', hi: 'मरम्मत का अनुरोध करें' },
  'Request a Repair': { te: 'మరమ్మతు అభ్యర్థించండి', hi: 'मरम्मत का अनुरोध करें' },
  'Submit Service Request': { te: 'సర్వీస్ అభ్యర్థన సమర్పించండి', hi: 'सेवा अनुरोध जमा करें' },
  'Contact Desk': { te: 'సంప్రదింపు డెస్క్', hi: 'संपर्क डेस्क' },
  'Contact Support': { te: 'సపోర్ట్‌ను సంప్రదించండి', hi: 'सहायता से संपर्क करें' },
  'Contact Support Desk': { te: 'సపోర్ట్ డెస్క్‌ను సంప్రదించండి', hi: 'सहायता डेस्क से संपर्क करें' },
  'Contact Engineering Desk': { te: 'ఇంజనీరింగ్ డెస్క్‌ను సంప్రదించండి', hi: 'इंजीनियरिंग डेस्क से संपर्क करें' },
  'Contact Commercial Desk': { te: 'వాణిజ్య డెస్క్‌ను సంప్రదించండి', hi: 'वाणिज्यिक डेस्क से संपर्क करें' },
  'Explore Services': { te: 'సేవలను చూడండి', hi: 'सेवाएं देखें' },
  'Get in Touch': { te: 'సంప్రదించండి', hi: 'संपर्क करें' },
  'Learn More About VPE': { te: 'VPE గురించి మరింత తెలుసుకోండి', hi: 'VPE के बारे में और जानें' },
  'Learn About Our Engineer': { te: 'మా ఇంజనీర్ గురించి తెలుసుకోండి', hi: 'हमारे इंजीनियर के बारे में जानें' },
  'Actions': { te: 'చర్యలు', hi: 'कार्रवाई' },
  'Action': { te: 'చర్య', hi: 'कार्रवाई' },
  'Status': { te: 'స్థితి', hi: 'स्थिति' },
  'Status:': { te: 'స్థితి:', hi: 'स्थिति:' },
  'Pending': { te: 'పెండింగ్', hi: 'लंबित' },
  'Active': { te: 'సక్రియం', hi: 'सक्रिय' },
  'Active ✓': { te: 'సక్రియం ✓', hi: 'सक्रिय ✓' },
  'Verified': { te: 'ధృవీకరించబడింది', hi: 'सत्यापित' },
  'Registered': { te: 'నమోదైంది', hi: 'पंजीकृत' },
  'Not Registered': { te: 'నమోదు కాలేదు', hi: 'पंजीकृत नहीं' },
  'Not set': { te: 'సెట్ చేయలేదు', hi: 'सेट नहीं है' },
  'New': { te: 'కొత్తది', hi: 'नया' },
  'Empty': { te: 'ఖాళీ', hi: 'खाली' },
  'Error': { te: 'లోపం', hi: 'त्रुटि' },
  'Location': { te: 'స్థలం', hi: 'स्थान' },
  'Locations:': { te: 'స్థలాలు:', hi: 'स्थान:' },
  'Category': { te: 'వర్గం', hi: 'श्रेणी' },
  'Category:': { te: 'వర్గం:', hi: 'श्रेणी:' },
  'Description': { te: 'వివరణ', hi: 'विवरण' },
  'Industry': { te: 'పరిశ్రమ', hi: 'उद्योग' },
  'Industry Sector': { te: 'పరిశ్రమ విభాగం', hi: 'उद्योग सेक्टर' },
  'Industry Sector:': { te: 'పరిశ్రమ విభాగం:', hi: 'उद्योग सेक्टर:' },
  'Full Name': { te: 'పూర్తి పేరు', hi: 'पूरा नाम' },
  'Contact Person': { te: 'సంప్రదింపు వ్యక్తి', hi: 'संपर्क व्यक्ति' },
  'Contact Email': { te: 'సంప్రదింపు ఇమెయిల్', hi: 'संपर्क ईमेल' },
  'Phone & Email': { te: 'ఫోన్ & ఇమెయిల్', hi: 'फ़ोन और ईमेल' },
  'Processing...': { te: 'ప్రాసెస్ అవుతోంది...', hi: 'प्रक्रिया चल रही है...' },
  'Filter:': { te: 'ఫిల్టర్:', hi: 'फ़िल्टर:' },
  'All Statuses': { te: 'అన్ని స్థితులు', hi: 'सभी स्थितियां' },
  'All Industries': { te: 'అన్ని పరిశ్రమలు', hi: 'सभी उद्योग' },
  'No Records Found': { te: 'రికార్డులు ఏవీ కనుగొనబడలేదు', hi: 'कोई रिकॉर्ड नहीं मिला' },
  'Official Company Logo': { te: 'అధికారిక కంపెనీ లోగో', hi: 'आधिकारिक कंपनी लोगो' },
  'Industry Reference Photo': { te: 'పరిశ్రమ సూచన చిత్రం', hi: 'उद्योग संदर्भ फ़ोटो' },
  'Vendor Registration Completed': { te: 'వెండర్ రిజిస్ట్రేషన్ పూర్తయింది', hi: 'विक्रेता पंजीकरण पूर्ण' },
  'Vendor Registered': { te: 'వెండర్ నమోదైంది', hi: 'विक्रेता पंजीकृत' },
  'Verified Service Client': { te: 'ధృవీకరించబడిన సేవా ఖాతాదారు', hi: 'सत्यापित सेवा ग्राहक' },
  'Vendor Status': { te: 'వెండర్ స్థితి', hi: 'विक्रेता स्थिति' },
  'Vendor Status:': { te: 'వెండర్ స్థితి:', hi: 'विक्रेता स्थिति:' },
  'Request Machinery Service': { te: 'యంత్ర సేవను అభ్యర్థించండి', hi: 'मशीनरी सेवा का अनुरोध करें' },
  'Established': { te: 'స్థాపన', hi: 'स्थापित' },
  'Service Date': { te: 'సేవా తేదీ', hi: 'सेवा तिथि' },
  'Ticket': { te: 'టికెట్', hi: 'टिकट' },
  'Profile': { te: 'ప్రొఫైల్', hi: 'प्रोफ़ाइल' },
  'Review': { te: 'సమీక్ష', hi: 'समीक्षा' },
  'About': { te: 'గురించి', hi: 'हमारे बारे में' },
  'Repair': { te: 'మరమ్మతు', hi: 'मरम्मत' },
  'Workshop': { te: 'వర్క్‌షాప్', hi: 'वर्कशॉप' },
  'Compressors': { te: 'కంప్రెసర్లు', hi: 'कंप्रेसर' },
  'Rice Mills': { te: 'రైస్ మిల్స్', hi: 'राइस मिलें' },
  'HQ: Tadepalligudem, AP': { te: 'ప్రధాన కార్యాలయం: తాడేపల్లిగూడెం, AP', hi: 'मुख्यालय: ताडेपल्लीगुडेम, AP' },
  'Official Document Handover': { te: 'అధికారిక పత్ర రికార్డు', hi: 'आधिकारिक दस्तावेज़ रिकॉर्ड' },
  'Official Document': { te: 'అధికారిక పత్రం', hi: 'आधिकारिक दस्तावेज़' },
  'Search by company name or sector...': { te: 'కంపెనీ పేరు లేదా విభాగం ద్వారా శోధించండి...', hi: 'कंपनी के नाम या सेक्टर से खोजें...' },
  'Clear filters & view all 26': { te: 'ఫిల్టర్లు తొలగించి మొత్తం 26 చూడండి', hi: 'फ़िल्टर हटाएं और सभी 26 देखें' },
};
