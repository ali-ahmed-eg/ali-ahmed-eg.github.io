/* المنهج على شكل فصول — كل فصل مدخل واحد، وجواه فيديو أو أكتر */
window.SUBJECTS = [
  {
    "id": "arabic",
    "code": "AR",
    "name": "اللغة العربية",
    "chapters": [
      {
        "n": 1,
        "hidden": false,
        "name": "القراءة",
        "exam": 5,
        "pdf": {
          "t": "ملزمة القراءة — الفصل الرابع (٥ موضوعات)",
          "url": "files/arabic-ch4-reading-booklet.pdf"
        }
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0c0dac6/videos/ar-adab-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8b2249b/videos/ar-adab-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8b2249b/videos/ar-adab-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8b2249b/videos/ar-adab-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8b2249b/videos/ar-adab-prob5.mp4" }
        ],
        "n": 2,
        "name": "الأدب",
        "exam": 3,
        "pdf": {
          "t": "ملزمة الأدب — الباب كامل — ١٦ صفحة",
          "url": "files/arabic-ch3-adab-booklet.pdf"
        },
        "parts": [
          {
            "t": "مدرسة الإحياء والبعث — جيل التطوير ونص غربة وحنين",
            "dur": "12:10",
            "file": "videos/ar-3-1.mp4",
            "poster": "videos/ar-3-1-shot.png",
            "pdf": { "t": "ملزمة مدرسة الإحياء والبعث", "url": "files/ar-adab-ihyaa.pdf" },
            "exam": 17
          },
          {
            "t": "الاتجاه الوجداني — ونص المساء لخليل مطران",
            "dur": "13:38",
            "file": "videos/ar-3-2.mp4",
            "poster": "videos/ar-3-2-shot.png",
            "exam": 18
          },
          {
            "t": "مدرسة الديوان — العقاد وشكري والمازني",
            "dur": "12:45",
            "file": "videos/adab-3.mp4",
            "poster": "videos/adab-3-shot.png",
            "exam": 19
          },
          {
            "t": "في رثاء مي — للشاعر عباس محمود العقاد",
            "dur": "9:52",
            "file": "videos/adab-mai.mp4",
            "poster": "videos/adab-mai-shot.png",
            "exam": 20
          },
          {
            "t": "مدرسة أبولو — رائدها أحمد زكي أبو شادي",
            "dur": "12:38",
            "file": "videos/adab-4.mp4",
            "poster": "videos/adab-4-shot.png",
            "exam": 21
          },
          {
            "t": "أهواك يا وطني — محمود حسن إسماعيل",
            "dur": "12:32",
            "file": "videos/adab-5.mp4",
            "poster": "videos/adab-5-shot.png",
            "exam": 22
          },
          {
            "t": "مدرسة المهاجر — أدب المهاجر",
            "dur": "13:13",
            "file": "videos/adab-mihjar.mp4",
            "poster": "videos/adab-mihjar-shot.png",
            "exam": 23
          },
          {
            "t": "من أنت يا نفسي؟ — ميخائيل نعيمة",
            "dur": "16:01",
            "file": "videos/adab-nafsi.mp4",
            "poster": "videos/adab-nafsi-shot.png",
            "exam": 24
          },
          {
            "t": "الواقعية والشعر الجديد — المدرسة الجديدة",
            "dur": "15:25",
            "file": "videos/adab-waqeia.mp4",
            "poster": "videos/adab-waqeia-shot.png",
            "exam": 25
          },
          {
            "t": "النسور — محمد إبراهيم أبو سنة",
            "dur": "20:02",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@505258f/videos/adab-nosour-p0.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@505258f/videos/adab-nosour-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@505258f/videos/adab-nosour-p2.mp4"],
            "poster": "videos/adab-nosour-shot.png",
            "exam": 26
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d900e9/videos/ar-nosos-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d900e9/videos/ar-nosos-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d900e9/videos/ar-nosos-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d900e9/videos/ar-nosos-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:29", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d900e9/videos/ar-nosos-prob5.mp4" }
        ],
        "n": 3,
        "hidden": false,
        "name": "النصوص",
        "exam": 4,
        "pdf": {
          "t": "ملزمة النصوص — الباب كامل",
          "url": "files/arabic-ch4-booklet.pdf"
        }
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:24", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8416126/videos/ar-balagha-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:24", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8416126/videos/ar-balagha-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:24", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8416126/videos/ar-balagha-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:24", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8416126/videos/ar-balagha-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8416126/videos/ar-balagha-prob5.mp4" }
        ],
        "n": 4,
        "name": "البلاغة",
        "exam": 2,
        "pdf": {
          "t": "ملزمة البلاغة — الباب الثالث: مفاهيم نقدية (١١ صفحة)",
          "url": "files/arabic-ch2-balagha-booklet.pdf"
        },
        "parts": [
          {
            "t": "التجربة الشعرية والوحدة الفنية",
            "dur": "10:22",
            "file": "videos/ar-1-11.mp4",
            "poster": "videos/ar-1-11-shot.png",
            "exam": 27
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:17", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/ar-nahw-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:17", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/ar-nahw-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:17", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/ar-nahw-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:17", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/ar-nahw-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:17", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/ar-nahw-prob5.mp4" }
        ],
        "n": 5,
        "name": "النحو",
        "exam": 1,
        "pdf": {
          "t": "ملزمة النحو — الباب كامل — ٣٣ صفحة",
          "url": "files/arabic-ch1-booklet.pdf"
        },
        "parts": [
          {
            "t": "همزة الوصل وهمزة القطع",
            "dur": "12:16",
            "file": "videos/ar-1-1.mp4",
            "poster": "videos/ar-1-1-shot.jpg",
            "exam": 7
          },
          {
            "t": "الأبنية",
            "dur": "12:08",
            "file": "videos/ar-1-2.mp4",
            "poster": "videos/ar-1-2-shot.jpg",
            "exam": 8
          },
          {
            "t": "اسم المرّة والهيئة والمقصور والممدود والمنقوص",
            "dur": "15:45",
            "file": "videos/ar-1-3.mp4",
            "poster": "videos/ar-1-3-shot.png",
            "exam": 9
          },
          {
            "t": "كان وأخواتها والمقاربة والرجاء والشرط",
            "dur": "10:00",
            "file": "videos/ar-1-4.mp4",
            "poster": "videos/ar-1-4-shot.png",
            "exam": 10
          },
          {
            "t": "إنّ وأخواتها ومواضع همزتها ولا النافية للجنس",
            "dur": "8:51",
            "file": "videos/ar-1-5.mp4",
            "poster": "videos/ar-1-5-shot.png",
            "exam": 11
          },
          {
            "t": "المنصوبات — ستة أنواع وأمثلة من الكتاب",
            "dur": "8:31",
            "file": "videos/ar-1-6.mp4",
            "poster": "videos/ar-1-6-shot.png",
            "exam": 12
          },
          {
            "t": "إعراب الفعل — المبني والمعرب (الوحدة الخامسة)",
            "dur": "9:20",
            "file": "videos/ar-1-7.mp4",
            "poster": "videos/ar-1-7-shot.png",
            "exam": 13
          },
          {
            "t": "التقديم والتأخير وكلا وكلتا — تكملة",
            "dur": "4:21",
            "file": "videos/ar-1-8.mp4",
            "poster": "videos/ar-1-8-shot.png",
            "exam": 14
          },
          {
            "t": "الأدوات",
            "dur": "8:45",
            "file": "videos/ar-1-9.mp4",
            "poster": "videos/ar-1-9-shot.png",
            "exam": 15
          },
          {
            "t": "الممنوع من الصرف",
            "dur": "8:42",
            "file": "videos/ar-1-10.mp4",
            "poster": "videos/ar-1-10-shot.png",
            "exam": 16
          }
        ]
      },
      {
        "parts": [
          {
            "t": "الأيام — الجزء ١",
            "dur": "9:32",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@68773e4/videos/ar-6-1.mp4",
            "poster": "videos/ar-6-1-shot.jpg",
            "exam": 28
          },
          {
            "t": "الأيام — الجزء ٢",
            "dur": "7:29",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@68773e4/videos/ar-6-2.mp4",
            "poster": "videos/ar-6-2-shot.jpg",
            "exam": 29
          },
          {
            "t": "الأيام — الجزء ٣",
            "dur": "11:37",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@68773e4/videos/ar-6-3.mp4",
            "poster": "videos/ar-6-3-shot.jpg",
            "exam": 30
          }
        ],
        "n": 6,
        "hidden": false,
        "name": "القصة: الأيام لطه حسين",
        "exam": 6,
        "pdf": {
          "t": "ملزمة القصة (الأيام) — الباب كامل — ١٢ صفحة",
          "url": "files/arabic-ch6-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "biology",
    "code": "BIO",
    "name": "الأحياء",
    "tracks": [ "science", "azhar-science" ],
    "chapters": [
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:37", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d43451/videos/bio-1-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:28", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d43451/videos/bio-1-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:14", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d43451/videos/bio-1-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:37", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f78e68b/videos/bio-1-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:29", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f78e68b/videos/bio-1-prob5.mp4" }
        ],
        "n": 1,
        "name": "الباب الأول: الدعامة والحركة",
        "pdf": {
          "t": "ملزمة الفصل الأول — الجزء الأول (٢٠ صفحة + امتحان ٢٥ سؤال)",
          "url": "files/biology-ch1-full.pdf"
        },
        "review": {
          "t": "مراجعة الباب الأول",
          "dur": "35:20",
          "files": [
            "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-review-1.mp4",
            "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-review-2.mp4",
            "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-review-3.mp4"
          ],
          "poster": "videos/bio-1-review-shot.jpg"
        },
        "exam": 2,
        "parts": [
          {
            "t": "الدعامة في النبات",
            "dur": "12:18",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-1-a.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-1-b.mp4"],
            "poster": "videos/bio-1-1-shot.jpg",
            "exam": 9
          },
          {
            "t": "الهيكل المحوري",
            "dur": "14:02",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-2-v5.mp4",
            "poster": "videos/bio-1-2-v3-shot2.jpg",
            "exam": 10
          },
          {
            "t": "الهيكل الطرفي",
            "dur": "14:07",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-3-v3.mp4",
            "poster": "videos/bio-1-3-v2-shot.jpg",
            "exam": 11
          },
          {
            "t": "الغضاريف والمفاصل والأربطة والأوتار",
            "dur": "13:37",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-4.mp4",
            "poster": "videos/bio-1-4-shot.jpg",
            "exam": 48
          },
          {
            "t": "الحركة في الكائنات الحية وحركة النبات",
            "dur": "13:23",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-5.mp4",
            "poster": "videos/bio-1-5-shot.jpg",
            "exam": 49
          },
          {
            "t": "الجهاز العضلي وتركيب العضلة الهيكلية",
            "dur": "13:28",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-6.mp4",
            "poster": "videos/bio-1-6-shot.jpg",
            "exam": 50
          },
          {
            "t": "السيال العصبي وآلية انقباض العضلة وإجهادها",
            "dur": "13:24",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-1-7.mp4",
            "poster": "videos/bio-1-7-shot.jpg",
            "exam": 51
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "1:59", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@ec30fba/videos/bio-2-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:56", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@ec30fba/videos/bio-2-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:55", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@ec30fba/videos/bio-2-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "3:10", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@57e71f0/videos/bio-2-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:50", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@57e71f0/videos/bio-2-prob5.mp4" }
        ],
        "n": 2,
        "name": "الباب الثاني: التنسيق الهرموني",
        "exam": 3,
        "pdf": {
          "t": "ملزمة الفصل الثاني: التنسيق الهرموني (١٨ صفحة + امتحان ٢٥ سؤال)",
          "url": "files/biology-ch2-full.pdf"
        },
        "parts": [
          {
            "t": "الهرمونات والغدة النخامية",
            "dur": "12:27",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f41f75f/videos/bio-2-1.mp4",
            "poster": "videos/bio-2-1-shot.jpg",
            "exam": 12
          },
          {
            "t": "الدرقية وجارات الدرقية والكظرية",
            "dur": "11:58",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/bio-2-2-v2.mp4",
            "poster": "videos/bio-2-2-shot.jpg",
            "exam": 13
          },
          {
            "t": "البنكرياس والمناسل وهرمونات القناة الهضمية",
            "dur": "11:40",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/bio-2-3.mp4",
            "poster": "videos/bio-2-3-shot.jpg",
            "exam": 14
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bbd2f82/videos/bio-3-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "1:43", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bbd2f82/videos/bio-3-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:04", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bbd2f82/videos/bio-3-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:33", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bbd2f82/videos/bio-3-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "3:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bbd2f82/videos/bio-3-prob5.mp4" }
        ],
        "n": 3,
        "name": "الباب الثالث: التكاثر",
        "exam": 4,
        "pdf": {
          "t": "ملزمة النصوص — الباب كامل",
          "url": "files/arabic-ch4-booklet.pdf"
        },
        "pdf": {
          "t": "ملزمة الفصل الثالث: التكاثر",
          "url": "files/biology-ch3-full.pdf"
        },
        "parts": [
          {
            "t": "أهمية التكاثر والتكاثر اللاجنسي",
            "dur": "12:53",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/bio-3-1.mp4",
            "poster": "videos/bio-3-1-shot.jpg",
            "exam": 45
          },
          {
            "t": "التكاثر الجنسي والاقتران والتكاثر بالأمشاج",
            "dur": "12:28",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/bio-3-2.mp4",
            "poster": "videos/bio-3-2-shot.jpg",
            "exam": 46
          },
          {
            "t": "الزهرة والتلقيح والإخصاب",
            "dur": "12:14",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/bio-3-3.mp4",
            "poster": "videos/bio-3-3-shot.jpg",
            "exam": 47
          },
          {
            "t": "الثمرة والبذرة والجهاز التناسلي الذكري",
            "dur": "11:33",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/bio-3-4.mp4",
            "poster": "videos/bio-3-4-shot.jpg",
            "exam": 18
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "1:19", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7e7fa16/videos/bio-4-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "0:56", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7e7fa16/videos/bio-4-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "0:46", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7e7fa16/videos/bio-4-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "0:45", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7e7fa16/videos/bio-4-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "1:08", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7e7fa16/videos/bio-4-prob5.mp4" }
        ],
        "n": 4,
        "name": "الباب الرابع: المناعة",
        "exam": 5,
        "pdf": {
          "t": "ملزمة الباب الرابع: المناعة",
          "url": "files/bio-u4-booklet.pdf"
        },
        "parts": [
          {
            "t": "مقدمة المناعة والمناعة في النبات",
            "dur": "11:45",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e710d77/videos/bio-4-1-v2.mp4",
            "poster": "videos/bio-4-1-shot.jpg",
            "exam": 52
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "1:19", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-5-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "0:39", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-5-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "0:40", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-5-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "0:50", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-5-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "1:04", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-5-prob5.mp4" }
        ],
        "n": 5,
        "name": "الباب الخامس: الحمض النووي DNA",
        "exam": 6,
        "pdf": { "t": "ملزمة الباب الخامس: الحمض النووي DNA", "url": "files/biology-ch5-booklet.pdf" },

        "parts": [
          {
            "t": "المادة الوراثية وتركيب DNA",
            "dur": "20:32",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f78ccc9/videos/bio-5-1-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@319e406/videos/bio-5-1-p2.mp4"],
            "poster": "videos/bio-5-1-poster.jpg",
            "exam": 15
          },
          {
            "t": "تضاعف DNA",
            "dur": "18:15",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5cb071f/videos/bio-5-2-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@6424971/videos/bio-5-2-p2.mp4"],
            "poster": "videos/bio-5-2-poster.jpg",
            "exam": 16
          },
          {
            "t": "الجينوم وتكثف DNA",
            "dur": "17:08",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d454bfb/videos/bio-5-3-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@1103dfc/videos/bio-5-3-p2.mp4"],
            "poster": "videos/bio-5-3-poster.jpg",
            "exam": 17
          },
          {
            "t": "الطفرات",
            "dur": "15:45",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2273256/videos/bio-5-4-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@49464bb/videos/bio-5-4-p2.mp4"],
            "poster": "videos/bio-5-4-poster.jpg",
            "exam": 19
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "1:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-6-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "0:40", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-6-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "0:43", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-6-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "0:44", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-6-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "1:08", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@38c089f/videos/bio-6-prob5.mp4" }
        ],
        "n": 6,
        "name": "الباب السادس: الأحماض النووية وتخليق البروتين",
        "exam": 7,
        "pdf": { "t": "ملزمة الباب السادس: الأحماض النووية وتخليق البروتين", "url": "files/biology-ch6-booklet.pdf" },
        "parts": [
          {
            "t": "الـ RNA — تركيبه وأنواعه",
            "dur": "17:03",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@21ff9d2/videos/bio-6-1-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3bafe0b/videos/bio-6-1-p2.mp4"],
            "poster": "videos/bio-6-1-poster.jpg",
            "exam": 20
          },
          {
            "t": "النسخ — من DNA إلى mRNA",
            "dur": "15:11",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@620a748/videos/bio-6-2-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d933e9e/videos/bio-6-2-p2.mp4"],
            "poster": "videos/bio-6-2-poster.jpg",
            "exam": 21
          },
          {
            "t": "الشفرة الوراثية",
            "dur": "14:45",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0507ce8/videos/bio-6-3-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@28a2d27/videos/bio-6-3-p2.mp4"],
            "poster": "videos/bio-6-3-poster.jpg",
            "exam": 22
          },
          {
            "t": "الترجمة",
            "dur": "13:46",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@a2330ae/videos/bio-6-4-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@a2f2cd2/videos/bio-6-4-p2.mp4"],
            "poster": "videos/bio-6-4-poster.jpg",
            "exam": 23
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "1:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5cb528b/videos/geo-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "1:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5cb528b/videos/geo-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "1:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5cb528b/videos/geo-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "1:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5cb528b/videos/geo-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "1:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5cb528b/videos/geo-prob5.mp4" }
        ],
        "n": 7,
        "name": "الباب السابع: الأحياء وعلوم الأرض",
        "exam": 8,
        "pdf": { "t": "ملزمة الباب السابع: الأحياء وعلوم الأرض", "url": "files/biology-ch7-booklet.pdf" },
        "parts": [
          {
            "t": "مادة الأرض — علم الجيولوجيا",
            "dur": "13:22",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@4607a14/videos/bio-7-1-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@4e6bff8/videos/bio-7-1-p2.mp4"],
            "poster": "videos/bio-7-1-poster.jpg",
            "exam": 24
          },
          {
            "t": "مكونات كوكب الأرض",
            "dur": "11:52",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f1ef1c8/videos/bio-7-2-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0bd5829/videos/bio-7-2-p2.mp4"],
            "poster": "videos/bio-7-2-poster.jpg",
            "exam": 25
          },
          {
            "t": "المعادن والبلورات",
            "dur": "11:47",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e209fed/videos/bio-7-3-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@73cc6ce/videos/bio-7-3-p2.mp4"],
            "poster": "videos/bio-7-3-poster.jpg",
            "exam": 26
          },
          {
            "t": "الصخور",
            "dur": "12:01",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e64f505/videos/bio-7-4-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d97b52b/videos/bio-7-4-p2.mp4"],
            "poster": "videos/bio-7-4-poster.jpg",
            "exam": 27
          },
          {
            "t": "التراكيب الجيولوجية والمياه الجوفية",
            "dur": "12:03",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@a57cd52/videos/bio-7-5-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d09e20d/videos/bio-7-5-p2.mp4"],
            "poster": "videos/bio-7-5-poster.jpg",
            "exam": 28
          }
        ]
      }
    ]
  },
  {
    "id": "chemistry",
    "code": "CH",
    "name": "الكيمياء",
    "tracks": [ "science", "math", "azhar-science" ],
    "chapters": [
      {
        "review": {
          "label": "إزاي تحل مسائل الكيمياء عمومًا",
          "t": "إزاي تحل مسائل الكيمياء عمومًا — ابدأ من هنا",
          "dur": "11:01",
          "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8a953d0/videos/chem-solve-how-to.mp4",
          "poster": "videos/chem-solve-how-to-shot.jpg"
        },
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:31", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-1-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:31", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-1-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:31", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-1-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:31", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-1-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:31", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-1-prob5.mp4" }
        ],
        "n": 1,
        "name": "الباب الأول: العناصر الانتقالية",
        "exam": 1,
        "pdf": {
          "t": "ملزمة الباب الأول: العناصر الانتقالية",
          "url": "files/chemistry-ch1-booklet.pdf"
        },
        "parts": [
          {
            "t": "العناصر الانتقالية",
            "dur": "12:55",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/chem-1-1-v2.mp4",
            "poster": "videos/chem-1-1-shot.jpg",
            "exam": 31
          },
          {
            "t": "التوزيع الإلكتروني وحالات التأكسد",
            "dur": "13:33",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/chem-1-2-v2.mp4",
            "poster": "videos/chem-1-2-shot.jpg",
            "exam": 32
          },
          {
            "t": "الخواص العامة والمغناطيسية",
            "dur": "13:08",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/chem-1-3-v3.mp4",
            "poster": "videos/chem-1-3-shot.jpg",
            "exam": 33
          },
          {
            "t": "الحديد: من الخام للملب",
            "dur": "13:13",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/chem-1-4-v2.mp4",
            "poster": "videos/chem-1-4-shot.jpg",
            "exam": 34
          },
          {
            "t": "السبائك",
            "dur": "11:49",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8bd7d94/videos/chem-1-5.mp4",
            "poster": "videos/chem-1-5-shot.jpg",
            "exam": 35
          },
          {
            "t": "خواص الحديد الكيميائية وأكاسيده التلاتة",
            "dur": "13:54",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-1-6.mp4",
            "poster": "videos/chem-1-6-shot.jpg",
            "exam": 36
          },
          {
            "t": "أسئلة الباب الأول محلولة",
            "dur": "15:15",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-1-7.mp4",
            "poster": "videos/chem-1-7-shot.jpg",
            "exam": 37
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-2-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-2-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-2-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-2-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-2-prob5.mp4" }
        ],
        "n": 2,
        "name": "الباب الثاني: التحليل الكيميائي",
        "exam": 2,
        "pdf": {
          "t": "ملزمة الباب الثاني: التحليل الكيميائي — ١٩ صفحة (شرح + كواشف + مسائل محلولة + مراجعة بمفاتيح)",
          "url": "files/chemistry-ch2-full.pdf"
        },
        "parts": [
          {
            "t": "مقدمة التحليل الكيميائي",
            "dur": "13:07",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-2-1.mp4",
            "poster": "videos/chem-2-1-shot.jpg",
            "exam": 38
          },
          {
            "t": "كشف الأنيونات، المجموعة الأولى",
            "dur": "13:00",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-2-2.mp4",
            "poster": "videos/chem-2-2-shot.jpg",
            "exam": 39
          },
          {
            "t": "المجموعتان التانية والتالتة من الأنيونات",
            "dur": "12:55",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-2-3.mp4",
            "poster": "videos/chem-2-3-shot.jpg",
            "exam": 40
          },
          {
            "t": "الشق القاعدي · الكاتيونات",
            "dur": "12:50",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-2-4.mp4",
            "poster": "videos/chem-2-4-shot.jpg",
            "exam": 41
          },
          {
            "t": "المعايرة",
            "dur": "13:16",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-2-5.mp4",
            "poster": "videos/chem-2-5-shot.jpg",
            "exam": 42
          },
          {
            "t": "الحسابات الكيميائية",
            "dur": "11:15",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-2-6.mp4",
            "poster": "videos/chem-2-6-shot.jpg",
            "exam": 43
          },
          {
            "t": "التحليل الوزني",
            "dur": "10:43",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-2-7.mp4",
            "poster": "videos/chem-2-7-shot.jpg",
            "exam": 44
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-3-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-3-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-3-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-3-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-3-prob5.mp4" }
        ],
        "n": 3,
        "name": "الباب الثالث: الاتزان الكيميائي",
        "exam": 3,
        "pdf": {
          "t": "ملزمة الفصل الثالث: الاتزان الكيميائي (١٧ صفحة + امتحان ٢٥ سؤال)",
          "url": "files/chemistry-ch3-full.pdf"
        },
        "parts": [
          {
            "t": "النظام المتزن ومعدل التفاعل",
            "dur": "9:32",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-3-1.mp4",
            "poster": "videos/chem-3-1-shot.jpg",
            "exam": 52
          },
          {
            "t": "طبيعة المواد والتركيز",
            "dur": "9:02",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@300b819/videos/chem-3-2.mp4",
            "poster": "videos/chem-3-2-shot.jpg",
            "exam": 53
          },
          {
            "t": "مساحة سطح التلامس",
            "dur": "10:55",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c65b77a/videos/chem-3-3-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@845d034/videos/chem-3-3-p2.mp4"],
            "poster": "videos/chem-3-3-shot.jpg",
            "exam": 45
          },
          {
            "t": "الحرارة",
            "dur": "12:24",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@1bfad28/videos/chem-3-4-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0be15c9/videos/chem-3-4-p2.mp4"],
            "poster": "videos/chem-3-4-shot.jpg",
            "exam": 46
          },
          {
            "t": "الضغط للغازات",
            "dur": "12:03",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c0b9c98/videos/chem-3-5-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@10670ca/videos/chem-3-5-p2.mp4"],
            "poster": "videos/chem-3-5-shot.jpg",
            "exam": 47
          },
          {
            "t": "العوامل الحفازة",
            "dur": "11:32",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@ad42874/videos/chem-3-6-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8f10b64/videos/chem-3-6-p2.mp4"],
            "poster": "videos/chem-3-6-shot.jpg",
            "exam": 48
          },
          {
            "t": "الضوء",
            "dur": "11:25",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@17a48de/videos/chem-3-7-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@49caa5c/videos/chem-3-7-p2.mp4"],
            "poster": "videos/chem-3-7-shot.jpg",
            "exam": 49
          },
          {
            "t": "موضع الاتزان والعوامل اللي بيحرّكه",
            "dur": "12:21",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@283c720/videos/chem-3-8-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@fb01e0b/videos/chem-3-8-p2.mp4"],
            "poster": "videos/chem-3-8-shot.jpg",
            "exam": 50
          }
        ]
      },
      {
        "parts": [
          {
            "t": "يعني إيه كيمياء كهربية؟",
            "dur": "12:09",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2b98fc0/videos/chem-4-1-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d0b6876/videos/chem-4-1-p2.mp4"],
            "poster": "videos/chem-4-1-shot.jpg",
            "exam": 54
          },
          {
            "t": "خلية دانيال",
            "dur": "11:46",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c074fa8/videos/chem-4-2-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3902b60/videos/chem-4-2-p2.mp4"],
            "poster": "videos/chem-4-2-shot.jpg",
            "exam": 51
          },
          {
            "t": "جهود الأقطاب وقطب الهيدروجين القياسي",
            "dur": "12:19",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@676e77e/videos/chem-4-3-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@438ec7d/videos/chem-4-3-p2.mp4"],
            "poster": "videos/chem-4-3-shot.jpg",
            "exam": 55
          },
          {
            "t": "جدول الجهود القياسية والقوة الدافعة الكهربية",
            "dur": "15:03",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@fb3e3f5/videos/chem-4-4-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@ffcbaf3/videos/chem-4-4-p2.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8432fb4/videos/chem-4-4-p3.mp4"],
            "poster": "videos/chem-4-4-shot.jpg",
            "exam": 56
          },
          {
            "t": "أنواع الخلايا الجلفانية",
            "dur": "11:26",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@9ec7b7f/videos/chem-4-5-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3420f1d/videos/chem-4-5-p2.mp4"],
            "poster": "videos/chem-4-5-shot.jpg",
            "exam": 57
          },
          {
            "t": "بطارية الرصاص الحمضية",
            "dur": "12:05",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@6da77c4/videos/chem-4-6-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5425a4f/videos/chem-4-6-p2.mp4"],
            "poster": "videos/chem-4-6-shot.jpg",
            "exam": 58
          },
          {
            "t": "بطارية أيون الليثيوم",
            "dur": "10:50",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@dced4ca/videos/chem-4-7-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@b770f0b/videos/chem-4-7-p2.mp4"],
            "poster": "videos/chem-4-7-shot.jpg",
            "exam": 59
          },
          {
            "t": "تآكل المعادن وصدأ الحديد",
            "dur": "10:58",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@57ed5ce/videos/chem-4-8-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@40c6bad/videos/chem-4-8-p2.mp4"],
            "poster": "videos/chem-4-8-shot.jpg",
            "exam": 60
          },
          {
            "t": "حماية الحديد من الصدأ",
            "dur": "10:37",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bc5e353/videos/chem-4-9-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f332786/videos/chem-4-9-p2.mp4"],
            "poster": "videos/chem-4-9-shot.jpg",
            "exam": 61
          },
          {
            "t": "الخلايا الإلكتروليتية",
            "dur": "11:27",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@01b8bab/videos/chem-4-10-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@563d709/videos/chem-4-10-p2.mp4"],
            "poster": "videos/chem-4-10-shot.jpg",
            "exam": 62
          },
          {
            "t": "قوانين فاراداي",
            "dur": "11:49",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0fc7a2b/videos/chem-4-11-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e288dd0/videos/chem-4-11-p2.mp4"],
            "poster": "videos/chem-4-11-shot.jpg",
            "exam": 63
          },
          {
            "t": "مسائل محلولة على فاراداي",
            "dur": "13:30",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8213d04/videos/chem-4-12-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@574859f/videos/chem-4-12-p2.mp4"],
            "poster": "videos/chem-4-12-shot.jpg",
            "exam": 64
          },
          {
            "t": "تطبيقات التحليل الكهربي",
            "dur": "11:44",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@260eb90/videos/chem-4-13-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@64e78f2/videos/chem-4-13-p2.mp4"],
            "poster": "videos/chem-4-13-shot.jpg",
            "exam": 65
          }
        ],
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "3:45", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@acefca9/videos/chem-4-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "3:05", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@acefca9/videos/chem-4-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "1:19", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@acefca9/videos/chem-4-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "1:37", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@acefca9/videos/chem-4-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "1:47", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@acefca9/videos/chem-4-prob5.mp4" }
        ],
        "n": 4,
        "hidden": false,
        "name": "الباب الرابع: الكيمياء الكهربية",
        "exam": 4,
        "pdf": {
          "t": "ملزمة الباب الرابع: الكيمياء الكهربية",
          "url": "files/chemistry-ch4-full.pdf"
        }
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:13", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-5-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:13", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-5-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:13", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-5-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:13", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-5-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:13", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/chem-5-prob5.mp4" }
        ],
        "n": 5,
        "name": "الباب الخامس: الكيمياء العضوية",
        "exam": 5,
        "pdf": {
          "t": "ملزمة الباب الخامس: الكيمياء العضوية",
          "url": "files/chemistry-ch5-full.pdf"
        },
        "parts": [
          {
            "t": "مقدمة وتأسيس الكيمياء العضوية",
            "dur": "13:26",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@086265d/videos/chem-5-1-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@14a9551/videos/chem-5-1-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7e97355/videos/chem-5-1-poster.jpg",
            "exam": 6
          },
          {
            "t": "الألكانات: السلسلة المتجانسة والتسمية والتفاعلات",
            "dur": "12:43",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5dcff26/videos/chem-5-2-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@95bff65/videos/chem-5-2-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@08249e8/videos/chem-5-2-poster.jpg",
            "exam": 7
          },
          {
            "t": "الألكينات: الرابطة المزدوجة والإضافة",
            "dur": "11:53",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e855b7d/videos/chem-5-3-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d3407c2/videos/chem-5-3-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@a927129/videos/chem-5-3-poster.jpg",
            "exam": 8
          },
          {
            "t": "الألكاينات: الرابطة التلاتية والتحضير",
            "dur": "10:27",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@281c571/videos/chem-5-4-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@623cee8/videos/chem-5-4-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@f019952/videos/chem-5-4-poster.jpg",
            "exam": 9
          },
          {
            "t": "الهيدروكربونات الحلقية والمركبات الأروماتية",
            "dur": "12:11",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@4695c7b/videos/chem-5-5-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@b9197e2/videos/chem-5-5-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@ab09234/videos/chem-5-5-poster.jpg",
            "exam": 10
          },
          {
            "t": "الاسترات والبلمرة",
            "dur": "11:18",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@86c5adf/videos/chem-5-6-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@aa54cdc/videos/chem-5-6-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@01bf833/videos/chem-5-6-poster.jpg",
            "exam": 11
          }
        ]
      }
    ]
  },
  {
    "id": "physics",
    "code": "PH",
    "name": "الفيزياء",
    "tracks": [ "science", "math", "azhar-science" ],
    "chapters": [
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "3:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@b11dc29/videos/phys-1-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "3:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-1-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "3:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-1-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "3:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-1-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "3:11", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-1-prob5.mp4" }
        ],
        "n": 1,
        "name": "الباب الأول: التيار الكهربي وقانون أوم",
        "exam": 1,
        "review": [
          {
            "t": "ورشة الفصل الأول — مسائل محلولة",
            "label": "ورشة الفصل الأول — مسائل محلولة",
            "dur": "10:55",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d582744/videos/phys-1-review1.mp4",
            "poster": "videos/phys-1-review1-shot.png",
            "pdf": {
              "t": "ملزمة الورشة — مسائل الفصل الأول محلولة (12 صفحة)",
              "url": "files/physics-ch1-workshop1.pdf"
            }
          },
          {
            "t": "ورشة الفصل الأول — مسائل محلولة (٢)",
            "label": "ورشة الفصل الأول — مسائل محلولة (٢)",
            "dur": "9:57",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d582744/videos/phys-1-review2.mp4",
            "poster": "videos/phys-1-review2-shot.png",
            "pdf": {
              "t": "ملزمة الورشة — مسائل محلولة (٢) · الأسئلة 13 إلى 24",
              "url": "files/physics-ch1-workshop2.pdf"
            }
          }
        ],
        "parts": [
          {
            "t": "التيار الكهربي وقانون أوم",
            "dur": "13:22",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d582744/videos/phys-1-1.mp4",
            "poster": "videos/phys-1-1-shot.jpg",
            "exam": 25
          },
          {
            "t": "قانون أوم للدائرة المغلقة",
            "dur": "14:48",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d582744/videos/phys-1-2-v2.mp4",
            "poster": "videos/phys-1-2-shot.jpg",
            "exam": 26
          },
          {
            "t": "قانونا كيرتشوف",
            "dur": "11:20",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d582744/videos/phys-1-3.mp4",
            "poster": "videos/phys-1-3-shot.png",
            "exam": 27
          }
        ],
        "pdf": {
          "t": "ملزمة الباب الأول: التيار الكهربي وقانون أوم",
          "url": "files/physics-ch1-full.pdf"
        }
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:35", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-2-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:35", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-2-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:35", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-2-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:35", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-2-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:35", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-2-prob5.mp4" }
        ],
        "n": 2,
        "name": "الباب الثاني: التأثير المغناطيسي للتيار الكهربي",
        "exam": 2,
        "parts": [
          {
            "t": "المجال المغناطيسي لتيار كهربي",
            "dur": "12:50",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d582744/videos/phys-2-1.mp4",
            "poster": "videos/phys-2-1-shot.png",
            "exam": 28
          },
          {
            "t": "القوة التي يؤثر بها مجال مغناطيسي على السلك",
            "dur": "10:51",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@22b5b9c/videos/phys-2-2.mp4",
            "poster": "videos/phys-2-2-shot.png",
            "exam": 29
          },
          {
            "t": "تطبيقات: أجهزة القياس الكهربية",
            "dur": "10:33",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d582744/videos/phys-2-3.mp4",
            "poster": "videos/phys-2-3-shot.png",
            "exam": 30
          }
        ],
        "pdf": {
          "t": "ملزمة الباب الثاني: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس",
          "url": "files/physics-ch2-booklet.pdf"
        }
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:21", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-3-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:21", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-3-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:21", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-3-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:21", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-3-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:21", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c1c4704/videos/phys-3-prob5.mp4" }
        ],
        "n": 3,
        "name": "الباب الثالث: الحث الكهرومغناطيسي",
        "exam": 3,
        "pdf": {
          "t": "ملزمة الباب الثالث: الحث الكهرومغناطيسي",
          "url": "files/physics-ch3-booklet.pdf"
        },
        "parts": [
          {
            "t": "الحث الكهرومغناطيسي",
            "dur": "11:50",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d582744/videos/phys-3-1.mp4",
            "poster": "videos/phys-3-1-shot.png"
          ,
            "exam": 21
          },
          {
            "t": "دينامو التيار المتردد",
            "dur": "10:50",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3b8208a/videos/phys-3-2.mp4",
            "poster": "videos/phys-3-2-shot.png"
          ,
            "exam": 22
          },
          {
            "t": "المحول الكهربي",
            "dur": "11:04",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bd0ba9d/videos/phys-3-3.mp4",
            "poster": "videos/phys-3-3-shot.png"
          ,
            "exam": 23
          },
          {
            "t": "محرك التيار الكهربي المستمر",
            "dur": "10:45",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@4b8504a/videos/phys-3-4.mp4",
            "poster": "videos/phys-3-4-shot.png",
            "exam": 24
          }
        ],
        "review": [
          {
            "t": "ورشة مراجعة الفصل الثالث — الجزء الأول",
            "label": "ورشة مراجعة الفصل الثالث — الجزء الأول",
            "dur": "9:35",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@1642e61/videos/phys-ch3-ws1.mp4",
            "poster": "videos/phys-ch3-ws1-shot.png"
          },
          {
            "t": "ورشة مراجعة الفصل الثالث — الجزء الثاني",
            "label": "ورشة مراجعة الفصل الثالث — الجزء الثاني",
            "dur": "14:02",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@1642e61/videos/phys-ch3-ws2.mp4",
            "poster": "videos/phys-ch3-ws2-shot.png"
          }
        ]
      },
      {
        "parts": [
          {
            "t": "مراجعة الباب الرابع: دوائر التيار المتردد (الفيديو القديم)",
            "dur": "22:12",
            "exam": 20,
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bec7381/videos/phys-4-1.mp4",
            "poster": "videos/phys-4-1-shot.jpg"
          },
          {
            "t": "الدرس الأول: القيم الفعالة والمقاومة والملف",
            "dur": "11:05",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@4ebbedd/videos/phys-4-2-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3476fff/videos/phys-4-2-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0d23af1/videos/phys-4-2-poster.jpg",
            "exam": 13
          },
          {
            "t": "الدرس الثاني: المكثف و RL و RC",
            "dur": "11:23",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@95bd029/videos/phys-4-3-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0ccdfff/videos/phys-4-3-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@aaa7227/videos/phys-4-3-poster.jpg",
            "exam": 14
          },
          {
            "t": "الدرس الثالث: RLC والرنين",
            "dur": "12:06",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@0fcdcdc/videos/phys-4-4-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@dcbdb0a/videos/phys-4-4-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@b758a68/videos/phys-4-4-poster.jpg",
            "exam": 15
          }
        ],
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:39", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@08a069c/videos/phys-4-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:31", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@08a069c/videos/phys-4-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:24", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@08a069c/videos/phys-4-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:26", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@08a069c/videos/phys-4-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:49", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@08a069c/videos/phys-4-prob5.mp4" }
        ],
        "n": 4,
        "hidden": false,
        "name": "الباب الرابع: دوائر التيار المتردد",
        "exam": 4,
        "pdf": { "t": "ملزمة الباب الرابع: دوائر التيار المتردد", "url": "files/physics-ch4-booklet.pdf" }
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "3:00", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@179610f/videos/phys-5-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:33", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@179610f/videos/phys-5-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:42", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@179610f/videos/phys-5-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:40", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@179610f/videos/phys-5-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:49", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@179610f/videos/phys-5-prob5.mp4" }
        ],
        "n": 5,
        "hidden": false,
        "name": "الوحدة الثانية: الفيزياء الحديثة",
        "exam": 5,
        "parts": [
          {
            "t": "إشعاع الجسم الأسود وقانون وين وتوزيع بلانك",
            "dur": "10:19",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@bf5452d/videos/phys-u2-1-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2ccc568/videos/phys-u2-1-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c73d358/videos/phys-u2-1-poster.jpg",
            "exam": 6
          },
          {
            "t": "الانبعاث الحراري والظاهرة الكهروضوئية",
            "dur": "10:25",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c2b82b4/videos/phys-u2-2-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2b61d87/videos/phys-u2-2-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@fbc7347/videos/phys-u2-2-poster.jpg",
            "exam": 7
          },
          {
            "t": "تأثير كومبتون وطبيعة الموجة للجسم",
            "dur": "11:44",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7d11260/videos/phys-u2-3-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2a93848/videos/phys-u2-3-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c7e4eaf/videos/phys-u2-3-poster.jpg",
            "exam": 8
          },
          {
            "t": "نموذج بور والأطياف الذرية",
            "dur": "11:19",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5c584b6/videos/phys-u2-4-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7d73eca/videos/phys-u2-4-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d507375/videos/phys-u2-4-poster.jpg",
            "exam": 9
          },
          {
            "t": "الأشعة السينية",
            "dur": "11:05",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@22064b2/videos/phys-u2-5-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2abb9e1/videos/phys-u2-5-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@172200a/videos/phys-u2-5-poster.jpg",
            "exam": 10
          },
          {
            "t": "الليزر والانبعاث المستحث",
            "dur": "11:33",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@668b089/videos/phys-u2-6-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@cc3db91/videos/phys-u2-6-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@11d6aa6/videos/phys-u2-6-poster.jpg",
            "exam": 11
          },
          {
            "t": "الإلكترونيات الحديثة",
            "dur": "11:40",
            "files": ["https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@15ada35/videos/phys-u2-7-p1.mp4", "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@06f8188/videos/phys-u2-7-p2.mp4"],
            "poster": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2979e1d/videos/phys-u2-7-poster.jpg",
            "exam": 12
          }
        ],
        "pdf": { "t": "ملزمة الوحدة الثانية: الفيزياء الحديثة", "url": "files/physics-u2-modern-booklet.pdf" }
      }
    ]
  },
  {
    "id": "english",
    "code": "EN",
    "name": "English",
        "extras": [
      {
        "t": "مسائل محلولة — Comprehension (الوحدات ١-٦)",
        "src": "حل أسئلة القراءة على مستوى الامتحان، جزء ورا جزء.",
        "parts": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:14", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@831d77a/videos/comp-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:14", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@831d77a/videos/comp-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:14", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@831d77a/videos/comp-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:14", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@831d77a/videos/comp-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:14", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@831d77a/videos/comp-prob5.mp4" }
        ]
      }
    ],
