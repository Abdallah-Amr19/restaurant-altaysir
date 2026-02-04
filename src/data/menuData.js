export const menuCategories = [
  {
    id: "sandwiches",
    name: "الساندوتشات",
    subcategories: [
      {
        id: "french",
        name: "ساندوتش فرنساوي",
        items: [
          { name: "كبدة", price: 15 },
          { name: "كفتة جريل", price: 25 },
          { name: "شاورما فراخ", price: 45 },
          { name: "شاورما لحمة", price: 50 },
          { name: "سجق", price: 30 },
          { name: "سوسيس", price: 30 },
          { name: "هوت دوج", price: 35 },
          { name: "برجر لحمة", price: 15 },
          { name: "برجر بيض", price: 30 },
          { name: "برجر جبنة", price: 30 },
          { name: "برجر ميكس", price: 45 },
          { name: "برجر فراخ", price: 30 },
          { name: "بطاطس", price: 15 },
          { name: "بطاطس موزاريلا", price: 35 },
          { name: "فاهيتا", price: 45 },
          { name: "ساندوتش شيش", price: 45 },
          { name: "كفتة لحمة بلدي", price: 60 },
        ],
      },
      {
        id: "taysir_special",
        name: "ساندوتش التيسير",
        note: "الأسعار: سنجل / دبل",
        items: [
          {
            name: "زنجر حار",
            prices: { سنجل: 70, دبل: 130 },
            spicy: true,
            bestSeller: true,
          },
          {
            name: "تشكن كرسبي",
            prices: { سنجل: 75, دبل: 140 },
            bestSeller: true,
          },
          { name: "سوبر كرانشي", prices: { سنجل: 80, دبل: 150 } },
          { name: "برجر ماك", prices: { سنجل: 75, دبل: 140 } },
          { name: "بانيه بلدي", prices: { سنجل: 75, دبل: 140 } },
          { name: "كوردن بلو", prices: { سنجل: 80, دبل: 150 } },
          { name: "بانيه مشوي", prices: { سنجل: 75, دبل: 140 } },
        ],
      },
      {
        id: "syrian_sandwich",
        name: "الساندوتش السوري",
        items: [
          { name: "شاورما فراخ", price: 85, bestSeller: true },
          { name: "شاورما فراخ + موزاريلا وبطاطس", price: 100 },
          { name: "شاورما لحمة", price: 95, bestSeller: true },
          { name: "كبدة", price: 50 },
          { name: "فتة", price: 65 },
          { name: "برجر", price: 50 },
          { name: "بطاطس", price: 50 },
          { name: "زنجر سوري", price: 110, spicy: true },
          { name: "شيش سوري", price: 110 },
          { name: "تشيكن مشوي", price: 110 },
        ],
      },
    ],
  },

  {
    id: "mexican_crepe",
    name: "كريب المكسيكان",
    note: "الأسعار: كوكتيل / كبير",
    items: [
      { name: "ميكس فراخ", prices: { كوكتيل: 110, كبير: 125 } },
      { name: "ميكس لحوم", prices: { كوكتيل: 115, كبير: 130 } },
      { name: "شاورما ميكس", prices: { كوكتيل: 100, كبير: 115 } },
      { name: "بانيه + برجر + بطاطس", prices: { كوكتيل: 110, كبير: 125 } },
      { name: "بانيه + سوسيس + بطاطس", prices: { كوكتيل: 115, كبير: 130 } },
      { name: "ديناميت شيش", prices: { كوكتيل: 120, كبير: 135 } },
      { name: "ديناميت بانيه", prices: { كوكتيل: 120, كبير: 135 } },
    ],
  },

  {
    id: "crepes",
    name: "الكريبات",
    subcategories: [
      {
        id: "chicken",
        name: "الفراخ",
        note: "الأسعار: كونو / كبير",
        items: [
          {
            name: "شاورما فراخ",
            prices: { كونو: 105, كبير: 90 },
            bestSeller: true,
          },
          { name: "شيش طاووق", prices: { كونو: 115, كبير: 100 } },
          { name: "فاهيتا", prices: { كونو: 115, كبير: 100 } },
          { name: "بانيه", prices: { كونو: 105, كبير: 90 } },
          {
            name: "زنجر حار",
            prices: { كونو: 125, كبير: 110 },
            spicy: true,
            bestSeller: true,
          },
          { name: "تشكن كرسبي", prices: { كونو: 125, كبير: 110 } },
          { name: "سوبر كرانشي", prices: { كونو: 135, كبير: 120 } },
          { name: "كوردن بلو", prices: { كونو: 145, كبير: 130 } },
          { name: "برجر فراخ", prices: { كونو: 110, كبير: 95 } },
        ],
      },
      {
        id: "meat",
        name: "اللحوم",
        note: "الأسعار: كونو / كبير",
        items: [
          {
            name: "شاورما لحمة",
            prices: { كونو: 115, كبير: 100 },
            bestSeller: true,
          },
          { name: "كفتة جريل", prices: { كونو: 90, كبير: 75 } },
          { name: "كبدة", prices: { كونو: 75, كبير: 60 } },
          { name: "برجر لحمة", prices: { كونو: 75, كبير: 60 } },
          { name: "سوسيس", prices: { كونو: 100, كبير: 85 } },
          { name: "سجق", prices: { كونو: 95, كبير: 80 } },
          { name: "بسطرمة", prices: { كونو: 125, كبير: 110 } },
          { name: "سوبر سوبريم", prices: { كونو: 135, كبير: 120 } },
        ],
      },
    ],
  },

  {
    id: "cheese_crepe",
    name: "كريبات الجبن",
    items: [
      { name: "كريب موزاريلا", price: 60 },
      { name: "كريب شيدر", price: 60 },
      { name: "كريب رومي", price: 75 },
      { name: "كريب ميكس جبن", price: 110 },
      { name: "كريب ميكس جبن + بانيه", price: 120 },
      { name: "كريب ميكس جبن + فراخ", price: 120 },
      { name: "كريب بطاطس", price: 60 },
    ],
  },

  {
    id: "sweet_crepe",
    name: "كريب الحلو",
    items: [
      { name: "شيكولاتة", price: 80 },
      { name: "شيكولاتة موز", price: 90 },
      { name: "شيكولاتة ميكس", price: 90 },
      { name: "شيكولاتة أوريو", price: 100 },
      { name: "شيكولاتة مكسرات", price: 100 },
    ],
  },

  {
    id: "western_meals",
    name: "وجبات الغربي",
    items: [
      {
        name: "وجبة زنجر",
        prices: { عادي: 135, كومبو: 170 },
        bestSeller: true,
      },
      { name: "وجبة زنجر", prices: { عادي: 135, كومبو: 170 } },
      { name: "وجبة استربس", prices: { عادي: 135, كومبو: 170 } },
      { name: "وجبة كرسبي", prices: { عادي: 150, كومبو: 190 } },
      { name: "وجبة شيش طاووق", prices: { عادي: 150, كومبو: 190 } },
      { name: "وجبة فاهيتا", prices: { عادي: 150, كومبو: 190 } },
      { name: "وجبة سكالوب بانيه)", prices: { عادي: 150, كومبو: 190 } },
      { name: "وجبة ميكس جريل", prices: { عادي: 200, كومبو: 350 } },
      { name: "وجبة بانيه مشوي", prices: { عادي: 170, كومبو: 220 } },
      { name: "وجبة ميكس تشيكن", prices: { عادي: 200, كومبو: 350 } },
      { name: "وجبة كفتة بلدي", prices: { عادي: 170, كومبو: 220 } },
      { name: "وجبة كوردن بلو", prices: { عادي: 170, كومبو: 220 } },
    ],
  },

  {
    id: "syrian_boxes",
    name: "بوكسات السوري",
    items: [
      { name: "بوكس عربي فراخ سنجل", price: 120 },
      { name: "بوكس عربي لحمة سنجل", price: 130 },
      { name: "بوكس عربي فراخ دابل", price: 170 },
      { name: "بوكس عربي لحمة دابل", price: 180 },
      { name: "بوكس عربي فراخ عائلي (5 أفراد)", price: 350 },
      { name: "بوكس عربي لحمة عائلي (5 أفراد)", price: 370 },
    ],
  },

  {
    id: "shawarma_fatteh",
    name: "فتة الشاورما",
    items: [
      { name: "فتة وسط", price: 100 },
      { name: "فتة شاورما فراخ", price: 130 },
      { name: "فتة شاورما لحمة", price: 140 },
      { name: "فتة شاورما ميكس", price: 170 },
    ],
  },

  {
    id: "family_savings",
    name: "وجبات التوفير العائلي",
    items: [
      { name: "كيلو شاورما", price: 700 },
      { name: "نص كيلو شاورما", price: 360 },
      { name: "ربع كيلو شاورما", price: 185 },
    ],
  },

  {
    id: "addons",
    name: "الإضافات",
    items: [
      { name: "دبس رمان", price: 5 },
      { name: "ثومية", price: 5 },
      { name: "رغيف سوري", price: 5 },
      { name: "كولسلو", price: 10 },
      { name: "جبنة", price: 5 },
    ],
  },
  // =========================
  // ✅ (من صورة "مشويات التيسير")
  // =========================
  {
    id: "taysir_grills",
    name: "مشويات التيسير",
    subcategories: [
      {
        id: "grilled_chicken",
        name: "مشويات الفراخ (فحم)",
        items: [
          { name: "فرخة فحم", price: 420 },
          { name: "نص فرخة", price: 210 },
          { name: "ورك فرخة", price: 110 },
          { name: "صدر فرخة", price: 125 },
        ],
      },
      {
        id: "mashhab",
        name: "مشويات (مسحب)",
        items: [
          { name: "فرخة مسحب", price: 450 },
          { name: "نصف فرخة مسحب", price: 240 },
          { name: "كيلو طرب", price: 750 },
          { name: "ربع طرب", price: 200 },
          { name: "نصف طرب", price: 360 },
        ],
      },
      {
        id: "kebab",
        name: "كباب",
        items: [
          { name: "كيلو كباب", price: 800 },
          { name: "نصف كيلو كباب", price: 410 },
          { name: "ربع كيلو كباب", price: 220 },
        ],
      },
      {
        id: "kofta",
        name: "كفتة",
        note: "يُضاف مع الوجبات: أرز بسمتي + سلطة + طحينة + عيش ",
        items: [
          { name: "كيلو كفتة", price: 580 },
          { name: "نصف كيلو كفتة", price: 300 },
          { name: "ربع كيلو كفتة", price: 170 },
        ],
      },
      {
        id: "western_trays",
        name: "صواني وجبات الغربي",
        items: [
          {
            name: "صينية (8 قطع شيش + 2 زنجر + 2 كرسبي + 2 مشوي + 2 كوردن + ثمن كفتة)",
            price: 500,
          },
          {
            name: "صينية العيلة (25 قطعة شيش + 6 زنجر + 6 كرسبي + 6 كوردن بلو + مشوي + نصف كفتة)",
            price: 1500,
          },
          {
            name: "صينية مشاوي العيلة (2 فرخة + كيلو ونصف كفتة + نصف كيلو ستيك لحمة)",
            price: 2000,
          },
        ],
      },
      {
        id: "commando",
        name: "كوماندوز التيسير",
        note: "ورك مخلي من العظم محشي كفته",
        items: [
          { name: "ربع كوماندوز التيسير", price: 220 },
          { name: "نصف كوماندوز التيسير", price: 400 },
        ],
      },
      {
        id: "saving_trays",
        name: "وجبات/صواني التوفير",

        items: [
          { name: "ربع فرخة + ثمن كفتة", price: 180 },
          { name: "نصف فرخة + ربع كفتة", price: 350 },
          { name: "فرخة + نصف كفتة", price: 690 },
        ],
      },
    ],
  },

  // =========================
  // ✅ (من صورة البيتزا/الفطاير/المكرونات)
  // =========================

  {
    id: "pasta",
    name: "المكرونات",
    subcategories: [
      {
        id: "beshamel",
        name: "بشاميل",
        items: [
          { name: "سادة", price: 45 },
          { name: "نجرسكو", price: 85 },
          { name: "فراخ", price: 65 },
          { name: "شاورما فراخ", price: 70 },
          { name: "لحمة", price: 60 },
          { name: "شاورما لحمة", price: 75 },
          { name: "سجق", price: 60 },
          { name: "كبدة", price: 55 },
          { name: "مشروم وخضار", price: 60 },
        ],
      },
      {
        id: "spaghetti",
        name: "اسباجتي",
        items: [
          { name: "سادة", price: 40 },
          { name: "بانيه", price: 70 },
          { name: "كبدة", price: 50 },
          { name: "فتة", price: 60 },
          { name: "برجر", price: 50 },
          { name: "لحمة", price: 60 },
          { name: "شاورما فراخ", price: 75 },
        ],
      },
      {
        id: "basmati_rice",
        name: "بسمتي",
        items: [
          { name: "رز سادة", price: 35 },
          { name: "رز بالكبدة", price: 50 },
          { name: "رز بالكفته", price: 60 },
          { name: "رز بالبرجر", price: 50 },
          { name: "رز زنجر", price: 100 },
          { name: "رز شيش", price: 100 },
          { name: "رز ريزو", price: 110 },
        ],
      },
    ],
  },

  {
    id: "hawawshi_kolony",
    name: "حواوشي كلزوني",
    items: [
      { name: "فراخ", prices: { S: 100, M: 120, L: 170 } },
      { name: "شاورما فراخ", prices: { S: 100, M: 120, L: 170 } },
      { name: "لحمة", prices: { S: 100, M: 120, L: 170 } },
      { name: "شاورما لحمة", prices: { S: 105, M: 130, L: 180 } },
      { name: "ميكس جبن", prices: { S: 110, M: 130, L: 180 } },
      { name: "سوسيس", prices: { S: 100, M: 120, L: 170 } },
      { name: "سجق", prices: { S: 100, M: 120, L: 170 } },
      { name: "كوردن بلو", prices: { S: 120, M: 140, L: 190 } },
    ],
  },

  {
    id: "savory_pies",
    name: "فطاير حادق",
    subcategories: [
      {
        id: "savory_chicken",
        name: "الفراخ",
        items: [
          { name: "شاورما فراخ", prices: { S: 100, M: 120, L: 170 } },
          { name: "فراخ", prices: { S: 100, M: 120, L: 170 } },
          { name: "تشكن كرسبي", prices: { S: 110, M: 130, L: 180 } },
          { name: "تشكن استربس", prices: { S: 110, M: 130, L: 180 } },
          { name: "ميكس فراخ", prices: { S: 110, M: 130, L: 180 } },
        ],
      },
      {
        id: "savory_meat",
        name: "اللحوم",
        items: [
          { name: "لحمة", prices: { S: 100, M: 120, L: 170 } },
          { name: "شاورما لحمة", prices: { S: 110, M: 130, L: 185 } },
          { name: "ميكس لحوم", prices: { S: 110, M: 130, L: 185 } },
          { name: "سوسيس", prices: { S: 100, M: 110, L: 160 } },
          { name: "سجق", prices: { S: 100, M: 110, L: 160 } },
          { name: "بسطرمة", prices: { S: 140, M: 170, L: 225 } },
        ],
      },
      {
        id: "savory_cheese",
        name: "الجبن",
        items: [
          { name: "ميكس جبن", prices: { S: 105, M: 125, L: 180 } },
          { name: "ميكس جبن + شاورما", prices: { S: 120, M: 140, L: 190 } },
          { name: "كيري + رومي", prices: { S: 105, M: 125, L: 180 } },
        ],
      },
      {
        id: "meshaltet",
        name: "مشلتت",
        items: [
          { name: "مشلتت بالسمن البلدي", prices: { صغير: 100, كبير: 150 } },
        ],
      },
    ],
  },

  {
    id: "sweet_pies",
    name: "فطاير حلو",
    items: [
      { name: "فطير فواكه", prices: { M: 100, L: 130 } },
      { name: "سكر", prices: { M: 50, L: 75 } },
      { name: "سكر وقرفة", prices: { M: 55, L: 85 } },
      { name: "قشطة وعسل", prices: { M: 90, L: 110 } },
      { name: "شيكولاتة", prices: { M: 90, L: 120 } },
      { name: "شيكولاتة موز", prices: { M: 100, L: 130 } },
      { name: "شيكولاتة ميكس", prices: { M: 100, L: 130 } },
      { name: "لوتس", prices: { M: 110, L: 140 } },
      { name: "كاستر المكسرات", prices: { M: 85, L: 115 } },
      { name: "بسبوسة", prices: { M: 80, L: 100 } },
      { name: "كنافة", prices: { M: 80, L: 100 } },
    ],
  },

  {
    id: "oriental_pizza",
    name: "بيتزا شرقي",
    items: [
      { name: "لحمة", prices: { S: 100, M: 120, L: 170 } },
      { name: "شاورما لحمة", prices: { S: 110, M: 120, L: 185 } },
      { name: "فراخ", prices: { S: 100, M: 120, L: 170 } },
      { name: "شاورما فراخ", prices: { S: 100, M: 120, L: 170 } },
      { name: "سوسيس", prices: { S: 100, M: 120, L: 170 } },
      { name: "سجق", prices: { S: 100, M: 120, L: 170 } },
      { name: "بسطرمة", prices: { S: 140, M: 170, L: 225 } },
      { name: "ميكس فراخ", prices: { S: 110, M: 130, L: 180 } },
      { name: "ميكس لحوم", prices: { S: 110, M: 130, L: 185 } },
      { name: "ميكس جبن", prices: { S: 105, M: 135, L: 180 } },
    ],
  },

  {
    id: "rocket_roll",
    name: "صاروخ رول",
    items: [
      { name: "لحمة", price: 90 },
      { name: "شاورما لحمة", price: 100 },
      { name: "فراخ", price: 90 },
      { name: "شاورما فراخ", price: 90 },
      { name: "سجق", price: 80 },
      { name: "سوسيس", price: 90 },
      { name: "ميكس جبن", price: 100 },
      { name: "زنجر", price: 120 },
      { name: "جمبري", price: 150 },
    ],
  },

  {
    id: "italian_pizza",
    name: "بيتزا إيطالي",
    subcategories: [
      {
        id: "italian_chicken",
        name: "الفراخ",
        items: [
          { name: "شاورما فراخ", prices: { S: 100, M: 120, L: 170 } },
          { name: "فراخ", prices: { S: 100, M: 120, L: 170 } },
          { name: "تشكن كرسبي", prices: { S: 110, M: 130, L: 180 } },
          { name: "تشكن استربس", prices: { S: 110, M: 130, L: 180 } },
          { name: "ميكس فراخ", prices: { S: 110, M: 130, L: 180 } },
        ],
      },
      {
        id: "italian_meat",
        name: "اللحوم",
        items: [
          { name: "لحمة", prices: { S: 100, M: 120, L: 170 } },
          { name: "شاورما لحمة", prices: { S: 110, M: 130, L: 185 } },
          { name: "ميكس لحوم", prices: { S: 110, M: 130, L: 185 } },
          { name: "سوسيس", prices: { S: 100, M: 120, L: 170 } },
          { name: "سجق", prices: { S: 100, M: 120, L: 170 } },
          { name: "بسطرمة", prices: { S: 140, M: 170, L: 225 } },
          { name: "جمبري", prices: { S: 140, M: 170, L: 225 } },
        ],
      },
      {
        id: "italian_cheese",
        name: "الجبن",
        items: [
          { name: "مارجريتا", prices: { S: 85, M: 105, L: 150 } },
          { name: "ميكس جبن", prices: { S: 105, M: 135, L: 180 } },
          { name: "ميكس جبن + شاورما", prices: { S: 120, M: 140, L: 190 } },
        ],
      },
    ],
  },

  {
    id: "taste_addons",
    name: "إضافات على مزاجك",

    items: [
      { name: "حشو أطراف" },
      { name: "جبن" },
      { name: "صوص رانش" },
      { name: "صوص باربكيو" },
      { name: "شاورما" },
      { name: "لحوم" },
    ],
  },
];
