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
      { n: 4, name: 'النصوص', year: '2026', parts: [
        { t: 'النصوص من واقع امتحانات الثانوية', dur: '1:45:38', vid: '01zzhF_7xJA' }
      ] },
      { n: 5, name: 'القراءة', year: '2026', parts: [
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
      { n: 2, name: 'الفصل الثاني: الكاتيونات والأنيونات', parts: [] },
      { n: 3, name: 'الفصل الثالث', parts: [], unsure: true },
      { n: 4, name: 'الفصل الرابع: الكيمياء الكهربية', exam: 4, year: '2026', parts: [
        { t: 'مقدمة الكيمياء الكهربية وخلية دانيال', dur: '2:13:26', vid: 'ZL4RgsTCoTQ' },
        { t: 'قطب الهيدروجين ومتسلسلة الجهود', dur: '2:25:47', vid: '8dV_O9VPF2I' },
        { t: 'الخلايا التحليلية وقانون فاراداي', dur: '2:35:36', vid: 'jN9Xd4_zQHw' },
        { t: 'الخلايا الأولية والثانوية وتآكل المعادن', dur: '3:05:13', vid: 'V33shEVVFjI' }
      ] },
      { n: 5, name: 'الفصل الخامس: الكيمياء العضوية', exam: 5, year: '2026', parts: [
        { t: 'مشتقات الهيدروكربونات', dur: '1:34:06', vid: 'G1c9-jUh5UM' }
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
      { n: 2, name: 'الفصل الثاني: التأثير المغناطيسي للتيار الكهربي', parts: [] },
      { n: 3, name: 'الفصل الثالث: الحث الكهرومغناطيسي', parts: [] },
      { n: 4, name: 'الفصل الرابع: دوائر التيار المتردد', parts: [] },
      { n: 5, name: 'الوحدة الثانية: الفيزياء الحديثة', parts: [] }
    ]
  },
  {
    id: 'english', code: 'EN', name: 'English',
    teacher: 'مستر عمرو رجب', channel: 'amroragab', channelUrl: 'https://www.youtube.com/@amroragab',
    chapters: [
      { n: 1, name: 'Unit 1', exam: 1, parts: [
        { t: 'Complete Unit 1 Grammar', dur: '1:03:59', vid: '8XcEmn5iG44' },
        { t: 'Unit 1 Review', vid: 'cXt3FKRrKs' }
      ] },
      { n: 2, name: 'Unit 2', parts: [] },
      { n: 3, name: 'Unit 3', parts: [] },
      { n: 4, name: 'Unit 4: Marine life', parts: [] },
      { n: 5, name: 'Unit 5: From muscles to mindset', parts: [] },
      { n: 6, name: 'Unit 6: Let\u2019s hang out', parts: [] }
    ]
  }
];
