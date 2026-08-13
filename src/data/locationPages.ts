export type LocationLocaleContent = {
  city: string
  region: string
  metaTitle: string
  metaDescription: string
  intro: string
}

export type LocationPageContent = {
  slug: string
  isHQ: boolean
  en: LocationLocaleContent
  ar: LocationLocaleContent
}

// Facts here (HQ/branch status, region names) match src/i18n.tsx 'loc.*' keys
// exactly. Service descriptions are the same in-house capabilities described
// site-wide — not city-specific claims that aren't backed elsewhere.
export const locationPages: LocationPageContent[] = [
  {
    slug: 'dammam',
    isHQ: true,
    en: {
      city: 'Dammam',
      region: 'Eastern Province, KSA',
      metaTitle: 'Event Management Company in Dammam — ElitePro Events & Advertising',
      metaDescription: 'ElitePro Events & Advertising is headquartered in Dammam, Eastern Province — full-service event management, exhibition stands, catering and infrastructure for the Eastern Province and across KSA.',
      intro: "Dammam is ElitePro's head office — the base for our design, fabrication, and production teams serving the Eastern Province, with mobilization across the rest of Saudi Arabia and the GCC.",
    },
    ar: {
      city: 'الدمام',
      region: 'المنطقة الشرقية، السعودية',
      metaTitle: 'شركة إدارة فعاليات في الدمام — إليت برو للفعاليات والإعلان',
      metaDescription: 'مقر إليت برو للفعاليات والإعلان الرئيسي في الدمام، المنطقة الشرقية — إدارة فعاليات متكاملة، أجنحة معرضية، تموين، وبنية تحتية للمنطقة الشرقية وجميع أنحاء السعودية.',
      intro: 'الدمام هي المقر الرئيسي لإليت برو — القاعدة التي تنطلق منها فرق التصميم والتصنيع والإنتاج لخدمة المنطقة الشرقية، مع القدرة على التحرك في بقية السعودية ودول الخليج.',
    },
  },
  {
    slug: 'riyadh',
    isHQ: false,
    en: {
      city: 'Riyadh',
      region: 'Central Province, KSA',
      metaTitle: 'Event Management Company in Riyadh — ElitePro Events & Advertising',
      metaDescription: 'ElitePro Events & Advertising operates a branch in Riyadh, delivering event management, exhibition stands, catering and infrastructure for corporate and government clients in the Central Province.',
      intro: 'Our Riyadh branch delivers the same full-service capabilities as our Dammam head office — event management, exhibition stand construction, catering, and infrastructure — for corporate and government clients across the Central Province.',
    },
    ar: {
      city: 'الرياض',
      region: 'المنطقة الوسطى، السعودية',
      metaTitle: 'شركة إدارة فعاليات في الرياض — إليت برو للفعاليات والإعلان',
      metaDescription: 'تدير إليت برو للفعاليات والإعلان فرعاً في الرياض، يقدّم إدارة فعاليات وأجنحة معرضية وتموين وبنية تحتية للعملاء المؤسسيين والحكوميين في المنطقة الوسطى.',
      intro: 'يقدّم فرعنا في الرياض نفس القدرات المتكاملة التي يقدّمها مقرنا الرئيسي في الدمام — إدارة فعاليات، بناء أجنحة معرضية، تموين، وبنية تحتية — للعملاء المؤسسيين والحكوميين في المنطقة الوسطى.',
    },
  },
  {
    slug: 'jeddah',
    isHQ: false,
    en: {
      city: 'Jeddah',
      region: 'Western Province, KSA',
      metaTitle: 'Event Management Company in Jeddah — ElitePro Events & Advertising',
      metaDescription: 'ElitePro Events & Advertising operates a branch in Jeddah, delivering event management, exhibition stands, catering and infrastructure for corporate and government clients in the Western Province.',
      intro: "Our Jeddah branch extends ElitePro's full-service capabilities into the Western Province — event management, exhibition stand construction, catering, and infrastructure for corporate and government clients.",
    },
    ar: {
      city: 'جدة',
      region: 'المنطقة الغربية، السعودية',
      metaTitle: 'شركة إدارة فعاليات في جدة — إليت برو للفعاليات والإعلان',
      metaDescription: 'تدير إليت برو للفعاليات والإعلان فرعاً في جدة، يقدّم إدارة فعاليات وأجنحة معرضية وتموين وبنية تحتية للعملاء المؤسسيين والحكوميين في المنطقة الغربية.',
      intro: 'يمتد فرعنا في جدة بقدرات إليت برو المتكاملة إلى المنطقة الغربية — إدارة فعاليات، بناء أجنحة معرضية، تموين، وبنية تحتية للعملاء المؤسسيين والحكوميين.',
    },
  },
  {
    slug: 'dubai',
    isHQ: false,
    en: {
      city: 'Dubai',
      region: 'United Arab Emirates',
      metaTitle: 'Event Management Company in Dubai — ElitePro Events & Advertising',
      metaDescription: 'ElitePro Events & Advertising operates a branch in Dubai, delivering event management, exhibition stands, catering and infrastructure for corporate clients across the UAE.',
      intro: "Our Dubai branch brings ElitePro's full-service capabilities into the UAE — event management, exhibition stand construction, catering, and infrastructure — for corporate clients across the Emirates.",
    },
    ar: {
      city: 'دبي',
      region: 'الإمارات العربية المتحدة',
      metaTitle: 'شركة إدارة فعاليات في دبي — إليت برو للفعاليات والإعلان',
      metaDescription: 'تدير إليت برو للفعاليات والإعلان فرعاً في دبي، يقدّم إدارة فعاليات وأجنحة معرضية وتموين وبنية تحتية للعملاء المؤسسيين في جميع أنحاء الإمارات.',
      intro: 'يجلب فرعنا في دبي قدرات إليت برو المتكاملة إلى الإمارات — إدارة فعاليات، بناء أجنحة معرضية، تموين، وبنية تحتية — للعملاء المؤسسيين في جميع أنحاء الدولة.',
    },
  },
]

export function getLocationPage(slug: string | undefined) {
  return locationPages.find((l) => l.slug === slug)
}
