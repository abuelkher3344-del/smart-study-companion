import { STAGES, LANGUAGES_LIST } from '../i18n/translations';

export const DAILY_VOCAB_BY_STAGE = {
  primary: [
    { word: 'Explore', ipa: '/ɪkˈsplɔːr/', pos: 'Verb', meaningAr: 'يستكشف', exampleEn: 'We love to explore nature in the park.', exampleAr: 'نحب أن نستكشف الطبيعة في الحديقة.', tipAr: 'تُستخدم عند البحث عن أشياء جديدة وممتعة.' },
    { word: 'Brilliant', ipa: '/ˈbrɪljənt/', pos: 'Adjective', meaningAr: 'رائع / ذكي جداً', exampleEn: 'That was a brilliant answer, well done!', exampleAr: 'كانت تلك إجابة رائعة، أحسنت!', tipAr: 'كلمة جميلة للتشجيع بدل كلمة good.' },
    { word: 'Curious', ipa: '/ˈkjʊəriəs/', pos: 'Adjective', meaningAr: 'فضولي / محب للمعرفة', exampleEn: 'A curious student asks many great questions.', exampleAr: 'الطالب المحب للمعرفة يطرح الكثير من الأسئلة الرائعة.', tipAr: 'تصف من يحب التعلم وطرح الأسئلة.' },
    { word: 'Protect', ipa: '/prəˈtekt/', pos: 'Verb', meaningAr: 'يحمي', exampleEn: 'Trees help protect our planet Earth.', exampleAr: 'تساعد الأشجار على حماية كوكبنا الأرض.', tipAr: 'فعل مهم عند التحدث عن البيئة أو الأسرة.' },
    { word: 'Journey', ipa: '/ˈdʒɜːrni/', pos: 'Noun', meaningAr: 'رحلة', exampleEn: 'Learning English is a fun journey.', exampleAr: 'تعلم الإنجليزية رحلة ممتعة.', tipAr: 'تعني رحلة سفر أو رحلة تعلم.' },
    { word: 'Kindness', ipa: '/ˈkaɪndnəs/', pos: 'Noun', meaningAr: 'اللطف / الطيبة', exampleEn: 'Kindness makes everyone around you smile.', exampleAr: 'اللطف يجعل كل من حولك يبتسم.', tipAr: 'الاسم من الصفة kind (لطيف).' },
    { word: 'Discover', ipa: '/dɪˈskʌvər/', pos: 'Verb', meaningAr: 'يكتشف', exampleEn: 'Scientists discover amazing stars in space.', exampleAr: 'يكتشف العلماء نجوماً مذهلة في الفضاء.', tipAr: 'تشبه explore لكنها تعني إيجاد شيء جديد.' },
    { word: 'Energy', ipa: '/ˈenərdʒi/', pos: 'Noun', meaningAr: 'طاقة', exampleEn: 'Healthy food gives our body energy to play.', exampleAr: 'الطعام الصحي يمنح جسمنا طاقة للعب.', tipAr: 'تُستخدم للنشاط البدني وأيضاً للكهرباء.' },
    { word: 'Teamwork', ipa: '/ˈtiːmwɜːrk/', pos: 'Noun', meaningAr: 'العمل الجماعي', exampleEn: 'Teamwork helps us finish our project faster.', exampleAr: 'يساعدنا العمل الجماعي على إنهاء مشروعنا أسرع.', tipAr: 'كلمة مركبة من team + work.' },
    { word: 'Imagine', ipa: '/ɪˈmædʒɪn/', pos: 'Verb', meaningAr: 'يتخيل', exampleEn: 'Imagine flying to the moon in a rocket!', exampleAr: 'تخيّل أنك تطير إلى القمر في صاروخ!', tipAr: 'تُستخدم لفتح باب الإبداع والقصص.' },
  ],
  middle: [
    { word: 'Achieve', ipa: '/əˈtʃiːv/', pos: 'Verb', meaningAr: 'يحقق / ينجز', exampleEn: 'With daily practice, you can achieve your goals.', exampleAr: 'مع التدريب اليومي يمكنك تحقيق أهدافك.', tipAr: 'تأتي غالباً مع words مثل goals و success.' },
    { word: 'Concentrate', ipa: '/ˈkɒnsəntreɪt/', pos: 'Verb', meaningAr: 'يركّز', exampleEn: 'Turn off notifications to concentrate on your homework.', exampleAr: 'أغلق الإشعارات لتركّز في واجبك المدرسي.', tipAr: 'يأتي بعدها حرف الجر on.' },
    { word: 'Environment', ipa: '/ɪnˈvaɪrənmənt/', pos: 'Noun', meaningAr: 'البيئة', exampleEn: 'Recycling plastic helps keep the environment clean.', exampleAr: 'إعادة تدوير البلاستيك تساعد على إبقاء البيئة نظيفة.', tipAr: 'انتبه لحرف n الصامت تقريباً قبل m في الكتابة.' },
    { word: 'Experiment', ipa: '/ɪkˈsperɪmənt/', pos: 'Noun', meaningAr: 'تجربة علمية', exampleEn: 'We did an exciting chemistry experiment in the lab.', exampleAr: 'أجرينا تجربة كيمياء ممتعة في المختبر.', tipAr: 'تُستخدم في العلوم بمعنى تجربة معملية.' },
    { word: 'Confidence', ipa: '/ˈkɒnfɪdəns/', pos: 'Noun', meaningAr: 'الثقة بالنفس', exampleEn: 'Speaking English daily builds strong confidence.', exampleAr: 'التحدث بالإنجليزية يومياً يبني ثقة قوية بالنفس.', tipAr: 'الصفة منها confident (واثق).' },
    { word: 'Solution', ipa: '/səˈluːʃən/', pos: 'Noun', meaningAr: 'حلّ', exampleEn: 'Let us find a smart solution to this math problem.', exampleAr: 'دعنا نجد حلاً ذكياً لهذه المسألة الرياضية.', tipAr: 'الاسم من الفعل solve (يحل).' },
    { word: 'Improve', ipa: '/ɪmˈpruːv/', pos: 'Verb', meaningAr: 'يحسّن / يطوّر', exampleEn: 'Reading every night will improve your vocabulary.', exampleAr: 'القراءة كل ليلة ستحسّن مفرداتك.', tipAr: 'فعل أساسي في التطوير الشخصي والدراسي.' },
    { word: 'Challenge', ipa: '/ˈtʃælɪndʒ/', pos: 'Noun', meaningAr: 'تحدٍ', exampleEn: 'Every difficult challenge is a chance to grow.', exampleAr: 'كل تحدٍ صعب هو فرصة للنمو.', tipAr: 'تُستخدم كاسم وكفعل (يتحدى).' },
    { word: 'Organized', ipa: '/ˈɔːrɡənaɪzd/', pos: 'Adjective', meaningAr: 'منظّم', exampleEn: 'An organized notebook makes exam revision easy.', exampleAr: 'الدفتر المنظم يجعل مراجعة الاختبار سهلة.', tipAr: 'صفة تصف الأشخاص أو الملاحظات المرتبة.' },
    { word: 'Evidence', ipa: '/ˈevɪdəns/', pos: 'Noun', meaningAr: 'دليل / برهان', exampleEn: 'Always support your opinion with clear evidence.', exampleAr: 'ادعم رأيك دائماً بدليل واضح.', tipAr: 'اسم غير معدود في الإنجليزية (لا نجمعها بـ s).' },
  ],
  high: [
    { word: 'Analyze', ipa: '/ˈænəlaɪz/', pos: 'Verb', meaningAr: 'يحلّل', exampleEn: 'Students must analyze the poem’s main themes carefully.', exampleAr: 'يجب على الطلاب تحليل المحاور الرئيسية للقصيدة بعناية.', tipAr: 'كلمة محورية في أسئلة الاختبارات الثانوية.' },
    { word: 'Hypothesis', ipa: '/haɪˈpɒθəsɪs/', pos: 'Noun', meaningAr: 'فرضية علمية', exampleEn: 'The team tested their hypothesis through three trials.', exampleAr: 'اختبر الفريق فرضيته عبر ثلاث محاولات.', tipAr: 'الجمع غير المنتظم منها هو hypotheses.' },
    { word: 'Significant', ipa: '/sɪɡˈnɪfɪkənt/', pos: 'Adjective', meaningAr: 'مهم / ذو دلالة كبيرة', exampleEn: 'There was a significant increase in renewable energy.', exampleAr: 'كانت هناك زيادة كبيرة في الطاقة المتجددة.', tipAr: 'بديل أكاديمي قوي لكلمة big أو important.' },
    { word: 'Sustainable', ipa: '/səˈsteɪnəbl/', pos: 'Adjective', meaningAr: 'مستدام', exampleEn: 'Solar power is a clean and sustainable energy source.', exampleAr: 'الطاقة الشمسية مصدر طاقة نظيف ومستدام.', tipAr: 'مهمة جداً في مقالات البيئة والتنمية.' },
    { word: 'Perspective', ipa: '/pərˈspektɪv/', pos: 'Noun', meaningAr: 'منظور / وجهة نظر', exampleEn: 'History looks different from another perspective.', exampleAr: 'يبدو التاريخ مختلفاً من منظور آخر.', tipAr: 'تُستخدم في المقالات النقدية والجدلية.' },
    { word: 'Deduce', ipa: '/dɪˈdjuːs/', pos: 'Verb', meaningAr: 'يستنتج (منطقياً)', exampleEn: 'From the data, we can deduce the reaction rate.', exampleAr: 'من البيانات يمكننا استنتاج سرعة التفاعل.', tipAr: 'شائعة في الرياضيات والعلوم والاستيعاب المقروء.' },
    { word: 'Resilience', ipa: '/rɪˈzɪliəns/', pos: 'Noun', meaningAr: 'المرونة النفسية / الصمود', exampleEn: 'Resilience helps students bounce back from setbacks.', exampleAr: 'المرونة تساعد الطلاب على النهوض بعد العثرات.', tipAr: 'مفردة راقية ترفع درجة الكتابة في التعبير.' },
    { word: 'Evaluate', ipa: '/ɪˈvæljueɪt/', pos: 'Verb', meaningAr: 'يقيّم', exampleEn: 'Evaluate the strengths and weaknesses of this argument.', exampleAr: 'قيّم نقاط القوة والضعف في هذه الحجة.', tipAr: 'من أهم أفعال مهارات التفكير العليا.' },
    { word: 'Inevitable', ipa: '/ɪnˈevɪtəbl/', pos: 'Adjective', meaningAr: 'حتمي / لا مفر منه', exampleEn: 'Technological change is inevitable in modern society.', exampleAr: 'التغيير التقني حتمي في المجتمع الحديث.', tipAr: 'تأتي غالباً في المقالات الرأيية.' },
    { word: 'Coherent', ipa: '/kəʊˈhɪərənt/', pos: 'Adjective', meaningAr: 'مترابط ومنطقي', exampleEn: 'Write a coherent essay with clear transitions.', exampleAr: 'اكتب مقالاً مترابطاً بروابط واضحة.', tipAr: 'صفة أساسية لكتابة فقرات ممتازة.' },
  ],
  university: [
    { word: 'Paradigm', ipa: '/ˈpærədaɪm/', pos: 'Noun', meaningAr: 'نموذج فكري / إطار مرجعي', exampleEn: 'Artificial intelligence has caused a major paradigm shift in research.', exampleAr: 'أحدث الذكاء الاصطناعي تحولاً جذرياً في الإطار المرجعي للبحث العلمي.', tipAr: 'تنتهي بحرف g صامت قبل m.' },
    { word: 'Empirical', ipa: '/ɪmˈpɪrɪkl/', pos: 'Adjective', meaningAr: 'تجريبي / مبني على الملاحظة', exampleEn: 'The paper provides strong empirical support for the theory.', exampleAr: 'تقدم الورقة العلمية دعماً تجريبياً قوياً للنظرية.', tipAr: 'أساسية في منهجية البحث الجامعي.' },
    { word: 'Synthesize', ipa: '/ˈsɪnθəsaɪz/', pos: 'Verb', meaningAr: 'يدمج / يركّب الأفكار', exampleEn: 'A literature review must synthesize findings across multiple studies.', exampleAr: 'يجب أن تدمج مراجعة الأدبيات النتائج عبر عدة دراسات.', tipAr: 'تعني الجمع بين مصادر متعددة لتكوين رؤية جديدة.' },
    { word: 'Ubiquitous', ipa: '/juːˈbɪkwɪtəs/', pos: 'Adjective', meaningAr: 'منتشر في كل مكان', exampleEn: 'Cloud computing has become ubiquitous across modern enterprises.', exampleAr: 'أصبحت الحوسبة السحابية منتشرة في كل مكان في المؤسسات الحديثة.', tipAr: 'مفردة أكاديمية عالية المستوى (C1-C2).' },
    { word: 'Methodology', ipa: '/ˌmeθəˈdɒlədʒi/', pos: 'Noun', meaningAr: 'منهجية البحث', exampleEn: 'Chapter three outlines the quantitative methodology used.', exampleAr: 'يوضح الفصل الثالث المنهجية الكمية المستخدمة.', tipAr: 'اسم فصل أساسي في الأبحاث ومشاريع التخرج.' },
    { word: 'Corroborate', ipa: '/kəˈrɒbəreɪt/', pos: 'Verb', meaningAr: 'يؤيد / يثبت صحة دليل', exampleEn: 'Independent measurements corroborate the initial findings.', exampleAr: 'تؤكد القياسات المستقلة صحة النتائج الأولية.', tipAr: 'تُستخدم في الأوراق العلمية والقانونية.' },
    { word: 'Nuance', ipa: '/ˈnjuːɑːns/', pos: 'Noun', meaningAr: 'فارق دقيق / تفصيل لطيف', exampleEn: 'Translation requires capturing every cultural nuance.', exampleAr: 'تتطلب الترجمة التقاط كل فارق ثقافي دقيق.', tipAr: 'ممتازة عند مناقشة الأفكار المعقدة.' },
    { word: 'Mitigate', ipa: '/ˈmɪtɪɡeɪt/', pos: 'Verb', meaningAr: 'يخفف من حدة (مشكلة أو خطر)', exampleEn: 'Early planning can mitigate financial and technical risks.', exampleAr: 'يمكن للتخطيط المبكر أن يخفف المخاطر المالية والتقنية.', tipAr: 'تأتي غالباً مع risks أو impact.' },
    { word: 'Ambiguous', ipa: '/æmˈbɪɡjuəs/', pos: 'Adjective', meaningAr: 'غامض / يحتمل أكثر من معنى', exampleEn: 'Avoid ambiguous phrasing in research questionnaires.', exampleAr: 'تجنب الصياغات الغامضة في استبيانات البحث.', tipAr: 'الاسم منها ambiguity (الغموض).' },
    { word: 'Feasibility', ipa: '/ˌfiːzəˈbɪləti/', pos: 'Noun', meaningAr: 'الجدوى / قابلية التطبيق', exampleEn: 'We conducted a feasibility study before launching the prototype.', exampleAr: 'أجرينا دراسة جدوى قبل إطلاق النموذج الأولي.', tipAr: 'شائعة جداً في الهندسة والإدارة والأعمال.' },
  ],
};

