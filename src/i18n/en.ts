import type { Content } from './types'

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const num = new Intl.NumberFormat('en-US')
const man = (n: number) => `${num.format(n)}`

export const en: Content = {
  lang: 'en',
  htmlLang: 'en',
  locale: 'en-US',
  assetBase: '../',
  langLinks: [
    { lang: 'ko', label: '한국어', href: '../' },
    { lang: 'en', label: 'English', href: './' },
    { lang: 'vi', label: 'Tiếng Việt', href: '../vi/' },
  ],

  pricePerLiter: 7,
  stockPpm: 6000,
  formatMoney: (v) => usd.format(v),
  unitTon: 'tons',

  site: {
    brand: 'Agella',
    brandSub: 'Chlorine dioxide',
    company: 'DYC Co., Ltd.',
    contactName: 'Sebastian Daebong, Ahn (Livestock BU Lead)',
    contacts: [{ label: 'E-mail', text: 'fistlaw@outlook.kr', href: 'mailto:fistlaw@outlook.kr' }],
    email: 'fistlaw@outlook.kr',
    quick: { label: 'E-mail us', href: 'mailto:fistlaw@outlook.kr' },
  },

  ui: {
    skip: 'Skip to content',
    logoAria: 'Agella – back to top',
    navAria: 'Main menu',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    sampleCta: 'Request a sample',
    langAria: 'Language',
  },

  nav: [
    { id: 'problem', label: 'Problems' },
    { id: 'solution', label: 'About Agella' },
    { id: 'usage', label: 'How to use' },
    { id: 'cost', label: 'Cost' },
    { id: 'cases', label: 'Cases' },
    { id: 'safety', label: 'Safety' },
    { id: 'faq', label: 'FAQ' },
    { id: 'video', label: 'Video guide' },
  ],

  hero: {
    eyebrow: 'Chlorine dioxide water for livestock farms',
    h1: ['Even when the water looks clean,', 'the problem is inside the pipes', ''],
    lead:
      'Agella is a patented chlorine dioxide water that you mix into your water. From controlling the slime (biofilm) in water lines to keeping barns hygienic, it is an economical product you can use safely on your farm.',
    pipeAria: 'Pipe cross-section diagram',
    pipeTitle: 'Pipe cross-section diagram',
    pipeDesc: 'An explanatory illustration: on the left a pipe narrowed by slime build-up, on the right a pipe with a clear water channel.',
    pipeBad: 'Pipe narrowed by slime build-up',
    pipeGood: 'Pipe with a clear water channel',
    trustAria: 'Proof points',
    trust: [
      { big: 'Patented', small: 'Korea and US' },
      { big: '1 year or more', small: 'Stable at room temperature' },
      { big: 'No toxic findings', small: 'KTR oral toxicity test' },
      { big: 'Ecotoxicity 0 TU', small: 'Water flea and luminescent bacteria test' },
    ],
  },

  problem: {
    eyebrow: '01 · Common problems',
    h2: 'Do any of these sound familiar?',
    lead:
      'The water your livestock drink travels a long way from the tank to the drinker or nipple. The inside of that pipe can become a hiding place for waterborne pathogens.',
    items: [
      { title: 'Nipples and nozzles keep clogging', body: 'Slime (biofilm) that builds up inside old pipes can break loose and clog the end of the line, leaving water flow weak.' },
      { title: 'Disinfecting does not last', body: 'The slime wraps around bacteria and shelters them, so disinfecting only the surface lets them come back.' },
      { title: 'The whole herd drinks the same water', body: 'Water lines are shared by many pens. If the source or the pipe is contaminated, every animal drinking from it can be affected.' },
      { title: 'The barn smells strong', body: 'Odor from manure and sludge makes the work environment hard and raises the risk of complaints from neighbors.' },
    ],
    bridge: 'Start with the pipes you cannot see, and the foundation of your farm hygiene changes.',
    bridgeBtn: 'How is Agella different?',
  },

  solution: {
    eyebrow: '02 · About Agella',
    h2: 'Agella: chlorine dioxide water you mix with water',
    lead:
      'It is a disinfectant solution of chlorine dioxide (ClO₂) in water. It is a food additive, water-treatment agent and equipment disinfectant, not a medicine.',
    features: [
      { title: 'Just mix it with water', body: 'Dilute the stock solution (6,000 ppm) to the strength you need. For water lines, a dosing pump can inject it automatically.' },
      { title: 'It keeps on the shelf', body: 'A patented composition made to stay stable at room temperature for 1 year or more. There is no need to make it fresh on site each time.' },
      { title: 'Easier on you than bleach or ozone', body: 'Almost no odor and low corrosiveness. Less worry about by-products such as the THMs formed by bleach.' },
      { title: 'We give you the dosing chart', body: 'Strengths and dilution ratios for water lines, pipe cleaning, barn spraying and empty-barn disinfection are all laid out.' },
    ],
    compareTitle: 'How is it different from bleach and ozone?',
    compareAria: 'Disinfectant comparison table',
    compare: {
      head: ['', 'Agella (chlorine dioxide)', 'Bleach (chlorine)', 'Ozone'],
      rows: [
        ['Main by-products', 'Chlorite and chlorate (formed within permitted limits)', 'Trihalomethanes (THMs), haloacetic acids (HAAs)', 'Bromate'],
        ['Corrosiveness', 'Low', 'Yes', 'Very strong'],
        ['Odor', 'Slight', 'Sharp, harsh smell', 'Very strong'],
        ['Working pH range', '2–10', '6.5–7.5', '6.5–7.5'],
      ],
      note: 'Caution: do not mix chlorine dioxide with chlorine — halogenated by-products can form.',
    },
  },

  usage: {
    eyebrow: '03 · How to use',
    h2: 'How to use it, area by area',
    lead: 'The barn is managed in four areas. The stock solution is 6,000 ppm, so dilute by [6,000 ÷ target ppm].',
    labels: { how: 'Method', amount: 'Amount', goal: 'Purpose' },
    zones: [
      { zone: '1) Water line (drinking-water disinfection)', state: 'Animals present', ppm: '0.25 – 1 ppm', how: 'Continuous automatic dosing with a pump', amount: 'About 42–167 mL of stock per ton of water', goal: 'Keep slime (biofilm) from forming in pipes; water hygiene' },
      { zone: '2) Pipe cleaning (removing biofilm)', state: 'Animals present', ppm: '6 – 24 ppm', how: 'Once a day for 30 days, dilute 250–1,000×', amount: '1–4 L of stock per ton of water', goal: 'Remove slime (biofilm) inside pipes' },
      { zone: '3) Spraying inside the barn (air disinfection)', state: 'Animals present', ppm: '12 – 24 ppm', how: 'Spray diluted 250–500×', amount: '5–20 L of diluted solution per 300 ㎡', goal: 'Disinfect the air and control odor' },
      { zone: '4) Empty-barn disinfection (All-In All-Out)', state: 'Empty barn before restocking', ppm: '250 – 500 ppm', how: 'Dilute 12–24×, 5–10 minutes', amount: 'Facility and pen surfaces', goal: 'Full disinfection, slime removal' },
    ],
    notes: [
      'Strength (ppm) = 6,000 ÷ dilution ratio. Example: diluted 500× = 12 ppm.',
      'Spraying with animals present depends on ventilation and the age of your animals. Start at a low strength and talk to DYC first.',
      'Spray schedule (per the guide): farrowing and nursery rooms once a day, the whole barn twice a week, and 1–2 times a day when you need to block an outbreak.',
    ],
    timelineTitle: 'What to expect when cleaning pipes',
    timeline: [
      { when: 'Week 1', what: 'Slime loosened from the pipe wall can clog the end-of-line nozzles. This is normal — it means the pipes are being cleared.' },
      { when: 'After 7 days', what: 'You can see water flow improve.' },
      { when: 'After 1 month', what: 'You can confirm the slime inside the pipes has been completely removed.' },
    ],
    timelineNote: 'A typical course according to the DYC farm application guide. It varies with pipe condition and water quality.',
  },

  cost: {
    eyebrow: '04 · Cost',
    h2: 'What will it cost per day on your farm?',
    leadPre: 'Agella is priced at ',
    priceStrong: '$7 per liter',
    leadPost: '. Enter your ‘Daily water use (tons)’ and target strength to work out the cost.',
    water: 'Daily water use (tons)',
    ppm: 'Target strength',
    ppmOptions: [
      { value: 0.25, label: '0.25 ppm (drinking water, low)' },
      { value: 0.5, label: '0.5 ppm (drinking water)' },
      { value: 1, label: '1 ppm (drinking water, high)' },
      { value: 6, label: '6 ppm (pipe cleaning)' },
    ],
    presetsTitle: 'Not sure of your water use? Pick an example farm below',
    presetTip: 'Each press of the same button raises the head count and water use together (up to 10×). The next press returns to the starting size.',
    presetNow: (n) => ` Now ${n}×`,
    scaleMax: 10,
    scales: [
      { id: 'pig', tons: 5.5, hint: 'About 3.5–7.5 tons/day (1,000 pigs including 110 sows)' },
      { id: 'layer', tons: 25, hint: 'About 18–32 tons/day (100,000 hens)' },
      { id: 'broiler', tons: 6, hint: 'About 1.5–10 tons/day, rising with age (30,000 birds, one house)' },
    ],
    scaleLabel: (id, n) =>
      id === 'pig'
        ? `${num.format(1000 * n)} pigs (${num.format(110 * n)} sows)`
        : id === 'layer'
          ? `${man(100000 * n)} laying hens`
          : `${man(30000 * n)} broilers (${n} windowless ${n === 1 ? 'house' : 'houses'})`,
    outL: 'Stock needed per day',
    outDay: 'Cost per day',
    outMonth: 'Cost per month (30 days)',
    note:
      'Formula: stock (L) = water (L) × target ppm ÷ 6,000. Actual use varies with the dosing pump and pipe condition. Water use by farm size is an estimate based on overseas sources and can vary by 15–50% or more with summer heat, drinker type and growth stage, so use your farm’s measured figure first. Whether tax and shipping are included will be confirmed with your quote.',
  },

  cases: {
    eyebrow: '05 · Cases',
    h2: 'How it is being used',
    lead: 'Ways it is applied on different kinds of farms. Select an item to read more.',
    tabsAria: 'Cases',
    list: [
      {
        id: 'prrs',
        tab: 'PRRS',
        title: 'Highly pathogenic PRRS (porcine reproductive and respiratory syndrome): how to apply',
        tag: 'Korean case',
        intro:
          'When you first start, apply drinking-water disinfection at 12 ppm, and disinfect the farrowing and gestation houses once a day with air disinfection at 24 ppm. If a decrease in suckling piglet mortality is observed from week 3 of application, switch to 6 ppm for water and 12 ppm for disinfection.',
        cards: [
          { name: 'For drinking water', rows: [['Water 500 L : 1 L', 'Severe mortality', '12 ppm'], ['Water 1,000 L : 1 L', 'Disease prevention', '6 ppm'], ['Water 2,000 L : 1 L', 'Water quality management', '3 ppm']] },
          { name: 'For air disinfection', rows: [['Water 250 L : 1 L', 'Severe mortality', '24 ppm'], ['Water 500 L : 1 L', 'Disease prevention', '12 ppm']] },
        ],
        note: '※ When using an ULV (ultra-fine particle) sprayer, adjust the amount of water to the recommended volume.',
      },
      {
        id: 'weaner',
        tab: 'Weaner scours',
        title: 'How to apply to sick pigs in the weaner house',
        tag: 'Korean case',
        intro:
          'Weaned piglets that have diarrhea because of weaning stress and low immunity are moved to a separate sick-pig pen. Using equipment such as a ‘round feeder’, Agella is diluted to 24 ppm (250 parts water : 1 part Agella) and fed. By removing the harmful bacteria that cause diarrhea, it helps stop the scours.',
      },
      {
        id: 'npd',
        tab: 'Suckling piglet diarrhea',
        title: 'Neonatal piglet diarrhea (NPD): how to apply',
        tag: 'Vietnam case',
        intro:
          'To remove the NPD-causing bacteria (Clostridium perfringens, Escherichia coli, Clostridioides difficile) that spread through drinking water, applying Agella at about 6–12 ppm can reduce deaths caused by NPD.',
        bullets: [
          'Spore-forming bacteria (Clostridium perfringens, C. difficile) are hard to eliminate with common disinfectants, so a disinfectant that destroys spores is needed.',
          'Agella is a drinking-water disinfectant that eliminates spores. Quaternary ammonium and phenolic disinfectants work against many bacteria and viruses but cannot eliminate spores.',
          'Formaldehyde, which is effective against spores, is dangerous because of its irritating fumes and risk of explosion, and hydrogen peroxide carries an explosion hazard. Agella, by contrast, is non-flammable and not a hazardous or toxic substance.',
          'Chlorine (bleach) and peracetic acid can corrode surfaces, but chlorine dioxide has low corrosiveness and is safe.',
        ],
      },
      {
        id: 'broiler',
        tab: 'Broiler chicks',
        title: 'Drinking-water disinfection in the first week after placing broiler chicks',
        tag: 'Korean case',
        intro:
          'Agella is applied at 3–6 ppm to remove biofilm. It makes the water slightly acidic, suppresses the growth of harmful bacteria in the chick’s gizzard, and raises the activity of the digestive enzyme pepsin.',
      },
      {
        id: 'odor',
        tab: 'Odor control',
        title: 'Odor removal',
        tag: 'Korean case',
        intro:
          'Using a fog spraying system inside pig and poultry houses, water diluted 250–500× with Agella is sprayed once or twice a day to effectively remove pathogens and odor. Adding Agella to the exhaust-vent scrubber breaks down the odor-causing substances at their source.',
      },
      {
        id: 'metals',
        tab: 'Heavy metals in effluent',
        title: 'Removing heavy metals from treated effluent',
        tag: 'Korean case',
        intro: 'Agella removes heavy metals such as iron, manganese, arsenic, mercury, chromium, copper, lead, zinc, nickel and cadmium by converting them into insoluble precipitates.',
      },
    ],
    recordTitle: 'Farm Proof-Of-Performance (Hongseong, Chungnam, Korea)',
    recordIntro: 'Three-year production records of Songwol Farm (3,000-head scale; Agella started September 2021).',
    recordAria: 'Production record table',
    recordHead: ['Indicator', '2020', '2021', '2022'],
    recordRows: [
      ['PSY (pigs weaned per sow per year)', '24.3', '27.6', '28.5'],
      ['MSY (pigs marketed per sow per year)', '19.3', '20.8', '22.6'],
    ],
    recordNote: 'Year-by-year records from a single farm with no control group. It does not guarantee the same result on every farm. (Data provided by a feed company)',
  },

  safety: {
    eyebrow: '06 · Safety and evidence',
    h2: 'Use it safely, and check the evidence',
    evidence: [
      { title: 'Oral toxicity test', big: 'No toxic findings', body: 'In a single-dose oral toxicity study (KTR, Korea Testing & Research Institute, 2021, TGK-2021-000016) there were no toxic findings, and the approximate lethal dose was 2,000 mg/kg or more.' },
      { title: 'Ecotoxicity', big: '0 TU', body: 'Water flea and luminescent bacteria survival was 100% after 30 and 60 minutes of exposure — an eco-friendly disinfectant that is gentle on the environment.' },
      { title: 'Stock solution (MSDS)', big: 'Non-flammable', body: 'Chlorine dioxide 0.6% or more, purified water 99.4% or less (6,000 ppm or more). pH 6–7, non-flammable, not a hazardous or toxic substance (MSDS, Feb 25, 2024).' },
    ],
    explainTitle: 'What the toxicity test means',
    explain: [
      '“Lethal dose of 2,000 mg/kg or more” means test rats were given 2,000 mg (2 g) per kg of body weight in a single dose, and they did not die and showed no toxic findings. For a 200 g rat, that is 400 mg.',
      'A bigger number means an animal has to take in a very large amount at once before it becomes dangerous, so the acute toxicity from a single swallow is considered low.',
    ],
    howTitle: 'Using it safely',
    key: [
      { title: 'Do not mix', body: 'Do not mix with bleach (chlorine) or other chemicals.' },
      { title: 'Storage', body: 'Keep in a cool place out of direct sunlight and out of children’s reach.' },
    ],
    list: [
      'Eye and skin irritation: chlorine dioxide can irritate eyes and skin. Wear rubber gloves, safety glasses and a respirator when handling the stock. If it touches you, rinse thoroughly with water.',
      'Ventilation: when spraying, wear protective gear and check ventilation.',
    ],
    patentTitle: 'Patent documents',
    patents: [
      { img: 'img/patent-kr.jpg', caption: 'Korean Patent No. 10-2147093 (personal information is hidden)', href: 'https://patents.google.com/patent/KR102147093B1/en' },
      { img: 'img/patent-us.jpg', caption: 'US Patent Application Publication US 2022/0153580 A1 (personal information is hidden)', href: 'https://patents.google.com/patent/US20220153580A1/en' },
    ],
    patentNote: 'The patents cover a chlorine dioxide composition that stays stable at room temperature for 1 year or more. Click an image to open the patent page. Test reports and the MSDS are available on request.',
  },

  faq: {
    eyebrow: '07 · FAQ',
    h2: 'Start with your questions',
    items: [
      { q: 'Can I use the stock solution as it is?', a: 'No. Agella is diluted with water before use. The target strength differs by area, and strength (ppm) is calculated as 6,000 ÷ dilution ratio. The stock solution irritates eyes and skin, so wear protective gear.' },
      { q: 'Can it be used for all livestock?', a: 'It is applied to the water lines and barns of livestock farms of all kinds. Strength varies with the species and age of your animals, so contact us and we will send a dosing chart for your situation.' },
      { q: 'How much does it cost?', a: 'It is $7 per liter of stock solution. Dosing 1 ppm into 1 ton of water costs about $1.17. Whether tax and shipping are included, and any volume terms, will be given in your quote.' },
      { q: 'Is it a medicine?', a: 'No. Agella is a food additive, water-treatment agent and equipment disinfectant. It does not guarantee treatment or prevention of disease, and results vary with farm conditions and how it is used.' },
      { q: 'How should I store it?', a: 'Keep it in a cool place out of direct sunlight and out of children’s reach. Do not mix it with bleach or other chemicals.' },
      { q: 'How do I get a sample?', a: 'Choose ‘Request a sample’ in the form below and leave your farm details and contact. We will get back to you after checking.' },
    ],
    note: 'If you still have questions, leave them in the form below. A person will answer you directly.',
  },

  video: {
    eyebrow: '08 · Farm application guide (video)',
    h2: 'Breaking Swine Co-infection with Water and Air',
    id: 'b2muQ8Twxuc',
    title: 'Breaking Swine Co-infection with Water and Air | Agella Drinking-Water & Air Disinfection Program',
    lead: 'Learn how co-infection (PRRS, PED, ASF and secondary bacterial infections) affects swine farms, and how the Agella program reduces the number and amount of pathogens through continuous drinking-water and air disinfection.',
    note: 'This video introduces a disinfection program. It does not guarantee treatment or prevention of any disease. Follow the recommended dilution ratio.',
    play: 'Play video',
    watchOn: 'Watch on YouTube',
    chaptersLabel: 'Jump to a chapter',
    chapters: [
      { t: '0:00', label: 'Introduction' },
      { t: '0:25', label: 'The risk of co-infection' },
      { t: '1:04', label: 'The co-infection cycle' },
      { t: '2:19', label: 'Farm disease map' },
      { t: '2:38', label: 'Most damaging diseases' },
      { t: '4:04', label: 'Why water and air' },
      { t: '4:32', label: '5 criteria for choosing a disinfectant' },
      { t: '5:16', label: 'Water disinfection' },
      { t: '5:41', label: 'Air disinfection (ULV)' },
      { t: '6:31', label: 'Application program' },
      { t: '6:55', label: 'Expected results' },
      { t: '7:23', label: 'Contact' },
    ],
  },

  inquiry: {
    eyebrow: '09 · Inquiry · Sample request',
    h2: ['We will work out the right method', 'for your farm together'],
    intro:
      'Tell us about your pipes, how your water is supplied and how you disinfect now. We will lay out the strength and dosing method for you. Samples are sent together with usage instructions.',
    steps: [
      { title: 'Farm check', body: 'We check pipe age, water source and your current disinfection method.' },
      { title: '30-day trial', body: 'Run pipe cleaning and drinking-water dosing alongside your current routine.' },
      { title: 'Review and expand', body: 'Compare water flow, scours and production records, then roll out to the whole barn.' },
    ],
    directTitle: 'You can also contact us directly.',
    formAria: 'Inquiry and sample request form',
    typeLegend: 'Type of inquiry',
    typeSample: 'Sample request',
    typeProduct: 'Product inquiry',
    required: 'required',
    fOrg: 'Organization / farm name',
    fOrgPh: 'e.g. Green Valley Farm',
    fName: 'Contact person',
    fNamePh: 'e.g. John Smith',
    fContact: 'Contact (e-mail or phone)',
    fContactPh: 'name@mail.com or +1 555 123 4567',
    fTitle: 'Subject',
    fMessage: 'Details',
    messagePh: 'Tell us the kind of livestock and herd size, how you disinfect now, and your questions.\ne.g. 1,000 pigs, old water pipes and nozzles clog often.',
    sampleHint: 'Please write the address (with postal code) where we should send the sample after ‘Sample delivery address’. Fill in the lines below.',
    titleSample: 'I would like to request an Agella sample',
    titleProduct: 'I have a question about Agella',
    addressLabel: 'Sample delivery address (with postal code):',
    sampleTemplate: 'Sample delivery address (with postal code): \n\nKind of livestock and herd size: \nCurrent disinfection method: \nQuestions: ',
    sending: 'Sending…',
    submitSample: 'Send sample request',
    submitProduct: 'Send inquiry',
    privacy: 'The information you provide is used only to answer your inquiry and arrange the sample shipment.',
    honeyLabel: 'Leave empty',
    errOrg: 'Please enter your organization or farm name.',
    errName: 'Please enter your name.',
    errContactEmpty: 'Please enter an e-mail address or phone number.',
    errContactFormat: 'Please enter an e-mail address (e.g. name@mail.com) or a phone number.',
    errTitle: 'Please enter a subject.',
    errMessage: 'Please write at least 5 characters in the details.',
    errAddress: 'Please write the sample delivery address after ‘Sample delivery address’.',
    failServer: 'Sending failed. Please try again in a moment or contact us directly.',
    failNetwork: 'Could not send because of a network error. Please check your connection and try again.',
    doneMailtoTitle: 'Your e-mail window has opened',
    doneMailtoBody: 'You need to press ‘Send’ in the e-mail app that opened for it to be delivered. If no e-mail app opened, please write to us at the address below.',
    doneOkTitle: 'Your inquiry has been received',
    doneOkBody: 'We will check and contact you at the details you left within 1–2 business days. Thank you.',
    another: 'Write another inquiry',
    mailSubject: (type, title) => `[Agella ${type}] ${title}`,
    mailLines: { type: 'Type', org: 'Organization / farm', name: 'Contact person', contact: 'Contact' },
    fieldKeys: { type: 'type', org: 'organization', name: 'name', contact: 'contact', title: 'subject', message: 'details' },
  },

  footer: {
    disclaimer:
      'Agella is a food additive, water-treatment agent and equipment disinfectant, not a medicine. It does not guarantee treatment or prevention of disease. Strengths and cases on this page are for reference and vary with field conditions.',
    copy: '© 2026 DYC Co., Ltd.',
  },
}
