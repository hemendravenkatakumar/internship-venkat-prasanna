import type { PhraseEntry } from './domTranslator';

/**
 * Deep content phrases for Home, Services, Industries, Service Charges,
 * Reviews, Footer, and Forgot Password validation.
 * Covers every remaining English line detected by live browser verification.
 */
export const PHRASES_DEEP: Record<string, PhraseEntry> = {
  // Home — Core Industry verifiedExperience lines (8 cards)
  'Extensive service experience across Godavari delta agro clusters.': {
    te: 'గోదావరి డెల్టా వ్యవసాయ క్లస్టర్లలో విస్తృత సేవా అనుభవం.',
    hi: 'गोदावरी डेल्टा कृषि समूहों में व्यापक सेवा अनुभव।',
  },
  'Heavy mechanical support for metal fabrication and rolling operations.': {
    te: 'మెటల్ ఫాబ్రికేషన్ మరియు రోలింగ్ కార్యకలాపాలకు భారీ మెకానికల్ మద్దతు.',
    hi: 'मेटल फैब्रिकेशन और रोलिंग कार्यों के लिए भारी मैकेनिकल सहायता।',
  },
  'Specialized high-pressure steam and turbine utility maintenance.': {
    te: 'అధిక పీడన స్టీమ్ మరియు టర్బైన్ యుటిలిటీ ప్రత్యేక నిర్వహణ.',
    hi: 'उच्च दाब स्टीम और टरबाइन यूटिलिटी का विशेष रखरखाव।',
  },
  'Sanitary standard maintenance for cold chain and milk processing plants.': {
    te: 'కోల్డ్ చైన్ మరియు పాల ప్రాసెసింగ్ ప్లాంట్లకు పరిశుభ్రమైన ప్రమాణాల నిర్వహణ.',
    hi: 'कोल्ड चेन और दूध प्रसंस्करण प्लांट के लिए स्वच्छ मानक रखरखाव।',
  },
  'Multi-year breakdown support for regional spinning and weaving plants.': {
    te: 'ప్రాంతీయ స్పిన్నింగ్ మరియు వీవింగ్ ప్లాంట్లకు బహుళ సంవత్సరాల బ్రేక్‌డౌన్ మద్దతు.',
    hi: 'क्षेत्रीय कताई और बुनाई प्लांट के लिए बहु-वर्षीय ब्रेकडाउन सहायता।',
  },
  'Experienced with heavy pulp machinery and high-pressure steam utility circuits.': {
    te: 'భారీ పల్ప్ యంత్రాలు మరియు అధిక పీడన స్టీమ్ సర్క్యూట్లలో అనుభవం.',
    hi: 'भारी पल्प मशीनरी और उच्च दाब स्टीम सर्किट में अनुभवी।',
  },
  'Specialized maintenance for high-speed cashew processing machinery.': {
    te: 'హై-స్పీడ్ జీడిపప్పు ప్రాసెసింగ్ యంత్రాలకు ప్రత్యేక నిర్వహణ.',
    hi: 'हाई-स्पीड काजू प्रसंस्करण मशीनरी का विशेष रखरखाव।',
  },
  'Broad-spectrum industrial maintenance on industrial utility machinery.': {
    te: 'పారిశ్రామిక యుటిలిటీ యంత్రాలపై విస్తృత స్థాయి నిర్వహణ సేవలు.',
    hi: 'औद्योगिक यूटिलिटी मशीनरी पर व्यापक स्तर का औद्योगिक रखरखाव।',
  },

  // Forgot Password Validation & Footer
  'Please enter your registered work email or mobile number.': {
    te: 'దయచేసి మీ నమోదిత కార్యాలయ ఇమెయిల్ లేదా మొబైల్ నంబర్ నమోదు చేయండి.',
    hi: 'कृपया अपना पंजीकृत कार्य ईमेल या मोबाइल नंबर दर्ज करें।',
  },
  'Unable to initiate password reset. Please try again.': {
    te: 'పాస్‌వర్డ్ రీసెట్ ప్రారంభించడం సాధ్యం కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.',
    hi: 'पासवर्ड रीसेट शुरू नहीं हो सका। कृपया पुनः प्रयास करें।',
  },
  '(Field Desk)': { te: '(ఫీల్డ్ డెస్క్)', hi: '(फ़ील्ड डेस्क)' },

  // Services Page — Shared labels, workflow, CTAs
  'Inquire Details': { te: 'వివరాలు అడగండి', hi: 'विवरण पूछें' },
  'Machinery evaluated under this service': { te: 'ఈ సేవ కింద పరిశీలించే యంత్రాలు', hi: 'इस सेवा के अंतर्गत जांची गई मशीनरी' },
  'Documented output provided to plant management': { te: 'ప్లాంట్ మేనేజ్‌మెంట్‌కు అందించే పత్రీకరించిన నివేదికలు', hi: 'प्लांट प्रबंधन को दिया गया प्रलेखित आउटपुट' },
  'Client submits machinery details, symptoms, and plant location through our portal or dispatch desk.': {
    te: 'క్లయింట్ యంత్ర వివరాలు, లక్షణాలు మరియు ప్లాంట్ స్థలాన్ని మా పోర్టల్ లేదా డిస్పాచ్ డెస్క్ ద్వారా సమర్పిస్తారు.',
    hi: 'क्लाइंट हमारे पोर्टल या डिस्पैच डेस्क के माध्यम से मशीनरी विवरण, लक्षण और प्लांट स्थान जमा करता है।',
  },
  'Field service engineer inspects equipment, verifies operating parameters, and identifies root cause.': {
    te: 'ఫీల్డ్ సర్వీస్ ఇంజనీర్ పరికరాలను తనిఖీ చేసి, పారామీటర్లను పరిశీలించి మూల కారణాన్ని గుర్తిస్తారు.',
    hi: 'फ़ील्ड सर्विस इंजीनियर उपकरणों का निरीक्षण करता है, परिचालन मानक जांचता है और मूल कारण पहचानता है।',
  },
  'Precision repair, component replacement, or scheduled preventive maintenance conducted adhering to safety protocols.': {
    te: 'భద్రతా నియమాలను పాటిస్తూ ఖచ్చితమైన మరమ్మతు, విడిభాగాల మార్పిడి లేదా నివారణ నిర్వహణ నిర్వహిస్తాము.',
    hi: 'सुरक्षा प्रोटोकॉल का पालन करते हुए सटीक मरम्मत, पुर्जे प्रतिस्थापन या निर्धारित निवारक रखरखाव किया जाता है।',
  },
  'Operational load test performed. Client receives documented service notes and completion sign-off.': {
    te: 'లోడ్ పరీక్ష నిర్వహించబడుతుంది. క్లయింట్‌కు పత్రీకరించిన సర్వీస్ నోట్స్ మరియు పూర్తి సంతకం అందించబడుతుంది.',
    hi: 'ऑपरेशनल लोड टेस्ट किया जाता है। क्लाइंट को प्रलेखित सेवा नोट्स और पूर्णता साइन-ऑफ मिलता है।',
  },
  'Submit your equipment details and location through our service request form. Our engineering team will review the malfunction symptoms and coordinate on-site field dispatch.': {
    te: 'మా సర్వీస్ రిక్వెస్ట్ ఫారమ్ ద్వారా మీ యంత్ర వివరాలు మరియు స్థలాన్ని సమర్పించండి. మా బృందం లోపాలను సమీక్షించి ఆన్-సైట్ డిస్పాచ్ సమన్వయం చేస్తుంది.',
    hi: 'हमारे सेवा अनुरोध फ़ॉर्म के माध्यम से अपने उपकरण विवरण और स्थान जमा करें। हमारी टीम लक्षणों की समीक्षा कर ऑन-साइट डिस्पैच समन्वय करेगी।',
  },
  'For comprehensive plant-wide maintenance agreements, custom machinery retrofits, or specialized inspection visits, get in touch with our lead engineering desk to discuss facility requirements.': {
    te: 'సమగ్ర ప్లాంట్ నిర్వహణ ఒప్పందాలు, కస్టమ్ మెషీన్ రెట్రోఫిట్ లేదా ప్రత్యేక తనిఖీ సందర్శనల కోసం మా లీడ్ ఇంజనీరింగ్ డెస్క్‌ను సంప్రదించండి.',
    hi: 'व्यापक प्लांट रखरखाव अनुबंध, कस्टम मशीनरी रेट्रोफिट या विशेष निरीक्षण विज़िट के लिए हमारे इंजीनियरिंग डेस्क से संपर्क करें।',
  },

  // Detailed Services descriptions & subheads (1-6)
  'Comprehensive condition assessment to identify component wear before catastrophic failure occurs.': {
    te: 'తీవ్ర వైఫల్యం రాకముందే విడిభాగాల అరుగుదలను గుర్తించడానికి సమగ్ర స్థితి అంచనా.',
    hi: 'बड़ी खराबी आने से पहले पुर्जों के घिसाव की पहचान करने के लिए व्यापक स्थिति मूल्यांकन।',
  },
  'Systematic root-cause fault diagnosis when plant equipment exhibits abnormal behavior or unexpected tripping.': {
    te: 'ప్లాంట్ పరికరాలు అసాధారణంగా పనిచేస్తున్నప్పుడు లేదా అకస్మాత్తుగా ట్రిప్ అవుతున్నప్పుడు మూల కారణ నిర్ధారణ.',
    hi: 'प्लांट उपकरणों के असामान्य व्यवहार या अचानक ट्रिप होने पर व्यवस्थित मूल-कारण दोष निदान।',
  },
  'Precision mechanical and electrical restoration to return damaged or degraded machinery to operational standards.': {
    te: 'దెబ్బతిన్న యంత్రాలను సాధారణ పని స్థితికి తీసుకురావడానికి ఖచ్చితమైన మెకానికల్ మరియు ఎలక్ట్రికల్ పునరుద్ధరణ.',
    hi: 'क्षतिग्रस्त मशीनरी को परिचालन मानकों पर वापस लाने के लिए सटीक मैकेनिकल और इलेक्ट्रिकल पुनर्स्थापना।',
  },
  'Planned periodic maintenance programs designed to prevent sudden breakdowns and preserve equipment efficiency.': {
    te: 'అకస్మాత్తు బ్రేక్‌డౌన్లను నివారించి పరికరాల సామర్థ్యాన్ని కాపాడటానికి ప్రణాళికాబద్ధ నిర్వహణ కార్యక్రమాలు.',
    hi: 'अचानक ब्रेकडाउन रोकने और उपकरण दक्षता बनाए रखने के लिए नियोजित आवधिक रखरखाव कार्यक्रम।',
  },
  'Turnkey on-site machinery placement, alignment, wiring integration, and certified pre-production test runs.': {
    te: 'ఆన్-సైట్ యంత్ర అమరిక, అలైన్‌మెంట్, వైరింగ్ అనుసంధానం మరియు ధృవీకరించిన టెస్ట్ రన్‌లు.',
    hi: 'टर्नकी ऑन-साइट मशीनरी स्थापना, अलाइनमेंट, वायरिंग एकीकरण और प्रमाणित प्री-प्रोडक्शन टेस्ट रन।',
  },
  'Comprehensive service agreements ensuring scheduled visits, priority dispatch, and year-round technical coverage.': {
    te: 'షెడ్యూల్ సందర్శనలు, ప్రాధాన్య డిస్పాచ్ మరియు ఏడాది పొడవునా సాంకేతిక మద్దతు అందించే సమగ్ర ఒప్పందాలు.',
    hi: 'निर्धारित विज़िट, प्राथमिकता डिस्पैच और वर्ष भर तकनीकी कवरेज सुनिश्चित करने वाले व्यापक सेवा समझौते।',
  },

  // Industries Deep-Dive Shared Labels & Titles
  'Industrial Sector Coverage': { te: 'పారిశ్రామిక విభాగ కవరేజీ', hi: 'औद्योगिक क्षेत्र कवरेज' },
  'Core processing and auxiliary equipment': { te: 'ప్రధాన ప్రాసెసింగ్ & సహాయక పరికరాలు', hi: 'मुख्य प्रसंस्करण और सहायक उपकरण' },
  'Plant Performance Focus': { te: 'ప్లాంట్ పనితీరు లక్ష్యం', hi: 'प्लांट प्रदर्शन फोकस' },
  'Service targets for this sector': { te: 'ఈ విభాగానికి సేవా లక్ష్యాలు', hi: 'इस क्षेत्र के लिए सेवा लक्ष्य' },
  'Minimizing unexpected line stoppages during peak production shifts': { te: 'పీక్ ఉత్పత్తి షిఫ్ట్‌లలో అకస్మాత్తు లైన్ ఆగిపోవడాన్ని తగ్గించడం', hi: 'पीक उत्पादन शिफ्ट के दौरान अप्रत्याशित लाइन रुकावट को न्यूनतम करना' },
  'Preventing abrasive and thermal wear before catastrophic failure': { te: 'తీవ్ర వైఫల్యానికి ముందే అరుగుదల & వేడి నష్టాన్ని నివారించడం', hi: 'बड़ी खराबी से पहले घर्षण और तापीय घिसाव को रोकना' },
  'Unplanned breakdown hours curtailed through VPE scheduled maintenance': { te: 'VPE షెడ్యూల్ నిర్వహణ ద్వారా తగ్గిన బ్రేక్‌డౌన్ గంటలు', hi: 'VPE निर्धारित रखरखाव द्वारा कम किए गए अनियोजित ब्रेकडाउन घंटे' },
  'Rice Mill Equipment Maintenance': { te: 'రైస్ మిల్ పరికరాల నిర్వహణ', hi: 'राइस मिल उपकरण रखरखाव' },
  'Textile & Cloth Manufacturing Machinery': { te: 'టెక్స్‌టైల్ & వస్త్ర తయారీ యంత్రాలు', hi: 'टेक्सटाइल और कपड़ा निर्माण मशीनरी' },
  'Cashew Processing Plant Equipment': { te: 'జీడిపప్పు ప్రాసెసింగ్ ప్లాంట్ పరికరాలు', hi: 'काजू प्रसंस्करण प्लांट उपकरण' },
  'Paper Mill High-Tonnage Machinery': { te: 'పేపర్ మిల్ భారీ యంత్రాలు', hi: 'पेपर मिल हाई-टनेज मशीनरी' },
  'Steel Rolling Mill & Processing Plants': { te: 'స్టీల్ రోలింగ్ మిల్ & ప్రాసెసింగ్ ప్లాంట్లు', hi: 'स्टील रोलिंग मिल और प्रसंस्करण प्लांट' },
  'Dairy & Cold Chain Equipment': { te: 'డెయిరీ & కోల్డ్ చైన్ పరికరాలు', hi: 'डेयरी और कोल्ड चेन उपकरण' },
  'Agro-Chemical, Feed & General Manufacturing': { te: 'అగ్రో-కెమికల్, ఫీడ్ & సాధారణ తయారీ', hi: 'एग्रो-केमिकल, फ़ीड और सामान्य विनिर्माण' },
  'Preserving milling line throughput and minimizing grain breakage during high-volume production cycles.': { te: 'అధిక ఉత్పత్తి సమయంలో మిల్లింగ్ వేగాన్ని కాపాడుతూ ధాన్యం విరగడాన్ని తగ్గించడం.', hi: 'उच्च उत्पादन चक्रों के दौरान मिलिंग थ्रूपुट बनाए रखना और अनाज टूटन को कम करना।' },
  'High-precision mechanical alignment, motor diagnostics, and preventive maintenance for continuous spinning and weaving.': { te: 'నిరంతర స్పిన్నింగ్ మరియు వీవింగ్ కోసం ఖచ్చితమైన మెకానికల్ అలైన్‌మెంట్ మరియు మోటార్ నిర్ధారణ.', hi: 'निरंतर कताई और बुनाई के लिए उच्च-सटीकता यांत्रिक संरेखण, मोटर निदान और निवारक रखरखाव।' },
  'Maintenance and thermal system care for boiling, automatic cutting, borma drying, and peeling machinery.': { te: 'బాయిలింగ్, ఆటోమేటిక్ కటింగ్, బోర్మా డ్రయింగ్ మరియు పీలింగ్ యంత్రాల నిర్వహణ.', hi: 'उबालने, स्वचालित कटिंग, बोरमा सुखाने और छीलने की मशीनरी का रखरखाव और थर्मल देखभाल।' },
  'Hydraulic calibration, steam condensate management, and heavy pulp roll maintenance.': { te: 'హైడ్రాలిక్ కాలిబ్రేషన్, స్టీమ్ కండెన్సేట్ నిర్వహణ మరియు భారీ పల్ప్ రోల్స్ సంరక్షణ.', hi: 'हाइड्रोलिक कैलिब्रेशन, स्टीम कंडेनसेट प्रबंधन और भारी पल्प रोल रखरखाव।' },
  'Heavy mechanical overhauls, high-pressure pump servicing, and industrial motor diagnostics.': { te: 'భారీ మెకానికల్ ఓవర్‌హాల్స్, హై-ప్రెషర్ పంప్ సర్వీసింగ్ మరియు మోటార్ నిర్ధారణ.', hi: 'भारी यांत्रिक ओवरहॉल, उच्च-दाब पंप सर्विसिंग और औद्योगिक मोटर निदान।' },
  'Ammonia refrigeration blast chillers, homogenizer seals, and sanitary pump servicing.': { te: 'అమ్మోనియా బ్లాస్ట్ చిల్లర్లు, హోమోజనైజర్ సీల్స్ మరియు శానిటరీ పంప్ సర్వీసింగ్.', hi: 'अमोनिया रेफ्रिजरेशन ब्लास्ट चिलर, होमोजेनाइज़र सील और सैनिटरी पंप सर्विसिंग।' },
  'Biomass boiler utility circuits, feed pellet mills, and plant-wide mechanical overhauls.': { te: 'బయోమాస్ బాయిలర్ యుటిలిటీలు, ఫీడ్ పెల్లెట్ మిల్స్ మరియు ప్లాంట్ మెకానికల్ ఓవర్‌హాల్స్.', hi: 'बायोमास बॉयलर यूटिलिटी सर्किट, फ़ीड पेलेट मिल और प्लांट-स्तरीय मैकेनिकल ओवरहॉल।' },
  'Rubber Roll De-hullers & Paddy Separators': { te: 'రబ్బర్ రోల్ డీ-హల్లర్లు & ప్యాడీ సెపరేటర్లు', hi: 'रबर रोल डी-हलर और पैडी सेपरेटर' },
  'Emery Cone & Water Mist Polishers': { te: 'ఎమెరీ కోన్ & వాటర్ మిస్ట్ పాలిషర్లు', hi: 'एमरी कोन और वॉटर मिस्ट पॉलिशर' },
  'Sortex & Optical Color Sorters': { te: 'సార్టెక్స్ & ఆప్టికల్ కలర్ సార్టర్లు', hi: 'सॉर्टेक्स और ऑप्टिकल कलर सॉर्टर' },
  'Grain Bucket Elevators & Screw Conveyors': { te: 'గ్రెయిన్ బకెట్ ఎలివేటర్లు & స్క్రూ కన్వేయర్లు', hi: 'अनाज बकेट एलीवेटर और स्क्रू कन्वेयर' },
  'Paddy Cleaner & Cyclone Destoners': { te: 'ప్యాడీ క్లీనర్ & సైక్లోన్ డీస్టోనర్లు', hi: 'पैडी क्लीनर और साइक्लोन डीस्टोनर' },
  'Rice Bran Suction Blowers & Dust Collectors': { te: 'రైస్ బ్రాన్ సక్షన్ బ్లోయర్లు & డస్ట్ కలెక్టర్లు', hi: 'राइस ब्रान सक्शन ब्लोअर और डस्ट कलेक्टर' },

  // Service Charges Page — Missing headings, labels, tariff cards
  'Industrial Service Tariff &': { te: 'పారిశ్రామిక సేవా టారిఫ్ &', hi: 'औद्योगिक सेवा शुल्क और' },
  'Technical Catalog': { te: 'సాంకేతిక కేటలాగ్', hi: 'तकनीकी सूची' },
  'Request Emergency Dispatch': { te: 'అత్యవసర డిస్పాచ్ అభ్యర్థించండి', hi: 'आपातकालीन डिस्पैच का अनुरोध करें' },
  'View Technical Scope': { te: 'సాంకేతిక పరిధి చూడండి', hi: 'तकनीकी दायरा देखें' },
  'Review VPE Experience': { te: 'VPE అనుభవాన్ని సమీక్షించండి', hi: 'VPE अनुभव देखें' },
  'Commercial Rate Schedule': { te: 'వాణిజ్య ధరల షెడ్యూల్', hi: 'वाणिज्यिक दर अनुसूची' },
  'API State Preview:': { te: 'API స్థితి ప్రివ్యూ:', hi: 'API स्थिति पूर्वावलोकन:' },
  'Per Visit / Machine Train': { te: 'ప్రతి సందర్శనకు / యంత్ర శ్రేణికి', hi: 'प्रति विज़िट / मशीन ट्रेन' },
  'Inspection & Diagnostic Charges': { te: 'తనిఖీ & నిర్ధారణ ఛార్జీలు', hi: 'निरीक्षण और निदान शुल्क' },
  'Standard Diagnostic Rate on Record': { te: 'రికార్డులో ఉన్న ప్రామాణిక నిర్ధారణ రేటు', hi: 'रिकॉर्ड पर मानक निदान दर' },
  'Distance Slab Matrix (Km)': { te: 'దూర స్లాబ్ పట్టిక (కి.మీ)', hi: 'दूरी स्लैब मैट्रिक्स (कि.मी.)' },
  'Travel & Field Mobilization Charges': { te: 'ప్రయాణ & ఫీల్డ్ మొబిలైజేషన్ ఛార్జీలు', hi: 'यात्रा और फ़ील्ड मोबिलाइज़ेशन शुल्क' },
  'Radial Distance Slab Tariff': { te: 'దూర స్లాబ్ టారిఫ్', hi: 'रेडियल दूरी स्लैब शुल्क' },
  'Task Complexity or Man-Hour Basis': { te: 'పని సంక్లిష్టత లేదా పని గంటల ఆధారం', hi: 'कार्य जटिलता या मैन-आवर आधार' },
  'Technical Service & Repair Labor': { te: 'సాంకేతిక సేవ & మరమ్మతు కార్మిక ఛార్జీలు', hi: 'तकनीकी सेवा और मरम्मत श्रम' },
  'Approved Technical Labor Rate Card': { te: 'ఆమోదించబడిన సాంకేతిక కార్మిక రేట్ కార్డ్', hi: 'स्वीकृत तकनीकी श्रम दर कार्ड' },
  'Bill of Materials (BOM) at Actuals': { te: 'అసలు ధరలకు మెటీరియల్స్ బిల్లు (BOM)', hi: 'वास्तविक मूल्य पर सामग्री बिल (BOM)' },
  'Materials & Replacement Spare Parts': { te: 'సామగ్రి & విడిభాగాలు', hi: 'सामग्री और प्रतिस्थापन स्पेयर पार्ट्स' },
  'Original OEM Rate Card / Manufacturer Actuals': { te: 'అసలు OEM రేట్ కార్డ్ / తయారీదారు ధరలు', hi: 'मूल OEM दर कार्ड / निर्माता वास्तविक मूल्य' },
  'Priority Callout Surcharge': { te: 'ప్రాధాన్య కాల్‌అవుట్ సర్‌ఛార్జ్', hi: 'प्राथमिकता कॉलआउट अधिभार' },
  'Emergency Breakdown Priority Dispatch': { te: 'అత్యవసర బ్రేక్‌డౌన్ ప్రాధాన్య డిస్పాచ్', hi: 'आपातकालीन ब्रेकडाउन प्राथमिकता डिस्पैच' },
  'Emergency Dispatch Rate on Record': { te: 'రికార్డులో ఉన్న అత్యవసర డిస్పాచ్ రేటు', hi: 'रिकॉर्ड पर आपातकालीन डिस्पैच दर' },
  'Annual Service Agreement': { te: 'వార్షిక సేవా ఒప్పందం', hi: 'वार्षिक सेवा समझौता' },
  'Customized Facility Proposal': { te: 'అనుకూల ప్లాంట్ ప్రతిపాదన', hi: 'कस्टमाइज़्ड प्लांट प्रस्ताव' },
  'Standard on-site diagnostic visit to examine malfunctioning equipment, identify failure mechanisms, and formulate corrective repair specifications.': {
    te: 'లోపం ఉన్న యంత్రాలను పరీక్షించి, వైఫల్య కారణాలను గుర్తించి, మరమ్మతు వివరాలను రూపొందించే ప్రాథమిక ఆన్-సైట్ నిర్ధారణ సందర్శన.',
    hi: 'खराब उपकरणों की जांच, विफलता कारण पहचानने और मरम्मत विनिर्देश तैयार करने हेतु मानक ऑन-साइट निदान विज़िट।',
  },
  'Covers technician transit, mobilization of specialized field diagnostic instrumentation, and transport between our service base and your facility.': {
    te: 'టెక్నీషియన్ ప్రయాణం, ప్రత్యేక నిర్ధారణ పరికరాల తరలింపు మరియు మా సేవా కేంద్రం నుండి మీ ప్లాంట్‌కు రవాణా ఖర్చులు ఇందులో ఉంటాయి.',
    hi: 'इसमें तकनीशियन यात्रा, विशेष फ़ील्ड निदान उपकरणों का परिवहन और हमारे सेवा केंद्र से आपके प्लांट तक का खर्च शामिल है।',
  },
  'Execution of on-site mechanical repairs, bearing replacements, shaft dynamic balancing, electrical panel rewiring, and machine overhaul tasks.': {
    te: 'ఆన్-సైట్ మెకానికల్ మరమ్మతులు, బేరింగ్ మార్పిడి, షాఫ్ట్ బ్యాలెన్సింగ్, ప్యానెల్ రీవైరింగ్ మరియు ఓవర్‌హాల్ పనులు.',
    hi: 'ऑन-साइट मैकेनिकल मरम्मत, बेयरिंग बदलाव, शाफ्ट बैलेंसिंग, पैनल रीवायरिंग और मशीन ओवरहॉल कार्य।',
  },
  'Procurement and installation of genuine replacement bearings, mechanical seals, transmission belts, contactors, lubricants, and hardware consumables.': {
    te: 'అసలు బేరింగ్‌లు, మెకానికల్ సీల్స్, బెల్టులు, కాంటాక్టర్లు, లూబ్రికెంట్లు మరియు హార్డ్‌వేర్ కొనుగోలు & అమరిక.',
    hi: 'असली बेयरिंग, मैकेनिकल सील, ट्रांसमिशन बेल्ट, कॉन्टैक्टर, लुब्रिकेंट और हार्डवेयर की खरीद व स्थापना।',
  },
  'Unscheduled priority engineering dispatch when sudden machine failures cause critical plant shutdowns during harvest or active production shifts.': {
    te: 'అకస్మాత్తు యంత్ర వైఫల్యం వల్ల ఉత్పత్తి ఆగిపోయినప్పుడు తక్షణ ప్రాధాన్య ఇంజనీరింగ్ డిస్పాచ్.',
    hi: 'अचानक मशीन खराब होने से उत्पादन रुकने पर अनियोजित प्राथमिकता इंजीनियरिंग डिस्पैच।',
  },
  'Long-term comprehensive facility agreements offering scheduled periodic audits, discounted labor tariffs, and dedicated breakdown response times.': {
    te: 'షెడ్యూల్ ఆడిట్‌లు, తగ్గింపు కార్మిక రేట్లు మరియు ప్రత్యేక బ్రేక్‌డౌన్ స్పందన సమయం అందించే దీర్ఘకాలిక ఒప్పందాలు.',
    hi: 'निर्धारित ऑडिट, रियायती श्रम दरें और समर्पित ब्रेकडाउन प्रतिक्रिया समय देने वाले दीर्घकालिक समझौते।',
  },

  // Reviews Page — Missing headings, cards, form options, protocol text
  'Linked to Verified Work Orders': { te: 'ధృవీకరించబడిన వర్క్ ఆర్డర్లకు లింక్ చేయబడింది', hi: 'सत्यापित वर्क ऑर्डर से जुड़ा हुआ' },
  'Client Endorsements &': { te: 'క్లయింట్ ఆమోదాలు &', hi: 'क्लाइंट समर्थन और' },
  'Request Plant Service': { te: 'ప్లాంట్ సర్వీస్ అభ్యర్థించండి', hi: 'प्लांट सेवा का अनुरोध करें' },
  'Service Record Linkage': { te: 'సేవా రికార్డు అనుసంధానం', hi: 'सेवा रिकॉर्ड लिंकेज' },
  'Every submitted review must cite a formal Service Record / Work Order ID issued during an on-site service engagement.': {
    te: 'సమర్పించే ప్రతి సమీక్ష ఆన్-సైట్ సేవ సమయంలో జారీ చేసిన అధికారిక వర్క్ ఆర్డర్ IDని కలిగి ఉండాలి.',
    hi: 'प्रत्येक जमा समीक्षा में ऑन-साइट सेवा के दौरान जारी औपचारिक सेवा रिकॉर्ड / वर्क ऑर्डर ID होना अनिवार्य है।',
  },
  'Administrative Audit': { te: 'అడ్మినిస్ట్రేటివ్ తనిఖీ', hi: 'प्रशासनिक ऑडिट' },
  'Our operations management team cross-checks the review with completed technician service job logs and client sign-offs.': {
    te: 'మా ఆపరేషన్స్ బృందం సమీక్షను పూర్తయిన టెక్నీషియన్ జాబ్ లాగ్‌లు మరియు క్లయింట్ సంతకాలతో సరిపోల్చుతుంది.',
    hi: 'हमारी संचालन टीम समीक्षा को पूर्ण तकनीशियन जॉब लॉग और क्लाइंट साइन-ऑफ से सत्यापित करती है।',
  },
  'Public Publication': { te: 'పబ్లిక్ ప్రచురణ', hi: 'सार्वजनिक प्रकाशन' },
  'Only authentic, verified evaluations are approved and published to the public directory, maintaining 100% integrity.': {
    te: '100% నిజాయితీని కాపాడుతూ ధృవీకరించబడిన సమీక్షలు మాత్రమే ప్రచురించబడతాయి.',
    hi: '100% प्रामाणिकता बनाए रखते हुए केवल सत्यापित मूल्यांकन ही सार्वजनिक रूप से प्रकाशित होते हैं।',
  },
  'Verified Client Directory': { te: 'ధృవీకరించబడిన క్లయింట్ డైరెక్టరీ', hi: 'सत्यापित क्लाइंट निर्देशिका' },
  'Verified Service': { te: 'ధృవీకరించబడిన సేవ', hi: 'सत्यापित सेवा' },
  'Customer Feedback': { te: 'కస్టమర్ అభిప్రాయం', hi: 'ग्राहक फ़ीडबैक' },
  'Select service performed...': { te: 'అందించిన సేవను ఎంచుకోండి...', hi: 'प्रदान की गई सेवा चुनें...' },
  'Equipment Diagnostic & Inspection': { te: 'పరికర నిర్ధారణ & తనిఖీ', hi: 'उपकरण निदान और निरीक्षण' },
  'Emergency Breakdown Troubleshooting': { te: 'అత్యవసర బ్రేక్‌డౌన్ ట్రబుల్షూటింగ్', hi: 'आपातकालीन ब्रेकडाउन ट्रबलशूटिंग' },
  'Admin moderation enforced': { te: 'అడ్మిన్ పర్యవేక్షణ అమలులో ఉంది', hi: 'एडमिन मॉडरेशन लागू है' },
  'Immediate Plant Service Dispatch': { te: 'తక్షణ ప్లాంట్ సర్వీస్ డిస్పాచ్', hi: 'तत्काल प्लांट सेवा डिस्पैच' },
  'Quality Assurance Protocol': { te: 'నాణ్యత హామీ ప్రోటోకాల్', hi: 'गुणवत्ता आश्वासन प्रोटोकॉल' },
  'Found on your service completion sign-off slip (e.g. WO-2026-042)': {
    te: 'మీ సర్వీస్ పూర్తి స్లిప్‌పై కనిపిస్తుంది (ఉదా. WO-2026-042)',
    hi: 'आपकी सेवा पूर्णता स्लिप पर उपलब्ध (उदा. WO-2026-042)',
  },
  'e.g. Rapid troubleshooting of motor tripping and timely line restart': {
    te: 'ఉదా. మోటార్ ట్రిప్పింగ్ తక్షణ నిర్ధారణ మరియు లైన్ పునఃప్రారంభం',
    hi: 'उदा. मोटर ट्रिपिंग का त्वरित निदान और समय पर लाइन पुनः प्रारंभ',
  },
  "Describe the technician's technical competence, timeliness, and equipment performance post-service.": {
    te: 'టెక్నీషియన్ సాంకేతిక నైపుణ్యం, సమయపాలన మరియు సేవ తర్వాత యంత్ర పనితీరును వివరించండి.',
    hi: 'तकनीशियन की दक्षता, समयबद्धता और सेवा के बाद उपकरण के प्रदर्शन का वर्णन करें।',
  },
  'Share your detailed feedback regarding the completed service...': {
    te: 'పూర్తయిన సేవపై మీ వివరణాత్మక అభిప్రాయాన్ని పంచుకోండి...',
    hi: 'पूर्ण सेवा के बारे में अपना विस्तृत फ़ीडबैक साझा करें...',
  },
  'Submitted feedback is verified against completed on-site technician job cards and service logs. Unauthenticated reviews or entries without valid Work Order IDs will not be approved for public display.': {
    te: 'సమర్పించిన అభిప్రాయం ఆన్-సైట్ జాబ్ కార్డులతో సరిపోల్చబడుతుంది. చెల్లుబాటు అయ్యే వర్క్ ఆర్డర్ ID లేని సమీక్షలు ప్రచురించబడవు.',
    hi: 'जमा किया गया फ़ीडबैक पूर्ण जॉब कार्ड और सेवा लॉग से सत्यापित किया जाता है। वैध वर्क ऑर्डर ID के बिना समीक्षाएं प्रकाशित नहीं होंगी।',
  },
  'If our field engineers recently serviced machinery at your plant, please submit your evaluation. Your feedback helps maintain our quality standards.': {
    te: 'మా ఫీల్డ్ ఇంజనీర్లు ఇటీవల మీ ప్లాంట్‌లో సేవ అందించి ఉంటే, దయచేసి మీ అభిప్రాయాన్ని సమర్పించండి.',
    hi: 'यदि हमारे फ़ील्ड इंजीनियरों ने हाल ही में आपके प्लांट में सेवा दी है, तो कृपया अपना मूल्यांकन साझा करें।',
  },
  'Experience the reliable engineering service our clients rely upon. Submit an equipment service ticket or consult with our lead engineer regarding scheduled plant overhauls.': {
    te: 'మా క్లయింట్లు నమ్మే ఇంజనీరింగ్ సేవను అనుభవించండి. సర్వీస్ టికెట్ సమర్పించండి లేదా మా లీడ్ ఇంజనీర్‌ను సంప్రదించండి.',
    hi: 'हमारे क्लाइंट्स द्वारा भरोसेमंद इंजीनियरिंग सेवा का अनुभव करें। सेवा टिकट जमा करें या हमारे लीड इंजीनियर से परामर्श करें।',
  },
  '5 stars — Excellent engineering & fast uptime': { te: '5 నక్షత్రాలు — అద్భుతమైన ఇంజనీరింగ్ & వేగవంతమైన సేవ', hi: '5 स्टार — उत्कृष्ट इंजीनियरिंग और त्वरित अपटाइम' },
  '4 stars — Good service': { te: '4 నక్షత్రాలు — మంచి సేవ', hi: '4 स्टार — अच्छी सेवा' },
  '3 stars — Satisfactory': { te: '3 నక్షత్రాలు — సంతృప్తికరం', hi: '3 स्टार — संतोषजनक' },
  '2 stars — Needs improvement': { te: '2 నక్షత్రాలు — మెరుగుదల అవసరం', hi: '2 स्टार — सुधार की आवश्यकता' },
  '1 star — Unsatisfactory': { te: '1 నక్షత్రం — అసంతృప్తికరం', hi: '1 स्टार — असंतोषजनक' },
  'Sortex Machine Restored in Record Time': { te: 'రికార్డు సమయంలో పునరుద్ధరించిన సార్టెక్స్ మెషీన్', hi: 'रिकॉर्ड समय में सॉर्टेक्स मशीन बहाल' },
  'Flawless ATS Contactor Replacement': { te: 'లోపం లేని ATS కాంటాక్టర్ మార్పిడి', hi: 'निर्दोष ATS कॉन्टैक्टर प्रतिस्थापन' },
  'Equipment Breakdown & Sortex Repair': { te: 'పరికర బ్రేక్‌డౌన్ & సార్టెక్స్ మరమ్మతు', hi: 'उपकरण ब्रेकडाउन और सॉर्टेक्स मरम्मत' },
  'Power & Electrical Substation': { te: 'విద్యుత్ & ఎలక్ట్రికల్ సబ్‌స్టేషన్', hi: 'बिजली और इलेक्ट्रिकल सबस्टेशन' },

  // 10 Major Industry Categories (Service Request, Registration, Reviews)
  'Select Industry Category & Plant Equipment': { te: 'పరిశ్రమ విభాగం & ప్లాంట్ యంత్రాన్ని ఎంచుకోండి', hi: 'उद्योग श्रेणी और प्लांट उपकरण चुनें' },
  'Industry / Service Category': { te: 'పరిశ్రమ / సేవా విభాగం', hi: 'उद्योग / सेवा श्रेणी' },
  'Pick the category that best matches the products you manufacture or deliver.': {
    te: 'మీరు తయారు చేసే లేదా అందించే ఉత్పత్తులకు సరిపోయే విభాగాన్ని ఎంచుకోండి.',
    hi: 'उस श्रेणी को चुनें जो आपके द्वारा बनाए या दिए जाने वाले उत्पादों से सबसे अच्छी तरह मेल खाती हो।',
  },
  'Select your industry category (1–10)...': { te: 'మీ పరిశ్రమ విభాగాన్ని ఎంచుకోండి (1–10)...', hi: 'अपनी उद्योग श्रेणी चुनें (1–10)...' },
  'Select industry sector (1–10)...': { te: 'పరిశ్రమ విభాగాన్ని ఎంచుకోండి (1–10)...', hi: 'उद्योग सेक्टर चुनें (1–10)...' },
  'Choose the industry that matches the products you manufacture or deliver': {
    te: 'మీరు తయారు చేసే లేదా అందించే ఉత్పత్తులకు సరిపోయే పరిశ్రమను ఎంచుకోండి',
    hi: 'वह उद्योग चुनें जो आपके उत्पादों या सेवाओं से मेल खाता हो',
  },
  'Common Equipment & Products:': { te: 'సాధారణ యంత్రాలు & ఉత్పత్తులు:', hi: 'सामान्य उपकरण और उत्पाद:' },
  'Quick pick by industry type:': { te: 'పరిశ్రమ రకం ద్వారా తక్షణ ఎంపిక:', hi: 'उद्योग के प्रकार से त्वरित चयन:' },
  'Rice Mills & Rice Processing Industries': { te: 'రైస్ మిల్స్ & రైస్ ప్రాసెసింగ్ పరిశ్రమలు', hi: 'राइस मिलें और चावल प्रसंस्करण उद्योग' },
  'Textile Industries': { te: 'టెక్స్‌టైల్ పరిశ్రమలు', hi: 'टेक्सटाइल उद्योग' },
  'Cashew Processing Industries': { te: 'జీడిపప్పు ప్రాసెసింగ్ పరిశ్రమలు', hi: 'काजू प्रसंस्करण उद्योग' },
  'Food Processing & Edible Oil Industries': { te: 'ఫుడ్ ప్రాసెసింగ్ & తినదగిన నూనెల పరిశ్రమలు', hi: 'खाद्य प्रसंस्करण और खाद्य तेल उद्योग' },
  'Steel & Metal Industries': { te: 'స్టీల్ & మెటల్ పరిశ్రమలు', hi: 'स्टील और धातु उद्योग' },
  'Paper Manufacturing Industries': { te: 'పేపర్ తయారీ పరిశ్రమలు', hi: 'कागज निर्माण उद्योग' },
  'Oil, Gas & Energy Industries': { te: 'ఆయిల్, గ్యాస్ & ఎనర్జీ పరిశ్రమలు', hi: 'तेल, गैस और ऊर्जा उद्योग' },
  'Dairy & Milk Processing Industries': { te: 'డెయిరీ & పాల ప్రాసెసింగ్ పరిశ్రమలు', hi: 'डेयरी और दूध प्रसंस्करण उद्योग' },
  'Industrial Machinery & Equipment': { te: 'పారిశ్రామిక యంత్రాలు & పరికరాలు', hi: 'औद्योगिक मशीनरी और उपकरण' },
  'Battery & Power Systems': { te: 'బ్యాటరీ & పవర్ సిస్టమ్స్', hi: 'बैटरी और पावर सिस्टम' },
  'Other Industrial Facility': { te: 'ఇతర పారిశ్రామిక ప్లాంట్', hi: 'अन्य औद्योगिक सुविधा' },
};