export const INITIAL_SAVED_SUMMARIES = [
  {
    id: 'starter-photosynthesis',
    createdAt: '2026-12-01T10:00:00.000Z',
    stage: 'middle',
    title: 'عملية البناء الضوئي في النباتات',
    overview: 'عملية حيوية تحول فيها النباتات الخضراء الطاقة الضوئية إلى طاقة كيميائية مخزنة في سكر الجلوكوز، مع إطلاق الأكسجين الضروري للحياة.',
    keyPoints: [
      'تحدث العملية داخل البلاستيدات الخضراء (Chloroplasts) التي تحتوي على صبغة الكلوروفيل.',
      'المدخلات الأساسية: ضوء الشمس + الماء (H₂O) + ثاني أكسيد الكربون (CO₂).',
      'المخرجات الأساسية: سكر الجلوكوز (غذاء النبات) + غاز الأكسجين (O₂).',
      'تنقسم إلى تفاعلات ضوئية (تحتاج للضوء) وتفاعلات لاضوئية (دورة كالفن).',
      'تُعد المصدر الأساسي للأكسجين والغذاء في السلسلة الغذائية على كوكب الأرض.',
    ],
    keyTerms: [
      { term: 'الكلوروفيل', definition: 'الصبغة الخضراء المسؤولة عن امتصاص طاقة ضوء الشمس.' },
      { term: 'الثغور (Stomata)', definition: 'فتحات مجهرية في الأوراق تسمح بتبادل الغازات.' },
      { term: 'الجلوكوز (C₆H₁₂O₆)', definition: 'السكر البسيط الذي يصنعه النبات كغذاء ومصدر طاقة.' },
    ],
    eli5: 'تخيّل أن الورقة الخضراء مطبخ صغير وذكي جداً! النبات يأخذ الماء من التربة مثل كوب عصير، ويستنشق ثاني أكسيد الكربون من الهواء، ويستخدم أشعة الشمس مثل "الفرن" ليطبخ طعامه اللذيذ (السكر)، وكهدية جميلة لنا يطلق في الهواء غاز الأكسجين النقي الذي نتنفسه كل ثانية! 🌱☀️',
    academic: 'تُمثّل عملية البناء الضوئي (Photosynthesis) مساراً أيضياً بنائياً (Anabolic Pathway) يتم وفق المعادلة الكيميائية المتوازنة: 6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂. في المرحلة الضوئية على أغشية الثايلاكويد، يُحفّز امتصاص الفوتونات سلسلة نقل الإلكترون لتوليد ATP وNADPH وتحليل الماء ضوئياً. وفي المرحلة اللاضوئية داخل الستروما (دورة كالفن)، تُستغل هذه النواقل لتثبيت الكربون وبناء الكربوهيدرات.',
    studyTip: 'احفظ المعادلة بربط 3 مدخلات (شمس + ماء + CO₂) بـ 2 مخرجات (جلوكوز + O₂).',
    mindMap: {
      label: 'البناء الضوئي',
      children: [
        { label: 'المدخلات', children: [{ label: 'ضوء الشمس' }, { label: 'الماء H₂O' }, { label: 'ثاني أكسيد الكربون CO₂' }] },
        { label: 'مكان الحدوث', children: [{ label: 'البلاستيدات الخضراء' }, { label: 'صبغة الكلوروفيل' }] },
        { label: 'المراحل', children: [{ label: 'تفاعلات ضوئية' }, { label: 'دورة كالفن' }] },
        { label: 'المخرجات', children: [{ label: 'سكر الجلوكوز' }, { label: 'غاز الأكسجين O₂' }] },
      ],
    },
  },
  {
    id: 'starter-newton',
    createdAt: '2026-12-02T14:30:00.000Z',
    stage: 'high',
    title: 'قوانين نيوتن الثلاثة للحركة',
    overview: 'الأساس الكلاسيكي لعلم الميكانيكا الذي يفسر العلاقة بين القوة المؤثرة على الأجسام وحركتها وتسارعها.',
    keyPoints: [
      'القانون الأول (القصور الذاتي): يبقى الجسم الساكن ساكناً والمتحرك بسرعة ثابتة كما هو ما لم تؤثر عليه قوة محصلة.',
      'القانون الثاني (F = m × a): يتناسب التسارع طردياً مع القوة المحصلة وعكسياً مع كتلة الجسم.',
      'القانون الثالث (الفعل ورد الفعل): لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه.',
      'وحدة قياس القوة في النظام الدولي هي النيوتن (N = kg·m/s²).',
    ],
    keyTerms: [
      { term: 'القصور الذاتي', definition: 'ممانعة الجسم لتغيير حالته الحركية من سكون أو حركة.' },
      { term: 'القوة المحصلة', definition: 'المجموع الاتجاهي لجميع القوى المؤثرة على جسم واحد.' },
    ],
    eli5: 'تخيّل كرة قدم على العشب: لن تتحرك أبداً إلا إذا ركلتها (القانون الأول). وإذا ركلتها بقوة أكبر ستطير أسرع، لكن لو كانت كرة بولينج ثقيلة ستتحرك ببطء (القانون الثاني). وعندما تقفز للأعلى، قدماك تدفعان الأرض للأسفل فالأرض تدفعك للأعلى (القانون الثالث)! ⚽🚀',
    academic: 'تشكّل قوانين نيوتن حجر الأساس للميكانيكا الكلاسيكية في الأطر المرجعية القصورية (Inertial Frames). يُعرّف القانون الثاني ديناميكياً كمعدل تغير كمية الحركة الخطية بالنسبة للزمن (F = dp/dt)، والتي تختزل إلى F = ma عند ثبات الكتلة، بينما يؤسس القانون الثالث لمبدأ حفظ كمية الحركة في الأنظمة المعزولة.',
    studyTip: 'اربط كل قانون بكلمة مفتاحية: الأول = الكسل/القصور، الثاني = F=ma، الثالث = التبادل المتعاكس.',
    mindMap: {
      label: 'قوانين نيوتن',
      children: [
        { label: 'القانون الأول', children: [{ label: 'القصور الذاتي' }, { label: 'توازن القوى ΣF=0' }] },
        { label: 'القانون الثاني', children: [{ label: 'F = m × a' }, { label: 'التسارع والكتلة' }] },
        { label: 'القانون الثالث', children: [{ label: 'الفعل ورد الفعل' }, { label: 'مقدار متساوٍ واتجاه معاكس' }] },
      ],
    },
  },
];

