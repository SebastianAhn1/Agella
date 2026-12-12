export type Lang = 'ko' | 'en' | 'vi'

export interface ContactItem {
  label: string
  text: string
  href?: string
}

export interface CaseCard {
  name: string
  rows: [string, string, string][]
}

export interface CaseItem {
  id: string
  tab: string
  title: string
  tag: string
  intro: string
  cards?: CaseCard[]
  note?: string
  bullets?: string[]
}

export interface FooterBlock {
  label: string
  name: string
  rows: ContactItem[]
}

export type ScaleId = 'pig' | 'layer' | 'broiler'

/** 한 언어의 모든 문구·수치·연락처. 새 언어를 추가할 때는 이 형식에 맞춰 파일 하나만 더 만들면 됩니다. */
export interface Content {
  lang: Lang
  htmlLang: string
  locale: string
  /** 이미지(특허 문서 등) 경로 앞부분. 한국어 페이지는 './', 영어·베트남어 페이지는 '../' */
  assetBase: string
  /** 언어 전환 링크 */
  langLinks: { lang: Lang; label: string; href: string }[]

  pricePerLiter: number
  stockPpm: number
  formatMoney: (v: number) => string
  unitTon: string

  site: {
    brand: string
    brandSub: string
    company: string
    contactName: string
    /** 연락처 목록(전화·메일·Zalo 등) */
    contacts: ContactItem[]
    /** 샘플 문의 메일 앱(mailto)이 열릴 주소 */
    email: string
    /** 모바일 하단 바의 왼쪽 버튼 */
    quick: { label: string; href: string }
  }

  ui: {
    skip: string
    logoAria: string
    navAria: string
    menuOpen: string
    menuClose: string
    sampleCta: string
    langAria: string
  }

  nav: { id: string; label: string }[]

  hero: {
    eyebrow: string
    h1: [string, string, string]
    lead: string
    pipeAria: string
    pipeTitle: string
    pipeDesc: string
    pipeBad: string
    pipeGood: string
    trustAria: string
    trust: { big: string; small: string }[]
  }

  problem: {
    eyebrow: string
    h2: string
    lead: string
    items: { title: string; body: string }[]
    bridge: string
    bridgeBtn: string
  }

  solution: {
    eyebrow: string
    h2: string
    lead: string
    features: { title: string; body: string }[]
    compareTitle: string
    compareAria: string
    compare: { head: string[]; rows: string[][]; note: string }
  }

  usage: {
    eyebrow: string
    h2: string
    lead: string
    labels: { how: string; amount: string; goal: string }
    zones: { zone: string; state: string; ppm: string; how: string; amount: string; goal: string }[]
    notes: string[]
    timelineTitle: string
    timeline: { when: string; what: string }[]
    timelineNote: string
  }

  cost: {
    eyebrow: string
    h2: string
    leadPre: string
    priceStrong: string
    leadPost: string
    water: string
    ppm: string
    ppmOptions: { value: number; label: string }[]
    presetsTitle: string
    presetTip: string
    presetNow: (n: number) => string
    scaleMax: number
    scales: { id: ScaleId; tons: number; hint: string }[]
    scaleLabel: (id: ScaleId, n: number) => string
    outL: string
    outDay: string
    outMonth: string
    note: string
  }

  cases: {
    eyebrow: string
    h2: string
    lead: string
    tabsAria: string
    list: CaseItem[]
    recordTitle: string
    recordIntro: string
    recordAria: string
    recordHead: string[]
    recordRows: string[][]
    recordNote: string
  }

  safety: {
    eyebrow: string
    h2: string
    evidence: { title: string; big: string; body: string }[]
    explainTitle: string
    explain: string[]
    howTitle: string
    key: { title: string; body: string }[]
    list: string[]
    patentTitle: string
    patents: { img: string; caption: string; href: string }[]
    patentNote: string
  }

  faq: { eyebrow: string; h2: string; items: { q: string; a: string }[]; note: string }

  /** 08 농장 적용 가이드(동영상). id가 비어 있으면 이 언어에서는 섹션을 그리지 않습니다. */
  video: {
    eyebrow: string
    h2: string
    /** 유튜브 영상 ID (주소의 youtu.be/ 뒤 11자) */
    id: string
    /** 영상의 전체 제목(접근성 이름) */
    title: string
    lead: string
    note: string
    play: string
    watchOn: string
    chaptersLabel: string
    chapters: { t: string; label: string }[]
  }

  inquiry: {
    eyebrow: string
    h2: [string, string]
    intro: string
    steps: { title: string; body: string }[]
    directTitle: string
    formAria: string
    typeLegend: string
    typeSample: string
    typeProduct: string
    required: string
    fOrg: string
    fOrgPh: string
    fName: string
    fNamePh: string
    fContact: string
    fContactPh: string
    fTitle: string
    fMessage: string
    messagePh: string
    sampleHint: string
    titleSample: string
    titleProduct: string
    addressLabel: string
    sampleTemplate: string
    sending: string
    submitSample: string
    submitProduct: string
    privacy: string
    honeyLabel: string
    errOrg: string
    errName: string
    errContactEmpty: string
    errContactFormat: string
    errTitle: string
    errMessage: string
    errAddress: string
    failServer: string
    failNetwork: string
    doneMailtoTitle: string
    doneMailtoBody: string
    doneOkTitle: string
    doneOkBody: string
    another: string
    mailSubject: (type: string, title: string) => string
    mailLines: { type: string; org: string; name: string; contact: string }
    fieldKeys: { type: string; org: string; name: string; contact: string; title: string; message: string }
  }

  footer: {
    disclaimer: string
    copy: string
    /** 푸터에 위에서부터 차례로 보여줄 회사 정보 블록(제조사·유통사 등). 없으면 기본 회사명만 표시합니다. */
    blocks?: FooterBlock[]
  }
}