"chapters": [
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:00", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5428854/videos/eng-u1-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:00", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5428854/videos/eng-u1-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:00", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e9e4dbf/videos/eng-u1-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:00", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e9e4dbf/videos/eng-u1-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:00", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e9e4dbf/videos/eng-u1-prob5.mp4" }
        ],
        "n": 1,
        "name": "Unit 1",
        "exam": 1,
        "pdf": {
          "t": "ملزمة الوحدة الأولى والتانية (Unit 1 + Unit 2) — ٢٦ صفحة",
          "url": "files/english-u1-booklet.pdf"
        },
        "parts": [
          {
            "t": "My Day in the Hospital",
            "dur": "11:44",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-1-1-v2.mp4",
            "poster": "videos/en-1-1-shot.jpg",
            "exam": 20
          },
          {
            "t": "Emergency Call",
            "dur": "10:03",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-1-2-v2.mp4",
            "poster": "videos/en-1-2-shot.jpg",
            "exam": 51
          },
          {
            "t": "Tired Hands, Caring Hearts",
            "dur": "11:31",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-1-3.mp4",
            "poster": "videos/en-1-3-shot.jpg",
            "exam": 52
          },
          {
            "t": "Beyond the White Coat",
            "dur": "14:38",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-1-4.mp4",
            "poster": "videos/en-1-4-shot.jpg",
            "exam": 21
          },
          {
            "t": "My Blog Post",
            "dur": "11:27",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-1-5.mp4",
            "poster": "videos/en-1-5-shot.jpg",
            "exam": 22
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e61db0b/videos/eng-u2-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@e61db0b/videos/eng-u2-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@18f3d6a/videos/eng-u2-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@18f3d6a/videos/eng-u2-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@18f3d6a/videos/eng-u2-prob5.mp4" }
        ],
        "n": 2,
        "exam": 50,
        "name": "Unit 2",
        "pdf": {
          "t": "ملزمة الوحدة التانية — شرح ومفردات وقواعد وتمارين بمفاتيح (١٣ صفحة)",
          "url": "files/english-u2-booklet.pdf"
        },
        "parts": [
          {
            "t": "Machines in Egypt: Past and Present",
            "dur": "8:19",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-2-1.mp4",
            "poster": "videos/en-2-1-shot.jpg",
            "exam": 23
          },
          {
            "t": "Technical Support Call",
            "dur": "11:04",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-2-2.mp4",
            "poster": "videos/en-2-2-shot.jpg",
            "exam": 24
          },
          {
            "t": "The Role of Machines",
            "dur": "11:14",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-2-3.mp4",
            "poster": "videos/en-2-3-shot.jpg",
            "exam": 25
          },
          {
            "t": "Our Machine-Driven World",
            "dur": "7:09",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-2-4.mp4",
            "poster": "videos/en-2-4-shot.jpg",
            "exam": 26
          },
          {
            "t": "For or Against?",
            "dur": "6:59",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-2-5.mp4",
            "poster": "videos/en-2-5-shot.jpg",
            "exam": 27
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8cce884/videos/eng-u3-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8cce884/videos/eng-u3-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8cce884/videos/eng-u3-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8cce884/videos/eng-u3-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8cce884/videos/eng-u3-prob5.mp4" }
        ],
        "n": 3,
        "name": "Unit 3",
        "exam": 3,
        "parts": [
          {
            "t": "Global Climate Justice and Activism",
            "dur": "7:18",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-3-1.mp4",
            "poster": "videos/en-3-1-shot.jpg",
            "exam": 28
          },
          {
            "t": "An Interview with a Meteorologist",
            "dur": "9:55",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-3-2.mp4",
            "poster": "videos/en-3-2-shot.jpg",
            "exam": 29
          },
          {
            "t": "Coastal Climate Change and Cities",
            "dur": "12:00",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7af9f6f/videos/en-3-3.mp4",
            "poster": "videos/en-3-3-shot.jpg",
            "exam": 31
          },
          {
            "t": "Global Climate",
            "dur": "6:22",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5ef82a0/videos/en-3-4.mp4",
            "poster": "videos/en-3-4-shot.jpg",
            "exam": 32
          },
          {
            "t": "How to Help Our Environment",
            "dur": "6:03",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5ef82a0/videos/en-3-5.mp4",
            "poster": "videos/en-3-5-shot.jpg",
            "exam": 34
          }
        ],
        "pdf": {
          "t": "ملزمة الوحدة التالتة — شرح ومفردات وقواعد وتمارين بمفاتيح (١٤ صفحة)",
          "url": "files/english-u3-booklet.pdf"
        }
      },
      {
        "n": 4,
        "name": "مراجعة الوحدات ١–٣",
        "exam": 33,
        "pdf": { "t": "ملزمة مراجعة الوحدات ١–٣", "url": "files/english-u1-3-review-booklet.pdf" }
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3ab0b1a/videos/eng-u4-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3ab0b1a/videos/eng-u4-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3ab0b1a/videos/eng-u4-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:02", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3ab0b1a/videos/eng-u4-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3ab0b1a/videos/eng-u4-prob5.mp4" }
        ],
        "n": 5,
        "name": "Unit 4: Marine life",
        "pdf": {
          "t": "ملزمة الوحدة الرابعة — Marine Life (١٢ صفحة + امتحان الوحدة بمفاتيح)",
          "url": "files/english-u4-booklet.pdf"
        },
        "exam": 4,
        "parts": [
          {
            "t": "A Colorful Underwater City",
            "dur": "6:26",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5ef82a0/videos/en-4-1.mp4",
            "poster": "videos/en-4-1-shot.jpg",
            "exam": 35
          },
          {
            "t": "The Ocean's Gentle Giants",
            "dur": "7:53",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5ef82a0/videos/en-4-2.mp4",
            "poster": "videos/en-4-2-shot.jpg",
            "exam": 36
          },
          {
            "t": "The Underwater World",
            "dur": "11:58",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5ef82a0/videos/en-4-3.mp4",
            "poster": "videos/en-4-3-shot.jpg",
            "exam": 37
          },
          {
            "t": "Into the Depth of the Ocean",
            "dur": "10:08",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5ef82a0/videos/en-4-4.mp4",
            "poster": "videos/en-4-4-shot.jpg",
            "exam": 38
          },
          {
            "t": "Ocean Legends and Storytelling",
            "dur": "10:00",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@45d7b9c/videos/en-4-5-v2.mp4",
            "poster": "videos/en-4-5-shot.jpg",
            "exam": 39
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "2:03", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@33813fc/videos/eng-u5-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "2:03", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@33813fc/videos/eng-u5-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "2:03", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2f69d52/videos/eng-u5-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "2:03", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2f69d52/videos/eng-u5-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "2:03", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@2f69d52/videos/eng-u5-prob5.mp4" }
        ],
        "n": 6,
        "name": "Unit 5: From muscles to mindset",
        "pdf": {
          "t": "ملزمة الوحدة الخامسة — From Muscles to Mindset (١٣ صفحة + الكاوزاتيف + امتحان بمفاتيح)",
          "url": "files/english-u5-booklet.pdf"
        },
        "exam": 5,
        "parts": [
          {
            "t": "Discover Your Future!",
            "dur": "11:04",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-5-1-v2.mp4",
            "poster": "videos/en-5-1-shot.jpg",
            "exam": 40
          },
          {
            "t": "Skills for the Future",
            "dur": "7:41",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-5-2-v2.mp4",
            "poster": "videos/en-5-2-shot.jpg",
            "exam": 41
          },
          {
            "t": "The Rapid Change in Technology",
            "dur": "11:05",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-5-3-v2.mp4",
            "poster": "videos/en-5-3-shot.jpg",
            "exam": 42
          },
          {
            "t": "The Power of Human Connection",
            "dur": "10:00",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-5-4-v2.mp4",
            "poster": "videos/en-5-4-shot.jpg",
            "exam": 43
          },
          {
            "t": "Life in the Year 2050: My AI Assistant",
            "dur": "7:17",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-5-5-v2.mp4",
            "poster": "videos/en-5-5-shot.jpg",
            "exam": 44
          }
        ]
      },
      {
        "probs": [
          { "t": "مسائل محلولة — جزء ١", "dur": "1:59", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7a6adbc/videos/eng-u6-prob1.mp4" },
          { "t": "مسائل محلولة — جزء ٢", "dur": "1:59", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7a6adbc/videos/eng-u6-prob2.mp4" },
          { "t": "مسائل محلولة — جزء ٣", "dur": "1:59", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@64b7371/videos/eng-u6-prob3.mp4" },
          { "t": "مسائل محلولة — جزء ٤", "dur": "1:59", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@64b7371/videos/eng-u6-prob4.mp4" },
          { "t": "مسائل محلولة — جزء ٥", "dur": "1:58", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@64b7371/videos/eng-u6-prob5.mp4" }
        ],
        "n": 7,
        "name": "Unit 6: Let’s hang out",
        "pdf": {
          "t": "ملزمة الوحدة السادسة — Let’s Hang Out! (١٢ صفحة + السؤال المنقول + امتحان بمفاتيح)",
          "url": "files/english-u6-booklet.pdf"
        },
        "exam": 6,
        "parts": [
          {
            "t": "An Embarrassing Moment",
            "dur": "10:27",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-6-1-v2.mp4",
            "poster": "videos/en-6-1-shot.jpg",
            "exam": 45
          },
          {
            "t": "The Power of Socializing",
            "dur": "8:56",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-6-2-v2.mp4",
            "poster": "videos/en-6-2-shot.jpg",
            "exam": 46
          },
          {
            "t": "A Beautiful Day with Friends",
            "dur": "8:26",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-6-3-v2.mp4",
            "poster": "videos/en-6-3-shot.jpg",
            "exam": 47
          },
          {
            "t": "Why Hanging Out Matters",
            "dur": "9:54",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-6-4-v2.mp4",
            "poster": "videos/en-6-4-shot.jpg",
            "exam": 48
          },
          {
            "t": "Tell the World What You Saw!",
            "dur": "7:49",
            "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@5f5aec2/videos/en-6-5-v2.mp4",
            "poster": "videos/en-6-5-shot.jpg",
            "exam": 49
          }
        ]
      },
      {
        "n": 8,
        "name": "مراجعة القواعد والترجمة — الوحدات ١–٦",
        "exam": 60,
        "pdf": { "t": "ملزمة القواعد والترجمة — ١٠ صفحات: الكلام غير المباشر، الكاوزاتيف، أفعال الاستنتاج، الصفات المركّبة، الترجمة", "url": "files/english-grammar-translation.pdf" }
      }
    ]
  },
  {
    "id": "math",
    "code": "MA",
    "name": "الرياضيات",
    "tracks": [ "math", "azhar-science" ],
    "chapters": [
      {
        "n": 1,
        "name": "الجبر والهندسة الفراغية",
        "map": true, "exam": 85,
        "units": [
          {
            "name": "الوحدة الأولى: نظرية ذات الحدين",
            "lessons": [
              {
                "code": "١-١",
                "t": "نظرية ذات الحدين بأُس صحيح موجب"
              },
              {
                "code": "٢-١",
                "t": "إيجاد الحد المشتمل على سⁿ من مفكوك ذات الحدين"
              },
              {
                "code": "٣-١",
                "t": "النسبة بين حدين متتاليين من مفكوك ذات الحدين"
              }
            ]
          },
          {
            "name": "الوحدة الثانية: الأعداد المركبة",
            "lessons": [
              {
                "code": "١-٢",
                "t": "الصورة المثلثية للعدد المركب"
              },
              {
                "code": "٢-٢",
                "t": "نظرية ديموافر"
              },
              {
                "code": "٣-٢",
                "t": "الجذور التكعيبية للواحد الصحيح"
              }
            ]
          },
          {
            "name": "الوحدة الثالثة: الهندسة والقياس في بعدين وثلاثة أبعاد",
            "lessons": [
              {
                "code": "١-٣",
                "t": "النظام الإحداثي المتعامد في ثلاثة أبعاد"
              },
              {
                "code": "٢-٣",
                "t": "المتجهات في الفراغ"
              },
              {
                "code": "٣-٣",
                "t": "ضرب المتجهات"
              }
            ]
          },
          {
            "name": "الوحدة الرابعة: الخطوط المستقيمة والمستويات في الفراغ",
            "lessons": [
              {
                "code": "١-٤",
                "t": "معادلة المستقيم في الفراغ"
              },
              {
                "code": "٢-٤",
                "t": "معادلة المستوى في الفراغ"
              }
            ]
          }
        ],
      "parts": [
            {
                  "t": "نظرية ذات الحدين بأُس صحيح موجب",
                  "u": "الوحدة الأولى: نظرية ذات الحدين",
                  "code": "١-١",
                  "exam": 50,
                  "dur": "14:46",
                  "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@04e2b65/videos/math-1-1-v3.mp4",
                  "poster": "videos/math-1-1-shot.jpg"
            },
            {
                  "t": "إيجاد الحد المشتمل على سⁿ من مفكوك ذات الحدين",
                  "u": "الوحدة الأولى: نظرية ذات الحدين",
                  "code": "٢-١",
                  "exam": 51,
                  "dur": "12:20",
                  "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3f3669f/videos/math-1-2-v3.mp4",
                  "poster": "videos/poster-1-2-v3.jpg"
            },
            {
                  "t": "النسبة بين حدين متتاليين من مفكوك ذات الحدين",
                  "u": "الوحدة الأولى: نظرية ذات الحدين",
                  "code": "٣-١",
                  "exam": 52,
                  "dur": "12:10",
                  "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@686cb0e/videos/math-3-1.mp4",
                  "poster": "videos/poster-3-1.jpg"
            },
            {
                  "t": "الصورة المثلثية للعدد المركب",
                  "u": "الوحدة الثانية: الأعداد المركبة",
                  "code": "١-٢",
                  "exam": 53
            },
            {
                  "t": "نظرية ديموافر",
                  "u": "الوحدة الثانية: الأعداد المركبة",
                  "code": "٢-٢",
                  "exam": 54
            },
            {
                  "t": "الجذور التكعيبية للواحد الصحيح",
                  "u": "الوحدة الثانية: الأعداد المركبة",
                  "code": "٣-٢",
                  "exam": 55
            },
            {
                  "t": "النظام الإحداثي المتعامد في ثلاثة أبعاد",
                  "u": "الوحدة الثالثة: الهندسة والقياس في بعدين وثلاثة أبعاد",
                  "code": "١-٣",
                  "exam": 56
            },
            {
                  "t": "المتجهات في الفراغ",
                  "u": "الوحدة الثالثة: الهندسة والقياس في بعدين وثلاثة أبعاد",
                  "code": "٢-٣",
                  "exam": 57
            },
            {
                  "t": "ضرب المتجهات",
                  "u": "الوحدة الثالثة: الهندسة والقياس في بعدين وثلاثة أبعاد",
                  "code": "٣-٣",
                  "exam": 58
            },
            {
                  "t": "معادلة المستقيم في الفراغ",
                  "u": "الوحدة الرابعة: الخطوط المستقيمة والمستويات في الفراغ",
                  "code": "١-٤",
                  "exam": 59
            },
            {
                  "t": "معادلة المستوى في الفراغ",
                  "u": "الوحدة الرابعة: الخطوط المستقيمة والمستويات في الفراغ",
                  "code": "٢-٤",
                  "exam": 60
            }
      ],
        "pdf": {
          "t": "ملزمة الجبر والهندسة الفراغية — الفرع كامل",
          "url": "files/math-ch1-booklet.pdf"
        }
      },
      {
        "n": 2,
        "name": "التفاضل والتكامل",
        "map": true, "exam": 86,
        "units": [
          {
            "name": "الوحدة الأولى: الاشتقاق وتطبيقاته",
            "lessons": [
              {
                "code": "١-١",
                "t": "الاشتقاق الضمني والبارامترى"
              },
              {
                "code": "٢-١",
                "t": "المشتقات العليا للدالة"
              },
              {
                "code": "٣-١",
                "t": "مشتقات الدوال الأسية واللوغاريتمية"
              },
              {
                "code": "٤-١",
                "t": "المعدلات الزمنية المرتبطة"
              }
            ]
          },
          {
            "name": "الوحدة الثانية: سلوك الدالة ورسم المنحنيات",
            "lessons": [
              {
                "code": "١-٢",
                "t": "تزايد وتناقص الدوال"
              },
              {
                "code": "٢-٢",
                "t": "القيم العظمى والصغرى (القيم القصوى)"
              },
              {
                "code": "٣-٢",
                "t": "دراسة المنحنيات"
              },
              {
                "code": "٤-٢",
                "t": "تطبيقات على القيم العظمى والصغرى"
              }
            ]
          },
          {
            "name": "الوحدة الثالثة: التكامل المحدد وتطبيقاته",
            "lessons": [
              {
                "code": "١-٣",
                "t": "تكامل الدوال الأسية واللوغاريتمية"
              },
              {
                "code": "٢-٣",
                "t": "طرق التكامل"
              },
              {
                "code": "٣-٣",
                "t": "التكامل المحدد"
              },
              {
                "code": "٤-٣",
                "t": "تطبيقات على التكامل المحدد"
              }
            ]
          }
        ],
      "parts": [
            {
                  "t": "الاشتقاق الضمني والبارامترى",
                  "u": "الوحدة الأولى: الاشتقاق وتطبيقاته",
                  "code": "١-١",
                  "exam": 61
            },
            {
                  "t": "المشتقات العليا للدالة",
                  "u": "الوحدة الأولى: الاشتقاق وتطبيقاته",
                  "code": "٢-١",
                  "exam": 62
            },
            {
                  "t": "مشتقات الدوال الأسية واللوغاريتمية",
                  "u": "الوحدة الأولى: الاشتقاق وتطبيقاته",
                  "code": "٣-١",
                  "exam": 63
            },
            {
                  "t": "المعدلات الزمنية المرتبطة",
                  "u": "الوحدة الأولى: الاشتقاق وتطبيقاته",
                  "code": "٤-١",
                  "exam": 64
            },
            {
                  "t": "تزايد وتناقص الدوال",
                  "u": "الوحدة الثانية: سلوك الدالة ورسم المنحنيات",
                  "code": "١-٢",
                  "exam": 65
            },
            {
                  "t": "القيم العظمى والصغرى (القيم القصوى)",
                  "u": "الوحدة الثانية: سلوك الدالة ورسم المنحنيات",
                  "code": "٢-٢",
                  "exam": 66
            },
            {
                  "t": "دراسة المنحنيات",
                  "u": "الوحدة الثانية: سلوك الدالة ورسم المنحنيات",
                  "code": "٣-٢",
                  "exam": 67
            },
            {
                  "t": "تطبيقات على القيم العظمى والصغرى",
                  "u": "الوحدة الثانية: سلوك الدالة ورسم المنحنيات",
                  "code": "٤-٢",
                  "exam": 68
            },
            {
                  "t": "تكامل الدوال الأسية واللوغاريتمية",
                  "u": "الوحدة الثالثة: التكامل المحدد وتطبيقاته",
                  "code": "١-٣",
                  "exam": 69
            },
            {
                  "t": "طرق التكامل",
                  "u": "الوحدة الثالثة: التكامل المحدد وتطبيقاته",
                  "code": "٢-٣",
                  "exam": 70
            },
            {
                  "t": "التكامل المحدد",
                  "u": "الوحدة الثالثة: التكامل المحدد وتطبيقاته",
                  "code": "٣-٣",
                  "exam": 71
            },
            {
                  "t": "تطبيقات على التكامل المحدد",
                  "u": "الوحدة الثالثة: التكامل المحدد وتطبيقاته",
                  "code": "٤-٣",
                  "exam": 72
            }
      ],
        "pdf": {
          "t": "ملزمة التفاضل والتكامل — الفرع كامل",
          "url": "files/math-ch2-booklet.pdf"
        }
      },
      {
        "n": 3,
        "name": "الاستاتيكا",
        "map": true, "exam": 87,
        "units": [
          {
            "name": "الوحدة الأولى: العزوم",
            "lessons": [
              {
                "code": "١-١",
                "t": "عزم قوة بالنسبة لنقطة في نظام إحداثي ثنائي الأبعاد"
              }
            ]
          },
          {
            "name": "الوحدة الثانية: القوى المستوية",
            "lessons": [
              {
                "code": "١-٢",
                "t": "محصلة القوى المتوازية المستوية"
              },
              {
                "code": "٢-٢",
                "t": "اتزان مجموعة من القوى المستوية"
              }
            ]
          },
          {
            "name": "الوحدة الثالثة: الازدواجات",
            "lessons": [
              {
                "code": "١-٣",
                "t": "الازدواجات"
              },
              {
                "code": "٢-٣",
                "t": "الازدواج المحصل"
              }
            ]
          }
        ],
      "parts": [
            {
                  "t": "عزم قوة بالنسبة لنقطة في نظام إحداثي ثنائي الأبعاد",
                  "u": "الوحدة الأولى: العزوم",
                  "code": "١-١",
                  "exam": 73
            },
            {
                  "t": "محصلة القوى المتوازية المستوية",
                  "u": "الوحدة الثانية: القوى المستوية",
                  "code": "١-٢",
                  "exam": 74
            },
            {
                  "t": "اتزان مجموعة من القوى المستوية",
                  "u": "الوحدة الثانية: القوى المستوية",
                  "code": "٢-٢",
                  "exam": 75
            },
            {
                  "t": "الازدواجات",
                  "u": "الوحدة الثالثة: الازدواجات",
                  "code": "١-٣",
                  "exam": 76
            },
            {
                  "t": "الازدواج المحصل",
                  "u": "الوحدة الثالثة: الازدواجات",
                  "code": "٢-٣",
                  "exam": 77
            }
      ],
        "pdf": {
          "t": "ملزمة الاستاتيكا — الفرع كامل",
          "url": "files/math-ch3-booklet.pdf"
        }
      },
      {
        "n": 4,
        "name": "الديناميكا",
        "map": true, "exam": 88,
        "units": [
          {
            "name": "الوحدة الأولى: الحركة في خط مستقيم",
            "lessons": [
              {
                "code": "١-١",
                "t": "تفاضل وتكامل الدوال المتجهة"
              }
            ]
          },
          {
            "name": "الوحدة الثانية: تطبيقات على قوانين نيوتن للحركة",
            "lessons": [
              {
                "code": "١-٢",
                "t": "حركة الأجسام متغيرة الكتلة أو العجلة"
              },
              {
                "code": "٢-٢",
                "t": "حركة الأجسام المتصلة"
              },
              {
                "code": "٣-٢",
                "t": "الدفع"
              }
            ]
          },
          {
            "name": "الوحدة الثالثة: الشغل، الطاقة، القدرة",
            "lessons": [
              {
                "code": "١-٣",
                "t": "الشغل"
              },
              {
                "code": "٢-٣",
                "t": "الطاقة"
              },
              {
                "code": "٣-٣",
                "t": "القدرة"
              }
            ]
          }
        ],
      "parts": [
            {
                  "t": "تفاضل وتكامل الدوال المتجهة",
                  "u": "الوحدة الأولى: الحركة في خط مستقيم",
                  "code": "١-١",
                  "exam": 78
            },
            {
                  "t": "حركة الأجسام متغيرة الكتلة أو العجلة",
                  "u": "الوحدة الثانية: تطبيقات على قوانين نيوتن للحركة",
                  "code": "١-٢",
                  "exam": 79
            },
            {
                  "t": "حركة الأجسام المتصلة",
                  "u": "الوحدة الثانية: تطبيقات على قوانين نيوتن للحركة",
                  "code": "٢-٢",
                  "exam": 80
            },
            {
                  "t": "الدفع",
                  "u": "الوحدة الثانية: تطبيقات على قوانين نيوتن للحركة",
                  "code": "٣-٢",
                  "exam": 81
            },
            {
                  "t": "الشغل",
                  "u": "الوحدة الثالثة: الشغل، الطاقة، القدرة",
                  "code": "١-٣",
                  "exam": 82
            },
            {
                  "t": "الطاقة",
                  "u": "الوحدة الثالثة: الشغل، الطاقة، القدرة",
                  "code": "٢-٣",
                  "exam": 83
            },
            {
                  "t": "القدرة",
                  "u": "الوحدة الثالثة: الشغل، الطاقة، القدرة",
                  "code": "٣-٣",
                  "exam": 84
            }
      ],
        "pdf": {
          "t": "ملزمة الديناميكا — الفرع كامل",
          "url": "files/math-ch4-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "history",
    "name": "التاريخ",
    "tracks": [ "literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "الحملة الفرنسية على مصر والشام",
        "exam": 101,
        "parts": [
          { "t": "الجزء ١: أسباب الحملة", "dur": "2:52", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8a4c84f/videos/hist-1-1.mp4", "poster": "videos/hist-1-1-shot.jpg" },
          { "t": "الجزء ٢: النزول والمعارك وأبو قير", "dur": "2:29", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8a4c84f/videos/hist-1-2.mp4", "poster": "videos/hist-1-2-shot.jpg" },
          { "t": "الجزء ٣: الحكم والثورة وحملة الشام", "dur": "2:44", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8a4c84f/videos/hist-1-3.mp4", "poster": "videos/hist-1-3-shot.jpg" },
          { "t": "الجزء ٤: الجلاء والنتايج", "dur": "2:54", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@8a4c84f/videos/hist-1-4.mp4", "poster": "videos/hist-1-4-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة الحملة الفرنسية على مصر والشام — ٢١ صفحة + امتحان ٢٥ سؤال",
          "url": "files/hist-ch1-full.pdf"
        }
      },
      {
        "n": 2,
        "name": "بناء الدولة الحديثة في مصر",
        "exam": 102,
        "parts": [
          { "t": "الجزء ١: من ضابط لملك", "dur": "2:38", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@008b70f/videos/hist-2-1.mp4", "poster": "videos/hist-2-1-shot.jpg" },
          { "t": "الجزء ٢: الإصلاح العسكري والتوسع", "dur": "2:28", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@008b70f/videos/hist-2-2.mp4", "poster": "videos/hist-2-2-shot.jpg" },
          { "t": "الجزء ٣: الزراعة والصناعة والتعليم", "dur": "2:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@008b70f/videos/hist-2-3.mp4", "poster": "videos/hist-2-3-shot.jpg" },
          { "t": "الجزء ٤: لندن ١٨٤٠ والديون والاحتلال", "dur": "2:58", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@008b70f/videos/hist-2-4.mp4", "poster": "videos/hist-2-4-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة بناء الدولة الحديثة في مصر — ٢٠ صفحة + امتحان ٢٥ سؤال",
          "url": "files/hist-ch2-full.pdf"
        }
      },
      {
        "n": 3,
        "name": "مصر منذ الثورة العرابية حتى الحرب العالمية الأولى (١٨٨١–١٩١٤)",
        "exam": 103,
        "parts": [],
        "pdf": {
          "t": "ملزمة الفصل الثالث كاملًا (٤ دروس: من الأزمة المالية ١٨٧٥ حتى ١٩١٤) — ١٩ صفحة + أسئلة وزارة وإجاباتها",
          "url": "files/hist-ch3-full-v3.pdf"
        }
      },
      {
        "n": 4,
        "name": "مصر بعد الحرب العالمية الأولى",
        "exam": 104,
        "parts": [
          { "t": "الجزء ١: الحماية والحرب العالمية الأولى", "dur": "3:33", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@6bcb487/videos/hist-3-1.mp4", "poster": "videos/hist-3-1-shot.jpg" },
          { "t": "الجزء ٢: الثورة العربية وثورة ١٩١٩", "dur": "3:04", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@6bcb487/videos/hist-3-2.mp4", "poster": "videos/hist-3-2-shot.jpg" },
          { "t": "الجزء ٣: أحداث ١٩١٩ ولجنة ملنر", "dur": "2:41", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@6bcb487/videos/hist-3-3.mp4", "poster": "videos/hist-3-3-shot.jpg" },
          { "t": "الجزء ٤: الاستقلال الناقص ودستور ١٩٢٣", "dur": "3:04", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@6bcb487/videos/hist-3-4.mp4", "poster": "videos/hist-3-4-shot.jpg" },
          { "t": "الجزء ٥: من ١٩٢٢ لمعاهدة ١٩٣٦", "dur": "3:33", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@15aac96/videos/hist-4-1.mp4", "poster": "videos/hist-4-1-shot.jpg" },
          { "t": "الجزء ٦: الحرب العالمية الثانية و١٩٤٨", "dur": "2:37", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@15aac96/videos/hist-4-2.mp4", "poster": "videos/hist-4-2-shot.jpg" },
          { "t": "الجزء ٧: ٢٣ يوليو والإنجازات", "dur": "2:39", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@15aac96/videos/hist-4-3.mp4", "poster": "videos/hist-4-3-shot.jpg" },
          { "t": "الجزء ٨: ٥٦ و٦٧ و٧٣ والسلام", "dur": "3:48", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@15aac96/videos/hist-4-4.mp4", "poster": "videos/hist-4-4-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة مصر بعد الحرب العالمية الأولى — ٣٨ صفحة (من الحماية ١٩١٤ لكامب ديفيد)",
          "url": "files/hist-ch4-full.pdf"
        }
      },
      {
        "n": 5,
        "name": "التوسع الاستعماري في البلاد العربية قبل الحرب العالمية الأولى",
        "exam": 105,
        "parts": [
          { "t": "الجزء ١: أسباب التوسع", "dur": "2:14", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3724f52/videos/hist-5-1.mp4", "poster": "videos/hist-5-1-shot.jpg" },
          { "t": "الجزء ٢: الجزائر وتونس", "dur": "2:45", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3724f52/videos/hist-5-2.mp4", "poster": "videos/hist-5-2-shot.jpg" },
          { "t": "الجزء ٣: مصر ١٨٨٢", "dur": "2:26", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3724f52/videos/hist-5-3.mp4", "poster": "videos/hist-5-3-shot.jpg" },
          { "t": "الجزء ٤: ليبيا ومراكش والمقاومة", "dur": "4:01", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3724f52/videos/hist-5-4.mp4", "poster": "videos/hist-5-4-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة التوسع الاستعماري قبل الحرب الأولى — ١٩ صفحة + امتحان ٢٥ سؤال",
          "url": "files/hist-ch5-full.pdf"
        }
      },
      {
        "n": 6,
        "name": "التوسع الاستعماري بعد الحرب العالمية الأولى وحتى الاستقلال",
        "exam": 106,
        "parts": [
          { "t": "الجزء ١: الانتداب ووعد بلفور", "dur": "3:05", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7c27ce5/videos/hist-6-1.mp4", "poster": "videos/hist-6-1-shot.jpg" },
          { "t": "الجزء ٢: تقسيم البلاد العربية", "dur": "2:28", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7c27ce5/videos/hist-6-2.mp4", "poster": "videos/hist-6-2-shot.jpg" },
          { "t": "الجزء ٣: المشرق العربي وفلسطين", "dur": "2:44", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7c27ce5/videos/hist-6-3.mp4", "poster": "videos/hist-6-3-shot.jpg" },
          { "t": "الجزء ٤: الاستقلالات وعواملها", "dur": "3:26", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@7c27ce5/videos/hist-6-4.mp4", "poster": "videos/hist-6-4-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة التوسع الاستعماري بعد الحرب الأولى — ١٥ صفحة + امتحان ٢٥ سؤال",
          "url": "files/hist-ch6-full.pdf"
        }
      },
      {
        "n": 7,
        "name": "مصر وقضايا العالم العربي المعاصر",
        "exam": 107,
        "parts": [
          { "t": "الجزء ١: جامعة الدول العربية", "dur": "2:54", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3bcbcb2/videos/hist-7-1.mp4", "poster": "videos/hist-7-1-shot.jpg" },
          { "t": "الجزء ٢: مصر وفلسطين", "dur": "3:16", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3bcbcb2/videos/hist-7-2.mp4", "poster": "videos/hist-7-2-shot.jpg" },
          { "t": "الجزء ٣: كامب ديفيد والمواقف العربية", "dur": "2:23", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@3bcbcb2/videos/hist-7-3.mp4", "poster": "videos/hist-7-3-shot.jpg" },
          { "t": "الجزء ٤: التعاون العربي وتحدياته", "dur": "2:49", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c3dc144/videos/hist-7-4b.mp4", "poster": "videos/hist-7-4-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة مصر وقضايا العالم العربي المعاصر — ٢٠ صفحة + امتحان ٢٥ سؤال",
          "url": "files/hist-ch7-full.pdf"
        }
      },
      {
        "n": 8,
        "name": "ثورة ٢٥ يناير ٢٠١١ و٣٠ يونيو ٢٠١٣",
        "exam": 108,
        "parts": [
          { "t": "الجزء ١: أسباب ٢٥ يناير وأحداثها", "dur": "2:34", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@51593a9/videos/hist-8-1.mp4", "poster": "videos/hist-8-1-shot.jpg" },
          { "t": "الجزء ٢: المرحلة الانتقالية و٢٠١٢", "dur": "2:27", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@51593a9/videos/hist-8-2.mp4", "poster": "videos/hist-8-2-shot.jpg" },
          { "t": "الجزء ٣: ٣٠ يونيو", "dur": "2:08", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@51593a9/videos/hist-8-3.mp4", "poster": "videos/hist-8-3-shot.jpg" },
          { "t": "الجزء ٤: ما بعد ٢٠١٣ والدروس", "dur": "2:55", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@51593a9/videos/hist-8-4.mp4", "poster": "videos/hist-8-4-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة يناير ٢٠١١ ويونيو ٢٠١٣ — ٢٠ صفحة + امتحان ٢٥ سؤال",
          "url": "files/hist-ch8-full.pdf"
        }
      }
    ]
  },
  {
    "id": "geography",
    "name": "الجغرافيا",
    "tracks": [ "literary", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "الدولة في الجغرافيا السياسية",
        "exam": 201,
        "parts": [
          { "t": "الدولة في الجغرافيا السياسية — الفيديو الكامل", "dur": "10:08", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@77ea6dd/videos/geo-1.mp4", "poster": "videos/geo-1-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة الدولة في الجغرافيا السياسية — ٢٢ صفحة + امتحان ٢٠ سؤال + مراجعة شاملة (مع اشتراك المعسكرات)",
          "url": "#/camps/midyear-geo/d/1/booklet"
        }
      },
      {
        "n": 2,
        "name": "أنواع الدولة والنظام السياسي والانتخابي",
        "exam": 202,
        "parts": [
          { "t": "أنواع الدولة والنظام السياسي والانتخابي — الفيديو الكامل", "dur": "9:30", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@51bbeed/videos/geo-2.mp4", "poster": "videos/geo-2-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة أنواع الدولة والنظام الانتخابي — ١٤ صفحة + امتحان ٢٠ سؤال",
          "url": "files/geo-u1b-full-v2.pdf"
        }
      },
      {
        "n": 3,
        "name": "الحدود السياسية: مفهومها وأنواعها",
        "exam": 203,
        "parts": [
          { "t": "الحدود السياسية: مفهومها وأنواعها — الفيديو الكامل", "dur": "10:03", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@b181b1e/videos/geo-3.mp4", "poster": "videos/geo-3-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة الحدود السياسية — ٢١ صفحة + امتحان ٢٠ سؤال بمفاتيح + أسئلة الوزارة",
          "url": "#/camps/midyear-geo/d/3/booklet"
        }
      },
      {
        "n": 4,
        "name": "تطور خريطة العالم السياسية والمشكلات المرتبطة بها",
        "exam": 204,
        "parts": [
          { "t": "تطور خريطة العالم السياسية — الفيديو الكامل", "dur": "10:59", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@58aa779/videos/geo-4.mp4", "poster": "videos/geo-4-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة تطور خريطة العالم السياسية — ٢١ صفحة + خط زمني + امتحان ٢٠ سؤال بمفاتيح + أسئلة الوزارة",
          "url": "#/camps/midyear-geo/d/4/booklet"
        }
      },
      {
        "n": 5,
        "name": "مشكلات اقتصادية ذات بعد سياسي",
        "exam": 205,
        "parts": [
          { "t": "مشكلات اقتصادية ذات بعد سياسي — الفيديو الكامل", "dur": "9:36", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@1870f3b/videos/geo-5.mp4", "poster": "videos/geo-5-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة المشكلات الاقتصادية ذات البعد السياسي — ١٨ صفحة + امتحان ٢٠ سؤال بمفاتيح + أسئلة الوزارة",
          "url": "#/camps/midyear-geo/d/5/booklet"
        }
      },
      {
        "n": 6,
        "name": "مشكلات اجتماعية ذات بعد سياسي",
        "exam": 206,
        "parts": [
          { "t": "مشكلات اجتماعية ذات بعد سياسي — الفيديو الكامل", "dur": "10:10", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@d612a09/videos/geo-6.mp4", "poster": "videos/geo-6-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة المشكلات الاجتماعية ذات البعد السياسي — ٢٠ صفحة (فيها أسئلة وزارة حقيقية) + امتحان ٢٠ سؤال بمفاتيح",
          "url": "#/camps/midyear-geo/d/6/booklet"
        }
      },
      {
        "n": 7,
        "name": "التكتلات الاقتصادية",
        "exam": 207,
        "parts": [
          { "t": "التكتلات الاقتصادية — الفيديو الكامل", "dur": "10:07", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c782dbc/videos/geo-7.mp4", "poster": "videos/geo-7-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة التكتلات الاقتصادية — ٢٢ صفحة (فيها أسئلة وزارة حقيقية) + مراحل التكامل + امتحان ٢٠ سؤال بمفاتيح",
          "url": "#/camps/midyear-geo/d/7/booklet"
        }
      },
      {
        "n": 8,
        "name": "الأحلاف العسكرية",
        "exam": 208,
        "parts": [
          { "t": "الأحلاف العسكرية — الفيديو الكامل", "dur": "10:09", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@01dc5d4/videos/geo-8.mp4", "poster": "videos/geo-8-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة الأحلاف العسكرية — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/geo-u3b-booklet.pdf"
        }
      },
      {
        "n": 9,
        "name": "ماهية العلاقات الدولية",
        "exam": 209,
        "parts": [
          { "t": "ماهية العلاقات الدولية — الفيديو الكامل", "dur": "9:53", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@be25a4e/videos/geo-9.mp4", "poster": "videos/geo-9-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة ماهية العلاقات الدولية — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/geo-u4-booklet.pdf"
        }
      },
      {
        "n": 10,
        "name": "النظام العالمي الجديد",
        "exam": 210,
        "parts": [
          { "t": "النظام العالمي الجديد — الفيديو الكامل", "dur": "9:52", "file": "https://cdn.jsdelivr.net/gh/ali-ahmed-eg/alowa-media@c75dc44/videos/geo-10.mp4", "poster": "videos/geo-10-shot.jpg" }
        ],
        "pdf": {
          "t": "ملزمة النظام العالمي الجديد — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/geo-u4b-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "philosophy",
    "code": "PH",
    "name": "الفلسفة والمنطق",
    "tracks": [ "literary" ],
    "hidden": true,
    "chapters": [
      {
        "n": 1,
        "name": "طبيعة الفلسفة والتفكير النقدي",
        "exam": 301,
        "parts": [],
        "pdf": {
          "t": "ملزمة طبيعة الفلسفة والتفكير النقدي — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/phil-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "psychology",
    "code": "PS",
    "name": "علم النفس والاجتماع",
    "tracks": [ "literary" ],
    "hidden": true,
    "chapters": [
      {
        "n": 1,
        "name": "مفهوم علم النفس ومجالاته",
        "exam": 401,
        "parts": [],
        "pdf": {
          "t": "ملزمة مفهوم علم النفس ومجالاته — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/psy-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "statistics",
    "code": "ST",
    "name": "الإحصاء",
    "tracks": [ "literary", "azhar-literary" ],
    "chapters": [
      { "n": 1, "name": "الارتباط والانحدار", "exam": 5011, "parts": [], "pdf": { "t": "ملزمة اليوم الأول — الارتباط والانحدار (قوانين + أمثلة + ٢٠ سؤال + مفتاح)", "url": "files/stat-d1-booklet.pdf" } },
      { "n": 2, "name": "مقاييس متقدمة في الإحصاء", "exam": 5012, "parts": [], "pdf": { "t": "ملزمة مقاييس متقدمة في الإحصاء", "url": "files/stat-d2-full-v2.pdf" } },
      { "n": 3, "name": "الاحتمال", "exam": 5013, "parts": [], "pdf": { "t": "ملزمة الاحتمال", "url": "files/stat-d3-full-v2.pdf" } },
      { "n": 4, "name": "المتغيرات العشوائية والتوزيعات الاحتمالية", "exam": 5014, "parts": [], "pdf": { "t": "ملزمة المتغيرات العشوائية والتوزيعات الاحتمالية", "url": "files/stat-d4-full.pdf" } },
      { "n": 5, "name": "التوزيع الطبيعي والتقدير الإحصائي", "exam": 5015, "parts": [], "pdf": { "t": "ملزمة التوزيع الطبيعي والتقدير الإحصائي", "url": "files/stat-d5-full.pdf" } }
    ]
  },
  {
    "id": "quran",
    "code": "QR",
    "name": "القرآن الكريم",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "أحكام التلاوة والتجويد",
        "exam": 601,
        "parts": [],
        "pdf": {
          "t": "ملزمة أحكام التلاوة والتجويد — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/qur-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "tawheed",
    "code": "TW",
    "name": "التوحيد",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "العقيدة الإسلامية وأصول الإيمان",
        "exam": 602,
        "parts": [],
        "pdf": {
          "t": "ملزمة العقيدة الإسلامية وأصول الإيمان — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/taw-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "tafseer",
    "code": "TF",
    "name": "التفسير",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "مدخل إلى علم التفسير",
        "exam": 603,
        "parts": [],
        "pdf": {
          "t": "ملزمة مدخل إلى علم التفسير — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/taf-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "hadeeth",
    "code": "HD",
    "name": "الحديث",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "مدخل إلى علم الحديث ومصطلحه",
        "exam": 604,
        "parts": [],
        "pdf": {
          "t": "ملزمة مدخل إلى علم الحديث ومصطلحه — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/had-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "fiqh",
    "code": "FQ",
    "name": "الفقه",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "مدخل إلى الفقه ومصادر التشريع",
        "exam": 605,
        "parts": [],
        "pdf": {
          "t": "ملزمة مدخل إلى الفقه ومصادر التشريع — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/fiq-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "nahw",
    "code": "NH",
    "name": "النحو",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "مدخل إلى النحو وأقسام الكلمة",
        "exam": 606,
        "parts": [],
        "pdf": {
          "t": "ملزمة مدخل إلى النحو وأقسام الكلمة — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/nahw-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "sarf",
    "code": "SR",
    "name": "الصرف",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "مدخل إلى الصرف والميزان الصرفي",
        "exam": 607,
        "parts": [],
        "pdf": {
          "t": "ملزمة مدخل إلى الصرف والميزان الصرفي — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/sarf-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "balagha",
    "code": "BL",
    "name": "البلاغة",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "مدخل إلى البلاغة والتشبيه",
        "exam": 608,
        "parts": [],
        "pdf": {
          "t": "ملزمة مدخل إلى البلاغة والتشبيه — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/balagh-ch1-full.pdf"
        }
      }
    ]
  },
  {
    "id": "adab",
    "code": "AD",
    "name": "الأدب وفنون الكتابة",
    "tracks": [ "azhar-science", "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "مدخل إلى الأدب وفنون الكتابة",
        "exam": 609,
        "parts": [],
        "pdf": {
          "t": "ملزمة مدخل إلى الأدب وفنون الكتابة — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/adab-ch1-booklet.pdf"
        }
      }
    ]
  },
  {
    "id": "econ",
    "code": "EC",
    "name": "الاقتصاد",
    "tracks": [ "azhar-literary" ],
    "chapters": [
      {
        "n": 1,
        "name": "مدخل إلى علم الاقتصاد",
        "exam": 701,
        "parts": [],
        "pdf": {
          "t": "ملزمة مدخل إلى علم الاقتصاد — ١٢ صفحة + امتحان ٢٠ سؤال",
          "url": "files/econ-ch1-booklet.pdf"
        }
      }
    ]
  },];
