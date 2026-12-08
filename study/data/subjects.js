/* المنهج على شكل فصول — كل فصل مدخل واحد، وجواه فيديو أو أكتر */
window.SUBJECTS = [
  {
    "id": "arabic",
    "code": "AR",
    "name": "اللغة العربية",
    "teacher": "أ. محمد صلاح",
    "channel": "بسطتهالك",
    "channelUrl": "https://www.youtube.com/@mohamedsalah.basthalk",
    "chapters": [
      {
        "n": 1,
        "name": "النحو",
        "exam": 1
      },
      {
        "n": 2,
        "name": "البلاغة",
        "exam": 2
      },
      {
        "n": 3,
        "name": "الأدب",
        "exam": 3,
        "teacher": "عبدالله الشهاوي",
        "year": "2026"
      },
      {
        "n": 4,
        "name": "النصوص",
        "exam": 4,
        "year": "2026"
      },
      {
        "n": 5,
        "name": "القراءة",
        "exam": 5,
        "year": "2026"
      },
      {
        "n": 6,
        "name": "القصة: الأيام لطه حسين",
        "exam": 6,
        "teacher": "اشرحلي يافندم",
        "year": "2026"
      }
    ]
  },
  {
    "id": "biology",
    "code": "BIO",
    "name": "الأحياء",
    "teacher": "عبد الرحمن الباز",
    "channel": "Mr.Abdelrahman Elbaz",
    "channelUrl": "https://www.youtube.com/@mr.abdelrahmanelbaz",
    "chapters": [
      {
        "n": 1,
        "name": "الفصل الأول: الدعامة والحركة",
        "exam": 2,
        "parts": [
          {
            "t": "الدعامة والحركة: الهيكل والغضاريف والمفاصل",
            "dur": "3:30",
            "file": "videos/bio-1-1.mp4"
          }
        ]
      },
      {
        "n": 2,
        "name": "الفصل الثاني: التنسيق الهرموني",
        "exam": 3
      },
      {
        "n": 3,
        "name": "الفصل الثالث: التكاثر",
        "exam": 4
      },
      {
        "n": 4,
        "name": "الفصل الرابع: المناعة",
        "exam": 5,
        "teacher": "أ/ أمنية السعيد",
        "year": "2026"
      },
      {
        "n": 5,
        "name": "الفصل الخامس: الحمض النووي DNA",
        "exam": 6,
        "teacher": "هشام غنيم",
        "year": "2026"
      },
      {
        "n": 6,
        "name": "الفصل السادس: الأحماض النووية وتخليق البروتين",
        "exam": 7,
        "teacher": "د. هشام عبد الحكيم",
        "year": "2026"
      },
      {
        "n": 7,
        "name": "الفصل السابع: الأحياء وعلوم الأرض",
        "exam": 8
      }
    ]
  },
  {
    "id": "chemistry",
    "code": "CH",
    "name": "الكيمياء",
    "teacher": "د. عبدالله حبشي",
    "channel": "Abdullah Habashy",
    "channelUrl": "https://www.youtube.com/@Abdullah-Habashy",
    "chapters": [
      {
        "n": 1,
        "name": "الفصل الأول: العناصر الانتقالية",
        "exam": 1
      },
      {
        "n": 2,
        "name": "الفصل الثاني: الكاتيونات والأنيونات",
        "exam": 2,
        "year": "2026"
      },
      {
        "n": 3,
        "name": "الفصل الثالث: الاتزان الكيميائي",
        "exam": 3,
        "year": "2026"
      },
      {
        "n": 4,
        "name": "الفصل الرابع: الكيمياء الكهربية",
        "exam": 4,
        "year": "2026"
      },
      {
        "n": 5,
        "name": "الفصل الخامس: الكيمياء العضوية",
        "exam": 5,
        "year": "2026"
      }
    ]
  },
  {
    "id": "physics",
    "code": "PH",
    "name": "الفيزياء",
    "teacher": "أ/ محمد عبد المعبود",
    "channel": "محمد عبد المعبود",
    "channelUrl": "https://www.youtube.com/@mr.abdelmaaboud",
    "chapters": [
      {
        "n": 1,
        "name": "الفصل الأول: التيار الكهربي وقانون أوم",
        "exam": 1
      },
      {
        "n": 2,
        "name": "الفصل الثاني: التأثير المغناطيسي للتيار الكهربي",
        "exam": 2
      },
      {
        "n": 3,
        "name": "الفصل الثالث: الحث الكهرومغناطيسي",
        "exam": 3,
        "year": "2026"
      },
      {
        "n": 4,
        "name": "الفصل الرابع: دوائر التيار المتردد",
        "exam": 4,
        "year": "2026"
      },
      {
        "n": 5,
        "name": "الوحدة الثانية: الفيزياء الحديثة",
        "exam": 5,
        "year": "2026"
      }
    ]
  },
  {
    "id": "english",
    "code": "EN",
    "name": "English",
    "teacher": "مستر محمود رضوان",
    "channel": "إنجلشاوي",
    "channelUrl": "https://www.youtube.com/results?search_query=%D8%A7%D9%86%D8%AC%D9%84%D8%B4%D8%A7%D9%88%D9%8A",
    "chapters": [
      {
        "n": 1,
        "name": "Unit 1",
        "exam": 1,
        "year": "2026",
        "pdf": {
          "t": "ملزمة الوحدة الأولى",
          "url": "https://cdn1.mrenglishawy.com/tafwila/TafwilaUnitOne.pdf"
        }
      },
      {
        "n": 2,
        "name": "Unit 2",
        "exam": 2,
        "year": "2026",
        "pdf": {
          "t": "ملزمة الوحدة التانية",
          "url": "https://cdn1.mrenglishawy.com/tafwila/Unit2-Tafwila-3sec.pdf"
        }
      },
      {
        "n": 3,
        "name": "Unit 3",
        "exam": 3,
        "year": "2026",
        "pdf": {
          "t": "ملزمة الوحدة التالتة",
          "url": "https://cdn1.mrenglishawy.com/tafwila/Tafwila-U3.pdf"
        }
      },
      {
        "n": 4,
        "name": "Unit 4: Marine life",
        "exam": 4,
        "year": "2026"
      },
      {
        "n": 5,
        "name": "Unit 5: From muscles to mindset",
        "exam": 5,
        "year": "2026"
      },
      {
        "n": 6,
        "name": "Unit 6: Let’s hang out",
        "exam": 6,
        "year": "2026"
      }
    ]
  }
];
