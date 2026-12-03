import type {
  ServiceItem,
  CaseStudy,
  Testimonial,
  PackageTier,
  JournalArticle,
  FaqItem,
} from '../types/content';

export const SERVICES: ServiceItem[] = [
  {
    id: 'audit',
    icon: 'SearchCheck',
    title: {
      en: 'Clinic Marketing Audit & Patient Journey',
      ar: 'تقييم تسويق العيادة ورحلة المريض',
    },
    description: {
      en: 'Full diagnostic of your website, Google Maps, ad accounts, and reception response speed.',
      ar: 'فحص شامل لموقعك، وخرائط جوجل، وحسابات الإعلانات، وسرعة رد الاستقبال.',
    },
    deliverables: {
      en: ['11-point funnel leak report', 'Local competitor benchmark', '90-day priority roadmap'],
      ar: ['تقرير من 11 نقطة يوضح أماكن تسرب المرضى', 'مقارنة عملية مع المنافسين في منطقتك', 'خطة أولويات واضحة لمدة 90 يوماً'],
    },
  },
  {
    id: 'whatsapp',
    icon: 'MessageSquareHeart',
    title: {
      en: 'WhatsApp Booking & No-Show System',
      ar: 'نظام الحجز عبر واتساب وتقليل الغياب',
    },
    description: {
      en: 'Turn "How much is it?" messages into confirmed chair-time with empathetic scripts & reminders.',
      ar: 'حوّل رسائل "بكام؟" إلى مواعيد مؤكدة بردود تراعي المريض ورسائل تذكير.',
    },
    deliverables: {
      en: ['Price-objection & reassurance scripts', '24h & 2h reminder automation', 'No-show recovery follow-ups'],
      ar: ['نماذج ردود لاعتراضات السعر وطمأنة المريض', 'تذكيرات تلقائية قبل الموعد بـ 24 ساعة وساعتين', 'رسائل متابعة لإعادة جدولة من تغيب عن موعده'],
    },
  },
  {
    id: 'gbp',
    icon: 'MapPin',
    title: {
      en: 'Google Business Profile & Reviews',
      ar: 'ملف نشاطك التجاري على جوجل والتقييمات',
    },
    description: {
      en: 'Rank in the top 3 local map pack for implants, veneers, and orthodontics.',
      ar: 'الظهور ضمن أول 3 نتائج على خرائط جوجل للزراعة، والفينير، والتقويم، وخدمات الأسنان.',
    },
    deliverables: {
      en: ['Category & keyword optimization', 'Post-visit QR & WhatsApp review flow', 'Compliant review-reply templates'],
      ar: ['ضبط الفئات والكلمات البحثية للعيادة', 'طلب تقييمات المرضى بعد الزيارة عبر QR أو واتساب', 'نماذج منظمة للرد على التقييمات بما يتوافق مع الضوابط'],
    },
  },
  {
    id: 'website',
    icon: 'Globe',
    title: {
      en: 'High-Converting Clinic Website',
      ar: 'موقع إلكتروني للعيادة عالي التحويل',
    },
    description: {
      en: 'Calm, mobile-first clinic websites designed around patient trust and frictionless booking.',
      ar: 'مواقع مريحة وسهلة الاستخدام على الموبايل مبنية على ثقة المريض وحجز سلس دون تعقيد.',
    },
    deliverables: {
      en: ['Treatment-specific landing pages', 'Mobile-first appointment flow', 'Bilingual RTL/LTR readiness'],
      ar: ['صفحات مخصصة لكل خدمة علاجية', 'تجربة حجز مريحة وسريعة من الهاتف', 'جاهزية كاملة للغة العربية (من اليمين لليسار) والإنجليزية'],
    },
  },
  {
    id: 'ads',
    icon: 'Target',
    title: {
      en: 'Targeted Meta & Google Search Ads',
      ar: 'إعلانات مستهدفة على ميتا وبحث جوجل',
    },
    description: {
      en: 'Attract high-intent patients—not bargain hunters—using compliant dental ad creative.',
      ar: 'استقطب مرضى جادين في العلاج — وليس الباحثين عن أرخص سعر فقط — بإعلانات طبية ملتزمة.',
    },
    deliverables: {
      en: ['Google Search high-intent campaigns', 'Instagram & Facebook WhatsApp ads', 'Weekly cost-per-booking optimization'],
      ar: ['حملات بحث جوجل للحالات ذات النية الواضحة للحجز', 'إعلانات إنستجرام وفيسبوك الموجهة لواتساب', 'تحسين أسبوعي لتكلفة الحجز الفعلي'],
    },
  },
  {
    id: 'branding',
    icon: 'Sparkles',
    title: {
      en: 'Content Creation, Short Reels & Visual Identity',
      ar: 'صناعة المحتوى والريلز والهوية البصرية للعيادة',
    },
    description: {
      en: 'Warm, authoritative clinic branding and doctor-led short-form video frameworks that demystify treatments and calm dental anxiety.',
      ar: 'هوية بصرية راقية ومحتوى فيديو قصير يقوده الطبيب لتبسيط العلاجات وتبديد قلق المرضى.',
    },
    deliverables: {
      en: ['Doctor-led Reels & educational scripts', 'Before/after ethical showcase guidelines', 'Cohesive clinic visual system'],
      ar: ['سكربتات ريلز تعليمية للطبيب', 'إرشادات عرض النتائج بأسلوب مهني', 'هوية بصرية متكاملة للعيادة'],
    },
  },
  {
    id: 'patient-flow',
    icon: 'Workflow',
    title: {
      en: 'Patient Flow & Internal Conversion',
      ar: 'تدفق المرضى والتحويل داخل العيادة',
    },
    description: {
      en: 'Align reception, treatment coordinators, and 6-month recall so first visits become lifelong patients.',
      ar: 'تنسيق دور الاستقبال ومتابعة الحالات والتذكير كل 6 أشهر لتتحول الزيارة الأولى إلى علاقة مستمرة.',
    },
    deliverables: {
      en: ['Reception call & inquiry scoring', '6-month hygiene & recall automation', 'Treatment acceptance follow-up'],
      ar: ['تقييم جودة الرد على المكالمات والاستفسارات', 'متابعة دورية كل 6 أشهر للتنظيف والفحص', 'متابعة قبول خطط العلاج المقترحة'],
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    category: 'booking',
    clinicName: { en: 'Noor Dental Studio', ar: 'عيادة نور للأسنان (Noor Dental Studio)' },
    location: { en: 'Dubai, UAE', ar: 'دبي، الإمارات' },
    metric: '+64%',
    metricLabel: { en: 'Booked Consultations in 90 Days', ar: 'زيادة في الاستشارات المحجوزة خلال 90 يوماً' },
    challenge: {
      en: 'High inquiry volume on Instagram, but over 60% of leads stopped replying after asking for implant pricing.',
      ar: 'حجم استفسارات كبير على إنستغرام، لكن أكثر من 60% من المرضى يتوقفون عن الرد بعد السؤال عن سعر الزراعة.',
    },
    strategy: {
      en: 'Implemented value-first WhatsApp price-objection scripts, 24-hour reminders, and a dedicated implant consultation page.',
      ar: 'تطبيق ردود واتساب تراعي قيمة العلاج مع اعتراضات السعر وتذكيرات قبل الموعد بـ 24 ساعة وصفحة مخصصة لاستشارات الزراعة.',
    },
    outcome: {
      en: 'Implemented value-first WhatsApp price-objection scripts & 24h reminders. Show-up rate rose from 58% to 86% and implant bookings grew 64% in 90 days.',
      ar: 'تم تطبيق ردود واضحة تراعي قيمة العلاج مع اعتراضات السعر وتذكيرات قبل الموعد بـ 24 ساعة؛ فارتفعت نسبة الحضور من 58% إلى 86% وزادت حجوزات زراعة الأسنان بنسبة 64% خلال 90 يوماً.',
    },
  },
  {
    id: 'cs-2',
    category: 'ads',
    clinicName: { en: 'Al-Bayan Implant & Ortho', ar: 'مركز البيان لزراعة وتقويم الأسنان (Al-Bayan Implant & Ortho)' },
    location: { en: 'Riyadh, KSA', ar: 'الرياض، السعودية' },
    metric: '3.8x',
    metricLabel: { en: 'Return on Ad Spend (ROAS)', ar: 'عائد على الإنفاق الإعلاني' },
    challenge: {
      en: 'Previous agency ran broad discount ads that brought low-intent leads and overwhelmed the front desk.',
      ar: 'حملات سابقة اعتمدت على الخصومات جلبت استفسارات غير جادة وأرهقت فريق الاستقبال.',
    },
    strategy: {
      en: 'Rebuilt Google Search campaigns around high-intent treatment keywords and paired them with doctor-led educational Reels.',
      ar: 'إعادة بناء حملات بحث جوجل حول الحالات الجاهزة للحجز وربطها بفيديوهات قصيرة يظهر فيها الطبيب.',
    },
    outcome: {
      en: 'Rebuilt Google Search campaigns around high-intent treatments paired with doctor-led Reels. Cost per qualified patient dropped by 41%.',
      ar: 'أعدنا هيكلة حملات بحث جوجل حول الحالات الجاهزة للحجز مع فيديوهات قصيرة يظهر فيها الطبيب، فانخفضت تكلفة المريض المؤهل بنسبة 41%.',
    },
  },
  {
    id: 'cs-3',
    category: 'branding',
    clinicName: { en: 'Serene Smile Clinic', ar: 'عيادة الابتسامة الهادئة' },
    location: { en: 'Amman, Jordan', ar: 'عمّان، الأردن' },
    metric: '4.9 ★',
    metricLabel: { en: 'Google Rating (310+ Reviews)', ar: 'تقييم جوجل (أكثر من 310 مراجعة)' },
    challenge: {
      en: 'New boutique clinic lacked local visibility and patient trust compared to established competitors.',
      ar: 'عيادة جديدة تفتقر إلى الظهور المحلي وثقة المرضى مقارنة بالعيادات الأقدم في المنطقة.',
    },
    strategy: {
      en: 'Crafted a warm, calm visual identity, optimized Google Business Profile, and launched an automated post-visit review flow.',
      ar: 'تصميم هوية بصرية هادئة، تحسين ملف جوجل التجاري، وإطلاق نظام آلي لطلب التقييم بعد الزيارة.',
    },
    outcome: {
      en: 'Ranked Top 3 in local map pack within 8 weeks and doubled organic walk-in & map calls.',
      ar: 'تصدّر نتائج الخرائط الثلاث الأولى خلال 8 أسابيع وتضاعفت المكالمات العضوية.',
    },
  },
  {
    id: 'cs-4',
    category: 'website',
    clinicName: { en: 'Cedar Family Dental', ar: 'عيادة الأرز لطب الأسنان' },
    location: { en: 'Doha, Qatar', ar: 'الدوحة، قطر' },
    metric: '2.4x',
    metricLabel: { en: 'Website-to-Appointment Rate', ar: 'معدل التحويل من الموقع إلى موعد' },
    challenge: {
      en: 'Outdated website was slow on mobile and forced patients to call during working hours only.',
      ar: 'موقع قديم بطيء على الجوال ويجبر المرضى على الاتصال الهاتفي خلال ساعات العمل فقط.',
    },
    strategy: {
      en: 'Launched a bilingual mobile-first website with instant WhatsApp & callback booking and clear treatment guides.',
      ar: 'إطلاق موقع ثنائي اللغة سريع على الجوال مع حجز فوري عبر واتساب وأدلة علاجية واضحة.',
    },
    outcome: {
      en: 'After-hours appointment requests now account for 43% of all new patient bookings.',
      ar: 'أصبحت طلبات الحجز خارج ساعات العمل تشكل 43% من إجمالي حجوزات المرضى الجدد.',
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    doctorName: { en: 'Dr.Tariq Al-Mansoor', ar: 'د. طارق المنصور' },
    role: { en: 'Founder, Al-Bayan Implant & Ortho', ar: 'مؤسس مركز البيان للزراعة والتقويم' },
    quote: {
      en: 'They didn’t just send us leads—they fixed how our reception handles price questions and follow-ups. Our chairs are consistently booked with the right patients.',
      ar: 'لم يرسلوا لنا مجرد استفسارات، بل أصلحوا طريقة تعامل الاستقبال مع أسئلة الأسعار والمتابعة. عياداتنا الآن ممتلئة بالمرضى المناسبين.',
    },
  },
  {
    id: 't-2',
    doctorName: { en: 'Dr. Lina Haddad', ar: 'د. لينا حداد' },
    role: { en: 'Medical Director, Noor Dental Studio', ar: 'المديرة الطبية، استوديو نور لطب الأسنان' },
    quote: {
      en: 'Calm, structured, and deeply familiar with dental ethics. Our Google Maps presence and WhatsApp conversion transformed within the first two months.',
      ar: 'أسلوب هادئ ومنظم وفهم عميق لأخلاقيات المهنة الطبية. حضورنا على خرائط جوجل وتحويل الواتساب تغيرا بالكامل خلال شهرين.',
    },
  },
];

export const PACKAGES: PackageTier[] = [
  {
    id: 'starter',
    name: { en: 'Starter / Launch', ar: 'باقة البداية والانطلاق' },
    subtitle: {
      en: 'For single-chair clinics building local trust & steady inquiries.',
      ar: 'مناسبة للعيادات ذات الكرسي الواحد التي تبني ثقة محلية واستفسارات منتظمة.',
    },
    price: { en: '$1,200', ar: '$1,200' },
    period: { en: '/ month', ar: '/ شهرياً' },
    features: {
      en: [
        'Google Business Profile & Reviews',
        'WhatsApp Price & Reminder Scripts',
        '1 Core Paid Campaign (Meta or Google)',
        'Monthly Patient Flow & KPI Report',
      ],
      ar: [
        'إعداد وتحسين ملف جوجل والتقييمات',
        'ردود الأسعار وتذكيرات واتساب',
        'حملة إعلانية أساسية واحدة (ميتا أو جوجل)',
        'تقرير شهري لتدفق المرضى والأداء',
      ],
    },
    note: {
      en: 'Direct ad spend billed separately.',
      ar: 'ميزانية الإعلانات المباشرة تُحسب بشكل منفصل.',
    },
  },
  {
    id: 'growth',
    name: { en: 'Growth & Conversion', ar: 'باقة النمو والتحويل' },
    subtitle: {
      en: 'Most popular for multi-chair clinics scaling high-value treatments.',
      ar: 'الأنسب للعيادات متعددة الكراسي التي تهدف لتنمية الحالات الأعلى قيمة.',
    },
    price: { en: '$2,400', ar: '$2,400' },
    period: { en: '/ month', ar: '/ شهرياً' },
    highlighted: true,
    badge: { en: 'Most Popular', ar: 'الأكثر اختياراً' },
    features: {
      en: [
        'High-Converting Landing Pages',
        'Dual-Channel Ads (Google + Meta)',
        'Full No-Show & Recall Automation',
        '8 Doctor-Led Reel Scripts / month',
        'Bi-Weekly Reception & Conversion Coaching',
      ],
      ar: [
        'صفحات هبوط مصممة لزيادة الحجز',
        'حملات مزدوجة على جوجل وميتا',
        'نظام متكامل لتقليل الغياب وإعادة المتابعة',
        '8 أفكار/سكريبتات فيديوهات قصيرة (Reels) يقدّمها الطبيب شهرياً',
        'تدريب نصف شهري للاستقبال على التحويل',
      ],
    },
    note: {
      en: 'Direct ad spend billed separately.',
      ar: 'ميزانية الإعلانات المباشرة تُحسب بشكل منفصل.',
    },
  },
  {
    id: 'scale',
    name: { en: 'Full Clinic Scale', ar: 'باقة التوسع الكامل للعيادة' },
    subtitle: {
      en: 'For dental groups & flagship centers needing end-to-end growth.',
      ar: 'مناسبة للمجموعات والمراكز الطبية الكبرى التي تحتاج منظومة نمو شاملة.',
    },
    price: { en: 'Custom', ar: 'مخصص' },
    period: { en: 'tailored scope', ar: 'حسب حجم العيادة' },
    features: {
      en: [
        'Full Bilingual Website & Multi-Branch',
        'Omnichannel Ads & Dental Tourism',
        'Complete Brand Identity & Studio Content Direction',
        'Dedicated Growth Strategist',
      ],
      ar: [
        'موقع متكامل بلغتين ودعم تعدد الفروع',
        'إعلانات متعددة القنوات واستقطاب الحالات والسياحة العلاجية',
        'هوية بصرية كاملة وإدارة إنتاج المحتوى',
        'مخطط نمو مخصص لمتابعة الخطة',
      ],
    },
    note: {
      en: 'Book a free audit for a custom quote.',
      ar: 'احجز تقييماً مجانياً للحصول على عرض مخصص.',
    },
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    tag: { en: 'Patient Flow', ar: 'تدفق المرضى' },
    readTime: { en: '5 min read', ar: '5 دقائق قراءة' },
    title: {
      en: 'Why Dental Ads Fail Without a Reception System',
      ar: 'لماذا تفشل إعلانات الأسنان بدون نظام استقبال ومتابعة؟',
    },
    summary: {
      en: 'Most clinics don’t have a traffic problem—they have a conversion leak between the first WhatsApp message and the dental chair.',
      ar: 'أغلب العيادات لا تعاني من قلة الوصول، بل من تسرب المرضى بين أول رسالة على واتساب والجلوس على كرسي الكشف.',
    },
    keyTakeaways: {
      en: [
        'Reply within 5 minutes during clinic hours to 3x booking rates.',
        'Never send a bare price list—frame value, comfort, and specialist care first.',
        'Use 24h + 2h WhatsApp confirmations to cut no-shows below 10%.',
      ],
      ar: [
        'الرد خلال 5 دقائق يضاعف فرص الحجز 3 مرات.',
        'لا ترسل قائمة أسعار مجردة؛ اشرح القيمة والرعاية التخصصية أولاً.',
        'استخدم تذكيرات 24 ساعة و ساعتين لخفض الغياب لأقل من 10%.',
      ],
    },
  },
  {
    id: 'art-2',
    tag: { en: 'Local SEO', ar: 'الظهور المحلي على جوجل (Local SEO)' },
    readTime: { en: '4 min read', ar: '4 دقائق قراءة' },
    title: {
      en: 'Google Maps Dominance for Dental Clinics',
      ar: 'تصدّر خرائط جوجل لعيادات الأسنان',
    },
    summary: {
      en: 'How to structure your Google Business Profile, treatment categories, and review velocity to outrank larger chains.',
      ar: 'كيف تضبط ملف العيادة على جوجل، وتخصصات الخدمات، ومعدل التقييمات لتتفوق في منطقتك.',
    },
    keyTakeaways: {
      en: [
        'Add specific dental services (Implants, Invisalign, Root Canal) with descriptions.',
        'Ask for reviews immediately after a painless, positive visit via QR or WhatsApp.',
        'Upload real, warm clinic & team photos every 2 weeks.',
      ],
      ar: [
        'أضف خدمات طب الأسنان بدقة مع وصف واضح لكل خدمة.',
        'اطلب التقييم مباشرة بعد الزيارة الإيجابية عبر QR أو واتساب.',
        'ارفع صوراً حقيقية ودافئة للعيادة والفريق كل أسبوعين.',
      ],
    },
  },
  {
    id: 'art-3',
    tag: { en: 'Recall', ar: 'إعادة المتابعة' },
    readTime: { en: '6 min read', ar: '6 دقائق قراءة' },
    title: {
      en: 'Reactivating Past Patients for Hygiene & Checkups',
      ar: 'إعادة تواصل المرضى السابقين للتنظيف والفحص الدوري',
    },
    summary: {
      en: 'Acquiring a new patient costs 5x more than reactivating an existing one who already trusts your doctors.',
      ar: 'جذب مريض جديد يكلف أضعاف إعادة متابعة مريض سبق له العلاج ويثق في أطباء العيادة.',
    },
    keyTakeaways: {
      en: [
        'Segment patients who haven’t visited in 6–12 months.',
        'Send a warm, non-pushy checkup reminder with easy 1-tap booking.',
        'Track reactivated revenue separately from new-patient ad ROI.',
      ],
      ar: [
        'صنّف المرضى الذين لم يزوروا العيادة منذ 6 إلى 12 شهراً.',
        'أرسل تذكيراً لطيفاً وغير مزعج مع رابط حجز سريع.',
        'تابع عوائد المرضى العائدين بشكل منفصل عن إعلانات المرضى الجدد.',
      ],
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'How much ad budget do we need?',
      ar: 'ما ميزانية الإعلانات المناسبة للبدء؟',
    },
    answer: {
      en: 'Most single-location clinics start seeing steady, qualified inquiries with $1,000–$2,500/month in direct ad spend.',
      ar: 'تبدأ كثير من العيادات باستقبال استفسارات مناسبة بميزانيات إعلانية تتدرج حسب حجم العيادة ومنطقتها (مع إمكانية البدء من ميزانيات صغيرة ومناسبة للعيادات الجديدة ابتداءً من 25 دولاراً في الأدوات والحاسبات).',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'How quickly will we see results?',
      ar: 'متى تبدأ النتائج في الظهور؟',
    },
    answer: {
      en: 'WhatsApp scripts, no-show reminders, and Google Search ads typically generate measurable booking improvements within the first 2–4 weeks. Local SEO and organic content compound over 60–90 days.',
      ar: 'ردود واتساب وتذكيرات المواعيد وإعلانات البحث تحقق تحسناً ملموساً خلال 2 إلى 4 أسابيع، بينما يتضاعف أثر الظهور المحلي والمحتوى خلال 60 إلى 90 يوماً.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Are your ads medically compliant?',
      ar: 'هل الإعلانات والمحتوى ملتزمان بالضوابط الطبية؟',
    },
    answer: {
      en: 'Yes. We strictly avoid misleading guarantees, sensationalist before/after claims, or aggressive discounting, focusing instead on patient education, doctor credentials, and ethical trust-building.',
      ar: 'نعم، نتجنب تماماً الوعود المضللة أو العرض المبالغ فيه لنتائج قبل وبعد، ونركز على تثقيف المريض وإبراز كفاءة الطبيب وبناء الثقة بأسلوب مهني.',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Do you integrate with our existing reception team and clinic software?',
      ar: 'هل تتكاملون مع فريق الاستقبال وبرنامج العيادة الحالي؟',
    },
    answer: {
      en: 'Absolutely. We train your receptionists with ready-to-use scripts and can connect lead forms or WhatsApp flows cleanly without disrupting your internal patient records.',
      ar: 'بالتأكيد. ندرب فريق الاستقبال على سكربتات جاهزة ونربط نماذج الحجز والواتساب بسلاسة دون التأثير على سرية أو نظام سجلات المرضى الداخلي.',
    },
  },
];
