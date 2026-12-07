/* ============================================================
   Itqan Pro — app logic (vanilla JS, no build step)
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_STATE = 'itqan_pro_state_v2';
  var STORAGE_LANG = 'itqan_pro_lang';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------- i18n ---------------- */
  var I18N = {
    ar: {
      metaTitle: 'إتقان للمحترفين — خدمات معتمدة وتأهيل ينتهي بالتشغيل',
      metaDesc: 'إتقان للمحترفين: منصة تجمع فنيين ومبرمجين ومحاسبين معتمدين بعد فحص هوية واختبار مهارة، مع مسارات تدريب عملية تنتهي بالتشغيل.',
      skipToContent: 'تخطَّ إلى المحتوى',
      brandName: 'إتقان للمحترفين',
      brandTag: 'خدمات معتمدة • تأهيل وتشغيل',
      navServices: 'الخدمات', navHow: 'كيف نعمل', navTraining: 'التدريب والتأهيل',
      navJoin: 'انضم كمحترف', navDashboard: 'لوحة المتابعة', navFaq: 'الأسئلة الشائعة',
      ctaOrder: 'اطلب خدمة', ctaJoin: 'انضم كمحترف',
      heroBadge: 'منصة خدمات معتمدة وتأهيل مهني',
      heroTitle1: 'خدمتك السريعة والمضمونة',
      heroTitle2: 'وفرصتك الحقيقية للنمو',
      heroDesc: 'نجمع أمهر الفنيين والمبرمجين والمحاسبين المعتمدين تحت مظلة واحدة، ونفتح للمبتدئين مسار تدريب عملي مع مراكز شريكة ينتهي بالتشغيل.',
      btnHeroClient: 'اطلب خدمة الآن', btnHeroPro: 'انضم كمحترف معتمد',
      statResponse: 'متوسط الاستجابة', statResponseVal: '15 دقيقة',
      statVerified: 'فحص واختبار', statVerifiedVal: '100%',
      statRating: 'تقييم العملاء', statRatingVal: '4.9 / 5',
      statTracks: 'مسارات شريكة', statTracksVal: '+4',
      heroPhoto1: 'صيانة وتقنية', heroPhoto1b: 'فنيون مفحوصون',
      heroPhoto2: 'برمجة', heroPhoto2b: 'تطوير ويب',
      heroPhoto3: 'محاسبة', heroPhoto3b: 'تقارير مالية',
      heroRatingNote: 'من تقييمات العملاء',
      heroRatingText: 'كل محترف يخضع لاختبار مهارة عملي وتحقق هوية قبل أول طلب.',
      kickerServices: 'قطاعات الخدمة',
      secServicesTitle: 'ثلاثة قطاعات، معيار واحد للجودة',
      secServicesSub: 'اختر القطاع، وحدد الخدمة، ويتم ترشيح أفضل كفاءة معتمدة ومفحوصة خلال دقائق.',
      catMaintTitle: 'الصيانة المنزلية والحرفية',
      catMaintDesc: 'كهرباء، سباكة، تكييف وميكانيكا، صيانة سريعة بأعلى معايير الأمان داخل المنزل.',
      catMaintTag1: 'كهرباء', catMaintTag2: 'سباكة', catMaintTag3: 'تكييف وتبريد',
      catTechTitle: 'البرمجة والتقنية',
      catTechDesc: 'تطوير مواقع وتطبيقات وقواعد بيانات ودعم فني، بواسطة مبرمجين مجتازين لاختبار عملي.',
      catTechTag1: 'تطوير ويب', catTechTag2: 'دعم فني', catTechTag3: 'أنظمة سحابية',
      catBizTitle: 'المحاسبة والأعمال',
      catBizDesc: 'إمساك دفاتر، تقارير مالية، ومراجعة حسابات منظمة للشركات الناشئة والمتاجر.',
      catBizTag1: 'محاسبة شركات', catBizTag2: 'تقارير مالية', catBizTag3: 'استشارات',
      btnOrderCat: 'اطلب من هذا القسم',
      kickerHow: 'كيف نعمل',
      secFlowTitle: 'ثلاث خطوات من الطلب إلى التسليم',
      secFlowSub: 'لا وسطاء ولا مفاوضات على السعر: طلب واضح، محترف محدد، ومتابعة مرئية لكل مرحلة.',
      flow1Title: 'اطلب في دقيقة', flow1: 'حدد القطاع والخدمة والموعد، وأدخل بياناتك الأساسية فقط.',
      flow2Title: 'نرشّح لك المحترف', flow2: 'يتم ترشيح متخصص مفحوص الهوية ومجتاز لاختبار المهارة في نفس القطاع.',
      flow3Title: 'تنفيذ وتقييم', flow3: 'تتابع مراحل التنفيذ في لوحة المتابعة، وتُقيّم الخدمة بعد الانتهاء.',
      kickerWhy: 'لماذا إتقان',
      secWhyTitle: 'الثقة ليست وعدًا، بل إجراء',
      secWhySub: 'كل ما نقدمه مبني على ثلاث ركائز: فحص قبل التشغيل، سعر واضح قبل البدء، وتقييم بعد الانتهاء.',
      btnJoinCta: 'قدّم للانضمام كمحترف',
      pillar1Title: 'سرعة استجابة', pillar1Desc: 'توجيه فوري لأقرب متخصص معتمد مع متابعة حية لكل مرحلة من مراحل التنفيذ.',
      pillar2Title: 'فحص المصداقية والمهارة', pillar2Desc: 'اختبار مهارة عملي وتحقق كامل من الهوية قبل السماح لأي شخص بالعمل باسم الشركة.',
      pillar3Title: 'ضمان وجودة مقاسة', pillar3Desc: 'تسعير واضح مسبقًا ونظام تقييم شفاف يرفع مستوى الاحترافية باستمرار.',
      pillar4Title: 'تدريب ينتهي بعمل', pillar4Desc: 'شراكات مع ورش ومراكز تدريب معتمدة لتأهيل المبتدئين وإلحاقهم مباشرة بفريقنا.',
      kickerTraining: 'التدريب والتأهيل',
      trainTitle: 'تعلّم مهارة، واخرج بعمل',
      trainSub: 'تدريب عملي في ورش ومراكز شريكة، ثم تقييم من إتقان، ثم انضمام مباشر لفريق التشغيل.',
      btnBookSeat: 'احجز مقعدك التدريبي', btnStartTraining: 'ابدأ المسار',
      trackElecLevel: 'للمبتدئين', trackElecTitle: 'تأسيس وصيانة الكهرباء',
      trackElecDuration: '6 أسابيع (80% عملي)', trackElecPartner: 'مركز تدريب فني معتمد', trackElecOutcome: 'اعتماد إتقان ثم فريق الصيانة',
      trackMechLevel: 'الأكثر طلبًا', trackMechTitle: 'صيانة التكييف والتبريد',
      trackMechDuration: '8 أسابيع (ورش ميدانية)', trackMechPartner: 'ورش هندسية شريكة', trackMechOutcome: 'شهادة كفاءة وتشغيل بالطلبات',
      trackWebLevel: 'عن بُعد', trackWebTitle: 'تطوير تطبيقات الويب',
      trackWebDuration: '10 أسابيع (مشاريع حقيقية)', trackWebPartner: 'حاضنة برمجية شريكة', trackWebOutcome: 'اختبار كود ومشاريع عملاء',
      trackAccLevel: 'لخريجي التجارة', trackAccTitle: 'المحاسبة العملية',
      trackAccDuration: '6 أسابيع (تطبيق مباشر)', trackAccPartner: 'معهد علوم تجارية', trackAccOutcome: 'تقييم عملي وفرص محاسبة',
      durationLbl: 'المدة', partnerLbl: 'الجهة الشريكة', outcomeLbl: 'المخرج',
      trainPartnerBannerTitle: 'نموذج الشراكة (Train-to-Hire)',
      trainPartnerBannerDesc: 'التدريب العملي يحتاج ورشًا مجهزة، لذلك نتعاون مع مراكز معتمدة للتأهيل الميداني، ثم يخضع المتدرب لتقييم إتقان قبل الانضمام لفريق التشغيل.',
      kickerRequest: 'اطلب خدمة',
      reqTitle: 'اطلب خدمتك في ثوانٍ',
      reqSub: 'اختر التخصص وأدخل تفاصيل الطلب، وسيتم تعيين أقرب متخصص معتمد من فريق إتقان.',
      reqPoint1: 'سعر واضح قبل بدء التنفيذ، بدون مفاجآت بعد الانتهاء.',
      reqPoint2: 'كود متابعة لكل طلب لمتابعة المراحل في لوحة المتابعة.',
      reqPoint3: 'تقييم الخدمة بعد الانتهاء يحافظ على مستوى الفريق.',
      lblCategory: 'اختر القطاع',
      catMaintShort: 'صيانة', catTechShort: 'برمجة', catBizShort: 'محاسبة',
      lblSubService: 'نوع الخدمة المطلوبة', lblUrgency: 'درجة الاستعجال',
      urgFast: 'عاجل (خلال ساعات)', urgScheduled: 'موعد محدد',
      lblClientName: 'اسم العميل', lblPhone: 'رقم الهاتف', lblCity: 'العنوان / المنطقة',
      lblDesc: 'وصف مختصر للمطلوب', btnSubmitReq: 'تأكيد وإرسال الطلب',
      demoNoteForm: 'نسخة تجريبية: يتم حفظ الطلب على جهازك فقط، بدون إرسال لأي جهة خارجية.',
      reqSuccessTitle: 'تم استلام طلبك',
      reqSuccessSub: 'احتفظ بكود المتابعة لعرض حالة الطلب في لوحة المتابعة.',
      reqTrackCode: 'كود المتابعة', reqAssignedPro: 'المتخصص المرشح',
      btnGoDashboard: 'متابعة الطلب في اللوحة', btnNewReq: 'تقديم طلب آخر',
      kickerJoin: 'انضم كمحترف',
      joinTitle: 'انضم لفريق محترفي إتقان',
      joinSub: 'تدفق مستمر للطلبات وحماية لحقك المهني، بعد اجتياز اختبار الكفاءة والمصداقية.',
      step1: 'البيانات والخبرة', step1Text: 'اسمك، تخصصك، وسنوات خبرتك مع نبذة عن أعمالك.',
      step2: 'اختبار المهارة والمصداقية', step2Text: 'ثلاثة مواقف عملية تقيس جاهزيتك للعمل باسم الشركة.',
      step3: 'الاعتماد والتشغيل', step3Text: 'مراجعة الطلب واعتمادك ثم إسناد الطلبات المناسبة.',
      lblFullName: 'الاسم الكامل', lblSpecialty: 'التخصص المهني', lblExp: 'سنوات الخبرة',
      lblPortfolio: 'نبذة عن أعمالك أو شهاداتك',
      quizTitle: 'اختبار الكفاءة والمصداقية', quizDesc: 'اختر الإجراء المهني الصحيح في كل موقف.',
      btnSubmitPro: 'إرسال الطلب وحساب النتيجة',
      proResultTitle: 'تم تسجيل طلبك', proScoreLbl: 'نتيجة الاختبار',
      btnApplyAgain: 'تقديم طلب آخر',
      verdictPass: 'نتيجة جيدة: طلبك مؤهل للمرحلة التالية (مقابلة عملية وتوثيق).',
      verdictReview: 'طلبك مسجل للمراجعة، ونرشح لك جلسة تدريب تنشيطية قبل المقابلة.',
      kickerDashboard: 'لوحة المتابعة',
      dashTitle: 'تابع الطلبات والكوادر',
      dashSub: 'عرض العميل لمتابعة مراحل التنفيذ، وعرض الإدارة لمتابعة الطلبات والمتقدمين والمتدربين.',
      modeClient: 'عرض العميل', modeAdmin: 'إدارة الشركة', demoBadge: 'بيانات تجريبية للعرض',
      kpiRequests: 'إجمالي الطلبات', kpiAvgResp: 'سرعة الاستجابة', kpiPros: 'محترفين معتمدين', kpiTrainees: 'متدربين بالتأهيل',
      tabRequests: 'الطلبات', tabPros: 'المتقدمون', tabTrainees: 'المتدربون',
      statusReceived: 'تم الاستلام', statusAssigned: 'تم التعيين', statusInProgress: 'قيد التنفيذ', statusCompleted: 'مكتمل',
      btnAdvance: 'المرحلة التالية', btnRate: 'قيّم الخدمة', rated: 'تم التقييم',
      btnApprove: 'اعتماد', approved: 'معتمد',
      thId: 'الكود', thClient: 'العميل', thService: 'الخدمة', thPro: 'المحترف', thStatus: 'الحالة', thAction: 'إجراء',
      thName: 'الاسم', thSpecialty: 'التخصص', thExp: 'الخبرة', thScore: 'النتيجة', thTrack: 'المسار', thCity: 'المدينة', thPhone: 'الهاتف',
      emptyRequests: 'لا توجد طلبات بعد — أرسل طلبًا من نموذج «اطلب خدمة».',
      kickerFaq: 'أسئلة متكررة', faqTitle: 'قبل أن تطلب',
      faq1Q: 'كيف يتم التأكد من كفاءة المحترف؟',
      faq1A: 'كل متقدم يمر بثلاث مراحل: تحقق من الهوية، اختبار مهارة عملي في تخصصه، ثم مراجعة أعماله السابقة. لا يتم إسناد أي طلب قبل اجتياز المراحل الثلاث.',
      faq2Q: 'كيف أتابع حالة طلبي؟',
      faq2A: 'كل طلب يحصل على كود متابعة، وتظهر مراحله في لوحة المتابعة: تم الاستلام، تم التعيين، قيد التنفيذ، ثم مكتمل.',
      faq3Q: 'هل التدريب مناسب لمن يبدأ من الصفر؟',
      faq3A: 'نعم، المسارات مصممة للمبتدئين وتبدأ من الأساسيات، مع نسبة كبيرة من التدريب العملي في ورش مجهزة.',
      faq4Q: 'هل يمكن العمل عن بُعد؟',
      faq4A: 'مسارات البرمجة والمحاسبة تتيح العمل عن بُعد، بينما تحتاج مسارات الصيانة والتكييف إلى تنفيذ ميداني.',
      faq5Q: 'كيف يتم تحديد السعر؟',
      faq5A: 'يتم الاتفاق على السعر وتفاصيل العمل قبل بدء التنفيذ، وأي عمل إضافي يحتاج موافقة العميل أولًا.',
      ctaTitle: 'جاهز تبدأ؟',
      ctaText: 'اطلب خدمة الآن، أو قدّم طلب انضمام لفريق المحترفين وابدأ أول اختبار كفاءة.',
      footerSub: 'منظومة خدمات وتأهيل مهني: محترفون مفحوصون، سعر واضح، ومتابعة مرئية لكل طلب.',
      footerLinks: 'روابط', footerContact: 'تواصل',
      footerContactText: 'للاستفسارات وطلبات الشراكة، أرسل طلبًا من النموذج وسيتم التواصل معك.',
      footerDemo: 'نسخة عرض تجريبية — البيانات محفوظة محليًا على هذا الجهاز.',
      rateModalTitle: 'تقييم جودة الخدمة', btnCancel: 'إلغاء', btnSubmitRating: 'إرسال التقييم',
      toastRequest: 'تم تسجيل الطلب وحفظه على هذا الجهاز.',
      toastJoin: 'تم تسجيل طلب الانضمام.',
      toastRated: 'تم تسجيل تقييمك.',
      toastApproved: 'تم اعتماد المحترف.',
      toastAdvanced: 'تم تحديث مرحلة الطلب.',
      errRequired: 'أكمل الحقول المطلوبة أولًا.',
      errPhone: 'رقم الهاتف غير صحيح — اكتب 11 رقمًا يبدأ بـ 01.',
      errQuiz: 'أجب على أسئلة الاختبار الثلاثة.',
      phName: 'الاسم الكامل', phPhone: '01xxxxxxxxx', phCity: 'المدينة أو الحي',
      phDesc: 'اكتب وصفًا قصيرًا للمشكلة أو المطلوب…', phComment: 'ملاحظاتك…'
    },
    en: {
      metaTitle: 'Itqan Pro — vetted services and train-to-hire programs',
      metaDesc: 'Itqan Pro connects clients with vetted technicians, developers and accountants, and runs practical training tracks that lead to paid work.',
      skipToContent: 'Skip to content',
      brandName: 'Itqan Pro',
      brandTag: 'Vetted services • Train to hire',
      navServices: 'Services', navHow: 'How it works', navTraining: 'Training',
      navJoin: 'Join as a pro', navDashboard: 'Dashboard', navFaq: 'FAQ',
      ctaOrder: 'Request a service', ctaJoin: 'Join as a pro',
      heroBadge: 'Vetted service and training platform',
      heroTitle1: 'Fast, guaranteed service',
      heroTitle2: 'and a real path to grow',
      heroDesc: 'We bring vetted technicians, developers and accountants under one roof, and open practical training tracks with partner centres that end in paid work.',
      btnHeroClient: 'Request a service', btnHeroPro: 'Join as a vetted pro',
      statResponse: 'Avg. response', statResponseVal: '15 min',
      statVerified: 'Vetted & tested', statVerifiedVal: '100%',
      statRating: 'Client rating', statRatingVal: '4.9 / 5',
      statTracks: 'Partner tracks', statTracksVal: '4+',
      heroPhoto1: 'Maintenance', heroPhoto1b: 'Vetted technicians',
      heroPhoto2: 'Development', heroPhoto2b: 'Web builds',
      heroPhoto3: 'Accounting', heroPhoto3b: 'Financial reports',
      heroRatingNote: 'from client ratings',
      heroRatingText: 'Every pro passes a practical skill test and an ID check before the first job.',
      kickerServices: 'Service verticals',
      secServicesTitle: 'Three verticals, one quality bar',
      secServicesSub: 'Pick a vertical, choose the service, and get matched with the best vetted specialist within minutes.',
      catMaintTitle: 'Home and technical care',
      catMaintDesc: 'Electrical, plumbing, HVAC and appliance repair with strict safety standards.',
      catMaintTag1: 'Electrical', catMaintTag2: 'Plumbing', catMaintTag3: 'HVAC',
      catTechTitle: 'Software and IT',
      catTechDesc: 'Websites, apps, databases and IT support delivered by skill-tested developers.',
      catTechTag1: 'Web dev', catTechTag2: 'IT support', catTechTag3: 'Cloud',
      catBizTitle: 'Accounting and business',
      catBizDesc: 'Bookkeeping, financial reporting and clean audits for startups and stores.',
      catBizTag1: 'Bookkeeping', catBizTag2: 'Reporting', catBizTag3: 'Advisory',
      btnOrderCat: 'Request in this vertical',
      kickerHow: 'How it works',
      secFlowTitle: 'Three steps from request to delivery',
      secFlowSub: 'No middlemen, no price haggling: a clear request, a named specialist, and visible progress at every stage.',
      flow1Title: 'Request in a minute', flow1: 'Pick the vertical, the service and the timing, and enter only the basics.',
      flow2Title: 'We match the pro', flow2: 'A specialist with a verified ID and a passed skill test in the same vertical is assigned.',
      flow3Title: 'Deliver and rate', flow3: 'Track each stage in the dashboard and rate the service when it is done.',
      kickerWhy: 'Why Itqan',
      secWhyTitle: 'Trust is a process, not a promise',
      secWhySub: 'Everything we do rests on three things: a check before dispatch, a clear price before work starts, and a rating after it ends.',
      btnJoinCta: 'Apply to join as a pro',
      pillar1Title: 'Fast response', pillar1Desc: 'Instant dispatch to the nearest vetted specialist with live stage tracking.',
      pillar2Title: 'Skill and credibility checks', pillar2Desc: 'A practical skill test and a full ID check before anyone works under our name.',
      pillar3Title: 'Measured quality', pillar3Desc: 'Transparent pricing up front and a rating system that keeps quality rising.',
      pillar4Title: 'Training that hires', pillar4Desc: 'Partnerships with accredited workshops that train beginners and hire them straight into the team.',
      kickerTraining: 'Training',
      trainTitle: 'Learn a skill, leave with a job',
      trainSub: 'Hands-on training in partner workshops, an Itqan evaluation, then direct placement in the delivery team.',
      btnBookSeat: 'Reserve a training seat', btnStartTraining: 'Start the track',
      trackElecLevel: 'Beginners', trackElecTitle: 'Electrical installation and repair',
      trackElecDuration: '6 weeks (80% hands-on)', trackElecPartner: 'Accredited technical centre', trackElecOutcome: 'Itqan certification, then the maintenance team',
      trackMechLevel: 'High demand', trackMechTitle: 'HVAC and refrigeration',
      trackMechDuration: '8 weeks (field workshops)', trackMechPartner: 'Partner engineering workshops', trackMechOutcome: 'Competency certificate and dispatched jobs',
      trackWebLevel: 'Remote', trackWebTitle: 'Web application development',
      trackWebDuration: '10 weeks (real projects)', trackWebPartner: 'Partner coding hub', trackWebOutcome: 'Code assessment and client projects',
      trackAccLevel: 'Commerce grads', trackAccTitle: 'Practical accounting',
      trackAccDuration: '6 weeks (live practice)', trackAccPartner: 'Commercial sciences institute', trackAccOutcome: 'Practical evaluation and accounting roles',
      durationLbl: 'Duration', partnerLbl: 'Partner', outcomeLbl: 'Outcome',
      trainPartnerBannerTitle: 'The partner model (Train-to-Hire)',
      trainPartnerBannerDesc: 'Hands-on training needs equipped workshops, so we work with accredited centres for field practice, then trainees pass an Itqan evaluation before joining the delivery team.',
      kickerRequest: 'Request a service',
      reqTitle: 'Request a service in seconds',
      reqSub: 'Choose the vertical and describe the job, and the nearest vetted Itqan specialist is assigned.',
      reqPoint1: 'A clear price before work starts, no surprises at the end.',
      reqPoint2: 'A tracking code on every request so you can follow the stages.',
      reqPoint3: 'A rating after delivery keeps the team sharp.',
      lblCategory: 'Choose the vertical',
      catMaintShort: 'Maintenance', catTechShort: 'Software', catBizShort: 'Accounting',
      lblSubService: 'Service type', lblUrgency: 'Urgency',
      urgFast: 'Urgent (within hours)', urgScheduled: 'Scheduled slot',
      lblClientName: 'Client name', lblPhone: 'Phone number', lblCity: 'Address / area',
      lblDesc: 'Short description', btnSubmitReq: 'Confirm and send request',
      demoNoteForm: 'Demo build: the request is stored on your device only and is not sent anywhere.',
      reqSuccessTitle: 'Request received',
      reqSuccessSub: 'Keep the tracking code to follow the request in the dashboard.',
      reqTrackCode: 'Tracking code', reqAssignedPro: 'Assigned specialist',
      btnGoDashboard: 'Track it in the dashboard', btnNewReq: 'Send another request',
      kickerJoin: 'Join as a pro',
      joinTitle: 'Join the Itqan roster',
      joinSub: 'A steady flow of jobs and protection for your professional rights, once you pass the skill and credibility check.',
      step1: 'Profile and experience', step1Text: 'Your name, specialty and years of experience, plus a short summary of your work.',
      step2: 'Skill and credibility quiz', step2Text: 'Three practical situations that measure your readiness to work under the brand.',
      step3: 'Approval and dispatch', step3Text: 'We review the application, approve you, then assign matching jobs.',
      lblFullName: 'Full name', lblSpecialty: 'Specialty', lblExp: 'Years of experience',
      lblPortfolio: 'Summary of your work or certificates',
      quizTitle: 'Skill and credibility check', quizDesc: 'Pick the right professional action in each situation.',
      btnSubmitPro: 'Send application and score it',
      proResultTitle: 'Application recorded', proScoreLbl: 'Quiz score',
      btnApplyAgain: 'Apply again',
      verdictPass: 'Good score: your application moves to the next stage (practical interview and documents).',
      verdictReview: 'Your application is recorded for review, and we suggest a refresher session before the interview.',
      kickerDashboard: 'Dashboard',
      dashTitle: 'Track requests and talent',
      dashSub: 'Client view follows the delivery stages; company view tracks requests, applicants and trainees.',
      modeClient: 'Client view', modeAdmin: 'Company admin', demoBadge: 'Sample data for the demo',
      kpiRequests: 'Total requests', kpiAvgResp: 'Avg. response', kpiPros: 'Vetted pros', kpiTrainees: 'Trainees',
      tabRequests: 'Requests', tabPros: 'Applicants', tabTrainees: 'Trainees',
      statusReceived: 'Received', statusAssigned: 'Assigned', statusInProgress: 'In progress', statusCompleted: 'Completed',
      btnAdvance: 'Next stage', btnRate: 'Rate service', rated: 'Rated',
      btnApprove: 'Approve', approved: 'Approved',
      thId: 'Code', thClient: 'Client', thService: 'Service', thPro: 'Specialist', thStatus: 'Status', thAction: 'Action',
      thName: 'Name', thSpecialty: 'Specialty', thExp: 'Experience', thScore: 'Score', thTrack: 'Track', thCity: 'City', thPhone: 'Phone',
      emptyRequests: 'No requests yet — send one from the “Request a service” form.',
      kickerFaq: 'FAQ', faqTitle: 'Before you request',
      faq1Q: 'How do you verify a pro’s skill?',
      faq1A: 'Every applicant goes through three steps: ID verification, a practical skill test in their field, then a review of previous work. No job is assigned before all three.',
      faq2Q: 'How do I follow my request?',
      faq2A: 'Every request gets a tracking code and shows its stage in the dashboard: received, assigned, in progress, completed.',
      faq3Q: 'Is the training suitable for complete beginners?',
      faq3A: 'Yes. The tracks start from the basics and are built for beginners, with a large share of hands-on practice in equipped workshops.',
      faq4Q: 'Can I work remotely?',
      faq4A: 'The software and accounting tracks allow remote work; maintenance and HVAC tracks need on-site delivery.',
      faq5Q: 'How is the price set?',
      faq5A: 'The price and scope are agreed before work starts, and any extra work needs the client’s approval first.',
      ctaTitle: 'Ready to start?',
      ctaText: 'Request a service now, or apply to join the pro roster and take the skill check.',
      footerSub: 'A services and vocational training system: vetted pros, clear pricing, visible progress on every request.',
      footerLinks: 'Links', footerContact: 'Contact',
      footerContactText: 'For enquiries and partnerships, send a request through the form and we will get back to you.',
      footerDemo: 'Demo build — data is stored locally on this device.',
      rateModalTitle: 'Rate the service', btnCancel: 'Cancel', btnSubmitRating: 'Submit rating',
      toastRequest: 'Request recorded and saved on this device.',
      toastJoin: 'Application recorded.',
      toastRated: 'Your rating was saved.',
      toastApproved: 'Pro approved.',
      toastAdvanced: 'Request stage updated.',
      errRequired: 'Please complete the required fields.',
      errPhone: 'That phone number looks wrong — 11 digits starting with 01.',
      errQuiz: 'Answer all three quiz questions.',
      phName: 'Full name', phPhone: '01xxxxxxxxx', phCity: 'City or district',
      phDesc: 'Describe the issue or the job briefly…', phComment: 'Your notes…'
    }
  };


  var EXTRA_I18N = {
    ar: {
      trainModalTitle: 'تسجيل مقعد تدريبي', lblTrack: 'المسار التدريبي', lblSchedule: 'الموعد المفضل',
      lblCurrentLevel: 'المستوى الحالي', lvlBeginner: 'مبتدئ من الصفر', lvlBasic: 'لدي خلفية بسيطة',
      schedMorning: 'صباحًا (9 ص - 1 م)', schedEvening: 'مساءً (5 م - 9 م)',
      schedWeekend: 'الجمعة والسبت', schedFlex: 'مرن / حسب المتاح',
      btnConfirmSeat: 'تأكيد الحجز', btnClose: 'إغلاق',
      trainSuccessTitle: 'تم تسجيل مقعدك',
      trainSuccessSub: 'حالتك الآن: قيد التأهيل بالمركز الشريك. ستجد بياناتك في لوحة المتابعة.',
      btnViewTrainees: 'عرض المتدربين في اللوحة',
      traineeQualifying: 'قيد التأهيل بالمركز الشريك', traineeTraining: 'في التدريب العملي', traineeCertified: 'مُعتمد',
      thLevel: 'المستوى', thSchedule: 'الموعد',
      lblMapPick: 'حدد موقع الخدمة على الخريطة', btnMyLocation: 'تحديد موقعي الحالي', btnClearPin: 'إزالة الدبوس',
      mapHint: 'اضغط على الخريطة أو اسحب الدبوس لتحديد الموقع، وسيتم تحديث العنوان تلقائيًا.',
      mapNone: 'لم يتم تحديد موقع', mapLocating: 'جارٍ تحديد الموقع…',
      mapAddressSet: 'تم تحديث العنوان من الخريطة', mapCoordsOnly: 'تعذر جلب العنوان، تم حفظ الإحداثيات',
      mapGeoDenied: 'تم رفض إذن الموقع. اضغط على الخريطة لتحديد موقعك يدويًا.',
      mapGeoFailed: 'تعذر تحديد موقعك. اضغط على الخريطة لتحديد الموقع.',
      mapUnsupported: 'جهازك لا يدعم تحديد الموقع.', mapOpen: 'افتح في خرائط OpenStreetMap', mapLocation: 'الموقع',
      toastTraining: 'تم تسجيل مقعدك التدريبي'
    },
    en: {
      trainModalTitle: 'Training seat registration', lblTrack: 'Training track', lblSchedule: 'Preferred schedule',
      lblCurrentLevel: 'Current level', lvlBeginner: 'Starting from scratch', lvlBasic: 'I have some basics',
      schedMorning: 'Morning (9 AM - 1 PM)', schedEvening: 'Evening (5 PM - 9 PM)',
      schedWeekend: 'Friday and Saturday', schedFlex: 'Flexible / whenever available',
      btnConfirmSeat: 'Confirm seat', btnClose: 'Close',
      trainSuccessTitle: 'Your seat is registered',
      trainSuccessSub: 'Your status is now: in qualification at the partner centre. Your record is in the dashboard.',
      btnViewTrainees: 'View trainees in the dashboard',
      traineeQualifying: 'In qualification at the partner centre', traineeTraining: 'In hands-on training', traineeCertified: 'Certified',
      thLevel: 'Level', thSchedule: 'Schedule',
      lblMapPick: 'Pin the service location on the map', btnMyLocation: 'Use my current location', btnClearPin: 'Clear pin',
      mapHint: 'Tap the map or drag the pin to set the location. The address updates automatically.',
      mapNone: 'No location selected', mapLocating: 'Locating…',
      mapAddressSet: 'Address updated from the map', mapCoordsOnly: 'Address lookup failed, coordinates saved',
      mapGeoDenied: 'Location permission denied. Tap the map to set it manually.',
      mapGeoFailed: 'Could not get your location. Tap the map to set the location.',
      mapUnsupported: 'This device does not support location.', mapOpen: 'Open in OpenStreetMap', mapLocation: 'Location',
      toastTraining: 'Your training seat is registered'
    }
  };
  Object.keys(EXTRA_I18N).forEach(function (l) {
    Object.keys(EXTRA_I18N[l]).forEach(function (k) { I18N[l][k] = EXTRA_I18N[l][k]; });
  });


  var CHAT_I18N = {
    ar: {
      themeToDark: 'تفعيل الوضع الليلي', themeToLight: 'تفعيل الوضع النهاري',
      chatTitle: 'مساعد إتقان', chatSubtitle: 'ردود فورية • نسخة تجريبية',
      chatOpen: 'افتح مساعد إتقان', chatClose: 'إغلاق المساعد', chatSend: 'إرسال',
      chatPlaceholder: 'اكتب سؤالك…',
      chatGreeting: 'أهلًا بيك في إتقان. أقدر أساعدك في تشخيص عطل وترشيح الخدمة المناسبة، أو اختيار مسار تدريب ينتهي بالتشغيل، أو الرد على أي سؤال عن آلية العمل والأسعار.',
      chatReplyElec: 'ده تخصص الصيانة المنزلية. الخدمة المناسبة: «صيانة كهرباء طارئة». بنعيّن أقرب فني معتمد ومتوسط الرد 15 دقيقة. تحب أجهزلك الطلب؟',
      chatReplyPlumb: 'ده تخصص الصيانة المنزلية. الخدمة المناسبة: «إصلاح تسريب سباكة». السعر بيظهر واضح قبل بدء التنفيذ. تحب أجهزلك الطلب؟',
      chatReplyAc: 'ده تخصص الصيانة المنزلية. الخدمة المناسبة: «صيانة وشحن تكييف»، وبنرشح فني تكييف معتمد حسب منطقتك. تحب أجهزلك الطلب؟',
      chatReplyAppliance: 'ده تخصص الصيانة المنزلية. الخدمة المناسبة: «فحص وصيانة أجهزة منزلية». تحب أجهزلك الطلب؟',
      chatReplyWeb: 'ده تخصص البرمجة والتقنية. الخدمة المناسبة: «تطوير موقع إلكتروني». كل محترف بيعدّي اختبار مهارة قبل أي شغل، والمشروع بيتقسّم لمراحل واضحة. تحب أجهزلك الطلب؟',
      chatReplyAcc: 'ده تخصص المحاسبة والأعمال. الخدمة المناسبة: «إمساك دفاتر ومحاسبة شهرية». تحب أجهزلك الطلب؟',
      chatReplyPrice: 'السعر بيتحدد حسب نوع الخدمة ودرجة الاستعجال، وبيظهر ليك واضح قبل ما الشغل يبدأ — مفيش أي مبلغ مفاجئ بعد الانتهاء. قلتلي نوع المشكلة وأنا أرشحلك الخدمة المناسبة.',
      chatReplyHow: 'إتقان بيشتغل في 4 خطوات: 1) تختار التخصص وتوصف الطلب، 2) بنعيّن أقرب محترف معتمد، 3) بتتابع المراحل بكود الطلب من لوحة المتابعة، 4) بعد التسليم بتقيّم الخدمة.',
      chatReplyVetting: 'كل محترف بيعدّي 3 مراحل قبل ما يشتغل: التحقق من الهوية، اختبار مهارة عملي، ومراجعة أعمال سابقة. اللي مابيعدّيش الاختبار مابيدخلش الفريق.',
      chatReplyTrain: 'عندنا 4 مسارات تنتهي بالتشغيل: الكهرباء، التكييف والتبريد، تطوير الويب، والمحاسبة العملية. مستواك إيه دلوقتي؟',
      chatRecElec: 'أنسب مسار ليك: «تأسيس وصيانة الكهرباء» — 6 أسابيع أغلبها عملي، وبعد التقييم بتتأهل لفريق الصيانة. تحب أحجزلك مقعد؟',
      chatRecMech: 'أنسب مسار ليك: «صيانة التكييف والتبريد» — 8 أسابيع ورش ميدانية، والأكثر طلبًا في السوق. تحب أحجزلك مقعد؟',
      chatRecWeb: 'أنسب مسار ليك: «تطوير تطبيقات الويب» — 10 أسابيع بمشاريع حقيقية، وتقدر تبدأ من الصفر وانت شغال أونلاين. تحب أحجزلك مقعد؟',
      chatRecAcc: 'أنسب مسار ليك: «المحاسبة العملية» — 6 أسابيع تطبيق مباشر، مناسبة لخريجي التجارة. تحب أحجزلك مقعد؟',
      chatReplyUrgent: 'لو الحالة طارئة، اكتب الطلب واختار «عاجل (خلال ساعات)» — فريق التشغيل بيتحرك فورًا.',
      chatReplyThanks: 'تحت أمرك في أي وقت. لو حبيت تحجز خدمة أو مقعد تدريبي أنا معاك.',
      chatReplyFallback: 'مش متأكد إني فهمت قصدك بالظبط. اكتبلي نوع المشكلة (كهرباء، سباكة، تكييف، موقع/تطبيق، محاسبة) أو اختار من الاقتراحات تحت.',
      chatFillRequest: 'املأ طلب الخدمة', chatBookSeat: 'احجز مقعد تدريبي',
      chatPrefillDesc: 'محتاج مساعدة في: ',
      chatToastPrefill: 'جهزنا لك الطلب — كمّل بياناتك وأرسله',
      chipElec: 'عندي عطل كهرباء', chipPlumb: 'تسريب سباكة', chipAc: 'التكييف مش بيبرد',
      chipWeb: 'محتاج موقع إلكتروني', chipAcc: 'محتاج محاسبة', chipTrain: 'عايز أتدرب',
      chipPrice: 'الأسعار إزاي؟', chipVetting: 'إزاي بتفحصوا المحترفين؟',
      chipBeginner: 'مبتدئ من الصفر', chipBasic: 'عندي خلفية بسيطة'
    },
    en: {
      themeToDark: 'Switch to dark mode', themeToLight: 'Switch to light mode',
      chatTitle: 'Itqan assistant', chatSubtitle: 'Instant answers • demo build',
      chatOpen: 'Open the Itqan assistant', chatClose: 'Close the assistant', chatSend: 'Send',
      chatPlaceholder: 'Type your question…',
      chatGreeting: 'Welcome to Itqan. I can help you diagnose a problem and pick the right service, choose a train-to-hire track, or answer questions about how we work and what it costs.',
      chatReplyElec: 'That is a home maintenance job. Best fit: "Emergency electrical repair". We assign the nearest vetted technician and the average response is 15 minutes. Shall I set the request up for you?',
      chatReplyPlumb: 'That is a home maintenance job. Best fit: "Plumbing leak fix". The price is shown clearly before work starts. Shall I set the request up?',
      chatReplyAc: 'That is a home maintenance job. Best fit: "AC maintenance and refill", matched with a vetted AC technician in your area. Shall I set the request up?',
      chatReplyAppliance: 'That is a home maintenance job. Best fit: "Home appliance repair". Shall I set the request up?',
      chatReplyWeb: 'That is a software and IT job. Best fit: "Website development". Every pro passes a practical skill test first, and the work is split into clear stages. Shall I set the request up?',
      chatReplyAcc: 'That is an accounting and business job. Best fit: "Monthly bookkeeping". Shall I set the request up?',
      chatReplyPrice: 'The price depends on the service and the urgency, and you see it clearly before work starts — no surprise charge at the end. Tell me the problem and I will suggest the right service.',
      chatReplyHow: 'Itqan runs in four steps: 1) pick a vertical and describe the job, 2) we assign the nearest vetted pro, 3) you follow every stage with your request code in the dashboard, 4) you rate the service after delivery.',
      chatReplyVetting: 'Every pro clears three checks before any job: ID verification, a practical skill test, and a review of past work. Failing the test means no place on the team.',
      chatReplyTrain: 'We run four train-to-hire tracks: electrical, AC and refrigeration, web development, and practical accounting. What is your current level?',
      chatRecElec: 'Best fit for you: "Electrical installation and repair" — 6 weeks, mostly hands-on, and you qualify for the maintenance team after the assessment. Shall I book a seat?',
      chatRecMech: 'Best fit for you: "AC and refrigeration maintenance" — 8 weeks of field workshops, and the most in-demand track. Shall I book a seat?',
      chatRecWeb: 'Best fit for you: "Web application development" — 10 weeks of real projects, you can start from scratch and work online. Shall I book a seat?',
      chatRecAcc: 'Best fit for you: "Practical accounting" — 6 weeks of applied work, built for business graduates. Shall I book a seat?',
      chatReplyUrgent: 'If it is an emergency, submit the request and pick "Urgent (within hours)" — operations move on it right away.',
      chatReplyThanks: 'Any time. If you want to book a service or a training seat, I am here.',
      chatReplyFallback: 'I did not quite catch that. Tell me the kind of problem (electrical, plumbing, AC, website/app, accounting) or pick one of the suggestions below.',
      chatFillRequest: 'Fill the service request', chatBookSeat: 'Book a training seat',
      chatPrefillDesc: 'I need help with: ',
      chatToastPrefill: 'Request prepared — complete your details and send it',
      chipElec: 'Electrical fault', chipPlumb: 'Plumbing leak', chipAc: 'AC not cooling',
      chipWeb: 'I need a website', chipAcc: 'I need accounting', chipTrain: 'I want training',
      chipPrice: 'How is pricing set?', chipVetting: 'How do you vet pros?',
      chipBeginner: 'Starting from scratch', chipBasic: 'I have some basics'
    }
  };
  Object.keys(CHAT_I18N).forEach(function (l) {
    Object.keys(CHAT_I18N[l]).forEach(function (k) { I18N[l][k] = CHAT_I18N[l][k]; });
  });

  var lang = 'ar';
  function t(key) {
    var dict = I18N[lang] || I18N.ar;
    return dict[key] != null ? dict[key] : (I18N.ar[key] != null ? I18N.ar[key] : key);
  }

  /* ---------------- data ---------------- */
  var SUB_SERVICES = {
    maintenance: {
      ar: ['صيانة كهرباء طارئة', 'إصلاح تسريب سباكة', 'صيانة وشحن تكييف', 'فحص وصيانة أجهزة منزلية'],
      en: ['Emergency electrical repair', 'Plumbing leak fix', 'AC maintenance and refill', 'Home appliance repair']
    },
    tech: {
      ar: ['تطوير موقع إلكتروني', 'إصلاح أخطاء برمجية', 'إعداد قاعدة بيانات وسيرفر', 'دعم فني وشبكات'],
      en: ['Website development', 'Bug fixing and optimisation', 'Database and server setup', 'IT and network support']
    },
    business: {
      ar: ['إمساك دفاتر ومحاسبة شهرية', 'إعداد قوائم وتقارير مالية', 'مراجعة ضريبية وتجارية', 'تنظيم حسابات متجر إلكتروني'],
      en: ['Monthly bookkeeping', 'Financial statements', 'Tax and commercial review', 'E-commerce accounting setup']
    }
  };

  var QUIZ = {
    ar: [
      { q: 'عند اكتشاف عطل إضافي غير مذكور في طلب العميل، ما الإجراء المهني الصحيح؟',
        opts: ['تنفيذه فورًا وطلب مبلغ إضافي عند الانتهاء', 'إبلاغ العميل وإدارة إتقان بالتكلفة وأخذ الموافقة قبل التنفيذ', 'تجاهل العطل والانصراف'],
        correct: 1 },
      { q: 'ما أول خطوة أمان قبل بدء العمل في أي مهمة صيانة أو نظام تقني؟',
        opts: ['الفحص المبدئي وتأمين مصدر الكهرباء أو عمل نسخة احتياطية', 'البدء مباشرة لتوفير الوقت', 'الاعتماد على التخمين'],
        correct: 0 },
      { q: 'كيف تتعامل مع موعد متفق عليه إذا واجهك ظرف طارئ؟',
        opts: ['التأخير بدون إبلاغ', 'إخطار إدارة إتقان والعميل قبل الموعد لإعادة الجدولة أو توجيه بديل', 'إلغاء الطلب دون رد'],
        correct: 1 }
    ],
    en: [
      { q: 'You find an extra fault that is not in the client’s request. What is the right move?',
        opts: ['Fix it now and charge extra at the end', 'Tell the client and Itqan operations the cost and get approval first', 'Ignore it and leave'],
        correct: 1 },
      { q: 'What is the first safety step before any maintenance or system job?',
        opts: ['Inspect first and isolate power or take a backup', 'Start immediately to save time', 'Guess the root cause'],
        correct: 0 },
      { q: 'A scheduled visit clashes with an emergency. What do you do?',
        opts: ['Show up late without notice', 'Notify Itqan operations and the client early to reschedule or send a backup', 'Cancel silently'],
        correct: 1 }
    ]
  };

  var DEFAULT_STATE = {
    requests: [
      { id: 'ITQ-5024', category: 'maintenance', subAr: 'صيانة كهرباء طارئة', subEn: 'Emergency electrical repair',
        client: 'م. كريم طارق', phone: '01012345678', city: 'السويس - حي فيصل', urgency: 'fast',
        lat: 29.96412, lng: 32.54987,
        desc: 'انقطاع مفاجئ في لوحة المفاتيح الرئيسية للشقة.', status: 'in_progress',
        pro: 'م. محمود السيد', rating: null, createdAt: '2026-12-05T18:20:00' },
      { id: 'ITQ-5019', category: 'tech', subAr: 'تطوير موقع إلكتروني', subEn: 'Website development',
        client: 'شركة النور للتوريدات', phone: '01198765432', city: 'القاهرة الجديدة - التجمع الخامس', urgency: 'scheduled',
        lat: 30.00863, lng: 31.49132,
        desc: 'صفحة تعريفية سريعة لعرض منتجات الشركة.', status: 'completed',
        pro: 'أحمد حسن', rating: 5, createdAt: '2026-12-04T11:05:00' }
    ],
    pros: [
      { id: 'PRO-101', name: 'م. محمود السيد', specialty: 'maintenance', exp: 7, score: 96, status: 'approved' },
      { id: 'PRO-102', name: 'أحمد حسن', specialty: 'tech', exp: 4, score: 94, status: 'approved' },
      { id: 'PRO-103', name: 'سارة عبد الرحمن', specialty: 'business', exp: 5, score: 92, status: 'pending' }
    ],
    trainees: [
      { id: 'TRN-201', name: 'يوسف محمد علي', track: 'elec', phone: '01234567890', level: 'beginner', schedule: 'evening', status: 'training', createdAt: '2026-11-24T17:10:00' },
      { id: 'TRN-202', name: 'عمر خالد', track: 'web', phone: '01555667788', level: 'basic', schedule: 'weekend', status: 'qualifying', createdAt: '2026-12-02T19:40:00' },
      { id: 'TRN-203', name: 'سلمى إبراهيم', track: 'acc', phone: '01099887766', level: 'basic', schedule: 'morning', status: 'certified', createdAt: '2026-11-10T10:05:00' }
    ]
  };

  var state = loadState();
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_STATE);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.requests && parsed.pros && parsed.trainees) return parsed;
      }
    } catch (e) { /* ignore */ }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_STATE, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  /* ---------------- language ---------------- */
  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'ar';
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = t('metaTitle');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('metaDesc'));
    var label = $('#lang-label');
    if (label) label.textContent = lang === 'ar' ? 'EN' : 'عربي';

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });
    setPlaceholders();
    renderSubServices();
    renderQuiz();
    renderTrackOptions();
    syncMapLabels();
    renderDashboard();
    renderChat();
    updateThemeLabel();
    $$('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    try { localStorage.setItem(STORAGE_LANG, lang); } catch (e) { /* ignore */ }
  }

  function setPlaceholders() {
    var map = { 'req-name': 'phName', 'req-phone': 'phPhone', 'req-city': 'phCity', 'req-desc': 'phDesc', 'rating-comment': 'phComment', 'ai-input': 'chatPlaceholder' };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute('placeholder', t(map[id]));
    });
  }

  /* ---------------- header / nav ---------------- */
  function initHeader() {
    var header = $('#site-header');
    var onScroll = function () {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var toggle = $('#menu-toggle');
    var nav = $('#mobile-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.hasAttribute('hidden');
        if (open) { nav.removeAttribute('hidden'); } else { nav.setAttribute('hidden', ''); }
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      $$('a', nav).forEach(function (a) {
        a.addEventListener('click', function () {
          nav.setAttribute('hidden', '');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    var links = $$('.nav-link');
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
    if ('IntersectionObserver' in window && sections.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(function (s) { io.observe(s); });
    }
  }

  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2800);
  }

  /* ---------------- request form ---------------- */
  function currentCategory() {
    var checked = document.querySelector('input[name="category"]:checked');
    return checked ? checked.value : 'maintenance';
  }

  function renderSubServices() {
    var select = $('#req-sub');
    if (!select) return;
    var list = (SUB_SERVICES[currentCategory()] || SUB_SERVICES.maintenance)[lang] || [];
    var previous = select.value;
    select.innerHTML = list.map(function (s, i) {
      return '<option value="' + i + '">' + esc(s) + '</option>';
    }).join('');
    if (previous && Number(previous) < list.length) select.value = previous;
  }

  function initRequestForm() {
    var form = $('#request-form');
    if (!form) return;

    $$('input[name="category"]').forEach(function (input) {
      input.addEventListener('change', renderSubServices);
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var errBox = $('#request-error');
      var name = $('#req-name');
      var phone = $('#req-phone');
      var city = $('#req-city');
      var desc = $('#req-desc');

      [name, phone, city, desc].forEach(function (el) { el.classList.remove('has-error'); });
      if (errBox) errBox.hidden = true;

      var missing = [name, phone, city, desc].filter(function (el) { return !el.value.trim(); });
      if (missing.length) {
        missing.forEach(function (el) { el.classList.add('has-error'); });
        if (errBox) { errBox.textContent = t('errRequired'); errBox.hidden = false; }
        missing[0].focus();
        return;
      }
      if (!/^01\d{9}$/.test(phone.value.trim())) {
        phone.classList.add('has-error');
        if (errBox) { errBox.textContent = t('errPhone'); errBox.hidden = false; }
        phone.focus();
        return;
      }

      var category = currentCategory();
      var subIndex = Number($('#req-sub').value) || 0;
      var pool = state.pros.filter(function (p) { return p.status === 'approved' && p.specialty === category; });
      var assigned = pool.length ? pool[0] : state.pros[0];

      var req = {
        id: 'ITQ-' + Math.floor(5100 + Math.random() * 4800),
        category: category,
        subAr: SUB_SERVICES[category].ar[subIndex],
        subEn: SUB_SERVICES[category].en[subIndex],
        client: name.value.trim(),
        phone: phone.value.trim(),
        city: city.value.trim(),
        lat: mapPicker.lat,
        lng: mapPicker.lng,
        urgency: $('#req-urgency').value,
        desc: desc.value.trim(),
        status: 'assigned',
        pro: assigned ? assigned.name : '—',
        rating: null,
        createdAt: new Date().toISOString()
      };

      state.requests.unshift(req);
      saveState();
      renderDashboard();

      var codeEl = $('#request-code');
      var proEl = $('#request-pro');
      if (codeEl) codeEl.textContent = req.id;
      if (proEl) proEl.textContent = req.pro;

      form.classList.add('hidden');
      var success = $('#request-success');
      if (success) {
        success.classList.remove('hidden');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast(t('toastRequest'));
    });

    var again = $('#request-again');
    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        $$('input[name="category"]')[0].checked = true;
        renderSubServices();
        $('#request-success').classList.add('hidden');
        form.classList.remove('hidden');
        $('#req-name').focus();
      });
    }
  }

  /* ---------------- join form ---------------- */
  function renderQuiz() {
    var box = $('#quiz');
    if (!box) return;
    var questions = QUIZ[lang] || QUIZ.ar;
    box.innerHTML = questions.map(function (item, qi) {
      var opts = item.opts.map(function (opt, oi) {
        return '<label class="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-100 bg-white p-3 text-sm text-ink-600 transition hover:border-ink-200">' +
          '<input type="radio" name="q' + qi + '" value="' + oi + '" class="mt-1 h-4 w-4 accent-indigo-600">' +
          '<span class="leading-6">' + esc(opt) + '</span></label>';
      }).join('');
      return '<fieldset><legend class="mb-2 text-xs font-bold leading-6 text-ink">' + esc(item.q) + '</legend>' +
        '<div class="grid gap-2">' + opts + '</div></fieldset>';
    }).join('');
  }

  function initJoinForm() {
    var form = $('#join-form');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var errBox = $('#join-error');
      if (errBox) errBox.hidden = true;

      var name = $('#pro-name');
      var portfolio = $('#pro-portfolio');
      var inputs = [name, portfolio];
      inputs.forEach(function (el) { el.classList.remove('has-error'); });

      var missing = inputs.filter(function (el) { return !el.value.trim(); });
      if (missing.length) {
        missing.forEach(function (el) { el.classList.add('has-error'); });
        if (errBox) { errBox.textContent = t('errRequired'); errBox.hidden = false; }
        missing[0].focus();
        return;
      }

      var answers = [];
      for (var i = 0; i < 3; i++) {
        var picked = document.querySelector('input[name="q' + i + '"]:checked');
        if (!picked) {
          if (errBox) { errBox.textContent = t('errQuiz'); errBox.hidden = false; }
          return;
        }
        answers.push(Number(picked.value));
      }

      var questions = QUIZ[lang] || QUIZ.ar;
      var correct = answers.reduce(function (acc, val, idx) {
        return acc + (val === questions[idx].correct ? 1 : 0);
      }, 0);
      var score = Math.round((correct / questions.length) * 100);

      state.pros.unshift({
        id: 'PRO-' + Math.floor(110 + Math.random() * 880),
        name: name.value.trim(),
        specialty: $('#pro-spec').value,
        exp: Number($('#pro-exp').value) || 0,
        score: score,
        status: 'pending',
        note: portfolio.value.trim()
      });
      saveState();
      renderDashboard();

      var scoreEl = $('#join-score');
      var verdict = $('#join-verdict');
      if (scoreEl) scoreEl.textContent = score + '%';
      if (verdict) verdict.textContent = score >= 66 ? t('verdictPass') : t('verdictReview');

      form.classList.add('hidden');
      var success = $('#join-success');
      if (success) {
        success.classList.remove('hidden');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      showToast(t('toastJoin'));
    });

    var again = $('#join-again');
    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        renderQuiz();
        $('#join-success').classList.add('hidden');
        form.classList.remove('hidden');
        $('#pro-name').focus();
      });
    }
  }

  /* ---------------- dashboard ---------------- */
  var dashMode = 'client';
  var dashTab = 'requests';
  var ratingTarget = null;
  var ratingStars = 5;

  var STATUS_FLOW = ['received', 'assigned', 'in_progress', 'completed'];
  var STATUS_STYLE = {
    received: 'bg-ink-100 text-ink-600',
    assigned: 'bg-sky-50 text-sky-700',
    in_progress: 'bg-violet-50 text-violet-700',
    completed: 'bg-emerald-50 text-emerald-700'
  };
  var STATUS_KEY = {
    received: 'statusReceived', assigned: 'statusAssigned',
    in_progress: 'statusInProgress', completed: 'statusCompleted'
  };

  function statusBadge(status) {
    return '<span class="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ' +
      (STATUS_STYLE[status] || STATUS_STYLE.received) + '">' + esc(t(STATUS_KEY[status] || 'statusReceived')) + '</span>';
  }

  function catName(cat) {
    if (cat === 'tech') return t('catTechShort');
    if (cat === 'business') return t('catBizShort');
    return t('catMaintShort');
  }

  function clientView() {
    if (!state.requests.length) {
      return '<p class="rounded-2xl border border-dashed border-ink-200 bg-white p-8 text-center text-sm text-ink-400">' + esc(t('emptyRequests')) + '</p>';
    }
    return '<div class="space-y-4">' + state.requests.map(function (req) {
      var idx = STATUS_FLOW.indexOf(req.status);
      var service = lang === 'ar' ? req.subAr : req.subEn;
      var steps = STATUS_FLOW.map(function (st, i) {
        var on = i <= idx;
        return '<div class="text-center">' +
          '<div class="h-1.5 rounded-full ' + (on ? 'bg-indigo-500' : 'bg-ink-100') + '"></div>' +
          '<div class="mt-2 text-[10px] font-bold ' + (on ? 'text-ink' : 'text-ink-300') + '">' + esc(t(STATUS_KEY[st])) + '</div>' +
          '</div>';
      }).join('');

      var action;
      if (req.status !== 'completed') {
        action = '<button type="button" class="btn-secondary" data-advance="' + esc(req.id) + '">' + esc(t('btnAdvance')) + '</button>';
      } else if (req.rating) {
        action = '<span class="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-700">' +
          esc(t('rated')) + ' · ' + '★'.repeat(req.rating) + '</span>';
      } else {
        action = '<button type="button" class="btn-primary" data-rate="' + esc(req.id) + '">' + esc(t('btnRate')) + '</button>';
      }

      return '<article class="rounded-3xl border border-ink-100 bg-white p-5 shadow-soft sm:p-6">' +
        '<div class="flex flex-wrap items-start justify-between gap-4">' +
          '<div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="font-mono text-xs font-bold text-indigo-600">' + esc(req.id) + '</span>' +
              statusBadge(req.status) +
            '</div>' +
            '<h3 class="mt-2 text-base font-extrabold text-ink">' + esc(service) + '</h3>' +
            '<p class="mt-1 text-xs font-semibold text-ink-400">' + esc(req.client) + ' · ' + esc(req.city) + ' · ' + esc(catName(req.category)) + '</p>' +
            locBlock(req) +
          '</div>' +
          '<div class="flex items-center gap-2">' + action + '</div>' +
        '</div>' +
        '<div class="mt-5 grid grid-cols-4 gap-2 border-t border-ink-100 pt-4">' + steps + '</div>' +
      '</article>';
    }).join('') + '</div>';
  }

  function adminView() {
    var approved = state.pros.filter(function (p) { return p.status === 'approved'; }).length;
    var kpi = function (label, value, tone) {
      return '<div class="rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">' +
        '<div class="text-[11px] font-bold text-ink-400">' + esc(label) + '</div>' +
        '<div class="mt-1 text-2xl font-extrabold ' + tone + '">' + esc(value) + '</div></div>';
    };

    var tabs = [['requests', 'tabRequests', state.requests.length], ['pros', 'tabPros', state.pros.length], ['trainees', 'tabTrainees', state.trainees.length]]
      .map(function (item) {
        var active = dashTab === item[0];
        return '<button type="button" class="tab-btn ' + (active ? 'is-active' : '') + '" data-tab="' + item[0] + '">' +
          esc(t(item[1])) + ' <span class="opacity-60">(' + item[2] + ')</span></button>';
      }).join('');

    var tableHead = function (cols) {
      return '<thead class="bg-ink-50 text-[11px] font-bold uppercase tracking-wide text-ink-400"><tr>' +
        cols.map(function (c) { return '<th class="px-4 py-3 text-start">' + esc(c) + '</th>'; }).join('') +
        '</tr></thead>';
    };

    var tableBody = '';
    if (dashTab === 'requests') {
      tableBody = state.requests.length ? state.requests.map(function (r) {
        var action = r.status !== 'completed'
          ? '<button type="button" class="rounded-lg bg-ink px-3 py-1.5 text-[11px] font-bold text-white" data-advance="' + esc(r.id) + '">' + esc(t('btnAdvance')) + '</button>'
          : '<span class="text-[11px] font-bold text-emerald-600">' + esc(t('statusCompleted')) + '</span>';
        return '<tr class="border-t border-ink-100">' +
          '<td class="px-4 py-3 font-mono text-xs font-bold text-indigo-600">' + esc(r.id) + '</td>' +
          '<td class="px-4 py-3"><div class="text-sm font-bold text-ink">' + esc(r.client) + '</div><div class="text-[11px] text-ink-400">' + esc(r.city) + '</div>' + locBadge(r) + '</td>' +
          '<td class="px-4 py-3 text-xs text-ink-600">' + esc(lang === 'ar' ? r.subAr : r.subEn) + '</td>' +
          '<td class="px-4 py-3 text-xs font-semibold text-ink-600">' + esc(r.pro) + '</td>' +
          '<td class="px-4 py-3">' + statusBadge(r.status) + '</td>' +
          '<td class="px-4 py-3">' + action + '</td>' +
          '</tr>';
      }).join('') : '<tr><td colspan="6" class="px-4 py-8 text-center text-xs text-ink-400">' + esc(t('emptyRequests')) + '</td></tr>';
      tableBody = tableHead([t('thId'), t('thClient'), t('thService'), t('thPro'), t('thStatus'), t('thAction')]) +
        '<tbody>' + tableBody + '</tbody>';
    } else if (dashTab === 'pros') {
      tableBody = state.pros.map(function (p) {
        var action = p.status === 'approved'
          ? '<span class="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">' + esc(t('approved')) + '</span>'
          : '<button type="button" class="rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white" data-approve="' + esc(p.id) + '">' + esc(t('btnApprove')) + '</button>';
        return '<tr class="border-t border-ink-100">' +
          '<td class="px-4 py-3 text-sm font-bold text-ink">' + esc(p.name) + '</td>' +
          '<td class="px-4 py-3 text-xs text-ink-600">' + esc(catName(p.specialty)) + '</td>' +
          '<td class="px-4 py-3 text-xs font-semibold text-ink-600">' + esc(p.exp) + '</td>' +
          '<td class="px-4 py-3"><span class="rounded-lg ' + (p.score >= 80 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700') + ' px-2.5 py-1 text-[11px] font-bold">' + esc(p.score) + '%</span></td>' +
          '<td class="px-4 py-3">' + action + '</td>' +
          '</tr>';
      }).join('');
      tableBody = tableHead([t('thName'), t('thSpecialty'), t('thExp'), t('thScore'), t('thStatus')]) + '<tbody>' + tableBody + '</tbody>';
    } else {
      tableBody = state.trainees.length ? state.trainees.map(function (tr) {
        return '<tr class="border-t border-ink-100">' +
          '<td class="px-4 py-3 font-mono text-xs font-bold text-cyan-700">' + esc(tr.id) + '</td>' +
          '<td class="px-4 py-3"><div class="text-sm font-bold text-ink">' + esc(tr.name) + '</div>' +
            '<div class="font-mono text-[11px] font-normal text-ink-400">' + esc(tr.phone) + '</div></td>' +
          '<td class="px-4 py-3 text-xs text-ink-600">' + esc(trackName(tr.track)) + '</td>' +
          '<td class="px-4 py-3 text-xs text-ink-600">' + esc(levelLabel(tr.level)) + '</td>' +
          '<td class="px-4 py-3 text-xs text-ink-600">' + esc(scheduleLabel(tr.schedule)) + '</td>' +
          '<td class="px-4 py-3">' + traineeBadge(tr.status) + '</td>' +
          '</tr>';
      }).join('') : '<tr><td colspan="6" class="px-4 py-8 text-center text-xs text-ink-400">' + esc(t('emptyRequests')) + '</td></tr>';
      tableBody = tableHead([t('thId'), t('thName'), t('thTrack'), t('thLevel'), t('thSchedule'), t('thStatus')]) + '<tbody>' + tableBody + '</tbody>';
    }

    return '<div class="grid grid-cols-2 gap-3 lg:grid-cols-4">' +
        kpi(t('kpiRequests'), state.requests.length, 'text-ink') +
        kpi(t('kpiAvgResp'), t('statResponseVal'), 'text-amber-600') +
        kpi(t('kpiPros'), approved + ' / ' + state.pros.length, 'text-emerald-600') +
        kpi(t('kpiTrainees'), state.trainees.length, 'text-cyan-700') +
      '</div>' +
      '<div class="mt-6 flex flex-wrap gap-2">' + tabs + '</div>' +
      '<div class="mt-4 overflow-x-auto rounded-2xl border border-ink-100 bg-white shadow-soft">' +
        '<table class="w-full text-start">' + tableBody + '</table>' +
      '</div>';
  }

  function renderDashboard() {
    var body = $('#dashboard-body');
    if (!body) return;
    body.innerHTML = dashMode === 'admin' ? adminView() : clientView();

    $$('[data-advance]', body).forEach(function (btn) {
      btn.addEventListener('click', function () { advanceRequest(btn.getAttribute('data-advance')); });
    });
    $$('[data-rate]', body).forEach(function (btn) {
      btn.addEventListener('click', function () { openRating(btn.getAttribute('data-rate')); });
    });
    $$('[data-approve]', body).forEach(function (btn) {
      btn.addEventListener('click', function () { approvePro(btn.getAttribute('data-approve')); });
    });
    $$('[data-tab]', body).forEach(function (btn) {
      btn.addEventListener('click', function () {
        dashTab = btn.getAttribute('data-tab');
        renderDashboard();
      });
    });
  }

  function advanceRequest(id) {
    var req = state.requests.filter(function (r) { return r.id === id; })[0];
    if (!req) return;
    var idx = STATUS_FLOW.indexOf(req.status);
    if (idx > -1 && idx < STATUS_FLOW.length - 1) {
      req.status = STATUS_FLOW[idx + 1];
      saveState();
      renderDashboard();
      showToast(t('toastAdvanced'));
    }
  }

  function approvePro(id) {
    var pro = state.pros.filter(function (p) { return p.id === id; })[0];
    if (!pro) return;
    pro.status = 'approved';
    saveState();
    renderDashboard();
    showToast(t('toastApproved'));
  }

  function renderStars() {
    var box = $('#star-selector');
    if (!box) return;
    box.innerHTML = [1, 2, 3, 4, 5].map(function (n) {
      return '<button type="button" class="star-btn ' + (n <= ratingStars ? 'is-on' : '') + '" data-star="' + n + '" aria-label="' + n + '">★</button>';
    }).join('');
    $$('[data-star]', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        ratingStars = Number(btn.getAttribute('data-star'));
        renderStars();
      });
    });
  }

  function openRating(id) {
    ratingTarget = id;
    ratingStars = 5;
    var modal = $('#rating-modal');
    var sub = $('#rating-subtitle');
    var req = state.requests.filter(function (r) { return r.id === id; })[0];
    if (sub && req) sub.textContent = req.id + ' — ' + req.pro;
    renderStars();
    if (modal) modal.removeAttribute('hidden');
  }

  function closeRating() {
    var modal = $('#rating-modal');
    if (modal) modal.setAttribute('hidden', '');
    ratingTarget = null;
  }

  function initDashboardControls() {
    $$('[data-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dashMode = btn.getAttribute('data-mode');
        $$('[data-mode]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        renderDashboard();
      });
    });

    var submit = $('#rating-submit');
    if (submit) {
      submit.addEventListener('click', function () {
        var req = state.requests.filter(function (r) { return r.id === ratingTarget; })[0];
        if (req) {
          req.rating = ratingStars;
          saveState();
          renderDashboard();
          showToast(t('toastRated'));
        }
        closeRating();
      });
    }

    $$('[data-close-modal]').forEach(function (btn) { btn.addEventListener('click', closeRating); });
    var modal = $('#rating-modal');
    if (modal) {
      modal.addEventListener('click', function (event) { if (event.target === modal) closeRating(); });
    }
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeRating();
    });
  }


  /* ---------------- training registration ---------------- */
  var TRACKS = { elec: 'trackElecTitle', mech: 'trackMechTitle', web: 'trackWebTitle', acc: 'trackAccTitle' };
  var TRACK_ORDER = ['elec', 'mech', 'web', 'acc'];
  var SCHEDULE_KEY = { morning: 'schedMorning', evening: 'schedEvening', weekend: 'schedWeekend', flex: 'schedFlex' };
  var TRAINEE_STATUS = {
    qualifying: { key: 'traineeQualifying', style: 'bg-amber-50 text-amber-700' },
    training: { key: 'traineeTraining', style: 'bg-sky-50 text-sky-700' },
    certified: { key: 'traineeCertified', style: 'bg-emerald-50 text-emerald-700' }
  };

  function trackName(id) { return TRACKS[id] ? t(TRACKS[id]) : String(id || '—'); }
  function levelLabel(v) { return t(v === 'basic' ? 'lvlBasic' : 'lvlBeginner'); }
  function scheduleLabel(v) { return t(SCHEDULE_KEY[v] || 'schedFlex'); }
  function traineeBadge(status) {
    var cfg = TRAINEE_STATUS[status] || TRAINEE_STATUS.qualifying;
    return '<span class="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ' + cfg.style + '">' + esc(t(cfg.key)) + '</span>';
  }

  function renderTrackOptions() {
    var sel = $('#tr-track');
    if (!sel) return;
    var prev = sel.value;
    sel.innerHTML = TRACK_ORDER.map(function (id) {
      return '<option value="' + id + '">' + esc(trackName(id)) + '</option>';
    }).join('');
    if (prev && TRACKS[prev]) sel.value = prev;
  }

  function openTraining(trackId) {
    var modal = $('#training-modal');
    if (!modal) return;
    renderTrackOptions();
    var sel = $('#tr-track');
    if (sel && TRACKS[trackId]) sel.value = trackId;
    var fields = $('#training-form-fields');
    var success = $('#training-success');
    var err = $('#training-error');
    if (fields) fields.classList.remove('hidden');
    if (success) success.classList.add('hidden');
    if (err) { err.hidden = true; err.textContent = ''; }
    var name = $('#tr-name');
    if (name) { name.value = ''; name.classList.remove('has-error'); }
    var phone = $('#tr-phone');
    if (phone) { phone.value = ''; phone.classList.remove('has-error'); }
    var lvl = $('#tr-level'); if (lvl) lvl.value = 'beginner';
    var sch = $('#tr-schedule'); if (sch) sch.value = 'morning';
    modal.removeAttribute('hidden');
    setTimeout(function () { if (name) name.focus(); }, 60);
  }

  function closeTraining() {
    var modal = $('#training-modal');
    if (modal) modal.setAttribute('hidden', '');
  }

  function initTraining() {
    renderTrackOptions();

    document.addEventListener('click', function (event) {
      var el = event.target;
      if (!el || !el.closest) return;
      var trigger = el.closest('[data-train]');
      if (trigger) { event.preventDefault(); openTraining(trigger.getAttribute('data-train')); return; }
      if (el.closest('[data-close-training]')) closeTraining();
    });

    var modal = $('#training-modal');
    if (modal) modal.addEventListener('click', function (event) { if (event.target === modal) closeTraining(); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeTraining(); });

    var form = $('#training-form');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var name = $('#tr-name');
        var phone = $('#tr-phone');
        var err = $('#training-error');
        if (!name || !phone) return;
        name.classList.remove('has-error');
        phone.classList.remove('has-error');
        if (err) err.hidden = true;
        var nameVal = name.value.trim();
        var phoneVal = phone.value.trim();
        if (!nameVal || !phoneVal) {
          if (!nameVal) name.classList.add('has-error');
          if (!phoneVal) phone.classList.add('has-error');
          if (err) { err.textContent = t('errRequired'); err.hidden = false; }
          (!nameVal ? name : phone).focus();
          return;
        }
        if (!/^01\d{9}$/.test(phoneVal)) {
          phone.classList.add('has-error');
          if (err) { err.textContent = t('errPhone'); err.hidden = false; }
          phone.focus();
          return;
        }
        var trackSel = $('#tr-track');
        var lvlSel = $('#tr-level');
        var schSel = $('#tr-schedule');
        var rec = {
          id: 'TRN-' + Math.floor(300 + Math.random() * 600),
          name: nameVal,
          phone: phoneVal,
          track: trackSel && TRACKS[trackSel.value] ? trackSel.value : 'elec',
          level: lvlSel ? lvlSel.value : 'beginner',
          schedule: schSel ? schSel.value : 'morning',
          status: 'qualifying',
          createdAt: new Date().toISOString()
        };
        state.trainees.unshift(rec);
        saveState();
        var code = $('#training-code');
        if (code) code.textContent = rec.id;
        var fields = $('#training-form-fields');
        var success = $('#training-success');
        if (fields) fields.classList.add('hidden');
        if (success) success.classList.remove('hidden');
        renderDashboard();
        showToast(t('toastTraining'));
      });
    }

    var go = $('#training-go-dash');
    if (go) go.addEventListener('click', function () {
      dashMode = 'admin';
      dashTab = 'trainees';
      $$('[data-mode]').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-mode') === 'admin'); });
      closeTraining();
      renderDashboard();
    });
  }

  /* ---------------- map picker ---------------- */
  var mapPicker = { map: null, marker: null, lat: null, lng: null, seq: 0, timer: null };
  var MAP_DEFAULT = [29.9668, 32.5498];

  function setMapStatus(key) {
    var el = $('#map-status');
    if (el) el.textContent = key ? t(key) : '';
  }

  function paintCoords() {
    var badge = $('#map-coords');
    var clear = $('#map-clear');
    if (!badge) return;
    if (mapPicker.lat == null) {
      badge.textContent = t('mapNone');
      badge.setAttribute('data-empty', '1');
      if (clear) clear.hidden = true;
      return;
    }
    badge.textContent = mapPicker.lat.toFixed(5) + ', ' + mapPicker.lng.toFixed(5);
    badge.removeAttribute('data-empty');
    if (clear) clear.hidden = false;
  }

  function syncMapLabels() {
    paintCoords();
    setMapStatus('');
  }

  function shortenAddress(addr) {
    var parts = String(addr || '').split(',').map(function (p) { return p.trim(); }).filter(Boolean);
    return parts.slice(0, 3).join(lang === 'ar' ? '، ' : ', ');
  }

  function reverseGeocode(lat, lng) {
    mapPicker.seq += 1;
    var seq = mapPicker.seq;
    var fallback = lat.toFixed(5) + ', ' + lng.toFixed(5);
    setMapStatus('mapLocating');
    var apply = function (text, statusKey) {
      if (seq !== mapPicker.seq) return;
      var city = $('#req-city');
      if (city && text) city.value = text;
      setMapStatus(statusKey);
    };
    if (typeof fetch !== 'function') { apply(fallback, 'mapCoordsOnly'); return; }
    var url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=17&lat=' +
      lat.toFixed(6) + '&lon=' + lng.toFixed(6) + '&accept-language=' + (lang === 'ar' ? 'ar' : 'en');
    fetch(url, { headers: { Accept: 'application/json' } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        var name = data && data.display_name ? shortenAddress(data.display_name) : '';
        if (name) apply(name, 'mapAddressSet');
        else apply(fallback, 'mapCoordsOnly');
      })
      .catch(function () { apply(fallback, 'mapCoordsOnly'); });
  }

  function setPin(lat, lng, opts) {
    var map = mapPicker.map;
    if (!map) return;
    var options = opts || {};
    mapPicker.lat = lat;
    mapPicker.lng = lng;
    if (!mapPicker.marker) {
      var pinIcon = L.icon({
        iconUrl: 'assets/vendor/leaflet/images/marker-icon.png',
        iconRetinaUrl: 'assets/vendor/leaflet/images/marker-icon-2x.png',
        shadowUrl: 'assets/vendor/leaflet/images/marker-shadow.png',
        iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
      });
      mapPicker.marker = L.marker([lat, lng], { draggable: true, icon: pinIcon }).addTo(map);
      mapPicker.marker.on('dragend', function () {
        var p = mapPicker.marker.getLatLng();
        setPin(p.lat, p.lng, { reverse: true, pan: false });
      });
    } else {
      mapPicker.marker.setLatLng([lat, lng]);
    }
    if (options.pan !== false) map.setView([lat, lng], Math.max(map.getZoom(), 14));
    paintCoords();
    if (options.reverse !== false) {
      clearTimeout(mapPicker.timer);
      mapPicker.timer = setTimeout(function () { reverseGeocode(lat, lng); }, 700);
    }
  }

  function clearPin() {
    if (mapPicker.marker && mapPicker.map) mapPicker.map.removeLayer(mapPicker.marker);
    mapPicker.marker = null;
    mapPicker.lat = null;
    mapPicker.lng = null;
    mapPicker.seq += 1;
    clearTimeout(mapPicker.timer);
    paintCoords();
    setMapStatus('');
  }

  function initMapPicker() {
    paintCoords();
    var el = $('#pick-map');
    if (!el || typeof L === 'undefined') { setMapStatus('mapUnsupported'); return; }
    var map = L.map(el, { scrollWheelZoom: false, zoomControl: true }).setView(MAP_DEFAULT, 11);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }).addTo(map);
    mapPicker.map = map;
    map.on('click', function (e) { setPin(e.latlng.lat, e.latlng.lng, { reverse: true, pan: false }); });

    var geo = $('#geo-btn');
    if (geo) {
      geo.addEventListener('click', function () {
        if (!navigator.geolocation) { setMapStatus('mapUnsupported'); return; }
        setMapStatus('mapLocating');
        navigator.geolocation.getCurrentPosition(function (pos) {
          setPin(pos.coords.latitude, pos.coords.longitude, { reverse: true, pan: true });
        }, function (error) {
          setMapStatus(error && error.code === 1 ? 'mapGeoDenied' : 'mapGeoFailed');
        }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
      });
    }

    var clear = $('#map-clear');
    if (clear) clear.addEventListener('click', clearPin);

    var again = $('#request-again');
    if (again) {
      again.addEventListener('click', function () {
        clearPin();
        map.setView(MAP_DEFAULT, 11);
        setTimeout(function () { map.invalidateSize(); }, 60);
      });
    }

    setTimeout(function () { map.invalidateSize(); }, 250);
    window.addEventListener('resize', function () { map.invalidateSize(); });
  }

  /* ---------------- dashboard location ---------------- */
  function tileUrl(lat, lng, z) {
    var n = Math.pow(2, z);
    var x = Math.floor((lng + 180) / 360 * n);
    var rad = lat * Math.PI / 180;
    var y = Math.floor((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n);
    return 'https://tile.openstreetmap.org/' + z + '/' + x + '/' + y + '.png';
  }
  function osmLink(lat, lng) {
    return 'https://www.openstreetmap.org/?mlat=' + lat + '&mlon=' + lng + '#map=16/' + lat + '/' + lng;
  }
  function hasLoc(r) { return r && typeof r.lat === 'number' && typeof r.lng === 'number' && isFinite(r.lat) && isFinite(r.lng); }
  function coordBadge(r) {
    if (!hasLoc(r)) return '';
    return '<span class="coord-badge" dir="ltr">' + r.lat.toFixed(5) + ', ' + r.lng.toFixed(5) + '</span>';
  }
  function locBadge(r) {
    if (!hasLoc(r)) return '';
    return '<a href="' + osmLink(r.lat, r.lng) + '" target="_blank" rel="noopener" class="mt-1 inline-flex">' + coordBadge(r) + '</a>';
  }
  function locBlock(r) {
    if (!hasLoc(r)) return '';
    var link = osmLink(r.lat, r.lng);
    return '<div class="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-ink-100 bg-ink-50/70 p-2">' +
      '<a href="' + link + '" target="_blank" rel="noopener" class="map-thumb w-28 shrink-0" style="background-image:url(' + tileUrl(r.lat, r.lng, 15) + ')" aria-label="OpenStreetMap"></a>' +
      '<div class="flex flex-col gap-1">' +
        '<span class="text-[10px] font-bold uppercase tracking-wide text-ink-400">' + esc(t('mapLocation')) + '</span>' +
        coordBadge(r) +
        '<a href="' + link + '" target="_blank" rel="noopener" class="text-[11px] font-bold text-indigo-600 hover:underline">' + esc(t('mapOpen')) + '</a>' +
      '</div>' +
    '</div>';
  }


  /* ---------------- theme ---------------- */
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function updateThemeLabel() {
    var btn = $('#theme-toggle');
    if (!btn) return;
    var dark = currentTheme() === 'dark';
    var label = t(dark ? 'themeToLight' : 'themeToDark');
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  function applyTheme(mode, persist) {
    var next = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    if (persist) { try { localStorage.setItem('itqan_theme', next); } catch (e) { /* ignore */ } }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0b1120' : '#ffffff');
    updateThemeLabel();
  }

  function initTheme() {
    applyTheme(currentTheme(), false);
    var btn = $('#theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
      });
    }
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (event) {
        var saved = null;
        try { saved = localStorage.getItem('itqan_theme'); } catch (e) { /* ignore */ }
        if (!saved) applyTheme(event.matches ? 'dark' : 'light', false);
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ---------------- assistant ---------------- */
  /* To use a real model later: point AI_CONFIG.endpoint at your own serverless proxy
     that holds the Gemini key (never ship a key in the page) and set enabled to true.
     Request:  POST { message, lang, history: [{role, text}] }
     Response: { reply: string, chips?: string[], action?: { type: 'request', category, sub }
                                                          | { type: 'training', track } }
     Until then every answer comes from the local intent engine below, so the demo
     works with no backend and no API key. */
  var AI_CONFIG = { endpoint: '', enabled: false, timeoutMs: 12000 };

  var CHAT_INTENTS = [
    { id: 'train', keys: ['تدريب', 'اتدرب', 'أتدرب', 'دورة', 'كورس', 'مسار', 'متدرب', 'training', 'course', 'learn', 'trainee', 'track'],
      reply: 'chatReplyTrain', chips: ['chipBeginner', 'chipBasic'] },
    { id: 'elec', keys: ['كهرب', 'لمبة', 'لوحة', 'قاطع', 'electric', 'wiring'],
      reply: 'chatReplyElec', action: { type: 'request', category: 'maintenance', sub: 0 } },
    { id: 'plumb', keys: ['سباك', 'تسريب', 'ماسورة', 'حمام', 'plumb', 'leak', 'pipe'],
      reply: 'chatReplyPlumb', action: { type: 'request', category: 'maintenance', sub: 1 } },
    { id: 'ac', keys: ['تكييف', 'مكيف', 'تبريد', 'a/c', 'air con', 'hvac', 'ac not'],
      reply: 'chatReplyAc', action: { type: 'request', category: 'maintenance', sub: 2 } },
    { id: 'appliance', keys: ['غسالة', 'ثلاجة', 'بوتاجاز', 'سخان', 'appliance', 'fridge', 'washer'],
      reply: 'chatReplyAppliance', action: { type: 'request', category: 'maintenance', sub: 3 } },
    { id: 'web', keys: ['موقع', 'تطبيق', 'برمج', 'كود', 'سيرفر', 'قاعدة بيانات', 'website', 'web', 'app ', 'code', 'database', 'landing'],
      reply: 'chatReplyWeb', action: { type: 'request', category: 'tech', sub: 0 } },
    { id: 'acc', keys: ['محاسب', 'حسابات', 'ضرائب', 'دفاتر', 'تقارير مالية', 'account', 'tax', 'bookkeep', 'invoice'],
      reply: 'chatReplyAcc', action: { type: 'request', category: 'business', sub: 0 } },
    { id: 'price', keys: ['سعر', 'أسعار', 'تكلفة', 'كام', 'price', 'cost', 'how much'],
      reply: 'chatReplyPrice' },
    { id: 'vetting', keys: ['فحص', 'معتمد', 'كفاءة', 'ضمان', 'ثقة', 'vet', 'trust', 'verify', 'quality'],
      reply: 'chatReplyVetting' },
    { id: 'how', keys: ['إزاي', 'ازاي', 'كيف', 'طريقة', 'بتشتغلوا', 'how'],
      reply: 'chatReplyHow' },
    { id: 'urgent', keys: ['طارئ', 'عاجل', 'بسرعة', 'urgent', 'emergency'],
      reply: 'chatReplyUrgent' },
    { id: 'thanks', keys: ['شكرا', 'شكرًا', 'تسلم', 'thanks', 'thank'],
      reply: 'chatReplyThanks' },
    { id: 'greet', keys: ['سلام', 'اهلا', 'أهلا', 'هاي', 'hi ', 'hello', 'مرحبا'],
      reply: 'chatGreeting' }
  ];
  var CHAT_DEFAULT_CHIPS = ['chipElec', 'chipWeb', 'chipTrain', 'chipPrice'];

  var chatState = { messages: [], chips: [], awaitingLevel: false, typing: false };

  function normalizeText(value) {
    return String(value || '').toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[إأآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه');
  }

  function detectTrack(text) {
    var n = normalizeText(text);
    if (n.indexOf(normalizeText('كهرب')) > -1) return { id: 'elec', key: 'chatRecElec' };
    if (n.indexOf(normalizeText('تكييف')) > -1 || n.indexOf(normalizeText('تبريد')) > -1) return { id: 'mech', key: 'chatRecMech' };
    if (n.indexOf(normalizeText('محاسب')) > -1) return { id: 'acc', key: 'chatRecAcc' };
    if (n.indexOf(normalizeText('موقع')) > -1 || n.indexOf(normalizeText('برمج')) > -1 || n.indexOf('web') > -1) return { id: 'web', key: 'chatRecWeb' };
    return { id: 'web', key: 'chatRecWeb' };
  }

  function localReply(text) {
    var n = normalizeText(text);
    if (chatState.awaitingLevel) {
      chatState.awaitingLevel = false;
      var track = detectTrack(text);
      return { key: track.key, chips: [], action: { type: 'training', track: track.id } };
    }
    var best = null;
    var bestScore = 0;
    CHAT_INTENTS.forEach(function (intent) {
      var score = 0;
      intent.keys.forEach(function (k) { if (n.indexOf(normalizeText(k)) > -1) score += 1; });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    if (!best) return { key: 'chatReplyFallback', chips: CHAT_DEFAULT_CHIPS };
    if (best.id === 'train') chatState.awaitingLevel = true;
    return { key: best.reply, chips: best.chips || CHAT_DEFAULT_CHIPS, action: best.action || null };
  }

  function callAssistantAPI(message) {
    if (!AI_CONFIG.enabled || !AI_CONFIG.endpoint || typeof fetch !== 'function') return Promise.resolve(null);
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, AI_CONFIG.timeoutMs);
    var history = chatState.messages.slice(-8).map(function (m) {
      return { role: m.role, text: m.role === 'user' ? m.text : (m.key ? t(m.key) : m.text) };
    });
    return fetch(AI_CONFIG.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: message, lang: lang, history: history }),
      signal: controller ? controller.signal : undefined
    }).then(function (res) { clearTimeout(timer); return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data || !data.reply) return null;
        return { text: String(data.reply), chips: data.chips || [], action: data.action || null };
      })
      .catch(function () { clearTimeout(timer); return null; });
  }

  function chatBody(msg) {
    return msg.key ? t(msg.key) : esc(msg.text);
  }

  function chatActionHTML(action) {
    if (!action) return '';
    if (action.type === 'request') {
      return '<div class="ai-action"><button type="button" class="ai-action-btn" data-chat-fill="' + esc(action.category) + '" data-chat-sub="' + esc(action.sub) + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
        esc(t('chatFillRequest')) + '</button></div>';
    }
    if (action.type === 'training') {
      return '<div class="ai-action"><button type="button" class="ai-action-btn" data-chat-train="' + esc(action.track) + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>' +
        esc(t('chatBookSeat')) + '</button></div>';
    }
    return '';
  }

  function renderChat() {
    var log = $('#ai-log');
    if (!log) return;
    var html = chatState.messages.map(function (msg) {
      if (msg.role === 'user') return '<div class="ai-msg user">' + esc(msg.text) + '</div>';
      return '<div class="ai-msg bot">' + chatBody(msg) + chatActionHTML(msg.action) + '</div>';
    }).join('');
    if (chatState.typing) html += '<div class="ai-msg bot"><span class="ai-typing"><span></span><span></span><span></span></span></div>';
    log.innerHTML = html;
    log.scrollTop = log.scrollHeight;
    renderChatChips();
    bindChatActions();
  }

  function renderChatChips() {
    var box = $('#ai-chips');
    if (!box) return;
    var keys = chatState.chips || [];
    box.innerHTML = keys.map(function (key) {
      return '<button type="button" class="ai-chip" data-chip="' + esc(key) + '">' + esc(t(key)) + '</button>';
    }).join('');
    box.hidden = keys.length === 0;
    $$('[data-chip]', box).forEach(function (btn) {
      btn.addEventListener('click', function () { sendChatMessage(t(btn.getAttribute('data-chip'))); });
    });
  }

  function bindChatActions() {
    var log = $('#ai-log');
    if (!log) return;
    $$('[data-chat-fill]', log).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var category = btn.getAttribute('data-chat-fill');
        var sub = Number(btn.getAttribute('data-chat-sub')) || 0;
        var radio = document.querySelector('input[name="category"][value="' + category + '"]');
        if (radio) { radio.checked = true; renderSubServices(); }
        var subSelect = $('#req-sub');
        if (subSelect) subSelect.value = String(sub);
        var desc = $('#req-desc');
        if (desc && !desc.value.trim()) desc.value = t('chatPrefillDesc');
        var section = $('#request');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var nameInput = $('#req-name');
        if (nameInput) setTimeout(function () { try { nameInput.focus({ preventScroll: true }); } catch (e) { nameInput.focus(); } }, 450);
        showToast(t('chatToastPrefill'));
        setChatOpen(false);
      });
    });
    $$('[data-chat-train]', log).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var track = btn.getAttribute('data-chat-train');
        setChatOpen(false);
        openTraining(track);
      });
    });
  }

  function pushChatMessage(msg) {
    chatState.messages.push(msg);
  }

  function sendChatMessage(raw) {
    var text = String(raw || '').trim();
    if (!text) return;
    pushChatMessage({ role: 'user', text: text });
    chatState.chips = [];
    chatState.typing = true;
    renderChat();
    var finishLocal = function () {
      var reply = localReply(text);
      chatState.typing = false;
      pushChatMessage({ role: 'bot', key: reply.key, action: reply.action || null });
      chatState.chips = reply.chips || [];
      renderChat();
    };
    callAssistantAPI(text).then(function (api) {
      if (!api) { finishLocal(); return; }
      chatState.typing = false;
      pushChatMessage({ role: 'bot', text: api.text, action: api.action || null });
      chatState.chips = api.chips || [];
      renderChat();
    });
  }

  function setChatOpen(open) {
    var widget = $('#ai-widget');
    var panel = $('#ai-panel');
    var toggle = $('#ai-toggle');
    var input = $('#ai-input');
    if (!widget || !panel || !toggle) return;
    if (open) {
      panel.removeAttribute('hidden');
      widget.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      if (!chatState.messages.length) {
        pushChatMessage({ role: 'bot', key: 'chatGreeting', action: null });
        chatState.chips = CHAT_DEFAULT_CHIPS;
      }
      renderChat();
      if (input) setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); } }, 80);
    } else {
      panel.setAttribute('hidden', '');
      widget.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  }

  function initChat() {
    var widget = $('#ai-widget');
    var panel = $('#ai-panel');
    var toggle = $('#ai-toggle');
    var closeBtn = $('#ai-close');
    var form = $('#ai-form');
    var input = $('#ai-input');
    if (!widget || !panel || !toggle) return;
    toggle.addEventListener('click', function () { setChatOpen(panel.hasAttribute('hidden')); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setChatOpen(false); });
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var value = input ? input.value : '';
        if (input) input.value = '';
        sendChatMessage(value);
      });
    }
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hasAttribute('hidden')) setChatOpen(false);
    });
    renderChat();
  }

  /* ---------------- init ---------------- */
  function init() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_LANG); } catch (e) { /* ignore */ }
    if (!saved) {
      saved = (navigator.language || 'ar').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
    }
    applyLang(saved);

    var langBtn = $('#lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () { applyLang(lang === 'ar' ? 'en' : 'ar'); });
    }

    initTheme();
    initChat();
    initHeader();
    initReveal();
    initRequestForm();
    initTraining();
    initMapPicker();
    initJoinForm();
    initDashboardControls();

    $$('a.card-link').forEach(function (link) {
      link.addEventListener('click', function () {
        var cat = link.getAttribute('data-cat');
        var input = document.querySelector('input[name="category"][value="' + cat + '"]');
        if (input) { input.checked = true; renderSubServices(); }
      });
    });

    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