export const INITIAL_FLASHCARDS = [
  { id: 'fc-1', deck: 'العلوم والأحياء', front: 'ما العضية المسؤولة عن عملية البناء الضوئي في الخلية النباتية؟', back: 'البلاستيدة الخضراء (Chloroplast) لاحتوائها على صبغة الكلوروفيل.', hint: 'تمنح الأوراق لونها الأخضر', status: 'review' },
  { id: 'fc-2', deck: 'الفيزياء', front: 'ما الصيغة الرياضية لقانون نيوتن الثاني للحركة؟', back: 'F = m × a (القوة المحصلة = الكتلة × التسارع)، وتُقاس القوة بوحدة النيوتن (N).', hint: 'يربط القوة بالكتلة والتسارع', status: 'mastered' },
  { id: 'fc-3', deck: 'الرياضيات', front: 'ما نص نظرية فيثاغورس للمثلث القائم الزاوية؟', back: 'مربع طول الوتر يساوي مجموع مربعي طولي ضلعي القائمة: c² = a² + b²', hint: 'تُطبق على المثلث القائم فقط', status: 'review' },
  { id: 'fc-4', deck: 'اللغة الإنجليزية', front: 'متى نستخدم Present Perfect (have/has + V3)؟', back: 'للحديث عن حدث وقع في الماضي ولا يزال أثره مستمراً في الحاضر، أو خبرات حياتية دون تحديد وقت.', hint: 'مثال: I have studied for two hours.', status: 'review' },
  { id: 'fc-5', deck: 'الكيمياء', front: 'ما الفرق بين الرقم الهيدروجيني للحمض والقاعدة (pH)؟', back: 'الأحماض لها pH أقل من 7، المتعادل يساوي 7 (مثل الماء النقي)، والقواعد أكبر من 7 حتى 14.', hint: 'المقياس من 0 إلى 14', status: 'mastered' },
  { id: 'fc-6', deck: 'التاريخ والجغرافيا', front: 'ما أهمية موقع خط الاستواء مناخياً؟', back: 'تتعامد عليه أشعة الشمس معظم السنة، مما يجعله منطقة عالية الحرارة وغزيرة الأمطار طوال العام.', hint: 'درجة عرضه 0°', status: 'review' },
];

export const INITIAL_TASKS = [
  { id: 't-1', title: 'مراجعة ملخص درس البناء الضوئي وحل 5 أسئلة', subject: 'العلوم', priority: 'high', pomodoros: 2, completed: false },
  { id: 't-2', title: 'حفظ 10 كلمات إنجليزية جديدة مع النطق', subject: 'الإنجليزية', priority: 'medium', pomodoros: 1, completed: false },
  { id: 't-3', title: 'حل 3 مسائل في المعادلات التربيعية', subject: 'الرياضيات', priority: 'high', pomodoros: 2, completed: true },
];

export const SAMPLE_LESSONS = {
  primary: 'الماء سر الحياة على كوكب الأرض. يتبخر الماء من البحار والأنهار بفعل حرارة الشمس، ثم يصعد إلى السماء ليكوّن الغيوم، وعندما يبرد يتساقط على شكل أمطار لتروي النباتات والإنسان والحيوان. هذه الرحلة تسمى دورة الماء في الطبيعة.',
  middle: 'الجهاز الهضمي يقوم بتحويل الطعام المعقد إلى عناصر غذائية بسيطة يسهل امتصاصها. يبدأ الهضم في الفم عبر الأسنان واللعاب (إنزيم الأميليز)، ثم ينتقل الطعام عبر المريء إلى المعدة حيث تفرز العصارة المعدية لهضم البروتينات، وتكتمل عملية الهضم والامتصاص في الأمعاء الدقيقة بواسطة الخملات المعوية.',
  high: 'قانون أوم في الفيزياء الكهربائية ينص على أن شدة التيار الكهربائي (I) المار في موصل فلزي تتناسب طردياً مع فرق الجهد (V) بين طرفيه عند ثبات درجة الحرارة، وذلك وفق العلاقة V = I × R حيث تمثل R المقاومة الكهربائية وتقاس بالأوم (Ω). في التوصيل على التوالي تتساوى شدة التيار وتُجمع المقاومات، بينما في التوصيل على التوازي يتساوى فرق الجهد وتقل المقاومة المكافئة.',
  university: 'تعتمد خوارزميات التعلم الآلي الخاضع للإشراف (Supervised Machine Learning) على تدريب نموذج رياضي باستخدام بيانات مُصنّفة لتقليل دالة الخسارة (Loss Function) عبر تقنيات التحسين مثل الانحدار التدرجي (Gradient Descent). يمثل التوازن بين الانحياز والتباين (Bias-Variance Tradeoff) تحدياً محورياً لمنع فرط التخصيص (Overfitting) وضمان قدرة النموذج على التعميم على بيانات جديدة.',
};

export const SAMPLE_PROBLEMS = [
  'حل المعادلة التربيعية التالية خطوة بخطوة: \u2066x² - 5x + 6 = 0\u2069',
  'سيارة كتلتها \u20661200 kg\u2069 تتسارع بمقدار \u20662.5 m/s²\u2069. احسب القوة المحصلة المؤثرة عليها وفق قانون نيوتن الثاني.',
  'إذا كانت مقاومة دائرة كهربائية \u20668 Ω\u2069 وفرق الجهد \u206624 V\u2069، فاحسب شدة التيار الكهربائي والقدرة المستهلكة.',
];

export const SAMPLE_ENGLISH_ESSAYS = [
  'Yesterday I go to the school library with my friend. We was very happy because we find a good book about space. He like science very much and he dont want to leave early. Studying every day make us more smart and help us achieve our dream.',
  'Technology have changed the way students learn today. Many student uses smartphones for read articles and watch educational videos. Although it is very useful, we must manages our time carefully so we doesnt get distracted.',
];

