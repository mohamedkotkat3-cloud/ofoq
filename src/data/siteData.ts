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
      en: 'Clinic Marketing Audit & Patient Journey Review',
      ar: 'تدقيق تسويق العيادة ومراجعة رحلة المريض',
    },
    description: {
      en: 'A complete diagnostic of your website, Google Maps, ad accounts, and reception response speed to pinpoint exactly where patients drop off.',
      ar: 'تشخيص شامل لموقعك وخرائط جوجل وحسابات الإعلانات وسرعة رد الاستقبال لتحديد نقاط تسرب المرضى بدقة.',
    },
    deliverables: {
      en: ['11-point funnel leak report', 'Competitor & local search benchmark', '90-day priority roadmap'],
      ar: ['تقرير تسرب القمع من 11 نقطة', 'مقارنة المنافسين والبحث المحلي', 'خارطة طريق لأول 90 يوماً'],
    },
  },
  {
    id: 'whatsapp',
    icon: 'MessageSquareHeart',
    title: {
      en: 'WhatsApp Booking, Price Scripts & No-Show System',
      ar: 'نظام حجز واتساب وسكربتات الأسعار وتقليل الغياب',
    },
    description: {
      en: 'Turn "How much is it?" messages into confirmed chair-time with empathetic, trust-first scripts and automated 24h/2h appointment reminders.',
      ar: 'حوّل رسائل "بكم السعر؟" إلى مواعيد مؤكدة عبر ردود احترافية تبني الثقة وتذكيرات آلية قبل الموعد.',
    },
    deliverables: {
      en: ['Price-objection & reassurance scripts', 'Automated reminder & confirmation flow', 'No-show recovery follow-ups'],
      ar: ['سكربتات الرد على استفسارات السعر', 'تدفق تأكيد وتذكير آلي', 'متابعة استرجاع المواعيد الفائتة'],
    },
  },
  {
    id: 'gbp',
    icon: 'MapPin',
    title: {
      en: 'Google Business Profile & Patient Reviews Engine',
      ar: 'تحسين خرائط جوجل ومحرك تقييمات المرضى',
    },
    description: {
      en: 'Rank in the top 3 local map pack for high-intent treatments like implants, veneers, and orthodontics with a steady stream of authentic reviews.',
      ar: 'تصدّر نتائج البحث المحلية لعلاجات الزراعة والتقويم والتجميل مع نظام مستمر لجمع تقييمات المرضى الحقيقية.',
    },
    deliverables: {
      en: ['Category & service keyword optimization', 'Post-visit QR & WhatsApp review flow', 'Compliant review-reply templates'],
      ar: ['تحسين الفئات والكلمات المفتاحية', 'نظام طلب التقييم بعد الزيارة', 'قوالب رد احترافية على التقييمات'],
    },
  },
  {
    id: 'website',
    icon: 'Globe',
    title: {
      en: 'High-Converting Dental Website & Booking Flow',
      ar: 'موقع عيادة عالي التحويل وتجربة حجز سلسة',
    },
    description: {
      en: 'Calm, mobile-first clinic websites designed around patient trust, clear treatment pages, doctor credentials, and frictionless booking.',
      ar: 'مواقع عيادات هادئة وسريعة على الجوال مصممة لبناء الثقة وعرض العلاجات بوضوح وتسهيل الحجز.',
    },
    deliverables: {
      en: ['Treatment-specific landing pages', 'Mobile-first appointment request flow', 'Bilingual RTL/LTR readiness'],
      ar: ['صفحات هبوط لكل علاج', 'نموذج طلب موعد سريع للجوال', 'دعم كامل للعربية والإنجليزية'],
    },
  },
  {
    id: 'ads',
    icon: 'Target',
    title: {
      en: 'Targeted Meta & Google Search Acquisition',
      ar: 'حملات ميتا وبحث جوجل المستهدفة للمرضى',
    },
    description: {
      en: 'Attract high-intent patients—not bargain hunters—using compliant dental ad creative, local geo-fencing, and search intent capture.',
      ar: 'استقطاب مرضى جادين وليسوا باحثين عن أرخص سعر عبر إعلانات متوافقة مع السياسات الطبية واستهداف جغرافي دقيق.',
    },
    deliverables: {
      en: ['Google Search high-intent campaigns', 'Instagram & Facebook lead/WhatsApp ads', 'Weekly cost-per-booking optimization'],
      ar: ['حملات بحث جوجل عالية النية', 'إعلانات إنستغرام وفيسبوك للواتساب', 'تحسين أسبوعي لتكلفة الحجز'],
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
      en: 'Patient Flow & Internal Clinic Conversion System',
      ar: 'نظام تدفق المرضى والتحويل الداخلي بالعيادة',
    },
    description: {
      en: 'Bridge the gap between marketing and the dental chair: align reception, treatment coordinators, and recall cadences so first visits become lifelong patients.',
      ar: 'ربط التسويق بكرسي العلاج عبر مواءمة الاستقبال ومنسقي العلاج ومتابعة الزيارات الدورية لتحويل الزائر الأول لمريض دائم.',
    },
    deliverables: {
      en: ['Reception call & inquiry scoring', '6-month hygiene & recall automation', 'Treatment acceptance follow-up'],
      ar: ['تقييم مكالمات واستفسارات الاستقبال', 'أتمتة متابعة التنظيف والمراجعة', 'متابعة خطط العلاج غير المكتملة'],
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    category: 'booking',
    clinicName: { en: 'Noor Dental Studio', ar: 'استوديو نور لطب الأسنان' },
    location: { en: 'Dubai, UAE', ar: 'دبي، الإمارات' },
    metric: '+64%',
    metricLabel: { en: 'Booked Consultations in 90 Days', ar: 'زيادة في الاستشارات المحجوزة خلال 90 يوماً' },
    challenge: {
      en: 'High inquiry volume on Instagram, but over 60% of leads stopped replying after asking for implant pricing.',
      ar: 'حجم استفسارات كبير على إنستغرام، لكن أكثر من 60% من المرضى يتوقفون عن الرد بعد السؤال عن سعر الزراعة.',
    },
    strategy: {
      en: 'Implemented value-first WhatsApp price-objection scripts, 24-hour reminders, and a dedicated implant consultation page.',
      ar: 'تطبيق سكربتات واتساب توضح القيمة قبل السعر مع تذكيرات آلية وصفحة مخصصة لاستشارات الزراعة.',
    },
    outcome: {
      en: 'Show-up rate rose from 58% to 86% and monthly implant bookings grew by 64% without increasing ad spend.',
      ar: 'ارتفع معدل الحضور من 58% إلى 86% وزادت حجوزات الزراعة بنسبة 64% دون زيادة ميزانية الإعلانات.',
    },
  },
  {
    id: 'cs-2',
    category: 'ads',
    clinicName: { en: 'Al-Bayan Implant & Ortho', ar: 'مركز البيان للزراعة والتقويم' },
    location: { en: 'Riyadh, KSA', ar: 'الرياض، السعودية' },
    metric: '3.8x',
    metricLabel: { en: 'Return on Ad Spend (ROAS)', ar: 'عائد على الإنفاق الإعلاني' },
    challenge: {
      en: 'Previous agency ran broad discount ads that brought low-intent leads and overwhelmed the front desk.',
      ar: 'حملات سابقة اعتمدت على الخصومات جلبت استفسارات غير جادة وأرهقت فريق الاستقبال.',
    },
    strategy: {
      en: 'Rebuilt Google Search campaigns around high-intent treatment keywords and paired them with doctor-led educational Reels.',
      ar: 'إعادة بناء حملات بحث جوجل حول الكلمات عالية النية وربطها بفيديوهات تعليمية للأطباء.',
    },
    outcome: {
      en: 'Cost per qualified patient dropped by 41% while average case value increased significantly.',
      ar: 'انخفضت تكلفة المريض المؤهل بنسبة 41% مع ارتفاع ملحوظ في متوسط قيمة الحالة.',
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
    name: { en: 'Starter / Launch', ar: 'باقة الانطلاق' },
    subtitle: {
      en: 'For new or single-chair clinics building local trust & steady inquiries.',
      ar: 'للعيادات الجديدة أو ذات الكرسي الواحد لبناء الثقة المحلية وتدفق الاستفسارات.',
    },
    price: { en: '$1,200', ar: '$1,200' },
    period: { en: '/ month', ar: '/ شهرياً' },
    features: {
      en: [
        'Google Business Profile & Reviews Engine',
        'WhatsApp Price-Objection & Reminder Scripts',
        '1 Core Paid Campaign (Meta or Google Search)',
        'Monthly Patient Flow & KPI Report',
      ],
      ar: [
        'تحسين خرائط جوجل ومحرك التقييمات',
        'سكربتات واتساب للأسعار والتذكيرات',
        'حملة إعلانية أساسية (ميتا أو بحث جوجل)',
        'تقرير شهري لتدفق المرضى والأداء',
      ],
    },
    note: {
      en: 'Direct ad spend is paid separately to Meta/Google.',
      ar: 'ميزانية الإعلانات تُدفع مباشرة للمنصات بشكل منفصل.',
    },
  },
  {
    id: 'growth',
    name: { en: 'Growth & Conversion', ar: 'باقة النمو والتحويل' },
    subtitle: {
      en: 'Our most popular system for multi-chair clinics scaling high-value treatments.',
      ar: 'الباقة الأكثر طلباً للعيادات متعددة الكراسي لتوسيع العلاجات عالية القيمة.',
    },
    price: { en: '$2,400', ar: '$2,400' },
    period: { en: '/ month', ar: '/ شهرياً' },
    highlighted: true,
    badge: { en: 'Most Popular', ar: 'الأكثر اختياراً' },
    features: {
      en: [
        'Everything in Starter + High-Converting Landing Pages',
        'Dual-Channel Ads (Google Search + Meta Reels)',
        'Full No-Show Reduction & Recall Automation',
        'Doctor-Led Content Scripts (8 Reels/month)',
        'Bi-Weekly Reception & Conversion Coaching',
      ],
      ar: [
        'كل ما في باقة الانطلاق + صفحات هبوط عالية التحويل',
        'إعلانات مزدوجة (بحث جوجل + ريلز ميتا)',
        'أتمتة كاملة لتقليل الغياب واسترجاع المرضى',
        'سكربتات محتوى للأطباء (8 ريلز شهرياً)',
        'تدريب نصف شهري للاستقبال على التحويل',
      ],
    },
    note: {
      en: 'Includes custom Patient Flow setup. Ad spend billed separately.',
      ar: 'تشمل إعداد نظام تدفق المرضى. ميزانية الإعلانات منفصلة.',
    },
  },
  {
    id: 'scale',
    name: { en: 'Full Clinic Scale', ar: 'باقة التوسع الشامل' },
    subtitle: {
      en: 'For dental groups & flagship centers needing end-to-end growth & branding.',
      ar: 'للمجموعات الطبية والمراكز الكبرى الباحثة عن نمو وهوية متكاملة.',
    },
    price: { en: 'Custom', ar: 'مخصص' },
    period: { en: 'tailored scope', ar: 'حسب حجم العيادة' },
    features: {
      en: [
        'Full Bilingual Website & Multi-Branch Booking',
        'Omnichannel Paid Acquisition & Dental Tourism Funnels',
        'Complete Brand Identity & Studio Content Direction',
        'Dedicated Growth Strategist & Weekly Executive Reviews',
      ],
      ar: [
        'موقع ثنائي اللغة متكامل وحجز متعدد الفروع',
        'استحواذ إعلاني شامل ومسارات السياحة العلاجية',
        'هوية بصرية كاملة وإدارة إنتاج المحتوى',
        'استراتيجي نمو مخصص ومراجعات أسبوعية',
      ],
    },
    note: {
      en: 'Book a free clinic audit to receive a custom proposal.',
      ar: 'احجز تدقيقاً مجانياً للعيادة للحصول على عرض مخصص.',
    },
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    tag: { en: 'Patient Flow', ar: 'تدفق المرضى' },
    readTime: { en: '5 min read', ar: '5 دقائق قراءة' },
    title: {
      en: 'Why Dental Ads Fail Without a Reception & Objection System',
      ar: 'لماذا تفشل إعلانات الأسنان بدون نظام استقبال ومعالجة الاعتراضات؟',
    },
    summary: {
      en: 'Most clinics don’t have a traffic problem—they have a conversion leak between the first WhatsApp message and the dental chair.',
      ar: 'معظم العيادات لا تعاني من نقص الزوار، بل من تسرب بين أول رسالة واتساب وكرسي العلاج.',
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
    tag: { en: 'Local SEO', ar: 'السيو المحلي' },
    readTime: { en: '4 min read', ar: '4 دقائق قراءة' },
    title: {
      en: 'Google Maps Dominance: Turning Local Searches Into Daily Calls',
      ar: 'السيطرة على خرائط جوجل: تحويل البحث المحلي إلى مكالمات يومية',
    },
    summary: {
      en: 'How to structure your Google Business Profile, treatment categories, and review velocity to outrank larger chains.',
      ar: 'كيف ترتب ملفك التجاري وفئات العلاجات وسرعة التقييمات لتتفوق على المراكز الكبرى.',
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
    tag: { en: 'Recall & Retention', ar: 'استرجاع المرضى' },
    readTime: { en: '6 min read', ar: '6 دقائق قراءة' },
    title: {
      en: 'The Hidden Goldmine: Reactivating Past Patients for Hygiene & Checkups',
      ar: 'الكنز المخفي: إعادة تنشيط المرضى السابقين للتنظيف والفحص الدوري',
    },
    summary: {
      en: 'Acquiring a new patient costs 5x more than reactivating an existing one who already trusts your doctors.',
      ar: 'استقطاب مريض جديد يكلف 5 أضعاف إعادة تنشيط مريض حالي يثق بأطبائك بالفعل.',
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
      en: 'How much ad budget do we need to see consistent patient bookings?',
      ar: 'ما هي الميزانية الإعلانية المطلوبة لرؤية حجوزات منتظمة؟',
    },
    answer: {
      en: 'Most single-location clinics start seeing steady, qualified inquiries with $1,000–$2,500/month in direct ad spend, depending on city competition and target treatments (e.g., implants vs. general dentistry).',
      ar: 'تبدأ معظم العيادات برؤية استفسارات مؤهلة ومستقرة بميزانية إعلانية بين 1,000 و2,500 دولار شهرياً، حسب تنافسية المدينة ونوع العلاجات المستهدفة.',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'How quickly will we see results after starting?',
      ar: 'كم من الوقت نحتاج لرؤية النتائج بعد البدء؟',
    },
    answer: {
      en: 'WhatsApp scripts, no-show reminders, and Google Search ads typically generate measurable booking improvements within the first 2–4 weeks. Local SEO and organic content compound over 60–90 days.',
      ar: 'سكربتات الواتساب وتذكيرات المواعيد وإعلانات البحث تحقق تحسناً ملموساً خلال 2 إلى 4 أسابيع، بينما يتضاعف أثر السيو المحلي والمحتوى خلال 60 إلى 90 يوماً.',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Are your ads and content compliant with medical & healthcare regulations?',
      ar: 'هل الإعلانات والمحتوى متوافقان مع الأنظمة واللوائح الطبية؟',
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
