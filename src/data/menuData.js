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
          { name: "بسطرمة", price: 25 },
          { name: "شاورما فراخ", price: 45 },
          { name: "شاورما لحمة", price: 50 },
          { name: "سجق", price: 30 },
          { name: "سوسيس", price: 30 },
          { name: "صدور دجاج", price: 35 },
          { name: "برجر لحمة", price: 15 },
          { name: "برجر بيض", price: 30 },
          { name: "برجر جبنة", price: 30 },
          { name: "برجر ميكس", price: 45 },
          { name: "برجر فراخ", price: 30 },
          { name: "بطاطس", price: 15 },
          { name: "بطاطس موزاريلا", price: 35 },
          { name: "هاميتو", price: 45 },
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
          { name: "سوبر سوبر", prices: { كونو: 135, كبير: 120 } },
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
    note: "يوجد عمودين أسعار في الصورة (سميتهم: عادي / كومبو)",
    items: [
      {
        name: "وجبة زنجر",
        prices: { عادي: 135, كومبو: 170 },
        bestSeller: true,
      },
      { name: "وجبة استربس", prices: { عادي: 135, كومبو: 170 } },
      { name: "وجبة كرانشي", prices: { عادي: 150, كومبو: 190 } },
      { name: "وجبة شيش طاووق", prices: { عادي: 150, كومبو: 190 } },
      { name: "وجبة هاميتو", prices: { عادي: 150, كومبو: 190 } },
      { name: "وجبة شيش طاووق (نوع 2)", prices: { عادي: 150, كومبو: 190 } },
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
      { name: "مخلل سوري", price: 5 },
      { name: "كولسلو", price: 10 },
      { name: "جبنة", price: 5 },
    ],
  },
];