function extractSentences(text) {
  if (!text) return [];
  return text
    .split(/[.!؟?\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);
}

function inferTopicTitle(text, fileName, lang) {
  if (fileName) {
    return fileName.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
  }
  const clean = (text || '').trim();
  if (!clean) return lang === 'ar' ? 'ملخص الدرس الذكي' : 'Smart Lesson Summary';
  const firstLine = clean.split(/[.!؟?\n]/)[0].trim();
  return firstLine.length > 56 ? `${firstLine.slice(0, 56)}...` : firstLine;
}

export function buildDemoSummary({ text, fileName, stage = 'middle', lang = 'ar' }) {
  const stageMeta = STAGES[stage] || STAGES.middle;
  const sentences = extractSentences(text);
  const title = inferTopicTitle(text, fileName, lang);

  if (lang === 'en') {
    const points = sentences.length >= 2
      ? sentences.slice(0, 5)
      : [
          `Core concept of "${title}" broken down for ${stageMeta.en.name}.`,
          'Essential relationships, definitions, and cause-and-effect links identified.',
          'Key formulas, processes, or historical sequence organized for fast recall.',
          'Practical everyday applications to lock the concept into long-term memory.',
        ];
    return {
      title,
      overview: `Structured study guide for "${title}" adapted specifically for ${stageMeta.en.name} level.`,
      keyPoints: points,
      keyTerms: [
        { term: 'Core Principle', definition: `The foundational idea driving ${title}.` },
        { term: 'Key Mechanism', definition: 'How the main components interact step by step.' },
        { term: 'Exam Focus', definition: 'Common question patterns teachers test on this topic.' },
      ],
      eli5: `Imagine "${title}" like building with LEGO blocks! Each small idea snaps together in order so your brain can see the whole picture easily without memorizing boring paragraphs. Start with the biggest piece, connect the helpers, and suddenly everything clicks! 🧩✨`,
      academic: `From an analytical standpoint (${stageMeta.en.name}), "${title}" integrates structural principles with empirical/logical mechanisms. Mastering both the foundational definitions and their cross-topic implications enables high-precision reasoning in assessments and applied problem solving.`,
      studyTip: 'Review the mind map branches once aloud, then convert this summary into Flashcards for active recall!',
      mindMap: {
        label: title.slice(0, 28),
        children: [
          { label: 'Core Concept', children: [{ label: 'Main Definition' }, { label: 'Why It Matters' }] },
          { label: 'Key Elements', children: points.slice(0, 2).map((p, i) => ({ label: p.length > 30 ? `Point ${i + 1}: ${p.slice(0, 24)}...` : p })) },
          { label: 'Applications', children: [{ label: 'Real-Life Example' }, { label: 'Exam Strategy' }] },
        ],
      },
    };
  }

  const keyPoints = sentences.length >= 2
    ? sentences.slice(0, 5)
    : [
        `الفكرة المحورية في "${title}" مصاغة بما يناسب ${stageMeta.ar.name}.`,
        'تحديد العناصر والعلاقات الأساسية بين المفاهيم الرئيسية في الدرس.',
        'تبسيط القواعد والنتائج المهمة لسهولة استرجاعها قبل الاختبار.',
        'ربط المعلومات النظرية بأمثلة عملية من الحياة اليومية لترسيخ الفهم.',
      ];

  const eli5ByStage = {
    primary: `تخيّل درس "${title}" مثل قصة مغامرة ممتعة! كل معلومة هي بطل صغير يساعد البطل الذي بعده حتى نصل إلى النتيجة الجميلة في النهاية. عندما تربط كل خطوة بصورة في خيالك يصبح الحفظ لعبة سهلة وممتعة! 🌟🎈`,
    middle: `لنبسّط "${title}" كأننا نشرحه لصديق في 30 ثانية: لدينا فكرة أساسية واحدة تحرك باقي الأجزاء مثل تروس الساعة؛ إذا فهمت كيف يبدأ الجزء الأول ستستنتج باقي الدرس بسهولة تامة دون حفظ أصم! ⚙️💡`,
    high: `تخيل "${title}" كخريطة طريق واضحة للاختبار: كل قانون أو مفهوم فيها يجيب عن سؤال "لماذا يحدث هذا؟" و"كيف نقيسه؟". ركّز على السبب والنتيجة وستجيب عن أصعب أسئلة الفهم بثقة! 🎯✨`,
    university: `بأسلوب مبسّط وسريع (ELI5): جوهر "${title}" يدور حول آلية منظمة تحوّل المدخلات إلى مخرجات قابلة للتنبؤ؛ تماماً كنظام ذكي يوازن بين الكفاءة والدقة للوصول إلى أفضل نتيجة ممكنة. 🧠⚡`,
  };

  return {
    title,
    overview: `ملخص ذكي ومنظم لدرس "${title}" مصمم خصيصاً لمستوى ${stageMeta.ar.name}${fileName ? ` (مستخرج من الملف: ${fileName})` : ''}.`,
    keyPoints,
    keyTerms: [
      { term: 'المفهوم الأساسي', definition: `الفكرة المركزية التي يدور حولها درس "${title}".` },
      { term: 'العلاقة المنطقية', definition: 'الرابط السببي بين المعطيات والنتائج داخل الدرس.' },
      { term: 'نقطة الاختبار الذهبية', definition: 'الجزئية الأكثر تكراراً في أسئلة التقييم والمراجعة.' },
    ],
    eli5: eli5ByStage[stage] || eli5ByStage.middle,
    academic: `وفق المنظور الأكاديمي المخصص لـ ${stageMeta.ar.name}، يُحلَّل موضوع "${title}" عبر تفكيك بنيته المفاهيمية وربط عناصره ضمن إطار علمي متكامل. يتطلب الإتقان الكامل التمييز الدقيق بين الفرضيات والآليات والتطبيقات العملية، مع القدرة على توظيف المصطلحات العلمية بدقة في التحليل والاستنتاج.`,
    studyTip: 'نصيحة ذهبية: بعد قراءة النقاط، حوّل هذا الدرس بضغطة زر إلى بطاقات استذكار واختبار تجريبي لتثبيت المعلومة بنسبة 90%!',
    mindMap: {
      label: title.length > 26 ? `${title.slice(0, 26)}...` : title,
      children: [
        { label: 'الفكرة الرئيسية', children: [{ label: 'التعريف الجوهري' }, { label: 'الأهمية والتطبيق' }] },
        {
          label: 'المحاور الأساسية',
          children: keyPoints.slice(0, 3).map((pt, i) => ({
            label: pt.length > 30 ? `محور ${i + 1}: ${pt.slice(0, 22)}...` : pt,
          })),
        },
        { label: 'المراجعة والاختبار', children: [{ label: 'مصطلحات مفتاحية' }, { label: 'أسئلة متوقعة' }] },
      ],
    },
  };
}

export function buildDemoFlashcards({ topic, stage = 'middle', lang = 'ar', count = 5 }) {
  const cleanTopic = (topic || (lang === 'ar' ? 'المفاهيم الدراسية' : 'Study Concepts')).trim();
  const shortTopic = cleanTopic.length > 42 ? `${cleanTopic.slice(0, 42)}...` : cleanTopic;
  const sentences = extractSentences(cleanTopic);

  if (lang === 'en') {
    const cards = [
      { front: `What is the main concept of "${shortTopic}"?`, back: sentences[0] || `It describes the foundational mechanism and rules behind ${shortTopic}.`, hint: 'Focus on the core definition.' },
      { front: `Why is "${shortTopic}" important in your ${STAGES[stage]?.en.short} curriculum?`, back: 'It builds the analytical foundation needed for solving higher-level problems and exam questions.', hint: 'Think about real-world & exam relevance.' },
      { front: `Name two key elements involved in "${shortTopic}".`, back: sentences[1] || '1) Primary inputs/conditions, 2) The governing process or law leading to the outcome.', hint: 'Inputs → Process → Output.' },
      { front: `What is a common mistake students make when studying "${shortTopic}"?`, back: 'Memorizing steps blindly instead of understanding the cause-and-effect relationship.', hint: 'Always ask "Why?"' },
      { front: `Give a quick memory hook for "${shortTopic}".`, back: 'Summarize it in one visual mind map branch and explain it aloud in your own words.', hint: 'Active recall works best!' },
    ];
    return cards.slice(0, count).map((c, idx) => ({ ...c, id: `demo-fc-${Date.now()}-${idx}`, deck: shortTopic.slice(0, 24), status: 'review' }));
  }

  const cards = [
    { front: `ما الفكرة الأساسية في موضوع "${shortTopic}"؟`, back: sentences[0] || `يتناول هذا الموضوع المبادئ والقواعد الجوهرية التي تفسر آلية عمل "${shortTopic}" ونتائجه.`, hint: 'ركّز على التعريف الرئيسي' },
    { front: `ما أهم عنصرين أو مرحلتين يرتبطان بـ "${shortTopic}"؟`, back: sentences[1] || '1) المعطيات أو الشروط الأولية، 2) الآلية أو القانون الذي يحوّلها إلى النتيجة النهائية.', hint: 'مدخلات ← عملية ← مخرجات' },
    { front: `كيف تربط "${shortTopic}" بمثال من الواقع اليومي؟`, back: sentences[2] || `يمكن ملاحظة أثر "${shortTopic}" في التطبيقات العملية اليومية مما يجعل تذكّره أسهل أثناء الاختبار.`, hint: 'اربط المعلومة بصورة مألوفة' },
    { front: `ما الخطأ الشائع الذي يقع فيه الطلاب عند دراسة "${shortTopic}"؟`, back: 'الاعتماد على الحفظ السطحي دون فهم العلاقة السببية بين الأجزاء والنتائج.', hint: 'اسأل نفسك دائماً: لماذا؟' },
    { front: `كيف تضمن الدرجة الكاملة في أسئلة "${shortTopic}"؟`, back: 'بفهم المصطلحات المفتاحية، وحل أسئلة تطبيقية، ومراجعة البطاقات بانتظام.', hint: 'الاسترجاع النشط هو السر' },
  ];
  return cards.slice(0, count).map((c, idx) => ({ ...c, id: `demo-fc-${Date.now()}-${idx}`, deck: shortTopic.slice(0, 24), status: 'review' }));
}

export function buildDemoQuiz({ topic, stage = 'middle', type = 'mixed', count = 5, lang = 'ar' }) {
  const cleanTopic = (topic || (lang === 'ar' ? 'مراجعة عامة ذكية' : 'General Study Review')).trim();
  const shortTopic = cleanTopic.length > 40 ? `${cleanTopic.slice(0, 40)}...` : cleanTopic;
  const stageName = STAGES[stage]?.[lang]?.name || '';

  const mcqPoolAr = [
    {
      type: 'mcq',
      question: `أي من العبارات التالية يصف الهدف الأساسي من دراسة "${shortTopic}"؟`,
      options: [
        'فهم المبادئ الأساسية والقدرة على تطبيقها في مواقف جديدة',
        'حفظ الأرقام العشوائية دون معرفة معناها',
        'تجاهل العلاقات السببية بين عناصر الدرس',
        'الاكتفاء بقراءة العنوان فقط قبل الاختبار',
      ],
      correctIndex: 0,
      explanation: `في ${stageName}، الهدف الجوهري من دراسة "${shortTopic}" هو الفهم العميق للمبادئ الأساسية وتطبيقها لحل الأسئلة المتنوعة.`,
    },
    {
      type: 'mcq',
      question: `عند تحليل مسألة أو فكرة متعلقة بـ "${shortTopic}"، ما الخطوة الأولى الأصح؟`,
      options: [
        'تخمين الإجابة النهائية مباشرة',
        'تحديد المعطيات والمفاهيم الأساسية بدقة',
        'تجاوز قراءة المطلوب في السؤال',
        'الخلط بين المفاهيم المتشابهة',
      ],
      correctIndex: 1,
      explanation: 'تحديد المعطيات والمفاهيم الأساسية أولاً يمنع الأخطاء ويمهد للوصول إلى الاستنتاج الصحيح بسرعة.',
    },
    {
      type: 'mcq',
      question: `أي إستراتيجية مراجعة تُعد الأكثر فاعلية لتثبيت معلومات "${shortTopic}"؟`,
      options: [
        'قراءة الصفحة مرة واحدة بسرعة فقط',
        'استخدام الخرائط الذهنية وبطاقات الاستذكار والاختبار الذاتي',
        'السهر المتواصل دون فترات راحة',
        'ترك الأسئلة التطبيقية لآخر دقيقة',
      ],
      correctIndex: 1,
      explanation: 'تشير الدراسات التربوية إلى أن الاسترجاع النشط (Active Recall) والخرائط الذهنية تضاعف نسبة التذكر.',
    },
    {
      type: 'mcq',
      question: `ما العلاقة الصحيحة بين المفاهيم الفرعية والفكرة المركزية في "${shortTopic}"؟`,
      options: [
        'لا توجد علاقة بينها',
        'المفاهيم الفرعية تفسر وتدعم الفكرة المركزية وتوضّح تطبيقاتها',
        'المفاهيم الفرعية تتعارض مع الفكرة المركزية',
        'يمكن حذف الفكرة المركزية دون أثر',
      ],
      correctIndex: 1,
      explanation: 'تتكامل المفاهيم الفرعية لتبني الفكرة المركزية وتسهل استنتاج الإجابات حتى في الأسئلة غير المباشرة.',
    },
    {
      type: 'mcq',
      question: `في أسئلة الفهم والتطبيق حول "${shortTopic}"، ما الذي يميّز الإجابة النموذجية؟`,
      options: [
        'استخدام المصطلحات الدقيقة مع تعليل واضح ومنطقي',
        'الإطالة العشوائية دون ربط بالمطلوب',
        'نسيان ذكر السبب أو الوحدات القياسية',
        'تجاهل الأمثلة التوضيحية',
      ],
      correctIndex: 0,
      explanation: 'الإجابة النموذجية تجمع بين الدقة العلمية والتسلسل المنطقي الواضح.',
    },
  ];

  const tfPoolAr = [
    {
      type: 'tf',
      question: `صح أم خطأ: فهم العلاقة السببية بين عناصر "${shortTopic}" يساعد على تذكّر الدرس لوقت أطول من الحفظ الأصم.`,
      options: ['صح', 'خطأ'],
      correctIndex: 0,
      explanation: 'العبارة صحيحة! الدماغ يحتفظ بالمعلومات المترابطة منطقياً لفترة أطول بكثير من المعلومات المحفوظة عشوائياً.',
    },
    {
      type: 'tf',
      question: `صح أم خطأ: يمكن إتقان "${shortTopic}" بالكامل دون حل أي تدريبات أو أسئلة تطبيقية.`,
      options: ['صح', 'خطأ'],
      correctIndex: 1,
      explanation: 'العبارة خاطئة؛ التدريب العملي واختبار النفس يكشفان الفجوات المعرفية ويحولان الفهم إلى مهارة ثابتة.',
    },
    {
      type: 'tf',
      question: `صح أم خطأ: تقسيم درس "${shortTopic}" إلى نقاط رئيسية وخريطة ذهنية يقلل التشتت أثناء المراجعة.`,
      options: ['صح', 'خطأ'],
      correctIndex: 0,
      explanation: 'العبارة صحيحة؛ التنظيم البصري يقلل الحمل المعرفي ويسرّع استدعاء المعلومات.',
    },
    {
      type: 'tf',
      question: `صح أم خطأ: المذاكرة المتواصلة لساعات دون راحة أكثر إنتاجية من تقنية بومودورو (25 دقيقة تركيز + 5 دقائق راحة).`,
      options: ['صح', 'خطأ'],
      correctIndex: 1,
      explanation: 'العبارة خاطئة؛ فترات الراحة القصيرة تجدد طاقة الدماغ وتحافظ على مستوى التركيز عالياً.',
    },
    {
      type: 'tf',
      question: `صح أم خطأ: مراجعة الأخطاء وفهم سبب الإجابة الصحيحة جزء أساسي من التفوق في "${shortTopic}".`,
      options: ['صح', 'خطأ'],
      correctIndex: 0,
      explanation: 'العبارة صحيحة؛ تحليل كل خطأ يمنع تكراره في الاختبار الفعلي.',
    },
  ];

  const mcqPoolEn = [
    {
      type: 'mcq',
      question: `Which statement best describes the core goal of mastering "${shortTopic}"?`,
      options: [
        'Understanding underlying principles and applying them to new questions',
        'Memorizing disconnected words without context',
        'Skipping key definitions and relationships',
        'Reading only the title once before an exam',
      ],
      correctIndex: 0,
      explanation: `At the ${stageName} level, deep conceptual understanding lets you handle both direct and applied exam questions.`,
    },
    {
      type: 'mcq',
      question: `What is the smartest first step when tackling a problem on "${shortTopic}"?`,
      options: [
        'Guess immediately without reading closely',
        'Identify the given facts, terms, and exact question requirement',
        'Skip checking units or definitions',
        'Jump straight to unrelated formulas',
      ],
      correctIndex: 1,
      explanation: 'Listing known facts and key terms first prevents careless errors and reveals the right path.',
    },
    {
      type: 'mcq',
      question: `Which study strategy locks "${shortTopic}" into long-term memory fastest?`,
      options: [
        'Passive rereading while distracted',
        'Active recall with flashcards, mind maps, and practice quizzes',
        'Cramming all night without breaks',
        'Avoiding practice problems',
      ],
      correctIndex: 1,
      explanation: 'Active recall and spaced self-testing dramatically outperform passive rereading.',
    },
    {
      type: 'mcq',
      question: `How do sub-concepts relate to the main theme of "${shortTopic}"?`,
      options: [
        'They are completely unrelated',
        'They explain mechanisms, evidence, and applications of the main theme',
        'They contradict the central principle',
        'They can always be ignored',
      ],
      correctIndex: 1,
      explanation: 'Sub-concepts provide the logical structure that supports the main principle.',
    },
    {
      type: 'mcq',
      question: `What distinguishes a top-scoring explanation about "${shortTopic}"?`,
      options: [
        'Accurate terminology paired with clear cause-and-effect reasoning',
        'Long vague sentences with no structure',
        'Omitting steps and justifications',
        'Ignoring the question prompt',
      ],
      correctIndex: 0,
      explanation: 'Examiners reward clear logic, accurate terms, and direct answers to what was asked.',
    },
  ];

  const tfPoolEn = [
    {
      type: 'tf',
      question: `True or False: Understanding cause-and-effect in "${shortTopic}" improves retention far more than rote memorization.`,
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! Meaningful conceptual links help your brain retrieve knowledge accurately under exam pressure.',
    },
    {
      type: 'tf',
      question: `True or False: You can fully master "${shortTopic}" without ever testing yourself on practice questions.`,
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Practice questions expose blind spots and strengthen neural recall pathways.',
    },
    {
      type: 'tf',
      question: `True or False: Breaking "${shortTopic}" into a visual mind map reduces cognitive overload.`,
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! Visual chunking helps the brain organize complex lessons effortlessly.',
    },
    {
      type: 'tf',
      question: `True or False: Reviewing why an answer is right or wrong is unnecessary once you finish a quiz.`,
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Reviewing explanations is where the deepest learning actually happens.',
    },
    {
      type: 'tf',
      question: `True or False: Studying in focused Pomodoro blocks improves concentration on "${shortTopic}".`,
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! Short planned breaks prevent mental fatigue and sustain peak focus.',
    },
  ];

  const mcqPool = lang === 'en' ? mcqPoolEn : mcqPoolAr;
  const tfPool = lang === 'en' ? tfPoolEn : tfPoolAr;

  let combined = [];
  if (type === 'mcq') {
    combined = [...mcqPool, ...mcqPool];
  } else if (type === 'tf') {
    combined = [...tfPool, ...tfPool];
  } else {
    for (let i = 0; i < Math.max(mcqPool.length, tfPool.length); i++) {
      if (mcqPool[i]) combined.push(mcqPool[i]);
      if (tfPool[i]) combined.push(tfPool[i]);
    }
  }

  return {
    title: lang === 'en' ? `Practice Quiz: ${shortTopic}` : `اختبار تجريبي: ${shortTopic}`,
    questions: combined.slice(0, count).map((q, idx) => ({ ...q, id: `q-${idx + 1}` })),
  };
}

export function buildDemoSolution({ problem, fileName, stage = 'high', lang = 'ar' }) {
  const txt = (problem || '').toLowerCase();

  // Detect quadratic equation x^2 - 5x + 6 = 0
  if (txt.includes('x²') || txt.includes('x^2') || txt.includes('التربيعية') || txt.includes('quadratic')) {
    return {
      subject: lang === 'en' ? 'Algebra / Quadratic Equations' : 'الرياضيات — المعادلات التربيعية',
      givens: [
        lang === 'en' ? 'Quadratic equation in standard form: ax² + bx + c = 0' : 'المعادلة في الصورة القياسية: x² - 5x + 6 = 0',
        lang === 'en' ? 'Coefficients: a = 1, b = -5, c = 6' : 'المعاملات: a = 1 ، b = -5 ، c = 6',
      ],
      formula: 'ax² + bx + c = 0  ⇒  (x - r₁)(x - r₂) = 0   أو   x = (-b ± √(b² - 4ac)) / 2a',
      steps: [
        {
          title: lang === 'en' ? 'Step 1: Identify Coefficients' : 'الخطوة 1: تحديد المعاملات والتأكد من الصورة القياسية',
          detail: lang === 'en'
            ? 'Compare x² - 5x + 6 = 0 with ax² + bx + c = 0. We get a = 1, b = -5, and c = 6.'
            : 'نضع المعادلة في الصورة القياسية ax² + bx + c = 0، فتكون القيم: a = 1، b = -5، c = 6.',
        },
        {
          title: lang === 'en' ? 'Step 2: Find Two Factor Numbers' : 'الخطوة 2: التحليل إلى عاملين',
          detail: lang === 'en'
            ? 'Look for two numbers whose product is +6 and sum is -5. Those numbers are -2 and -3 because (-2) × (-3) = +6 and (-2) + (-3) = -5.'
            : 'نبحث عن عددين حاصل ضربهما (+6) ومجموعهما (-5). نجد أنهما (-2) و (-3) لأن: (-2)×(-3) = +6، و (-2)+(-3) = -5.',
        },
        {
          title: lang === 'en' ? 'Step 3: Write Factored Form' : 'الخطوة 3: كتابة المعادلة بعد التحليل',
          detail: lang === 'en'
            ? 'Rewrite the equation as: (x - 2)(x - 3) = 0.'
            : 'نعيد كتابة المعادلة على صورة حاصل ضرب قوسين: (x - 2)(x - 3) = 0.',
        },
        {
          title: lang === 'en' ? 'Step 4: Solve Each Factor' : 'الخطوة 4: مساواة كل قوس بالصفر',
          detail: lang === 'en'
            ? 'Either x - 2 = 0 ⇒ x = 2, OR x - 3 = 0 ⇒ x = 3.'
            : 'إما أن (x - 2 = 0) ومنها x = 2، أو أن (x - 3 = 0) ومنها x = 3.',
        },
        {
          title: lang === 'en' ? 'Step 5: Verify Both Roots' : 'الخطوة 5: التحقق من صحة الحل بالتعويض',
          detail: lang === 'en'
            ? 'For x = 2: 2² - 5(2) + 6 = 4 - 10 + 6 = 0 ✓. For x = 3: 3² - 5(3) + 6 = 9 - 15 + 6 = 0 ✓.'
            : 'عند x = 2: (4 - 10 + 6 = 0) ✓ | عند x = 3: (9 - 15 + 6 = 0) ✓',
        },
      ],
      finalAnswer: 'x = 2  ,  x = 3',
      checkTip: lang === 'en'
        ? 'Always substitute your final answers back into the original equation to be 100% sure!'
        : 'نصيحة للتحقق السريع: مجموع الجذرين (2+3=5) يساوي (-b/a)، وحاصل ضربهما (2×3=6) يساوي (c/a)!',
    };
  }

  // Detect Newton's 2nd law physics problem
  if (txt.includes('نيوتن') || txt.includes('كتلتها') || txt.includes('1200') || txt.includes('newton') || txt.includes('mass')) {
    return {
      subject: lang === 'en' ? 'Physics — Newton’s Second Law' : 'الفيزياء — قانون نيوتن الثاني',
      givens: [
        lang === 'en' ? 'Mass (m) = 1200 kg' : 'الكتلة (m) = 1200 kg',
        lang === 'en' ? 'Acceleration (a) = 2.5 m/s²' : 'التسارع (a) = 2.5 m/s²',
        lang === 'en' ? 'Required: Net Force (F)' : 'المطلوب: القوة المحصلة (F)',
      ],
      formula: 'F = m × a',
      steps: [
        {
          title: lang === 'en' ? 'Step 1: Verify SI Units' : 'الخطوة 1: التأكد من تجانس الوحدات الدولية (SI)',
          detail: lang === 'en'
            ? 'Mass is already in kilograms (kg) and acceleration is in m/s², so no unit conversion is needed.'
            : 'الكتلة بالكيلوجرام (kg) والتسارع بـ (m/s²)، إذن الوحدات جاهزة للتعويض المباشر دون تحويل.',
        },
        {
          title: lang === 'en' ? 'Step 2: Substitute Into Formula' : 'الخطوة 2: التعويض المباشر في قانون نيوتن الثاني',
          detail: 'F = m × a = 1200 × 2.5',
        },
        {
          title: lang === 'en' ? 'Step 3: Compute Carefully' : 'الخطوة 3: إجراء عملية الضرب بدقة',
          detail: lang === 'en'
            ? '1200 × 2 = 2400, and 1200 × 0.5 = 600. Adding them gives 2400 + 600 = 3000 N.'
            : 'نضرب: 1200 × 2 = 2400، ثم 1200 × 0.5 = 600، والمجموع = 3000 نيوتن (N).',
        },
      ],
      finalAnswer: 'F = 3000 N (3 kN)',
      checkTip: lang === 'en'
        ? 'Don’t forget the unit Newton (N = kg·m/s²) — units often carry marks in physics exams!'
        : 'لا تنسَ كتابة وحدة القياس "نيوتن (N)" لأنها أساسية لحصد الدرجة الكاملة في الفيزياء!',
    };
  }

  // Detect Ohm's law
  if (txt.includes('أوم') || txt.includes('مقاومة') || txt.includes('فولت') || txt.includes('ohm') || txt.includes('volt')) {
    return {
      subject: lang === 'en' ? 'Physics — Ohm’s Law & Electric Power' : 'الفيزياء — قانون أوم والقدرة الكهربائية',
      givens: [
        lang === 'en' ? 'Resistance (R) = 8 Ω' : 'المقاومة (R) = 8 Ω',
        lang === 'en' ? 'Voltage (V) = 24 V' : 'فرق الجهد (V) = 24 V',
        lang === 'en' ? 'Required: Current (I) and Power (P)' : 'المطلوب: شدة التيار (I) والقدرة الكهربائية (P)',
      ],
      formula: 'I = V / R   |   P = V × I',
      steps: [
        {
          title: lang === 'en' ? 'Step 1: Calculate Current Using Ohm’s Law' : 'الخطوة 1: حساب شدة التيار باستخدام قانون أوم',
          detail: 'I = V / R = 24 / 8 = 3 A (أمبير)',
        },
        {
          title: lang === 'en' ? 'Step 2: Calculate Electric Power' : 'الخطوة 2: حساب القدرة الكهربائية المستهلكة',
          detail: 'P = V × I = 24 × 3 = 72 W (واط)',
        },
        {
          title: lang === 'en' ? 'Step 3: Double-Check with Alternate Formula' : 'الخطوة 3: التحقق باستخدام قانون بديل للقدرة',
          detail: 'P = I² × R = (3)² × 8 = 9 × 8 = 72 W ✓',
        },
      ],
      finalAnswer: 'I = 3 A  |  P = 72 W',
      checkTip: lang === 'en'
        ? 'Remember the Ohm’s Law triangle: cover what you need to find (V on top, I and R at bottom).'
        : 'تذكّر مثلث قانون أوم: V في الأعلى، و I و R في الأسفل لتتذكر القسمة والضرب بسرعة!',
    };
  }

  // General structured step-by-step solver demo
  const stageLabel = STAGES[stage]?.[lang]?.name || '';
  return {
    subject: lang === 'en' ? `Smart Step-by-Step Analysis (${stageLabel})` : `تحليل علمي خطوة بخطوة (${stageLabel})`,
    givens: [
      problem ? `${lang === 'en' ? 'Input' : 'نص المسألة'}: ${problem.slice(0, 110)}` : `${lang === 'en' ? 'Uploaded image' : 'الصورة المرفوعة'}: ${fileName}`,
      lang === 'en' ? 'Identify all known numerical values, variables, and units.' : 'استخراج المعطيات الرقمية والمتغيرات والوحدات من نص أو صورة المسألة.',
    ],
    formula: lang === 'en' ? 'Stepwise Decomposition → Rule Selection → Verification' : 'تفكيك المعطيات ← اختيار القانون المناسب ← التعويض والتحقق',
    steps: [
      {
        title: lang === 'en' ? 'Step 1: Understand the Target' : 'الخطوة 1: فهم المطلوب بدقة',
        detail: lang === 'en'
          ? 'Read the problem carefully and highlight the exact quantity or proof requested.'
          : 'قراءة المسألة بتركيز وفصل المعطيات المعروفة عن المجهول المطلوب حسابه.',
      },
      {
        title: lang === 'en' ? 'Step 2: Select the Governing Rule' : 'الخطوة 2: اختيار القانون أو القاعدة العلمية',
        detail: lang === 'en'
          ? 'Match the known variables to the exact mathematical or scientific equation connecting them.'
          : 'اختيار العلاقة الرياضية أو العلمية التي تربط المعطيات بالمجهول مباشرة مع توحيد الوحدات.',
      },
      {
        title: lang === 'en' ? 'Step 3: Execute & Simplify Gradually' : 'الخطوة 3: التعويض والتبسيط التدريجي',
        detail: lang === 'en'
          ? 'Solve line-by-line keeping signs, parentheses, and units balanced at every stage.'
          : 'تنفيذ العمليات الحسابية سطراً بسطر مع الانتباه للأقواس والإشارات والأولويات الحسابية.',
      },
      {
        title: lang === 'en' ? 'Step 4: Sanity Check' : 'الخطوة 4: التحقق المنطقي من النتيجة',
        detail: lang === 'en'
          ? 'Check if the answer’s magnitude and units make physical/mathematical sense.'
          : 'التأكد من معقولية الناتج النهائي ومطابقته للوحدات والشروط المذكورة في المسألة.',
      },
    ],
    finalAnswer: lang === 'en'
      ? 'Ready for live exact calculation! Add your Gemini API Key in Settings for full symbolic & photo OCR solving of any custom problem.'
      : 'لحل أي مسألة مخصصة أو صورة مكتوبة بخط اليد بدقة رياضية فورية، أضف Gemini API Key من الإعدادات — أو جرّب أحد الأمثلة الجاهزة بالأعلى!',
    checkTip: lang === 'en'
      ? 'Try one of the sample math/physics buttons above to see full numeric calculations in Demo Mode!'
      : 'جرّب الضغط على أحد أمثلة الرياضيات أو الفيزياء بالأعلى لمشاهدة حل رقمي كامل في الوضع التجريبي!',
  };
}

const DEMO_PHRASEBOOK = {
  'hello': { ar: 'مرحباً', fr: 'Bonjour', es: 'Hola', de: 'Hallo', tr: 'Merhaba', it: 'Ciao', ja: 'こんにちは', zh: '你好', ko: '안녕하세요' },
  'thank you': { ar: 'شكراً لك', fr: 'Merci beaucoup', es: 'Muchas gracias', de: 'Vielen Dank', tr: 'Teşekkür ederim', it: 'Grazie mille', ja: 'ありがとうございます', zh: '非常感谢', ko: '감사합니다' },
  'good morning': { ar: 'صباح الخير', fr: 'Bonjour', es: 'Buenos días', de: 'Guten Morgen', tr: 'Günaydın', it: 'Buongiorno', ja: 'おはようございます', zh: '早上好', ko: '좋은 아침입니다' },
  'education is the key to success': {
    ar: 'التعليم هو مفتاح النجاح',
    fr: 'L’éducation est la clé du succès',
    es: 'La educación es la clave del éxito',
    de: 'Bildung ist der Schlüssel zum Erfolg',
    tr: 'Eğitim başarının anahtarıdır',
    it: 'L’istruzione è la chiave del successo',
    ja: '教育は成功の鍵です',
    zh: '教育是成功的关键',
    ko: '교육은 성공의 열쇠입니다',
  },
  'التعليم هو مفتاح النجاح': {
    en: 'Education is the key to success.',
    fr: 'L’éducation est la clé du succès.',
    es: 'La educación es la clave del éxito.',
    de: 'Bildung ist der Schlüssel zum Erfolg.',
    tr: 'Eğitim başarının anahtarıdır.',
    it: 'L’istruzione è la chiave del successo.',
    ja: '教育は成功の鍵です。',
    zh: '教育是成功的关键。',
    ko: '교육은 성공의 열쇠입니다.',
  },
  'مرحبا كيف حالك': {
    en: 'Hello, how are you?',
    fr: 'Bonjour, comment allez-vous ?',
    es: 'Hola, ¿cómo estás?',
    de: 'Hallo, wie geht es dir?',
    tr: 'Merhaba, nasılsın?',
  },
  'أحب التعلم والمذاكرة': {
    en: 'I love learning and studying.',
    fr: 'J’aime apprendre et étudier.',
    es: 'Me encanta aprender y estudiar.',
    de: 'Ich liebe es zu lernen und zu studieren.',
    tr: 'Öğrenmeyi ve ders çalışmayı seviyorum.',
  },
};

export function buildDemoTranslation({ text, sourceLang, targetLang }) {
  const normalized = (text || '').trim().toLowerCase().replace(/[.!?؟،]/g, '');
  const exactKey = Object.keys(DEMO_PHRASEBOOK).find((k) => k.toLowerCase() === normalized);
  const targetMeta = LANGUAGES_LIST.find((l) => l.code === targetLang) || LANGUAGES_LIST[1];

  if (exactKey && DEMO_PHRASEBOOK[exactKey][targetLang]) {
    return {
      translatedText: DEMO_PHRASEBOOK[exactKey][targetLang],
      pronunciation: targetLang === 'ar' ? 'نطق عربي فصيح واضح' : `Listen via TTS (${targetMeta.speech})`,
      alternatives: [DEMO_PHRASEBOOK[exactKey][targetLang]],
      notes: 'ترجمة فورية من القاموس الذكي المدمج — أضف Gemini API Key لترجمة أي نص طويل بسياق احترافي.',
    };
  }

  // Basic smart fallback for demo mode
  const isArabicInput = /[\u0600-\u06FF]/.test(text);
  let translatedText = '';
  if (targetLang === 'en' && isArabicInput) {
    translatedText = `[Smart Demo Translation to English]: "${text}" — Add your Gemini API Key in Settings for full live neural translation of any custom paragraph.`;
  } else if (targetLang === 'ar' && !isArabicInput) {
    translatedText = `[ترجمة الوضع التجريبي إلى العربية]: "${text}" — فعّل Gemini API Key من صفحة الإعدادات للحصول على ترجمة احترافية دقيقة لأي نص مهما كان طوله.`;
  } else {
    translatedText = `[${targetMeta.en} Demo]: ${text} — (Connect Gemini API Key in Settings for live translation across all 10+ languages).`;
  }

  return {
    translatedText,
    pronunciation: `Speech language: ${targetMeta.speech}`,
    alternatives: [
      targetLang === 'en' ? 'Tip: Try translating "التعليم هو مفتاح النجاح" or "أحب التعلم والمذاكرة" in Demo Mode!' : 'جرّب ترجمة "Education is the key to success" أو "Good morning" في الوضع التجريبي!',
    ],
    notes: `اللغة المصدر: ${sourceLang.toUpperCase()} ← اللغة الهدف: ${targetMeta.ar}`,
  };
}

export function buildDemoGrammarCheck({ text }) {
  const rules = [
    {
      pattern: /\bI go\b(?=.*yesterday|.*last|.*ago)/i,
      wrong: 'I go',
      correct: 'I went',
      type: 'الزمن (Verb Tense)',
      explanationAr: 'لوجود كلمة دالة على الماضي مثل Yesterday، يجب استخدام التصريف الثاني (الماضي البسيط) للفعل go وهو went.',
    },
    {
      pattern: /\bWe was\b/i,
      wrong: 'We was',
      correct: 'We were',
      type: 'توافق الفاعل والفعل (Subject-Verb Agreement)',
      explanationAr: 'الضمير الجمع We يأخذ دائماً were في الماضي وليس was (لأن was للمفرد فقط).',
    },
    {
      pattern: /\bwe find\b/i,
      wrong: 'we find',
      correct: 'we found',
      type: 'اتساق الأزمنة (Tense Consistency)',
      explanationAr: 'بما أن القصة في الزمن الماضي، نستخدم الماضي البسيط found بدلاً من المضارع find.',
    },
    {
      pattern: /\bHe like\b/i,
      wrong: 'He like',
      correct: 'He likes',
      type: 'المضارع البسيط (Present Simple -s)',
      explanationAr: 'مع الضمائر المفردة الغائبة (He / She / It) في المضارع البسيط نضيف s إلى نهاية الفعل ليصبح likes.',
    },
    {
      pattern: /\bdont\b/i,
      wrong: 'dont',
      correct: "doesn't",
      type: 'النفي وعلامات الترقيم (Negation & Apostrophe)',
      explanationAr: "مع الضمير He نستخدم doesn't (وليس don't)، ولا تنسَ الفاصلة العليا (') في الاختصار.",
    },
    {
      pattern: /\bmake us more smart\b/i,
      wrong: 'make us more smart',
      correct: 'makes us smarter',
      type: 'المقارنة وتوافق الفعل (Comparatives)',
      explanationAr: 'الصفة القصيرة smart نضيف لها -er في المقارنة فتصبح smarter بدلاً من more smart، والفعل مع المصدر (Studying) مفرد فيأخذ s (makes).',
    },
    {
      pattern: /\bhelp us achieve our dream\b/i,
      wrong: 'help us achieve our dream',
      correct: 'helps us achieve our dreams',
      type: 'توافق الفعل والجمع',
      explanationAr: 'الفعل معطوف على Studying (مفرد) فيأخذ s (helps)، ومع الضمير الجمع our الأفضل جمع dreams.',
    },
    {
      pattern: /\bTechnology have\b/i,
      wrong: 'Technology have',
      correct: 'Technology has',
      type: 'توافق الفاعل والفعل',
      explanationAr: 'كلمة Technology اسم غير معدود يُعامل معاملة المفرد، لذا يأخذ has وليس have.',
    },
    {
      pattern: /\bMany student uses\b/i,
      wrong: 'Many student uses',
      correct: 'Many students use',
      type: 'الجمع وتوافق الفعل',
      explanationAr: 'بعد Many يأتي اسم جمع (students)، والفاعل الجمع يأخذ الفعل بدون s (use).',
    },
    {
      pattern: /\bfor read\b/i,
      wrong: 'for read',
      correct: 'to read',
      type: 'حروف الجر والمصدر (Infinitive of Purpose)',
      explanationAr: 'للتعبير عن الغرض (لكي يقرأ) نستخدم to + الفعل في المصدر (to read) أو for + reading.',
    },
    {
      pattern: /\bmust manages\b/i,
      wrong: 'must manages',
      correct: 'must manage',
      type: 'الأفعال الناقصة (Modal Verbs)',
      explanationAr: 'بعد الأفعال الناقصة مثل must / can / should يأتي الفعل دائماً في المصدر بدون s (manage).',
    },
    {
      pattern: /\bwe doesnt\b/i,
      wrong: 'we doesnt',
      correct: "we don't",
      type: 'النفي (Negation)',
      explanationAr: "مع الضمير we نستخدم don't وليس doesn't، مع كتابة الفاصلة العليا.",
    },
    {
      pattern: /\ba ([aeiou][a-z]*)/i,
      wrong: 'a + vowel',
      correct: 'an + vowel',
      type: 'أدوات النكرة (Articles a/an)',
      explanationAr: 'نستخدم أداة النكرة an قبل الكلمات التي تبدأ بصوت علة (a, e, i, o, u) مثل an apple بدلاً من a apple.',
    },
  ];

  let corrected = text.trim();
  const issues = [];

  rules.forEach((rule) => {
    const match = corrected.match(rule.pattern);
    if (match) {
      const actualWrong = match[0];
      const replacement = rule.wrong === 'a + vowel' ? `an ${match[1]}` : rule.correct;
      corrected = corrected.replace(rule.pattern, replacement);
      issues.push({
        original: actualWrong,
        correction: replacement,
        type: rule.type,
        explanationAr: rule.explanationAr,
      });
    }
  });

  if (corrected && !/[.!?]$/.test(corrected)) {
    corrected += '.';
    issues.push({
      original: 'نهاية الجملة',
      correction: 'إضافة نقطة (.)',
      type: 'علامات الترقيم (Punctuation)',
      explanationAr: 'يجب إنهاء الجملة الخبرية في اللغة الإنجليزية بنقطة (.) لوضوح القراءة.',
    });
  }

  if (corrected && /^[a-z]/.test(corrected)) {
    corrected = corrected[0].toUpperCase() + corrected.slice(1);
    issues.push({
      original: text.trim()[0],
      correction: corrected[0],
      type: 'الحروف الكبيرة (Capitalization)',
      explanationAr: 'نبدأ الجملة الإنجليزية دائماً بحرف كبير (Capital Letter).',
    });
  }

  const score = Math.max(48, Math.min(98, 96 - issues.length * 8));

  return {
    correctedText: corrected,
    score,
    issues:
      issues.length > 0
        ? issues
        : [
            {
              original: 'ممتاز!',
              correction: 'لا توجد أخطاء واضحة',
              type: 'تقييم إيجابي',
              explanationAr: 'كتابتك منظمة وصحيحة بشكل رائع! جرّب ربط Gemini API Key في الإعدادات للحصول على تدقيق أسلوبي وأكاديمي متعمق.',
            },
          ],
    tipsAr: [
      'اقرأ الفقرة بصوت مرتفع بعد التصحيح لتعتاد أذنك على التركيب الصحيح.',
      'استخدم أدوات ربط مثل However و Therefore و Moreover لرفع جودة الكتابة.',
    ],
  };
}

export function buildDemoChatReply({ userMessage, scenario = 'daily', stage = 'middle' }) {
  const trimmed = (userMessage || '').trim();
  let correction = null;
  let fixed = trimmed;

  if (/\bi am agree\b/i.test(trimmed)) {
    fixed = trimmed.replace(/\bi am agree\b/i, 'I agree');
    correction = {
      original: trimmed,
      corrected: fixed,
      noteAr: 'في الإنجليزية الفعل agree لا يأخذ am قبله! نقول "I agree" وليس "I am agree".',
    };
  } else if (/\bi go\b/i.test(trimmed) && /\byesterday|last\b/i.test(trimmed)) {
    fixed = trimmed.replace(/\bi go\b/i, 'I went');
    correction = {
      original: trimmed,
      corrected: fixed,
      noteAr: 'عند الحديث عن الماضي (yesterday / last) نستخدم الماضي البسيط "I went" بدلاً من "I go".',
    };
  } else if (/\bhe don'?t\b/i.test(trimmed)) {
    fixed = trimmed.replace(/\bhe don'?t\b/i, "he doesn't");
    correction = {
      original: trimmed,
      corrected: fixed,
      noteAr: "مع المفرد الغائب He/She/It نستخدم doesn't بدلاً من don't.",
    };
  } else if (trimmed.length > 2 && /^[a-z]/.test(trimmed)) {
    fixed = trimmed[0].toUpperCase() + trimmed.slice(1);
    correction = {
      original: trimmed,
      corrected: fixed,
      noteAr: 'ملاحظة لطيفة: تذكّر البدء بحرف كبير (Capital Letter) في بداية الجملة الإنجليزية!',
    };
  }

  const repliesByScenario = {
    daily: [
      "That's awesome! Tell me more about your daily routine. What is your favorite time of the day to study?",
      'Great job expressing yourself in English! What did you enjoy doing most this week?',
      'Interesting! How do you usually balance studying and relaxing with friends or family?',
    ],
    school: [
      'Nice point! Which school subject excites you the most right now, and why?',
      'You are doing wonderfully! If you could design a new class for your school, what would it teach?',
      'That sounds really productive! How do you usually prepare before an important exam?',
    ],
    travel: [
      'Traveling is such a great topic! Which country would you love to visit first and what would you see there?',
      'Sounds like an amazing trip! Imagine you just arrived at the airport—how would you ask for directions to your hotel?',
    ],
    interview: [
      'Very clear answer! In an interview, giving a specific example makes your response even stronger. Can you share one achievement you are proud of?',
      'Well articulated! What is one strength you bring to a team, and one skill you are actively improving?',
    ],
  };

  const pool = repliesByScenario[scenario] || repliesByScenario.daily;
  const replyEn = pool[Math.floor(Math.random() * pool.length)];

  return {
    replyEn,
    replyArHint:
      stage === 'primary'
        ? 'نصيحة سريعة: أجب بجملة قصيرة وواضحة مثل "I like..." أو "My favorite is..."!'
        : 'حاول الإجابة بجملتين مترابطتين واستخدام كلمة جديدة من قاموسك اليومي!',
    correction,
    suggestions: [
      'My favorite subject is science because I love experiments.',
      'I usually study in the evening using a Pomodoro timer.',
      'Could you teach me a more natural way to say that?',
    ],
  };
}
