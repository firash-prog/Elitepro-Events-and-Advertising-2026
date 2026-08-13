export type ServiceFaq = { q: string; a: string }

export type ServiceLocaleContent = {
  crumb: string
  kicker: string
  title: string
  metaTitle: string
  metaDescription: string
  intro: string
  sections: { heading: string; body: string; bullets: string[] }[]
  faqs: ServiceFaq[]
}

export type ServiceStat = { valueEn: string; labelEn: string; valueAr: string; labelAr: string }

export type ServicePageContent = {
  slug: string
  stats?: ServiceStat[]
  heroImage?: string
  heroVideo?: string
  heroVideoPoster?: string
  galleryImages?: { src: string; altEn: string; altAr: string }[]
  en: ServiceLocaleContent
  ar: ServiceLocaleContent
}

// Copy is paraphrased/reused from the site's own existing content and from
// ElitePro's internal service descriptions — no invented client counts,
// dates, or claims not already stated elsewhere on the site. Arabic copy is
// a full translation, not machine-generated boilerplate, matching the tone
// already established in src/i18n.tsx.
export const servicePages: ServicePageContent[] = [
  {
    slug: "exhibition-stands",
    stats: [{ valueEn: "12,000+ m²", labelEn: "Structures Built", valueAr: "12,000+ م²", labelAr: "مساحة إنشاءات" }, { valueEn: "72h", labelEn: "Rapid Deployment Capability", valueAr: "72 ساعة", labelAr: "قدرة الانتشار السريع" }, { valueEn: "850+", labelEn: "Events Delivered", valueAr: "+850", labelAr: "فعالية منفذة" }],
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: [
      { src: "/media/svc-exhibition-aramco-booth.jpg", altEn: "Custom-fabricated Aramco exhibition booth with backlit curved architecture and integrated screens", altAr: "جناح أرامكو المُصنّع خصيصاً بهيكل منحني مضاء من الخلف وشاشات مدمجة" },
    ],
    en: {
      crumb: "Exhibition Stand Construction",
      kicker: "STAND CONSTRUCTION & FABRICATION",
      title: "Exhibition Stand Construction Across KSA & the GCC",
      metaTitle: "Exhibition Stand Construction — ElitePro Events & Advertising",
      metaDescription: "ElitePro designs, fabricates and installs exhibition stands across Saudi Arabia and the GCC — parametric 3D concepts, CNC-precision structural fabrication, and full on-site install and dismantle.",
      intro: "ElitePro designs, fabricates and installs exhibition stands for trade shows, conferences and corporate showcases across Dammam, Riyadh, Jeddah and Dubai — covering structural design, CNC-precision fabrication, branding, and on-site assembly and dismantling, all delivered in-house.",
      sections: [
        { heading: "What is included in exhibition stand construction?", body: "Every stand build runs through the same in-house pipeline, from first concept to final dismantle — no third-party fabricators in the loop.", bullets: ["Parametric 3D concept design with photorealistic renders before anything is built", "CNC-precision structural fabrication for custom geometries", "Branding, graphics and finishing applied on-site", "Full install and dismantle handled by our own crews"] },
        { heading: "Built for desert and coastal conditions", body: "Stands are engineered alongside our infrastructure division, so structural, power, and climate systems are designed together rather than bolted on afterward.", bullets: ["Modular structures rated for rapid deployment (72h turnaround capability)", "Off-grid power and heavy-duty climate control integrated into the stand design where needed", "Scaffolding and staging engineered for Eastern Province desert and coastal conditions"] }
      ],
      faqs: [
        { q: "What is included in your exhibition stand construction services?", a: "Our stand construction service covers concept design, structural engineering, CNC fabrication, on-site installation and dismantling — plus integrated branding and finishing, delivered as a turnkey package by our in-house teams." },
        { q: "Can you build custom or non-standard stand geometries?", a: "Yes — stand concepts are designed parametrically in 3D first, with photorealistic renders reviewed before CNC-precision fabrication begins, which supports custom and non-standard structural shapes." },
        { q: "Do you handle stand construction outside Dammam?", a: "Yes. From our Dammam head office and branches in Riyadh, Jeddah and Dubai, we deliver exhibition stand construction across Saudi Arabia and the GCC." }
      ],
    },
    ar: {
      crumb: "تصميم وبناء الأجنحة",
      kicker: "بناء وتصنيع الأجنحة",
      title: "بناء الأجنحة المعرضية في السعودية ودول الخليج",
      metaTitle: "بناء الأجنحة المعرضية — إليت برو للفعاليات والإعلان",
      metaDescription: "تصمم إليت برو وتصنّع وتُركّب الأجنحة المعرضية في السعودية ودول الخليج — تصاميم ثلاثية الأبعاد بارامترية، تصنيع هيكلي بدقة CNC، وتركيب وتفكيك كامل في الموقع.",
      intro: "تصمم إليت برو وتصنّع وتُركّب الأجنحة المعرضية لمعارض التجارة والمؤتمرات والفعاليات المؤسسية في الدمام والرياض وجدة ودبي — تصميم هيكلي، تصنيع بدقة CNC، علامة تجارية، وتركيب وتفكيك في الموقع، كل ذلك داخلياً.",
      sections: [
        { heading: "ما الذي يشمله بناء الأجنحة المعرضية؟", body: "يمر كل جناح بنفس خط الإنتاج الداخلي، من الفكرة الأولى حتى التفكيك النهائي — دون الاستعانة بمصنّعين خارجيين.", bullets: ["تصميم مفاهيمي ثلاثي الأبعاد بارامتري مع عروض واقعية قبل التنفيذ", "تصنيع هيكلي بدقة CNC لأشكال مخصصة", "تطبيق العلامة التجارية والتشطيبات في الموقع", "تركيب وتفكيك كامل بواسطة فرقنا الخاصة"] },
        { heading: "مصمم لظروف الصحراء والساحل", body: "تُهندَس الأجنحة جنباً إلى جنب مع قسم البنية التحتية لدينا، بحيث تُصمَّم أنظمة الهيكل والطاقة والتكييف معاً لا أن تُضاف لاحقاً.", bullets: ["هياكل معيارية مصنّفة للانتشار السريع (قدرة إنجاز خلال 72 ساعة)", "طاقة خارج الشبكة وتكييف صناعي ثقيل مدمج عند الحاجة", "سقالات ومنصات مهندسة لظروف المنطقة الشرقية الصحراوية والساحلية"] }
      ],
      faqs: [
        { q: "ما الذي تتضمنه خدمات بناء الأجنحة المعرضية لديكم؟", a: "تغطي خدمة بناء الأجنحة التصميم المفاهيمي، الهندسة الإنشائية، التصنيع بتقنية CNC، التركيب والتفكيك في الموقع — إضافة إلى العلامة التجارية والتشطيبات المدمجة، ضمن باقة متكاملة تنفذها فرقنا الداخلية." },
        { q: "هل يمكنكم بناء أشكال أجنحة مخصصة أو غير قياسية؟", a: "نعم — تُصمَّم مفاهيم الأجنحة بارامترياً بتقنية ثلاثية الأبعاد أولاً، مع مراجعة عروض واقعية قبل بدء التصنيع بدقة CNC، مما يدعم الأشكال الهيكلية المخصصة وغير القياسية." },
        { q: "هل تقدّمون خدمات بناء الأجنحة خارج الدمام؟", a: "نعم. من مقرنا الرئيسي في الدمام وفروعنا في الرياض وجدة ودبي، نقدّم خدمات بناء الأجنحة المعرضية في جميع أنحاء السعودية ودول الخليج." }
      ],
    },
  },
  {
    slug: "event-management",
    stats: [{ valueEn: "850+", labelEn: "Events Delivered", valueAr: "+850", labelAr: "فعالية منفذة" }, { valueEn: "98%", labelEn: "Client Retention", valueAr: "98%", labelAr: "نسبة استمرارية العملاء" }, { valueEn: "8K", labelEn: "Broadcast Capability", valueAr: "8K", labelAr: "قدرة بث" }],
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: [
      { src: "/media/svc-corporate-ezzelwatan.jpg", altEn: "Large-scale government National Day stage production with LED backdrop and full house seating", altAr: "إنتاج مسرحي حكومي واسع النطاق لليوم الوطني بخلفية LED وقاعة ممتلئة" },
    ],
    en: {
      crumb: "Event Management",
      kicker: "EVENT MANAGEMENT & THEMATIC EXPERIENCES",
      title: "Event Management in Saudi Arabia & the GCC",
      metaTitle: "Event Management Services — ElitePro Events & Advertising",
      metaDescription: "End-to-end event management for corporate galas, thematic experiences and enterprise activations across KSA and the GCC, from concept to curtain call — engineered in-house by ElitePro.",
      intro: "ElitePro manages corporate galas, thematic experiences and interactive activations end-to-end — from concept to curtain call — for enterprise and government clients across the Eastern Province, Riyadh, Jeddah and Dubai.",
      sections: [
        { heading: "What is included in event management?", body: "Every event runs through the same disciplines in-house: production direction, AV and staging, and full logistics — coordinated as one team rather than handed off between vendors.", bullets: ["Corporate galas, award nights and boho/thematic setups", "Interactive workshops and activation formats", "Broadcast-grade showcalling, stage management and gala direction", "Line-array audio, kinetic lighting and LED/laser architecture, tuned and operated by certified engineers"] },
        { heading: "Logistics, compliance and staffing", body: "Guest logistics and regulatory compliance are handled by the same in-house team running the production, not outsourced separately.", bullets: ["Bilingual ushering and guest logistics teams", "VIP protocol security", "Full municipal and civil-defense permitting for KSA events"] }
      ],
      faqs: [
        { q: "What does ElitePro's event management service cover?", a: "End-to-end delivery from concept to curtain call: production direction and stage management, AV and lighting, guest logistics with bilingual staffing, VIP protocol security, and full municipal and civil-defense permitting for events in KSA." },
        { q: "Can you manage multi-city or GCC-wide corporate events?", a: "Yes — through hubs in Dammam (HQ), Riyadh, Jeddah and Dubai, we run unified project management with local crews in each city under one command structure." },
        { q: "Do you handle government and ministry-level events?", a: "Yes. We deliver broadcast-grade production, showcalling and VIP protocol security for enterprise clients and government sectors across the GCC." }
      ],
    },
    ar: {
      crumb: "إدارة الفعاليات",
      kicker: "إدارة الفعاليات والتجارب الموضوعية",
      title: "إدارة الفعاليات في السعودية ودول الخليج",
      metaTitle: "خدمات إدارة الفعاليات — إليت برو للفعاليات والإعلان",
      metaDescription: "إدارة فعاليات متكاملة للحفلات المؤسسية والتجارب الموضوعية والفعاليات المؤسسية الكبرى في السعودية ودول الخليج، من الفكرة إلى الستارة الختامية — تُنفَّذ داخلياً بواسطة إليت برو.",
      intro: "تدير إليت برو الحفلات المؤسسية والتجارب الموضوعية والفعاليات التفاعلية من الألف إلى الياء — من الفكرة إلى الستارة الختامية — لعملاء القطاعين الخاص والحكومي في المنطقة الشرقية والرياض وجدة ودبي.",
      sections: [
        { heading: "ما الذي تشمله إدارة الفعاليات؟", body: "يمر كل حدث بنفس التخصصات الداخلية: إخراج الإنتاج، الصوتيات والمنصات، واللوجستيات الكاملة — منسقة كفريق واحد لا موزعة بين عدة مقاولين.", bullets: ["حفلات مؤسسية وحفلات توزيع جوائز وتنسيقات بوهيمية وموضوعية", "ورش عمل تفاعلية وتنسيقات تفعيلية", "إدارة عروض بمعايير البث التلفزيوني وإخراج مسرحي", "أنظمة صوت لاين أراي، إضاءة حركية، وعمارة LED وليزر يُشغّلها مهندسون معتمدون"] },
        { heading: "اللوجستيات والامتثال والتوظيف", body: "تتولى نفس الفرق الداخلية التي تدير الإنتاج مهام لوجستيات الضيوف والامتثال التنظيمي، دون الاستعانة بجهات خارجية.", bullets: ["فرق تنظيم وتوجيه ثنائية اللغة", "أمن بروتوكولي لكبار الشخصيات", "تصاريح بلدية ودفاع مدني كاملة لفعاليات السعودية"] }
      ],
      faqs: [
        { q: "ما الذي تغطيه خدمة إدارة الفعاليات لدى إليت برو؟", a: "تنفيذ متكامل من الفكرة إلى الستارة الختامية: إخراج الإنتاج وإدارة المسرح، الصوتيات والإضاءة، لوجستيات الضيوف بكوادر ثنائية اللغة، أمن بروتوكولي لكبار الشخصيات، وتصاريح بلدية ودفاع مدني كاملة لفعاليات السعودية." },
        { q: "هل يمكنكم إدارة فعاليات مؤسسية متعددة المدن أو على مستوى الخليج؟", a: "نعم — من خلال مراكزنا في الدمام (المقر الرئيسي) والرياض وجدة ودبي، ندير إدارة مشاريع موحدة بفرق محلية في كل مدينة تحت قيادة واحدة." },
        { q: "هل تتعاملون مع الفعاليات الحكومية وفعاليات مستوى الوزارات؟", a: "نعم. نقدّم إنتاجاً بمعايير البث التلفزيوني وإدارة عروض وأمناً بروتوكولياً لكبار الشخصيات لعملاء القطاعين الخاص والحكومي في جميع أنحاء الخليج." }
      ],
    },
  },
  {
    slug: "catering-hospitality",
    stats: [{ valueEn: "250K+", labelEn: "Guests Served", valueAr: "+250K", labelAr: "ضيف تمت خدمته" }, { valueEn: "40+", labelEn: "Menu Formats", valueAr: "+40", labelAr: "نمط قائمة طعام" }, { valueEn: "98%", labelEn: "Client Retention", valueAr: "98%", labelAr: "نسبة استمرارية العملاء" }],
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: [
      { src: "/media/svc-catering-galatable.jpg", altEn: "Formal gala dinner table setting with gold charger plates and floral centerpiece", altAr: "طاولة عشاء رسمي بأطباق ذهبية وتنسيق زهور مركزي" },
    ],
    en: {
      crumb: "Catering & Hospitality",
      kicker: "PREMIUM CATERING & HOSPITALITY",
      title: "Premium Catering & Hospitality Across KSA & the GCC",
      metaTitle: "Premium Catering & Hospitality — ElitePro Events & Advertising",
      metaDescription: "Saudi heritage feasts, VIP dining and executive corporate catering across Dammam, Riyadh, Jeddah and Dubai, with live cooking stations and full front-of-house staffing from ElitePro.",
      intro: "ElitePro delivers premium catering and hospitality for corporate and government events across KSA and the GCC — from Saudi heritage feasts to VIP executive dining — with full staffing, service and live cooking stations included.",
      sections: [
        { heading: "What formats does ElitePro cater?", body: "Catering is planned as part of the same event delivery team, so hospitality is coordinated with staging, guest logistics and timing rather than run as a separate contractor.", bullets: ["Saudi heritage feasts and traditional service formats", "VIP and executive corporate dining", "Live cooking stations for gala and activation formats", "Full front-of-house staffing included"] },
        { heading: "Menu formats and scale", body: "With 40+ menu formats delivered, catering scales from intimate executive dinners to large enterprise activations without changing service quality.", bullets: ["Executive breaks and corporate dining programs", "Ceremonial and heritage-format service for large-scale events", "Coordinated directly with event production and logistics teams"] }
      ],
      faqs: [
        { q: "Can ElitePro handle premium corporate catering and traditional Saudi Heritage Feasts?", a: "Yes. Our Premium Catering & Hospitality service covers executive dining, VIP banquets and Saudi Heritage Feasts, with full staffing and live cooking stations, delivered as part of the same event production team." },
        { q: "What is the largest scale you can cater for?", a: "We have served 250K+ guests across delivered events with 40+ distinct menu formats, scaling from intimate executive dinners to large enterprise activations." },
        { q: "Is catering coordinated with the rest of the event, or a separate vendor?", a: "Catering is delivered by the same in-house team running the event, so hospitality is planned alongside staging, guest logistics and timing rather than handled by a separate contractor." }
      ],
    },
    ar: {
      crumb: "الضيافة والتموين",
      kicker: "الضيافة والتموين الفاخر",
      title: "الضيافة والتموين الفاخر في السعودية ودول الخليج",
      metaTitle: "الضيافة والتموين الفاخر — إليت برو للفعاليات والإعلان",
      metaDescription: "ولائم تراثية سعودية وضيافة VIP وتموين مؤسسي تنفيذي في الدمام والرياض وجدة ودبي، مع محطات طهي حية وطاقم خدمة كامل من إليت برو.",
      intro: "تقدّم إليت برو تموينًا وضيافة فاخرة للفعاليات المؤسسية والحكومية في السعودية ودول الخليج — من الولائم التراثية السعودية إلى ضيافة كبار الشخصيات التنفيذية — مع طاقم خدمة كامل ومحطات طهي حية.",
      sections: [
        { heading: "ما الأنماط التي تقدّمها إليت برو في التموين؟", body: "يُخطَّط التموين كجزء من نفس فريق تنفيذ الفعالية، بحيث تُنسَّق الضيافة مع المنصات ولوجستيات الضيوف والتوقيت بدلاً من التعامل معه كمقاول منفصل.", bullets: ["ولائم تراثية سعودية وأنماط خدمة تقليدية", "ضيافة تنفيذية وكبار شخصيات", "محطات طهي حية لصيغ الحفلات والتفعيلات", "طاقم خدمة أمامي كامل"] },
        { heading: "أنماط القوائم والحجم", body: "مع أكثر من 40 نمط قائمة طعام تم تقديمها، يتوسع التموين من عشاء تنفيذي حميم إلى تفعيلات مؤسسية كبرى دون التأثير على جودة الخدمة.", bullets: ["برامج استراحات تنفيذية وضيافة مؤسسية", "خدمة احتفالية وتراثية للفعاليات واسعة النطاق", "تنسيق مباشر مع فرق إنتاج ولوجستيات الفعالية"] }
      ],
      faqs: [
        { q: "هل يمكن لإليت برو تقديم تموين مؤسسي فاخر وولائم تراثية سعودية؟", a: "نعم. تغطي خدمة الضيافة والتموين الفاخر لدينا الضيافة التنفيذية وولائم كبار الشخصيات والولائم التراثية السعودية، مع طاقم خدمة كامل ومحطات طهي حية، تُقدَّم ضمن نفس فريق إنتاج الفعالية." },
        { q: "ما أكبر حجم يمكنكم تقديم التموين له؟", a: "قدّمنا خدماتنا لأكثر من 250 ألف ضيف عبر الفعاليات المنفذة بأكثر من 40 نمط قائمة طعام مختلف، بدءًا من العشاء التنفيذي الحميم إلى التفعيلات المؤسسية الكبرى." },
        { q: "هل يُنسَّق التموين مع بقية الفعالية أم أنه مقاول منفصل؟", a: "يُقدَّم التموين من نفس الفريق الداخلي الذي يدير الفعالية، بحيث تُخطَّط الضيافة جنباً إلى جنب مع المنصات ولوجستيات الضيوف والتوقيت بدلاً من التعامل معها كمقاول منفصل." }
      ],
    },
  },
  {
    slug: "brand-activation",
    stats: undefined,
    heroImage: undefined,
    heroVideo: "/media/svc-brandactivation-lanterntunnel.mp4",
    heroVideoPoster: "/media/svc-brandactivation-lanterntunnel-poster.jpg",
    galleryImages: undefined,
    en: {
      crumb: "Brand Activation & Experiential Marketing",
      kicker: "BRAND ACTIVATION & EXPERIENTIAL MARKETING",
      title: "Brand Activation & Experiential Marketing Across KSA & the GCC",
      metaTitle: "Brand Activation & Experiential Marketing — ElitePro Events & Advertising",
      metaDescription: "ElitePro designs interactive brand activations and experiential marketing installations across Saudi Arabia and the GCC — thematic environments, live demonstrations and event technology built to drive engagement.",
      intro: "ElitePro engineers brand activations and experiential marketing installations that turn attendees into active participants — thematic environments, interactive displays and live product demonstrations designed for engagement and social coverage, delivered across KSA and the GCC.",
      sections: [
        { heading: "What is included in a brand activation?", body: "Every activation is built around a specific behavior we want attendees to take, then designed backward from there.", bullets: ["Thematic environment and installation design", "Interactive touchscreen and AR-enabled displays", "Live product demonstrations", "Content designed for social sharing and coverage"] },
        { heading: "Built to generate engagement, not just attention", body: "We combine physical design with event technology so activations create measurable interaction, not just visual impact.", bullets: ["Integrated event technology (RFID/NFC, AR, interactive kiosks)", "Energetic lighting and atmosphere design", "Coordinated with our AV, staging and branding teams"] }
      ],
      faqs: [
        { q: "What does a brand activation service actually include?", a: "Design and build of thematic environments and interactive installations, live product demonstrations, and event technology such as touchscreens or AR displays — engineered to drive attendee engagement and social coverage." },
        { q: "Can activations be combined with exhibition stands?", a: "Yes — activations are frequently built as part of a larger exhibition stand or event footprint, coordinated with our stand construction and AV teams." },
        { q: "Do you handle brand activations across the GCC, not just Saudi Arabia?", a: "Yes, through our hubs in Dammam, Riyadh, Jeddah and Dubai we deliver brand activations across Saudi Arabia and the wider GCC." }
      ],
    },
    ar: {
      crumb: "التفعيل التسويقي والتسويق التجريبي",
      kicker: "التفعيل التسويقي والتسويق التجريبي",
      title: "التفعيل التسويقي والتسويق التجريبي في السعودية ودول الخليج",
      metaTitle: "التفعيل التسويقي والتسويق التجريبي — إليت برو للفعاليات والإعلان",
      metaDescription: "تصمم إليت برو تفعيلات تسويقية تفاعلية وتركيبات تسويق تجريبي في السعودية ودول الخليج — بيئات موضوعية وعروض حية وتقنيات فعاليات مصممة لتعزيز التفاعل.",
      intro: "تهندس إليت برو تفعيلات العلامة التجارية والتسويق التجريبي التي تحوّل الحضور إلى مشاركين فاعلين — بيئات موضوعية، شاشات تفاعلية، وعروض منتجات حية مصممة للتفاعل والانتشار الاجتماعي، تُنفَّذ في السعودية ودول الخليج.",
      sections: [
        { heading: "ما الذي يتضمنه التفعيل التسويقي؟", body: "يُبنى كل تفعيل حول سلوك محدد نريد من الحضور القيام به، ثم يُصمَّم عكسياً انطلاقاً من ذلك.", bullets: ["تصميم بيئة وتركيبات موضوعية", "شاشات لمس تفاعلية وعروض بتقنية الواقع المعزز", "عروض منتجات حية", "محتوى مصمم للمشاركة والانتشار الاجتماعي"] },
        { heading: "مصمم لتوليد التفاعل لا مجرد الانتباه", body: "ندمج التصميم المادي مع تقنيات الفعاليات بحيث تولّد التفعيلات تفاعلاً قابلاً للقياس، لا مجرد أثر بصري.", bullets: ["تقنيات فعاليات مدمجة (RFID/NFC، الواقع المعزز، أكشاك تفاعلية)", "تصميم إضاءة وأجواء نابضة بالحيوية", "تنسيق مع فرق الصوتيات والمنصات والعلامة التجارية لدينا"] }
      ],
      faqs: [
        { q: "ما الذي تتضمنه خدمة التفعيل التسويقي فعلياً؟", a: "تصميم وبناء بيئات وتركيبات تفاعلية موضوعية، عروض منتجات حية، وتقنيات فعاليات مثل الشاشات التفاعلية أو عروض الواقع المعزز — مصممة لتعزيز تفاعل الحضور والانتشار الاجتماعي." },
        { q: "هل يمكن دمج التفعيلات مع الأجنحة المعرضية؟", a: "نعم — غالباً ما تُبنى التفعيلات كجزء من جناح معرضي أو مساحة فعالية أكبر، بالتنسيق مع فرق بناء الأجنحة والصوتيات لدينا." },
        { q: "هل تقدّمون تفعيلات تسويقية في دول الخليج، وليس فقط السعودية؟", a: "نعم، من خلال مراكزنا في الدمام والرياض وجدة ودبي نقدّم تفعيلات العلامة التجارية في السعودية ودول الخليج الأوسع." }
      ],
    },
  },
  {
    slug: "conference-forum-management",
    stats: undefined,
    heroImage: undefined,
    heroVideo: "/media/svc-conference-applause.mp4",
    heroVideoPoster: "/media/svc-conference-applause-poster.jpg",
    galleryImages: undefined,
    en: {
      crumb: "Conference & Forum Management",
      kicker: "CONFERENCE & FORUM MANAGEMENT",
      title: "Conference & Forum Management Across KSA & the GCC",
      metaTitle: "Conference & Forum Management — ElitePro Events & Advertising",
      metaDescription: "End-to-end delegate management for multi-track conferences and forums across KSA and the GCC — registration portals, on-site badging, VIP speaker logistics and simultaneous interpretation.",
      intro: "ElitePro manages complex multi-track conferences and international forums end-to-end — delegate registration, on-site badging, VIP speaker logistics, simultaneous interpretation and stage management — keeping every session on schedule.",
      sections: [
        { heading: "What is included in conference & forum management?", body: "Delegate-facing logistics and on-stage program management run as one coordinated operation, not separate contractors.", bullets: ["Custom online registration portals", "On-site badging and delegate check-in", "VIP speaker logistics and green room management", "Multi-language simultaneous interpretation systems", "Stage and session-timing management"] },
        { heading: "Built for multi-track, multi-day programs", body: "Coordinating parallel sessions, interpretation and speaker logistics as one operation rather than separate contractors.", bullets: ["Multi-track scheduling across parallel session rooms", "Interpretation booths and headset distribution", "Real-time stage management to hold session timing"] }
      ],
      faqs: [
        { q: "Can you manage multi-track international conferences with simultaneous interpretation?", a: "Yes — we deliver full multi-language simultaneous interpretation systems alongside multi-track session management, from registration through to stage management." },
        { q: "Do you handle delegate registration and badging?", a: "Yes, including custom online registration portals and on-site badging and check-in for delegates." },
        { q: "What is included in VIP speaker logistics?", a: "Speaker logistics covers coordination of arrival, green room management, and timing to keep VIP and keynote speakers on schedule throughout the program." }
      ],
    },
    ar: {
      crumb: "إدارة المؤتمرات والمنتديات",
      kicker: "إدارة المؤتمرات والمنتديات",
      title: "إدارة المؤتمرات والمنتديات في السعودية ودول الخليج",
      metaTitle: "إدارة المؤتمرات والمنتديات — إليت برو للفعاليات والإعلان",
      metaDescription: "إدارة متكاملة للمندوبين في المؤتمرات والمنتديات متعددة المسارات في السعودية ودول الخليج — بوابات تسجيل، بطاقات دخول، لوجستيات متحدثين VIP، وترجمة فورية.",
      intro: "تدير إليت برو المؤتمرات متعددة المسارات والمنتديات الدولية المعقدة من الألف إلى الياء — تسجيل المندوبين، بطاقات الدخول في الموقع، لوجستيات المتحدثين من كبار الشخصيات، أنظمة الترجمة الفورية، وإدارة المسرح — مع الحفاظ على الجدول الزمني لكل جلسة.",
      sections: [
        { heading: "ما الذي تتضمنه إدارة المؤتمرات والمنتديات؟", body: "تُدار لوجستيات المندوبين وبرنامج المسرح كعملية واحدة منسقة، لا كمقاولين منفصلين.", bullets: ["بوابات تسجيل إلكترونية مخصصة", "بطاقات دخول وتسجيل حضور في الموقع", "لوجستيات المتحدثين من كبار الشخصيات وإدارة الغرف الخلفية", "أنظمة ترجمة فورية متعددة اللغات", "إدارة توقيت المسرح والجلسات"] },
        { heading: "مصمم للبرامج متعددة المسارات والأيام", body: "تنسيق الجلسات المتوازية والترجمة ولوجستيات المتحدثين كعملية واحدة بدلاً من مقاولين منفصلين.", bullets: ["جدولة متعددة المسارات عبر قاعات جلسات متوازية", "كبائن ترجمة وتوزيع سماعات", "إدارة مسرح مباشرة للحفاظ على توقيت الجلسات"] }
      ],
      faqs: [
        { q: "هل يمكنكم إدارة مؤتمرات دولية متعددة المسارات مع ترجمة فورية؟", a: "نعم — نقدّم أنظمة ترجمة فورية متعددة اللغات بالكامل إلى جانب إدارة الجلسات متعددة المسارات، من التسجيل وحتى إدارة المسرح." },
        { q: "هل تتعاملون مع تسجيل المندوبين وبطاقات الدخول؟", a: "نعم، بما في ذلك بوابات التسجيل الإلكترونية المخصصة وبطاقات الدخول وتسجيل الحضور في الموقع." },
        { q: "ما الذي تتضمنه لوجستيات المتحدثين من كبار الشخصيات؟", a: "تشمل لوجستيات المتحدثين تنسيق الوصول، وإدارة الغرف الخلفية، والتوقيت للحفاظ على جدول المتحدثين الرئيسيين وكبار الشخصيات طوال البرنامج." }
      ],
    },
  },
  {
    slug: "tents-modular-structures",
    stats: undefined,
    heroImage: undefined,
    heroVideo: "/media/svc-tents-nightbuffet.mp4",
    heroVideoPoster: "/media/svc-tents-nightbuffet-poster.jpg",
    galleryImages: undefined,
    en: {
      crumb: "Tents & Modular Structures",
      kicker: "TENTS & MODULAR STRUCTURES",
      title: "Tents & Modular Structures Across KSA & the GCC",
      metaTitle: "Tents & Modular Structures — ElitePro Events & Advertising",
      metaDescription: "Heavy-duty air-conditioned clear-span tents, luxury Majlis setups and modular structures engineered for GCC weather conditions — supplied, engineered and erected by ElitePro.",
      intro: "ElitePro converts open terrain into fully functional venues — heavy-duty air-conditioned clear-span tents, luxury Majlis setups, transparent marquees and modular structures engineered for regional weather conditions, supplied and erected in-house.",
      sections: [
        { heading: "What tent and structure formats do you supply?", body: "Every structure is engineered to the specific site and event, not selected from a generic catalog.", bullets: ["Heavy-duty air-conditioned clear-span tents", "Luxury royal Majlis setups", "Transparent marquees", "Modular structures rated for rapid deployment"] },
        { heading: "Engineered for desert and coastal conditions", body: "Structures are engineered alongside our power and climate control division so heat, wind and ground conditions are accounted for at the design stage.", bullets: ["Structural engineering rated for regional weather", "Integrated power and climate control where required", "72h rapid deployment capability"] }
      ],
      faqs: [
        { q: "Can your tents handle extreme heat and desert conditions?", a: "Yes — our clear-span tents and modular structures are engineered with integrated air-conditioning and climate control specifically for desert and coastal GCC conditions." },
        { q: "What is a royal Majlis setup?", a: "A luxury Majlis is a traditional formal seating and hospitality setup, engineered by our team with the comfort and finish of a permanent facility inside a temporary structure." },
        { q: "How quickly can a tent structure be deployed?", a: "Our modular structures are rated for rapid deployment, with a 72-hour turnaround capability for most builds." }
      ],
    },
    ar: {
      crumb: "الخيام والهياكل المعيارية",
      kicker: "الخيام والهياكل المعيارية",
      title: "الخيام والهياكل المعيارية في السعودية ودول الخليج",
      metaTitle: "الخيام والهياكل المعيارية — إليت برو للفعاليات والإعلان",
      metaDescription: "خيام ثقيلة مكيفة بامتداد واضح، مجالس ملكية فاخرة، وهياكل معيارية مصممة لظروف طقس الخليج — تُورَّد وتُهندَس وتُنصَب بواسطة إليت برو.",
      intro: "تحوّل إليت برو الأراضي المفتوحة إلى قاعات فعاليات متكاملة الوظائف — خيام ثقيلة مكيفة بامتداد واضح، مجالس ملكية فاخرة، خيام شفافة، وهياكل معيارية مصممة لظروف الطقس الإقليمي، تُورَّد وتُنصَب داخلياً.",
      sections: [
        { heading: "ما أنماط الخيام والهياكل التي تقدّمونها؟", body: "تُهندَس كل منشأة وفق الموقع والفعالية المحددة، لا اختيارها من كتالوج عام.", bullets: ["خيام ثقيلة مكيفة بامتداد واضح", "مجالس ملكية فاخرة", "خيام شفافة", "هياكل معيارية مصنّفة للانتشار السريع"] },
        { heading: "مصممة لظروف الصحراء والساحل", body: "تُهندَس المنشآت جنباً إلى جنب مع قسم الطاقة والتكييف لدينا بحيث تُراعى الحرارة والرياح وظروف الأرض منذ مرحلة التصميم.", bullets: ["هندسة إنشائية مصنّفة لطقس المنطقة", "طاقة وتكييف مدمجان عند الحاجة", "قدرة انتشار سريع خلال 72 ساعة"] }
      ],
      faqs: [
        { q: "هل تتحمل خيامكم الحرارة الشديدة وظروف الصحراء؟", a: "نعم — تُهندَس خيامنا ذات الامتداد الواضح وهياكلنا المعيارية بتكييف وتحكم مناخي مدمج مصمم خصيصاً لظروف الصحراء والساحل في الخليج." },
        { q: "ما هو إعداد المجلس الملكي؟", a: "المجلس الفاخر هو إعداد جلوس وضيافة رسمي تقليدي، تهندسه فرقنا بمستوى راحة وتشطيب منشأة دائمة داخل هيكل مؤقت." },
        { q: "ما مدى سرعة نصب هيكل الخيمة؟", a: "هياكلنا المعيارية مصنّفة للانتشار السريع، بقدرة إنجاز خلال 72 ساعة لمعظم الإنشاءات." }
      ],
    },
  },
  {
    slug: "power-cooling-climate-control",
    stats: undefined,
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "Power, Cooling & Climate Control",
      kicker: "POWER, COOLING & CLIMATE CONTROL",
      title: "Power, Cooling & Climate Control Infrastructure Across KSA & the GCC",
      metaTitle: "Power, Cooling & Climate Control — ElitePro Events & Advertising",
      metaDescription: "Fail-safe temporary power and climate infrastructure for events across the GCC — silent generators, power distribution, high-capacity HVAC and spot-cooling engineered for peak heat.",
      intro: "ElitePro provides fail-safe temporary power and climate infrastructure for events across the GCC — heavy-duty silent generators, fuel management, power distribution, high-capacity HVAC/chillers and outdoor spot-cooling engineered for peak heat.",
      sections: [
        { heading: "What is included in power and climate infrastructure?", body: "Power and climate systems are engineered together, since a cooling failure is usually a power problem in disguise.", bullets: ["Heavy-duty silent diesel generators with fuel management", "Power distribution boards and cabling", "High-capacity HVAC and chiller systems", "Outdoor spot-cooling for peak heat environments"] },
        { heading: "Off-grid power generation with N+1 redundancy", body: "For events with no reliable grid connection, we build in structural redundancy so a single generator failure never interrupts the event.", bullets: ["Off-grid power generation with N+1 redundancy", "Coordinated with our tents and structures division", "In-house engineers and operators on-site"] }
      ],
      faqs: [
        { q: "Do you provide off-grid power for events with no grid connection?", a: "Yes. We deliver off-grid power generation with N+1 redundancy, engineered and operated by our in-house teams across the Eastern Province and wider KSA." },
        { q: "Can you handle outdoor events in extreme summer heat?", a: "Yes — our high-capacity HVAC, chillers and outdoor spot-cooling systems are specifically tailored for peak heat environments across the GCC." },
        { q: "Is fuel management included with generator rental?", a: "Yes, our power packages include fuel management alongside the generators, distribution boards and cabling." }
      ],
    },
    ar: {
      crumb: "الطاقة والتبريد والتحكم المناخي",
      kicker: "الطاقة والتبريد والتحكم المناخي",
      title: "بنية تحتية للطاقة والتبريد والتحكم المناخي في السعودية ودول الخليج",
      metaTitle: "الطاقة والتبريد والتحكم المناخي — إليت برو للفعاليات والإعلان",
      metaDescription: "بنية تحتية مؤقتة للطاقة والمناخ خالية من الأعطال للفعاليات في الخليج — مولدات صامتة، توزيع طاقة، تكييف عالي السعة وتبريد موضعي مصمم لذروة الحرارة.",
      intro: "تقدّم إليت برو بنية تحتية مؤقتة للطاقة والمناخ خالية من الأعطال للفعاليات في الخليج — مولدات ديزل صامتة ثقيلة، إدارة وقود، توزيع طاقة، أنظمة تكييف وتبريد عالية السعة، وتبريد موضعي خارجي مصمم لذروة الحرارة.",
      sections: [
        { heading: "ما الذي تتضمنه بنية الطاقة والمناخ التحتية؟", body: "تُهندَس أنظمة الطاقة والمناخ معاً، لأن عطل التبريد غالباً ما يكون مشكلة طاقة متخفية.", bullets: ["مولدات ديزل صامتة ثقيلة مع إدارة وقود", "لوحات توزيع طاقة وأسلاك", "أنظمة تكييف وتبريد عالية السعة", "تبريد موضعي خارجي لبيئات ذروة الحرارة"] },
        { heading: "توليد طاقة خارج الشبكة باحتياطي N+1", body: "للفعاليات التي لا تملك اتصال شبكة موثوق، نبني احتياطياً هيكلياً بحيث لا يؤدي عطل مولد واحد إلى توقف الفعالية.", bullets: ["توليد طاقة خارج الشبكة باحتياطي N+1", "تنسيق مع قسم الخيام والهياكل لدينا", "مهندسون ومشغلون داخليون في الموقع"] }
      ],
      faqs: [
        { q: "هل تقدّمون طاقة خارج الشبكة للفعاليات التي لا تملك اتصال شبكة؟", a: "نعم. نقدّم توليد طاقة خارج الشبكة باحتياطي N+1، تُهندَس وتُشغَّل بواسطة فرقنا الداخلية في جميع أنحاء المنطقة الشرقية والسعودية." },
        { q: "هل يمكنكم التعامل مع الفعاليات الخارجية في حرارة الصيف الشديدة؟", a: "نعم — أنظمة التكييف والتبريد والتبريد الموضعي الخارجي عالية السعة لدينا مصممة خصيصاً لبيئات ذروة الحرارة في جميع أنحاء الخليج." },
        { q: "هل إدارة الوقود مشمولة في تأجير المولدات؟", a: "نعم، تشمل باقات الطاقة لدينا إدارة الوقود إلى جانب المولدات ولوحات التوزيع والأسلاك." }
      ],
    },
  },
  {
    slug: "av-led-screen-rental",
    stats: undefined,
    heroImage: "/media/svc-av-ledwall.jpg",
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "AV & LED Screen Rental",
      kicker: "AV & LED SCREEN RENTAL",
      title: "AV & LED Screen Rental Across KSA & the GCC",
      metaTitle: "AV & LED Screen Rental — ElitePro Events & Advertising",
      metaDescription: "Fine-pitch LED walls, line-array sound systems and dynamic stage lighting for events across KSA and the GCC — backed by on-site video engineers and lighting operators from ElitePro.",
      intro: "ElitePro's AV and LED rental fleet covers fine-pitch indoor and outdoor LED walls, line-array sound systems, dynamic stage lighting, trussing and rigging — backed by on-site video engineers and lighting operators for flawless playback.",
      sections: [
        { heading: "What is included in AV & LED rental?", body: "Equipment rental always comes with certified operators — we don’t drop off gear and leave.", bullets: ["Fine-pitch indoor and outdoor LED walls", "Line-array sound systems", "Dynamic stage lighting, trussing and rigging", "On-site video engineers and lighting operators"] },
        { heading: "From ministry recognitions to large-format LED walls", body: "Our AV fleet has powered everything from executive recognition ceremonies to multi-panel LED backdrops for government and enterprise events.", bullets: ["Multi-panel LED wall configurations", "Certified engineers operating every deployment", "Coordinated with staging, branding and event management teams"] }
      ],
      faqs: [
        { q: "Do you supply LED walls for both indoor and outdoor events?", a: "Yes — our fleet includes fine-pitch LED walls rated for both indoor and outdoor use, sized to the venue and viewing distance." },
        { q: "Is technical support included with AV rental?", a: "Yes, every AV and LED deployment is backed by on-site video engineers and lighting operators, not just equipment rental." },
        { q: "Can you build multi-panel LED wall configurations for large stages?", a: "Yes, we've delivered multi-panel LED wall backdrops for executive recognition events and large-format government and enterprise stages." }
      ],
    },
    ar: {
      crumb: "تأجير الصوتيات وشاشات LED",
      kicker: "تأجير الصوتيات وشاشات LED",
      title: "تأجير الصوتيات وشاشات LED في السعودية ودول الخليج",
      metaTitle: "تأجير الصوتيات وشاشات LED — إليت برو للفعاليات والإعلان",
      metaDescription: "شاشات LED دقيقة البكسل، أنظمة صوت لاين أراي، وإضاءة مسرحية ديناميكية للفعاليات في السعودية ودول الخليج — بدعم من مهندسي فيديو ومشغلي إضاءة في الموقع من إليت برو.",
      intro: "يغطي أسطول الصوتيات وشاشات LED لدى إليت برو شاشات LED دقيقة البكسل داخلية وخارجية، أنظمة صوت لاين أراي، إضاءة مسرحية ديناميكية، وتركيبات وتوصيلات — بدعم من مهندسي فيديو ومشغلي إضاءة في الموقع لتشغيل مثالي.",
      sections: [
        { heading: "ما الذي يتضمنه تأجير الصوتيات وشاشات LED؟", body: "يأتي تأجير المعدات دائماً مع مشغلين معتمدين — لا نكتفي بتسليم المعدات والمغادرة.", bullets: ["شاشات LED دقيقة البكسل داخلية وخارجية", "أنظمة صوت لاين أراي", "إضاءة مسرحية ديناميكية وتركيبات وتوصيلات", "مهندسو فيديو ومشغلو إضاءة في الموقع"] },
        { heading: "من تكريمات الوزارات إلى شاشات LED واسعة النطاق", body: "شغّل أسطول الصوتيات لدينا كل شيء من حفلات التكريم التنفيذية إلى خلفيات LED متعددة الألواح للفعاليات الحكومية والمؤسسية.", bullets: ["تشكيلات شاشات LED متعددة الألواح", "مهندسون معتمدون يشغّلون كل عملية نشر", "تنسيق مع فرق المنصات والعلامة التجارية وإدارة الفعاليات"] }
      ],
      faqs: [
        { q: "هل تقدّمون شاشات LED للفعاليات الداخلية والخارجية؟", a: "نعم — يشمل أسطولنا شاشات LED دقيقة البكسل مصنّفة للاستخدام الداخلي والخارجي، بأحجام تناسب المكان ومسافة المشاهدة." },
        { q: "هل الدعم الفني مشمول في تأجير الصوتيات؟", a: "نعم، كل عملية نشر للصوتيات وشاشات LED مدعومة بمهندسي فيديو ومشغلي إضاءة في الموقع، وليس مجرد تأجير معدات." },
        { q: "هل يمكنكم بناء تشكيلات شاشات LED متعددة الألواح للمسارح الكبرى؟", a: "نعم، قدّمنا خلفيات شاشات LED متعددة الألواح لفعاليات تكريم تنفيذية ومسارح حكومية ومؤسسية واسعة النطاق." }
      ],
    },
  },
  {
    slug: "crowd-control-security",
    stats: undefined,
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "Crowd Control & Venue Security",
      kicker: "CROWD CONTROL & VENUE SECURITY",
      title: "Crowd Control & Venue Security Across KSA & the UAE",
      metaTitle: "Crowd Control & Venue Security — ElitePro Events & Advertising",
      metaDescription: "Modular barrier systems, RFID accreditation, metal detectors and trained safety personnel for events across Saudi Arabia and the UAE — venue security and crowd management from ElitePro.",
      intro: "ElitePro delivers venue security and crowd management for events across Saudi Arabia and the UAE — modular barrier systems, turnstiles, RFID accreditation, metal detectors and trained safety personnel skilled in VIP handling and emergency protocols.",
      sections: [
        { heading: "What is included in crowd control & venue security?", body: "Security is planned around guest flow, not just access points — so entrances stay orderly even at peak arrival times.", bullets: ["Modular barrier systems and turnstiles", "RFID accreditation badges", "Walkthrough metal detectors", "Trained safety personnel for entrance management"] },
        { heading: "VIP handling and emergency protocol", body: "Security personnel are trained specifically for high-profile GCC events, not generic venue guarding.", bullets: ["VIP protocol security, accredited guards", "Queue management and emergency egress planning", "Coordinated with event logistics and permitting teams"] }
      ],
      faqs: [
        { q: "Do you supply crowd control barriers and metal detectors in Saudi Arabia and the UAE?", a: "Yes. We supply and manage crowd control barriers, walkthrough metal detectors and full venue security operations across both Saudi Arabia and the UAE." },
        { q: "Is VIP protocol security included?", a: "Yes, our security personnel are trained in VIP handling and protocol alongside standard accreditation, queue management and emergency egress planning." },
        { q: "Can you handle RFID-based accreditation for large events?", a: "Yes, we supply RFID accreditation badges as part of our crowd control and venue security packages." }
      ],
    },
    ar: {
      crumb: "تنظيم الحشود وأمن المواقع",
      kicker: "تنظيم الحشود وأمن المواقع",
      title: "تنظيم الحشود وأمن المواقع في السعودية والإمارات",
      metaTitle: "تنظيم الحشود وأمن المواقع — إليت برو للفعاليات والإعلان",
      metaDescription: "أنظمة حواجز معيارية، اعتماد RFID، أجهزة كشف معادن، وكوادر أمنية مدرّبة للفعاليات في السعودية والإمارات — أمن المواقع وتنظيم الحشود من إليت برو.",
      intro: "تقدّم إليت برو أمن المواقع وتنظيم الحشود للفعاليات في السعودية والإمارات — أنظمة حواجز معيارية، بوابات دوارة، اعتماد RFID، أجهزة كشف معادن، وكوادر أمنية مدرّبة على التعامل مع كبار الشخصيات والبروتوكولات الطارئة.",
      sections: [
        { heading: "ما الذي يتضمنه تنظيم الحشود وأمن المواقع؟", body: "يُخطَّط الأمن حول تدفق الضيوف، لا نقاط الدخول فقط — بحيث تبقى المداخل منظمة حتى في أوقات الذروة.", bullets: ["أنظمة حواجز معيارية وبوابات دوارة", "بطاقات اعتماد RFID", "أجهزة كشف معادن للمشي عبرها", "كوادر أمنية مدرّبة لإدارة المداخل"] },
        { heading: "التعامل مع كبار الشخصيات والبروتوكول الطارئ", body: "الكوادر الأمنية مدرّبة خصيصاً للفعاليات رفيعة المستوى في الخليج، لا الحراسة العامة للمواقع.", bullets: ["أمن بروتوكولي لكبار الشخصيات وحراس معتمدون", "إدارة الطوابير وتخطيط مخارج الطوارئ", "تنسيق مع فرق لوجستيات الفعالية والتصاريح"] }
      ],
      faqs: [
        { q: "هل تقدّمون حواجز تنظيم الحشود وأجهزة كشف المعادن في السعودية والإمارات؟", a: "نعم. نورّد وندير حواجز تنظيم الحشود، أجهزة كشف المعادن للمشي عبرها، وعمليات أمن المواقع الكاملة في كل من السعودية والإمارات." },
        { q: "هل الأمن البروتوكولي لكبار الشخصيات مشمول؟", a: "نعم، كوادرنا الأمنية مدرّبة على التعامل مع كبار الشخصيات والبروتوكول إلى جانب الاعتماد القياسي وإدارة الطوابير وتخطيط مخارج الطوارئ." },
        { q: "هل يمكنكم التعامل مع الاعتماد القائم على RFID للفعاليات الكبرى؟", a: "نعم، نوفّر بطاقات اعتماد RFID كجزء من باقات تنظيم الحشود وأمن المواقع لدينا." }
      ],
    },
  },
  {
    slug: "event-logistics-installation",
    stats: undefined,
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "Event Logistics & Installation",
      kicker: "EVENT LOGISTICS & INSTALLATION",
      title: "Event Logistics & Installation Across Saudi Arabia, UAE & Qatar",
      metaTitle: "Event Logistics & Installation — ElitePro Events & Advertising",
      metaDescription: "Freight forwarding, customs clearance, bonded storage and round-the-clock installation crews for events across Saudi Arabia, UAE, Qatar and the wider GCC, from ElitePro.",
      intro: "ElitePro provides end-to-end logistics so equipment arrives on time, every time — freight forwarding, customs clearance, bonded storage, heavy equipment handling and round-the-clock assembly and teardown crews across Saudi Arabia, UAE, Qatar and the wider GCC.",
      sections: [
        { heading: "What is included in event logistics?", body: "The same team that clears equipment through customs also installs and tears it down — no handoff between contractors.", bullets: ["Freight forwarding and customs clearance", "Bonded storage", "Heavy equipment handling", "Round-the-clock assembly and teardown crews"] },
        { heading: "Operating across the wider GCC", body: "The same logistics team coordinating your Dammam event can move equipment across borders for a Doha or Dubai activation without handing off to a third party.", bullets: ["Cross-border coordination (KSA, UAE, Qatar, GCC)", "Centralized warehousing", "Single point of contact from freight to teardown"] }
      ],
      faqs: [
        { q: "Do you handle customs clearance for events outside Saudi Arabia?", a: "Yes, we operate across Saudi Arabia, UAE, Qatar and the wider GCC, handling freight forwarding and customs clearance for cross-border event logistics." },
        { q: "Is bonded storage available for equipment between events?", a: "Yes, we provide bonded storage alongside freight and heavy equipment handling." },
        { q: "Do you provide teardown crews as well as installation?", a: "Yes, round-the-clock assembly and teardown crews are included as part of our logistics service." }
      ],
    },
    ar: {
      crumb: "لوجستيات وتركيب الفعاليات",
      kicker: "لوجستيات وتركيب الفعاليات",
      title: "لوجستيات وتركيب الفعاليات في السعودية والإمارات وقطر",
      metaTitle: "لوجستيات وتركيب الفعاليات — إليت برو للفعاليات والإعلان",
      metaDescription: "شحن، تخليص جمركي، تخزين مؤمّن، وفرق تركيب على مدار الساعة للفعاليات في السعودية والإمارات وقطر ودول الخليج الأوسع، من إليت برو.",
      intro: "تقدّم إليت برو لوجستيات متكاملة لضمان وصول المعدات في الوقت المحدد دائماً — شحن، تخليص جمركي، تخزين مؤمّن، مناولة معدات ثقيلة، وفرق تركيب وتفكيك على مدار الساعة في السعودية والإمارات وقطر ودول الخليج الأوسع.",
      sections: [
        { heading: "ما الذي تتضمنه لوجستيات الفعاليات؟", body: "نفس الفريق الذي يخلّص المعدات جمركياً يتولى أيضاً التركيب والتفكيك — دون تسليم بين مقاولين مختلفين.", bullets: ["شحن وتخليص جمركي", "تخزين مؤمّن", "مناولة معدات ثقيلة", "فرق تركيب وتفكيك على مدار الساعة"] },
        { heading: "العمل عبر دول الخليج الأوسع", body: "نفس فريق اللوجستيات الذي ينسّق فعاليتك في الدمام يمكنه نقل المعدات عبر الحدود لتفعيل في الدوحة أو دبي دون التسليم لطرف ثالث.", bullets: ["تنسيق عبر الحدود (السعودية، الإمارات، قطر، الخليج)", "تخزين مركزي", "نقطة اتصال واحدة من الشحن حتى التفكيك"] }
      ],
      faqs: [
        { q: "هل تتعاملون مع التخليص الجمركي للفعاليات خارج السعودية؟", a: "نعم، نعمل في السعودية والإمارات وقطر ودول الخليج الأوسع، وندير الشحن والتخليص الجمركي للوجستيات الفعاليات عبر الحدود." },
        { q: "هل يتوفر التخزين المؤمّن للمعدات بين الفعاليات؟", a: "نعم، نوفّر تخزيناً مؤمّناً إلى جانب الشحن ومناولة المعدات الثقيلة." },
        { q: "هل تقدّمون فرق تفكيك بالإضافة إلى التركيب؟", a: "نعم، فرق التركيب والتفكيك على مدار الساعة مشمولة كجزء من خدمة اللوجستيات لدينا." }
      ],
    },
  },
  {
    slug: "photography-videography",
    stats: undefined,
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "Photography & Videography",
      kicker: "PHOTOGRAPHY & VIDEOGRAPHY",
      title: "Event Photography & Videography Across KSA & the GCC",
      metaTitle: "Event Photography & Videography — ElitePro Events & Advertising",
      metaDescription: "HD photo coverage, cinematic multi-camera video, live feed production and same-day highlight reels for events across KSA and the GCC, from ElitePro's in-house media team.",
      intro: "ElitePro's media team captures every key moment of your event — high-definition photo coverage, cinematic multi-camera video recording, live video feed production, and on-site editors delivering polished highlight reels the same day.",
      sections: [
        { heading: "What is included in photography & videography?", body: "Coverage is planned around the event’s actual program, not generic wide shots — so key moments are never missed.", bullets: ["High-definition photo coverage", "Cinematic multi-camera video recording", "Live video feed production", "On-site editors for same-day highlight reels"] },
        { heading: "Same-day delivery for social media", body: "Editors work on-site so your highlight reel is ready for social media before the event ends, not days later.", bullets: ["Same-day edited highlight reels", "Coordinated with stage and AV teams for clean feeds", "Delivered in formats ready for social platforms"] }
      ],
      faqs: [
        { q: "Can you deliver a highlight reel the same day as the event?", a: "Yes — our on-site editors deliver polished highlight reels for social media on the same day as the event." },
        { q: "Do you provide live video feed production for stage screens?", a: "Yes, live video feed production is available and is typically coordinated directly with our AV and LED screen teams." },
        { q: "Is multi-camera coverage available for large events?", a: "Yes, our media team runs cinematic multi-camera video recording for large-scale corporate and government events." }
      ],
    },
    ar: {
      crumb: "التصوير الفوتوغرافي والفيديو",
      kicker: "التصوير الفوتوغرافي والفيديو",
      title: "تصوير الفعاليات الفوتوغرافي والفيديو في السعودية ودول الخليج",
      metaTitle: "تصوير الفعاليات الفوتوغرافي والفيديو — إليت برو للفعاليات والإعلان",
      metaDescription: "تغطية صور عالية الدقة، فيديو سينمائي متعدد الكاميرات، بث مباشر، وملخصات فيديو جاهزة في نفس اليوم للفعاليات في السعودية ودول الخليج، من فريق الإعلام الداخلي لدى إليت برو.",
      intro: "يوثّق فريق الإعلام لدى إليت برو كل لحظة مهمة في فعاليتك — تغطية صور عالية الدقة، تصوير فيديو سينمائي متعدد الكاميرات، بث فيديو مباشر، ومحررون في الموقع يقدّمون ملخصات فيديو احترافية في نفس اليوم.",
      sections: [
        { heading: "ما الذي يتضمنه التصوير الفوتوغرافي والفيديو؟", body: "تُخطَّط التغطية حول برنامج الفعالية الفعلي، لا لقطات عامة عشوائية — بحيث لا تُفوَّت أي لحظة مهمة.", bullets: ["تغطية صور عالية الدقة", "تصوير فيديو سينمائي متعدد الكاميرات", "بث فيديو مباشر", "محررون في الموقع لملخصات فيديو في نفس اليوم"] },
        { heading: "تسليم في نفس اليوم لوسائل التواصل الاجتماعي", body: "يعمل المحررون في الموقع بحيث يكون ملخص الفيديو جاهزاً لوسائل التواصل الاجتماعي قبل انتهاء الفعالية، لا بعد أيام.", bullets: ["ملخصات فيديو مُحرَّرة في نفس اليوم", "تنسيق مع فرق المسرح والصوتيات لبث نظيف", "تُسلَّم بصيغ جاهزة لمنصات التواصل الاجتماعي"] }
      ],
      faqs: [
        { q: "هل يمكنكم تسليم ملخص فيديو في نفس يوم الفعالية؟", a: "نعم — يقدّم محررونا في الموقع ملخصات فيديو احترافية لوسائل التواصل الاجتماعي في نفس يوم الفعالية." },
        { q: "هل تقدّمون بث فيديو مباشر لشاشات المسرح؟", a: "نعم، بث الفيديو المباشر متاح ويُنسَّق عادة مباشرة مع فرق الصوتيات وشاشات LED لدينا." },
        { q: "هل التغطية متعددة الكاميرات متاحة للفعاليات الكبرى؟", a: "نعم، يدير فريق الإعلام لدينا تصوير فيديو سينمائي متعدد الكاميرات للفعاليات المؤسسية والحكومية واسعة النطاق." }
      ],
    },
  },
  {
    slug: "custom-trophies-awards",
    stats: undefined,
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: [
      { src: "/media/svc-trophies-crystal.jpg", altEn: "Row of engraved crystal recognition awards on an illuminated display shelf", altAr: "صف من جوائز التكريم الكريستالية المحفورة على رف عرض مضاء" },
      { src: "/media/svc-trophies-vpsign.jpg", altEn: "Illuminated acrylic stage signage for an executive recognition ceremony", altAr: "لافتة مسرحية أكريليك مضاءة لحفل تكريم تنفيذي" },
    ],
    en: {
      crumb: "Custom Trophies, Awards & Souvenirs",
      kicker: "CUSTOM TROPHIES, AWARDS & SOUVENIRS",
      title: "Custom Trophies, Awards & VIP Souvenirs Across KSA & the GCC",
      metaTitle: "Custom Trophies & Awards — ElitePro Events & Advertising",
      metaDescription: "Bespoke crystal, acrylic, brass and wood corporate awards, VIP gifts and personalized delegate souvenirs designed and manufactured by ElitePro for events across KSA and the GCC.",
      intro: "ElitePro designs and manufactures bespoke corporate awards and luxury VIP gifts — premium crystal, acrylic, brass and wood trophies, personalized delegate souvenirs and commemorative certificates built to leave a lasting impression.",
      sections: [
        { heading: "What award and souvenir formats do you produce?", body: "Every piece is produced in-house, from material selection through to final engraving.", bullets: ["Premium crystal, acrylic, brass and wood trophies", "Personalized delegate souvenirs", "Commemorative certificates", "Branded VIP gifting"] },
        { heading: "Delivered for enterprise recognition programs", body: "Our fabrication team has produced multi-recipient recognition award sets and illuminated signage for enterprise recognition ceremonies.", bullets: ["Multi-recipient award sets for recognition ceremonies", "Illuminated acrylic signage and stage pieces", "Coordinated with event branding for a consistent look"] }
      ],
      faqs: [
        { q: "Can you produce a full set of awards for a company recognition ceremony?", a: "Yes — we design and manufacture multi-recipient award sets in crystal, acrylic, brass and wood for enterprise recognition programs." },
        { q: "What materials do you work with for custom trophies?", a: "We produce trophies and awards in premium crystal, acrylic, brass and wood, matched to your branding and budget." },
        { q: "Do you also produce personalized delegate gifts, not just trophies?", a: "Yes, personalized delegate souvenirs and commemorative certificates are part of the same in-house production service." }
      ],
    },
    ar: {
      crumb: "الجوائز والدروع والهدايا التذكارية المخصصة",
      kicker: "الجوائز والدروع والهدايا التذكارية المخصصة",
      title: "الجوائز والدروع وهدايا كبار الشخصيات المخصصة في السعودية ودول الخليج",
      metaTitle: "الجوائز والدروع المخصصة — إليت برو للفعاليات والإعلان",
      metaDescription: "جوائز مؤسسية مخصصة من الكريستال والأكريليك والنحاس والخشب، وهدايا كبار الشخصيات، وهدايا تذكارية مخصصة للمندوبين، مصممة ومصنّعة بواسطة إليت برو للفعاليات في السعودية ودول الخليج.",
      intro: "تصمم إليت برو وتصنّع جوائز مؤسسية مخصصة وهدايا فاخرة لكبار الشخصيات — دروع من الكريستال والأكريليك والنحاس والخشب الفاخر، هدايا تذكارية مخصصة للمندوبين، وشهادات تقديرية مصممة لترك انطباع دائم.",
      sections: [
        { heading: "ما أنماط الجوائز والهدايا التذكارية التي تنتجونها؟", body: "يُنتَج كل قطعة داخلياً، من اختيار المادة وحتى الحفر النهائي.", bullets: ["دروع فاخرة من الكريستال والأكريليك والنحاس والخشب", "هدايا تذكارية مخصصة للمندوبين", "شهادات تقديرية", "هدايا كبار الشخصيات ذات العلامة التجارية"] },
        { heading: "تُقدَّم لبرامج التكريم المؤسسي", body: "أنتج فريق التصنيع لدينا مجموعات جوائز لعدة مستلمين ولافتات مضاءة لحفلات التكريم المؤسسي.", bullets: ["مجموعات جوائز لعدة مستلمين لحفلات التكريم", "لافتات ومسرحيات أكريليك مضاءة", "تنسيق مع العلامة التجارية للفعالية لمظهر متسق"] }
      ],
      faqs: [
        { q: "هل يمكنكم إنتاج مجموعة كاملة من الجوائز لحفل تكريم شركة؟", a: "نعم — نصمم وننتج مجموعات جوائز لعدة مستلمين من الكريستال والأكريليك والنحاس والخشب لبرامج التكريم المؤسسي." },
        { q: "ما المواد التي تعملون بها للدروع المخصصة؟", a: "ننتج الدروع والجوائز من الكريستال والأكريليك والنحاس والخشب الفاخر، بما يتناسب مع علامتكم التجارية وميزانيتكم." },
        { q: "هل تنتجون أيضاً هدايا مخصصة للمندوبين، وليس فقط الدروع؟", a: "نعم، الهدايا التذكارية المخصصة للمندوبين والشهادات التقديرية جزء من نفس خدمة الإنتاج الداخلي." }
      ],
    },
  },
  {
    slug: "event-collateral-print",
    stats: undefined,
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "Event Collateral & Print Production",
      kicker: "EVENT COLLATERAL & PRINT PRODUCTION",
      title: "Event Collateral & Print Production Across KSA & the GCC",
      metaTitle: "Event Collateral & Print Production — ElitePro Events & Advertising",
      metaDescription: "High-speed, high-quality print production for event agendas, delegate badging, welcome kits and presentation folders — brand-consistent event collateral from ElitePro across KSA and the GCC.",
      intro: "ElitePro produces high-speed, high-quality print collateral for every physical touchpoint of your event — agendas, brochures, table tent cards, delegate badging, welcome kits and luxury presentation folders, all brand-consistent.",
      sections: [
        { heading: "What print collateral do you produce?", body: "Print runs happen in-house, so last-minute agenda changes don’t mean missed deadlines.", bullets: ["Event agendas and detailed brochures", "Table tent cards and delegate badging", "Personalized welcome kits", "Luxury presentation folders"] },
        { heading: "Brand consistency across every touchpoint", body: "Collateral is produced by the same team handling your event branding, so print materials match stage graphics and signage exactly.", bullets: ["Metallic foil stamping and premium finishes available", "Coordinated directly with branding and signage teams", "Fast turnaround for multi-day conferences"] }
      ],
      faqs: [
        { q: "Can you produce delegate badging and welcome kits together?", a: "Yes, delegate badging, personalized welcome kits and presentation folders are produced as one coordinated package." },
        { q: "Do you offer premium finishes like foil stamping?", a: "Yes, high-end metallic foil stamping and premium finishes are available for brochures and presentation materials." },
        { q: "How fast can print collateral be turned around for a multi-day conference?", a: "Print production is run through the same high-speed in-house pipeline as our other collateral, built for fast multi-day conference turnaround." }
      ],
    },
    ar: {
      crumb: "المطبوعات الدعائية للفعاليات",
      kicker: "المطبوعات الدعائية للفعاليات",
      title: "المطبوعات الدعائية للفعاليات في السعودية ودول الخليج",
      metaTitle: "المطبوعات الدعائية للفعاليات — إليت برو للفعاليات والإعلان",
      metaDescription: "إنتاج طباعة عالي السرعة والجودة لأجندات الفعاليات، بطاقات المندوبين، حقائب الترحيب، ومجلدات العرض — مطبوعات دعائية متسقة مع العلامة التجارية من إليت برو في السعودية ودول الخليج.",
      intro: "تنتج إليت برو مطبوعات دعائية عالية السرعة والجودة لكل نقطة تواصل مادية في فعاليتك — أجندات، كتيبات، بطاقات طاولة، بطاقات مندوبين، حقائب ترحيب مخصصة، ومجلدات عرض فاخرة، جميعها متسقة مع العلامة التجارية.",
      sections: [
        { heading: "ما المطبوعات الدعائية التي تنتجونها؟", body: "تتم عمليات الطباعة داخلياً، بحيث لا تعني التغييرات في اللحظة الأخيرة على الأجندة تفويت المواعيد النهائية.", bullets: ["أجندات الفعاليات والكتيبات التفصيلية", "بطاقات طاولة وبطاقات مندوبين", "حقائب ترحيب مخصصة", "مجلدات عرض فاخرة"] },
        { heading: "اتساق العلامة التجارية عبر كل نقطة تواصل", body: "تُنتَج المطبوعات من نفس الفريق الذي يدير العلامة التجارية لفعاليتك، بحيث تطابق المواد المطبوعة رسومات المسرح واللافتات تماماً.", bullets: ["طباعة رقائق معدنية وتشطيبات فاخرة متاحة", "تنسيق مباشر مع فرق العلامة التجارية واللافتات", "تسليم سريع للمؤتمرات متعددة الأيام"] }
      ],
      faqs: [
        { q: "هل يمكنكم إنتاج بطاقات المندوبين وحقائب الترحيب معاً؟", a: "نعم، تُنتَج بطاقات المندوبين وحقائب الترحيب المخصصة ومجلدات العرض كباقة واحدة منسقة." },
        { q: "هل تقدّمون تشطيبات فاخرة مثل طباعة الرقائق المعدنية؟", a: "نعم، طباعة الرقائق المعدنية الفاخرة والتشطيبات الراقية متاحة للكتيبات ومواد العرض." },
        { q: "ما مدى سرعة تسليم المطبوعات الدعائية لمؤتمر متعدد الأيام؟", a: "تمر عمليات الطباعة عبر نفس خط الإنتاج الداخلي عالي السرعة كبقية مطبوعاتنا، مصمم لتسليم سريع للمؤتمرات متعددة الأيام." }
      ],
    },
  },
  {
    slug: "branding-vinyl-graphics",
    stats: undefined,
    heroImage: "/media/svc-branding-lamastand.jpg",
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "Branding & Large-Format Vinyl Graphics",
      kicker: "BRANDING & LARGE-FORMAT GRAPHICS",
      title: "Branding & Large-Format Vinyl Graphics Across KSA & the GCC",
      metaTitle: "Branding & Large-Format Vinyl Graphics — ElitePro Events & Advertising",
      metaDescription: "High-resolution large-format printing, vinyl wall wraps, floor graphics and custom signage that transform venue surfaces into branding canvases — from ElitePro across KSA and the GCC.",
      intro: "ElitePro transforms venue surfaces into branding canvases — high-resolution large-format printing, vinyl wall wraps, floor graphics, custom directional signage, window film and photo backdrop step-and-repeats, precision-cut and installed in-house.",
      sections: [
        { heading: "What large-format branding do you produce?", body: "Materials and finishes are selected per surface, so wraps hold up on walls, floors and glass alike.", bullets: ["High-resolution large-format printing", "Vinyl wall wraps and floor graphics", "Custom directional signage", "Window film and step-and-repeat backdrops"] },
        { heading: "From concept render to installed standee", body: "Large-format pieces are proposed as scaled design renders before fabrication, so dimensions and branding are confirmed before anything is printed.", bullets: ["Custom-engineered standees and lamastands", "Scaled design proposals before production", "Durable, precision-cut materials rated for repeated use"] }
      ],
      faqs: [
        { q: "Can you produce custom-shaped standees, not just flat banners?", a: "Yes — we design and fabricate custom-engineered standees and lamastands, proposed as scaled design renders before production." },
        { q: "Do you install vinyl wraps directly on venue walls and floors?", a: "Yes, vinyl wall wraps and floor graphics are precision-cut and installed on-site by our own teams." },
        { q: "What materials are used for large-format prints?", a: "We use durable, precision-cut large-format materials rated for repeated use across multiple events." }
      ],
    },
    ar: {
      crumb: "العلامة التجارية والرسومات الكبيرة على الفينيل",
      kicker: "العلامة التجارية والرسومات واسعة النطاق",
      title: "العلامة التجارية ورسومات الفينيل واسعة النطاق في السعودية ودول الخليج",
      metaTitle: "العلامة التجارية ورسومات الفينيل واسعة النطاق — إليت برو للفعاليات والإعلان",
      metaDescription: "طباعة عالية الدقة واسعة النطاق، أغلفة جدارية من الفينيل، رسومات أرضية، ولافتات مخصصة تحوّل أسطح المواقع إلى لوحات للعلامة التجارية — من إليت برو في السعودية ودول الخليج.",
      intro: "تحوّل إليت برو أسطح المواقع إلى لوحات للعلامة التجارية — طباعة عالية الدقة واسعة النطاق، أغلفة جدارية من الفينيل، رسومات أرضية، لافتات توجيهية مخصصة، أفلام نوافذ، وخلفيات تصوير متكررة، مقطوعة بدقة ومركّبة داخلياً.",
      sections: [
        { heading: "ما رسومات العلامة التجارية واسعة النطاق التي تنتجونها؟", body: "تُختار المواد والتشطيبات حسب كل سطح، بحيث تصمد الأغلفة على الجدران والأرضيات والزجاج على حد سواء.", bullets: ["طباعة عالية الدقة واسعة النطاق", "أغلفة جدارية من الفينيل ورسومات أرضية", "لافتات توجيهية مخصصة", "أفلام نوافذ وخلفيات تصوير متكررة"] },
        { heading: "من التصور التصميمي إلى الواجهة المُركَّبة", body: "تُقترَح القطع واسعة النطاق كتصورات تصميمية بمقاييس دقيقة قبل التصنيع، بحيث تُؤكَّد الأبعاد والعلامة التجارية قبل الطباعة.", bullets: ["واجهات ولوحات معلّقة مصممة خصيصاً", "مقترحات تصميم بمقاييس دقيقة قبل الإنتاج", "مواد متينة مقطوعة بدقة ومصنّفة للاستخدام المتكرر"] }
      ],
      faqs: [
        { q: "هل يمكنكم إنتاج واجهات بأشكال مخصصة، وليس فقط لافتات مسطحة؟", a: "نعم — نصمم وننتج واجهات ولوحات معلّقة مصممة هندسياً خصيصاً، تُقترَح كتصورات تصميمية بمقاييس دقيقة قبل الإنتاج." },
        { q: "هل تركّبون أغلفة الفينيل مباشرة على جدران وأرضيات المواقع؟", a: "نعم، تُقطَع أغلفة الفينيل الجدارية والرسومات الأرضية بدقة وتُركَّب في الموقع بواسطة فرقنا الخاصة." },
        { q: "ما المواد المستخدمة للطباعات واسعة النطاق؟", a: "نستخدم مواد متينة مقطوعة بدقة ومصنّفة للاستخدام المتكرر عبر فعاليات متعددة." }
      ],
    },
  },
  {
    slug: "event-technology-digital",
    stats: undefined,
    heroImage: "/media/svc-techsolutions-kiosks.jpg",
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "Event Technology & Digital Solutions",
      kicker: "EVENT TECHNOLOGY & DIGITAL SOLUTIONS",
      title: "Event Technology & Digital Solutions Across KSA & the GCC",
      metaTitle: "Event Technology & Digital Solutions — ElitePro Events & Advertising",
      metaDescription: "Custom event apps, RFID/NFC lead generation, AI photo booths and 3D projection mapping that elevate delegate engagement — event technology from ElitePro across KSA and the GCC.",
      intro: "ElitePro integrates event technology to drive delegate engagement — custom event mobile apps, contactless RFID/NFC lead generation tools, AI-powered photo booths, virtual platform streaming and interactive 3D projection mapping.",
      sections: [
        { heading: "What event technology do you provide?", body: "Technology is deployed as working stations delegates actually use, staffed and supported throughout the event.", bullets: ["Custom event mobile apps", "Contactless RFID/NFC lead generation", "AI-powered photo booths", "Virtual platform streaming and 3D projection mapping"] },
        { heading: "Built for delegate interaction, not just display", body: "Interactive kiosks and lead-gen tools are deployed as working stations delegates actually use, not passive screens.", bullets: ["Interactive kiosks staffed for live demonstrations", "Lead capture data handed back to your team", "Coordinated with AV and stage teams for streaming"] }
      ],
      faqs: [
        { q: "Can you build a custom mobile app for our conference?", a: "Yes, custom event mobile apps are part of our event technology offering, alongside RFID/NFC lead generation tools." },
        { q: "Do you provide RFID lead generation for exhibition booths?", a: "Yes, contactless RFID/NFC lead generation tools are available and can be integrated directly into exhibition stand designs." },
        { q: "Is virtual/hybrid streaming available for conferences?", a: "Yes, virtual platform streaming is available and is coordinated with our AV and stage management teams." }
      ],
    },
    ar: {
      crumb: "تقنيات الفعاليات والحلول الرقمية",
      kicker: "تقنيات الفعاليات والحلول الرقمية",
      title: "تقنيات الفعاليات والحلول الرقمية في السعودية ودول الخليج",
      metaTitle: "تقنيات الفعاليات والحلول الرقمية — إليت برو للفعاليات والإعلان",
      metaDescription: "تطبيقات فعاليات مخصصة، توليد عملاء محتملين عبر RFID/NFC، أكشاك تصوير بالذكاء الاصطناعي، وعرض إسقاط ثلاثي الأبعاد يعزز تفاعل المندوبين — تقنيات فعاليات من إليت برو في السعودية ودول الخليج.",
      intro: "تدمج إليت برو تقنيات الفعاليات لتعزيز تفاعل المندوبين — تطبيقات فعاليات مخصصة، أدوات توليد عملاء محتملين عبر RFID/NFC بدون تلامس، أكشاك تصوير بالذكاء الاصطناعي، بث منصات افتراضية، وعرض إسقاط ثلاثي الأبعاد تفاعلي.",
      sections: [
        { heading: "ما تقنيات الفعاليات التي تقدّمونها؟", body: "تُنشَر التقنية كمحطات عمل يستخدمها المندوبون فعلياً، مزوّدة بكوادر ودعم طوال الفعالية.", bullets: ["تطبيقات فعاليات مخصصة", "توليد عملاء محتملين عبر RFID/NFC بدون تلامس", "أكشاك تصوير بالذكاء الاصطناعي", "بث منصات افتراضية وعرض إسقاط ثلاثي الأبعاد"] },
        { heading: "مصممة لتفاعل المندوبين لا مجرد العرض", body: "تُنشَر الأكشاك التفاعلية وأدوات توليد العملاء المحتملين كمحطات عمل يستخدمها المندوبون فعلياً، لا شاشات سلبية.", bullets: ["أكشاك تفاعلية مزوّدة بكوادر لعروض حية", "بيانات جمع العملاء المحتملين تُسلَّم لفريقكم", "تنسيق مع فرق الصوتيات والمسرح للبث"] }
      ],
      faqs: [
        { q: "هل يمكنكم بناء تطبيق جوال مخصص لمؤتمرنا؟", a: "نعم، تطبيقات الفعاليات المخصصة جزء من عرض تقنيات الفعاليات لدينا، إلى جانب أدوات توليد العملاء المحتملين عبر RFID/NFC." },
        { q: "هل تقدّمون توليد عملاء محتملين عبر RFID لأجنحة المعارض؟", a: "نعم، أدوات توليد العملاء المحتملين عبر RFID/NFC بدون تلامس متاحة ويمكن دمجها مباشرة في تصاميم الأجنحة المعرضية." },
        { q: "هل البث الافتراضي أو الهجين متاح للمؤتمرات؟", a: "نعم، بث المنصات الافتراضية متاح ويُنسَّق مع فرق الصوتيات وإدارة المسرح لدينا." }
      ],
    },
  },
  {
    slug: "vip-protocol-management",
    stats: undefined,
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "VIP, VVIP & Protocol Management",
      kicker: "VIP, VVIP & PROTOCOL MANAGEMENT",
      title: "VIP, VVIP & Protocol Management Across KSA & the GCC",
      metaTitle: "VIP & Protocol Management — ElitePro Events & Advertising",
      metaDescription: "Royal and government protocol, motorcade orchestration, airport fast-tracking and dedicated close protection for ministers, dignitaries and C-level executives — from ElitePro across KSA and the GCC.",
      intro: "ElitePro manages official diplomacy and high-profile hospitality with precision — royal and government protocol, seating hierarchies, motorcade orchestration, airport fast-tracking, luxury suite arrangements and dedicated close protection for ministers, dignitaries and C-level executives.",
      sections: [
        { heading: "What is included in VIP & protocol management?", body: "Protocol details are agreed in advance with your team so there is no ambiguity on-site about precedence or access.", bullets: ["Royal and government protocol handling", "Seating hierarchy management", "Motorcade orchestration and airport fast-tracking", "Dedicated close protection"] },
        { heading: "Precision hospitality for dignitaries and executives", body: "Protocol requirements are coordinated with venue security and logistics so VIP movements are seamless from arrival to departure.", bullets: ["Luxury suite and lounge arrangements", "Coordinated with crowd control and venue security teams", "Government sector experience across the GCC"] }
      ],
      faqs: [
        { q: "Do you handle protocol for ministers and government dignitaries?", a: "Yes, we manage royal and government protocol, seating hierarchies and close protection for ministers and dignitaries at events across the GCC." },
        { q: "Is airport fast-tracking available for VIP guests?", a: "Yes, airport fast-tracking and motorcade orchestration are part of our VIP and protocol management service." },
        { q: "How is VIP protocol coordinated with venue security?", a: "VIP protocol is coordinated directly with our crowd control and venue security teams so movements and access are managed as one operation." }
      ],
    },
    ar: {
      crumb: "إدارة كبار الشخصيات والبروتوكول",
      kicker: "إدارة كبار وكبار كبار الشخصيات والبروتوكول",
      title: "إدارة كبار الشخصيات والبروتوكول في السعودية ودول الخليج",
      metaTitle: "إدارة كبار الشخصيات والبروتوكول — إليت برو للفعاليات والإعلان",
      metaDescription: "بروتوكول ملكي وحكومي، تنسيق مواكب، تسريع إجراءات المطار، وحماية شخصية مخصصة للوزراء وكبار الشخصيات والتنفيذيين — من إليت برو في السعودية ودول الخليج.",
      intro: "تدير إليت برو الدبلوماسية الرسمية والضيافة رفيعة المستوى بدقة — بروتوكول ملكي وحكومي، إدارة تراتبية الجلوس، تنسيق المواكب، تسريع إجراءات المطار، ترتيبات أجنحة فاخرة، وحماية شخصية مخصصة للوزراء وكبار الشخصيات والتنفيذيين.",
      sections: [
        { heading: "ما الذي تتضمنه إدارة كبار الشخصيات والبروتوكول؟", body: "تُتفَق تفاصيل البروتوكول مسبقاً مع فريقكم بحيث لا يوجد أي غموض في الموقع حول الأولوية أو الوصول.", bullets: ["إدارة البروتوكول الملكي والحكومي", "إدارة تراتبية الجلوس", "تنسيق المواكب وتسريع إجراءات المطار", "حماية شخصية مخصصة"] },
        { heading: "ضيافة دقيقة لكبار الشخصيات والتنفيذيين", body: "تُنسَّق متطلبات البروتوكول مع أمن الموقع واللوجستيات بحيث تكون تحركات كبار الشخصيات سلسة من الوصول حتى المغادرة.", bullets: ["ترتيبات أجنحة وصالات فاخرة", "تنسيق مع فرق تنظيم الحشود وأمن المواقع لدينا", "خبرة في القطاع الحكومي عبر دول الخليج"] }
      ],
      faqs: [
        { q: "هل تتعاملون مع بروتوكول الوزراء وكبار الشخصيات الحكومية؟", a: "نعم، ندير البروتوكول الملكي والحكومي وتراتبية الجلوس والحماية الشخصية للوزراء وكبار الشخصيات في الفعاليات عبر دول الخليج." },
        { q: "هل تسريع إجراءات المطار متاح لضيوف كبار الشخصيات؟", a: "نعم، تسريع إجراءات المطار وتنسيق المواكب جزء من خدمة إدارة كبار الشخصيات والبروتوكول لدينا." },
        { q: "كيف يُنسَّق بروتوكول كبار الشخصيات مع أمن الموقع؟", a: "يُنسَّق بروتوكول كبار الشخصيات مباشرة مع فرق تنظيم الحشود وأمن المواقع لدينا بحيث تُدار التحركات والوصول كعملية واحدة." }
      ],
    },
  },
  {
    slug: "permitting-hse-venue-sourcing",
    stats: undefined,
    heroImage: undefined,
    heroVideo: undefined,
    heroVideoPoster: undefined,
    galleryImages: undefined,
    en: {
      crumb: "Permitting, HSE & Venue Sourcing",
      kicker: "PERMITTING, HSE & VENUE SOURCING",
      title: "Permitting, HSE & Venue Sourcing Across KSA & the GCC",
      metaTitle: "Permitting, HSE & Venue Sourcing — ElitePro Events & Advertising",
      metaDescription: "Municipal, entertainment and civil defense permitting plus certified HSE compliance and venue sourcing for events across Saudi Arabia and the GCC, from ElitePro.",
      intro: "ElitePro secures municipal, entertainment, civil defense and censorship permits, and our certified Health, Safety & Environment officers ensure full structural and operational compliance — mitigating risk before your event ever opens.",
      sections: [
        { heading: "What permitting and HSE services do you provide?", body: "Permitting is handled by the same team planning your event, so approvals are sequenced around your actual timeline.", bullets: ["Municipal and entertainment permits", "Civil defense and censorship approvals", "Certified HSE officer inspections", "Structural and operational compliance sign-off"] },
        { heading: "Venue sourcing backed by compliance expertise", body: "Because our own HSE team assesses venues, sourcing recommendations already account for permitting risk before a contract is signed.", bullets: ["Venue sourcing across KSA and the GCC", "Compliance risk assessed before venue selection", "Coordinated with our tents, staging and power teams"] }
      ],
      faqs: [
        { q: "Do you handle all municipal and civil defense permits for KSA events?", a: "Yes, we secure municipal, entertainment, civil defense and censorship permits required for events in Saudi Arabia." },
        { q: "What does your HSE inspection cover?", a: "Our certified HSE officers assess structural and operational compliance on-site, covering staging, power, and crowd safety systems." },
        { q: "Can you help source a venue that already meets permitting requirements?", a: "Yes, venue sourcing is backed by our own HSE and permitting expertise, so compliance risk is assessed before a venue is selected." }
      ],
    },
    ar: {
      crumb: "التصاريح والسلامة والبيئة واختيار المواقع",
      kicker: "التصاريح والسلامة والبيئة واختيار المواقع",
      title: "التصاريح والسلامة والبيئة واختيار المواقع في السعودية ودول الخليج",
      metaTitle: "التصاريح والسلامة والبيئة واختيار المواقع — إليت برو للفعاليات والإعلان",
      metaDescription: "تصاريح بلدية وترفيهية ودفاع مدني بالإضافة إلى امتثال HSE معتمد واختيار مواقع للفعاليات في السعودية ودول الخليج، من إليت برو.",
      intro: "تؤمّن إليت برو التصاريح البلدية والترفيهية والدفاع المدني والرقابة، ويضمن ضباط الصحة والسلامة والبيئة المعتمدون لدينا الامتثال الهيكلي والتشغيلي الكامل — لتقليل المخاطر قبل افتتاح فعاليتكم.",
      sections: [
        { heading: "ما خدمات التصاريح والسلامة والبيئة التي تقدّمونها؟", body: "تُدار التصاريح من نفس الفريق الذي يخطط لفعاليتكم، بحيث تُرتَّب الموافقات وفق جدولكم الزمني الفعلي.", bullets: ["تصاريح بلدية وترفيهية", "موافقات الدفاع المدني والرقابة", "تفتيش من ضباط HSE معتمدين", "اعتماد الامتثال الهيكلي والتشغيلي"] },
        { heading: "اختيار مواقع مدعوم بخبرة الامتثال", body: "لأن فريق HSE الخاص بنا يقيّم المواقع، فإن توصيات الاختيار تراعي مخاطر التصاريح مسبقاً قبل توقيع أي عقد.", bullets: ["اختيار مواقع في السعودية ودول الخليج", "تقييم مخاطر الامتثال قبل اختيار الموقع", "تنسيق مع فرق الخيام والمنصات والطاقة لدينا"] }
      ],
      faqs: [
        { q: "هل تتعاملون مع جميع التصاريح البلدية والدفاع المدني لفعاليات السعودية؟", a: "نعم، نؤمّن التصاريح البلدية والترفيهية والدفاع المدني والرقابة المطلوبة للفعاليات في السعودية." },
        { q: "ما الذي يغطيه تفتيش HSE لديكم؟", a: "يقيّم ضباط HSE المعتمدون لدينا الامتثال الهيكلي والتشغيلي في الموقع، ويغطي ذلك أنظمة المنصات والطاقة وسلامة الحشود." },
        { q: "هل يمكنكم مساعدتنا في اختيار موقع يستوفي متطلبات التصاريح مسبقاً؟", a: "نعم، اختيار المواقع مدعوم بخبرتنا الخاصة في HSE والتصاريح، بحيث تُقيَّم مخاطر الامتثال قبل اختيار الموقع." }
      ],
    },
  }
]

export function getServicePage(slug: string | undefined) {
  return servicePages.find((s) => s.slug === slug)
}
