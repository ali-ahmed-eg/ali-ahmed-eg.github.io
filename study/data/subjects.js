/* المنهج على شكل فصول — كل فصل مدخل واحد، وجواه فيديو أو أكتر */
window.SUBJECTS = [
  {
    id: 'arabic', code: 'AR', name: 'اللغة العربية',
    teacher: 'أ. محمد صلاح', channel: 'بسطتهالك', channelUrl: 'https://www.youtube.com/@mohamedsalah.basthalk',
    chapters: [
      { n: 1, name: 'النحو', exam: 1, parts: [
        { t: 'المحاضرة التأسيسية في النحو ٢٠٢٧', dur: '3:13:07', vid: '1l6-MzGJ5DA' }
      ] },
      { n: 2, name: 'البلاغة', parts: [
        { t: 'المحاضرة التأسيسية في البلاغة ٢٠٢٧', dur: '2:49:33', vid: 'xpndcdEmJVs' }
      ] },
      { n: 3, name: 'الأدب', parts: [] },
      { n: 4, name: 'النصوص', parts: [] },
      { n: 5, name: 'القراءة', parts: [] },
      { n: 6, name: 'القصة: الأيام لطه حسين', parts: [] }
    ]
  },
  {
    id: 'biology', code: 'BIO', name: 'الأحياء',
    teacher: 'عبد الرحمن الباز', channel: 'Mr.Abdelrahman Elbaz', channelUrl: 'https://www.youtube.com/@mr.abdelrahmanelbaz',
    chapters: [
      { n: 1, name: 'الفصل الأول: الدعامة والحركة', exam: 2, parts: [
        { t: 'الفصل الأول كامل — الدعامة والحركة', vid: 'Nhf0ibXCOic' }
      ] },
      { n: 2, name: 'الفصل الثاني: التنسيق الهرموني', parts: [
        { t: 'مقدمة الهرمونات والهرمونات النباتية', vid: 'CXlwSKmNwic' },
        { t: 'الغدة الدرقية وجارات الدرقية والكظرية', vid: 'Vj2oxMwEoho' },
        { t: 'البنكرياس والمناسل وهرمونات القناة الهضمية', vid: 'HIx1nXsRldE' },
        { t: 'ورشة الهرمونات كاملة — شرح وحل', vid: 'G75W3goRc9k' }
      ] },
      { n: 3, name: 'الفصل الثالث: التكاثر', parts: [
        { t: 'التكاثر اللاجنسي', vid: 'FP-oobMaw88' },
        { t: 'الاقتران ودورة حياة البلازموديوم والسراخس', vid: '5VvMroJH4JM' },
        { t: 'التكاثر في النباتات الزهرية', vid: 'jKHpwuh14jw' },
        { t: 'التلقيح والإخصاب', vid: '_5-pdHE6uBE' },
        { t: 'الجهاز التناسلي الذكري', vid: 'F42pOYGlXWo' }
      ] },
      { n: 4, name: 'الفصل الرابع: المناعة', parts: [] },
      { n: 5, name: 'الفصل الخامس: الحمض النووي DNA', parts: [] },
      { n: 6, name: 'الفصل السادس: الأحماض النووية وتخليق البروتين', parts: [] },
      { n: 7, name: 'الفصل السابع: الأحياء وعلوم الأرض', parts: [
        { t: 'مكونات كوكب الأرض', vid: 'pUMKoYN-_Ow' },
        { t: 'المعادن', vid: 'HKG11iZf948' },
        { t: 'الفوالق والفواصل', vid: 'UMF5mxoHf2k' },
        { t: 'أسطح عدم التوافق', vid: '4bt5n4YiyPo' }
      ] }
    ]
  },
  {
    id: 'chemistry', code: 'CH', name: 'الكيمياء',
    teacher: 'د. عبدالله حبشي', channel: 'Abdullah Habashy', channelUrl: 'https://www.youtube.com/@Abdullah-Habashy',
    chapters: [
      { n: 1, name: 'الفصل الأول: العناصر الانتقالية', parts: [
        { t: 'معسكر الباب الأول كامل', vid: 'k945xuEgHEA' },
        { t: 'تأسيس: بنية الذرة والنظائر', vid: '13gzRxNZWYA' }
      ] },
      { n: 2, name: 'الفصل الثاني: الكاتيونات والأنيونات', parts: [] },
      { n: 3, name: 'الفصل الثالث', parts: [], unsure: true },
      { n: 4, name: 'الفصل الرابع: الكيمياء الكهربية', parts: [] },
      { n: 5, name: 'الفصل الخامس: الكيمياء العضوية', parts: [] }
    ]
  },
  {
    id: 'physics', code: 'PH', name: 'الفيزياء',
    teacher: 'م/ علي مصطفى', channel: 'Eng Ali Mostafa', channelUrl: 'https://www.youtube.com/@Eng.Ali.Mostafa',
    chapters: [
      { n: 1, name: 'الفصل الأول: التيار الكهربي وقانون أوم', parts: [
        { t: 'شرح التيار الكهربي وقانون أوم — الجزء الأول', vid: 'QwHfIDfL8jI' }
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
      { n: 1, name: 'Unit 1', parts: [
        { t: 'Complete Unit 1 Grammar', vid: '8XcEmn5iG44' },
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
