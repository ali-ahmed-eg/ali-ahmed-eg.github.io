/* المنهج على شكل فصول — كل فصل مدخل واحد، وجواه فيديو أو أكتر */
window.SUBJECTS = [
  {
    id: 'arabic', code: 'AR', name: 'اللغة العربية',
    teacher: 'أ. محمد صلاح', channel: 'بسطتهالك', channelUrl: 'https://www.youtube.com/@mohamedsalah.basthalk',
    chapters: [
      { n: 1, name: 'النحو', exam: 1, parts: [
        { t: 'المحاضرة التأسيسية في النحو ٢٠٢٧', dur: '3:13:07', vid: '1l6-MzGJ5DA' }
      ] },
      { n: 2, name: 'البلاغة', exam: 2, parts: [
        { t: 'المحاضرة التأسيسية في البلاغة ٢٠٢٧', dur: '2:49:33', vid: 'xpndcdEmJVs' }
      ] },
      { n: 3, name: 'الأدب', exam: 3, teacher: 'عبدالله الشهاوي', year: '2026', parts: [
        { t: 'مراجعة منهج الأدب بالكامل', dur: '2:50:43', vid: 'UM1HeLStQJw' }
      ] },
      { n: 4, name: 'النصوص', exam: 4, year: '2026', parts: [
        { t: 'النصوص من واقع امتحانات الثانوية', dur: '1:45:38', vid: '01zzhF_7xJA' }
      ] },
      { n: 5, name: 'القراءة', exam: 5, year: '2026', parts: [
        { t: 'القراءة من واقع امتحانات الثانوية', dur: '1:16:18', vid: '9HTBz7MOvks' }
      ] },
      { n: 6, name: 'القصة: الأيام لطه حسين', exam: 6, teacher: 'اشرحلي يافندم', year: '2026', parts: [
        { t: 'قصة الأيام كاملة', dur: '0:51:08', vid: 'BGxJZqWN0jY' }
      ] }
    ]
  },
  {
    id: 'biology', code: 'BIO', name: 'الأحياء',
    teacher: 'عبد الرحمن الباز', channel: 'Mr.Abdelrahman Elbaz', channelUrl: 'https://www.youtube.com/@mr.abdelrahmanelbaz',
    chapters: [
      { n: 1, name: 'الفصل الأول: الدعامة والحركة', exam: 2, parts: [
        { t: 'الفصل الأول كامل — الدعامة والحركة', dur: '3:25:17', vid: 'Nhf0ibXCOic' }
      ] },
      { n: 2, name: 'الفصل الثاني: التنسيق الهرموني', exam: 3, parts: [
        { t: 'مقدمة الهرمونات والهرمونات النباتية', dur: '1:49:24', vid: 'CXlwSKmNwic' },
        { t: 'الغدة الدرقية وجارات الدرقية والكظرية', dur: '1:52:07', vid: 'Vj2oxMwEoho' },
        { t: 'البنكرياس والمناسل وهرمونات القناة الهضمية', dur: '1:24:52', vid: 'HIx1nXsRldE' },
        { t: 'ورشة الهرمونات كاملة — شرح وحل', dur: '3:34:41', vid: 'G75W3goRc9k' }
      ] },
      { n: 3, name: 'الفصل الثالث: التكاثر', exam: 4, parts: [
        { t: 'التكاثر اللاجنسي', dur: '2:57:48', vid: 'FP-oobMaw88' },
        { t: 'الاقتران ودورة حياة البلازموديوم والسراخس', dur: '3:05:04', vid: '5VvMroJH4JM' },
        { t: 'التكاثر في النباتات الزهرية', dur: '1:39:52', vid: 'jKHpwuh14jw' },
        { t: 'التلقيح والإخصاب', dur: '1:07:54', vid: '_5-pdHE6uBE' },
        { t: 'الجهاز التناسلي الذكري', vid: 'F42pOYGlXWo' }
      ] },
      { n: 4, name: 'الفصل الرابع: المناعة', exam: 5, teacher: 'أ/ أمنية السعيد', year: '2026', parts: [
        { t: 'شرح المناعة في الإنسان', dur: '1:05:39', vid: 'TrDQUUl-MBI' }
      ] },
      { n: 5, name: 'الفصل الخامس: الحمض النووي DNA', exam: 6, teacher: 'هشام غنيم', year: '2026', parts: [
        { t: 'أقوى مراجعة DNA', dur: '2:22:01', vid: 'r2Qz9hKfjBg' }
      ] },
      { n: 6, name: 'الفصل السادس: الأحماض النووية وتخليق البروتين', exam: 7, teacher: 'د. هشام عبد الحكيم', year: '2026', parts: [
        { t: 'بداية فصل RNA وتخليق البروتين', dur: '0:52:45', vid: 'Wz8LVb940wU' }
      ] },
      { n: 7, name: 'الفصل السابع: الأحياء وعلوم الأرض', exam: 8, parts: [
        { t: 'مكونات كوكب الأرض', dur: '1:34:00', vid: 'pUMKoYN-_Ow' },
        { t: 'المعادن', dur: '1:29:39', vid: 'HKG11iZf948' },
        { t: 'الفوالق والفواصل', dur: '1:13:16', vid: 'UMF5mxoHf2k' },
        { t: 'أسطح عدم التوافق', dur: '0:52:10', vid: '4bt5n4YiyPo' }
      ] }
    ]
  },
  {
    id: 'chemistry', code: 'CH', name: 'الكيمياء',
    teacher: 'د. عبدالله حبشي', channel: 'Abdullah Habashy', channelUrl: 'https://www.youtube.com/@Abdullah-Habashy',
    chapters: [
      { n: 1, name: 'الفصل الأول: العناصر الانتقالية', exam: 1, parts: [
        { t: 'معسكر الباب الأول كامل', dur: '3:52:49', vid: 'k945xuEgHEA' },
        { t: 'تأسيس: بنية الذرة والنظائر', dur: '0:27:31', vid: '13gzRxNZWYA' }
      ] },
      { n: 2, name: 'الفصل الثاني: الكاتيونات والأنيونات', exam: 2, year: '2026', parts: [
        { t: 'شرح نظري الباب الثاني بالكامل', dur: '5:24:14', vid: '90GSWcGsWHQ' }
      ] },
      { n: 3, name: 'الفصل الثالث: الاتزان الكيميائي', exam: 3, year: '2026', parts: [
        { t: 'الاتزان الكيميائي — الدرس الأول', dur: '3:09:35', vid: 'gDnb3_-MgGo' },
        { t: 'الاتزان الأيوني بالكامل', dur: '2:16:01', vid: '4kX8BcNjuxk' }
      ] },
      { n: 4, name: 'الفصل الرابع: الكيمياء الكهربية', exam: 4, year: '2026', parts: [
        { t: 'مقدمة الكيمياء الكهربية وخلية دانيال', dur: '2:13:26', vid: 'ZL4RgsTCoTQ' },
        { t: 'قطب الهيدروجين ومتسلسلة الجهود', dur: '2:25:47', vid: '8dV_O9VPF2I' },
        { t: 'الخلايا التحليلية وقانون فاراداي', dur: '2:35:36', vid: 'jN9Xd4_zQHw' },
        { t: 'الخلايا الأولية والثانوية وتآكل المعادن', dur: '3:05:13', vid: 'V33shEVVFjI' }
      ] },
      { n: 5, name: 'الفصل الخامس: الكيمياء العضوية', exam: 5, year: '2026', parts: [
        { t: 'مشتقات الهيدروكربونات', dur: '1:34:06', vid: 'G1c9-jUh5UM' },
        { t: 'الألكاينات', dur: '1:28:27', vid: 'wle9t-K5ZJ8' }
      ] }
    ]
  },
  {
    id: 'physics', code: 'PH', name: 'الفيزياء',
    teacher: 'م/ علي مصطفى', channel: 'Eng Ali Mostafa', channelUrl: 'https://www.youtube.com/@Eng.Ali.Mostafa',
    chapters: [
      { n: 1, name: 'الفصل الأول: التيار الكهربي وقانون أوم', exam: 1, parts: [
        { t: 'شرح التيار الكهربي وقانون أوم — الجزء الأول', dur: '2:23:34', vid: 'QwHfIDfL8jI' }
      ] },
      { n: 2, name: 'الفصل الثاني: التأثير المغناطيسي للتيار الكهربي', exam: 2, parts: [
        { t: 'التأثير المغناطيسي ومجال السلك — المحاضرة الأولى', dur: '4:52:26', vid: '0DzgI3XPZ6U' },
        { t: 'الملف الدائري — تابع التأثير المغناطيسي', dur: '2:45:32', vid: 't7H7-7lHXmI' },
        { t: 'الملف اللولبي', dur: '2:17:18', vid: 'gSB8mRh8LlI' }
      ] },
      { n: 3, name: 'الفصل الثالث: الحث الكهرومغناطيسي', exam: 3, year: '2026', parts: [
        { t: 'الحث الكهرومغناطيسي وقاعدة لنز والتيار المستحث', dur: '4:20:42', vid: 'vS4FH4_hT4Q' }
      ] },
      { n: 4, name: 'الفصل الرابع: دوائر التيار المتردد', exam: 4, year: '2026', parts: [
        { t: 'الأميتر الحراري ودوائر التيار المتردد', dur: '3:46:29', vid: 'ggvZ0rRW4rI' },
        { t: 'تابع دوائر التيار المتردد RC - RL - RCL', dur: '2:11:47', vid: 'HIhwMpFGobk' }
      ] },
      { n: 5, name: 'الوحدة الثانية: الفيزياء الحديثة', exam: 5, year: '2026', parts: [
        { t: 'إشعاع الجسم الأسود — المحاضرة الأولى', dur: '3:58:53', vid: 'YYvDf2pjc7E' },
        { t: 'ظاهرة كومتون والطبيعة الموجية للجسيم', dur: '2:13:20', vid: 'Dqw1hbsIr1o' },
        { t: 'الأطياف الذرية — المحاضرة الثالثة', dur: '2:50:34', vid: 'RxGTs-UqOiw' },
        { t: 'الترانزستور والإلكترونيات التناظرية والرقمية', dur: '2:34:39', vid: 'MBHhe47hThE' }
      ] }
    ]
  },
  {
    id: 'english', code: 'EN', name: 'English',
    teacher: 'مستر محمود رضوان', channel: 'إنجلشاوي', channelUrl: 'https://www.youtube.com/results?search_query=%D8%A7%D9%86%D8%AC%D9%84%D8%B4%D8%A7%D9%88%D9%8A',
    chapters: [
      { n: 1, name: 'Unit 1', exam: 1, year: '2026', parts: [
        { t: 'Unit 1 Review — كلمات وجرامر ومستويات عليا', dur: '1:54:06', vid: 'Cc4_XNLOcUE' }
      ] },
      { n: 2, name: 'Unit 2', exam: 2, year: '2026', parts: [
        { t: 'مراجعة الوحدة الثانية — Reported speech', dur: '2:04:03', vid: 'ymz4m73EFOM' }
      ] },
      { n: 3, name: 'Unit 3', exam: 3, year: '2026', parts: [
        { t: 'مراجعة الوحدة الثالثة — Deduction', dur: '2:27:20', vid: 'Si85N_rpdpg' }
      ] },
      { n: 4, name: 'Unit 4: Marine life', exam: 4, year: '2026', parts: [
        { t: 'مراجعة الوحدة الرابعة — Compound adjectives', dur: '2:03:40', vid: '40IO7VGw17o' }
      ] },
      { n: 5, name: 'Unit 5: From muscles to mindset', exam: 5, year: '2026', parts: [
        { t: 'مراجعة الوحدة الخامسة — Causative', dur: '1:37:18', vid: 'k99hLOAkJAs' }
      ] },
      { n: 6, name: 'Unit 6: Let\u2019s hang out', exam: 6, year: '2026', parts: [
        { t: 'مراجعة الوحدة السادسة — Reported questions', dur: '1:58:38', vid: 'suBeCLtgGbg' }
      ] }
    ]
  }
];
