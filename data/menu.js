/**
 * Al Mafraq — بيانات القائمة
 */

const CURRENCY = "";

function P(id, name, desc, sizes, extras, image) {
  return {
    id,
    name,
    desc,
    sizes,
    extras: extras || [],
    image: image || ""
  };
}

// ============ الإضافات ============

const STD_EXTRAS = [
  { label: "صلصة ثوم إضافية", price: 0.5 },
  { label: "مخلل إضافي", price: 0.5 },
  { label: "جبنة إضافية", price: 0.75 },
  { label: "لحم إضافي", price: 1.5 },
  { label: "جعلها حارة", price: 0 }
];

const BURGER_EXTRAS = [
  { label: "جبنة إضافية", price: 0.75 },
  { label: "بصل كراميل", price: 0.5 },
  { label: "صلصة إضافية", price: 0.5 },
  { label: "شريحة لحم إضافية", price: 2.0 }
];

const SNACK_EXTRAS = [
  { label: "صلصة جبنة", price: 0.75 },
  { label: "كاتشب إضافي", price: 0.25 },
  { label: "بهارات حارة", price: 0 }
];

// ============ الفئات ============

const categories = [
  {
    id: "sandwiches",
    name: "شاورما",
    icon: "",
    image: "/images/products/foodbackg (4).webp",
    desc: "سندويشات شاورما مميزة.نكهة تأخذك لمكان آخر",
    tagline: "سندويشات شاورما مميزة.نكهة تأخذك لمكان آخر",

    subcats: [
      {
        id: "shawarma",
        name: "شاورما",
        icon: "",

        products: [
          P(
            "sh1",
            "شاورما دجاج",
            "شاورما دجاج طرية ومتتبّلة بتوابل مميزة، تُحضّر بعناية وتُقدّم مع إضافات لذيذة تمنحك نكهة شهية في كل لقمة.",
            [
              { label: "صغير", price: 200},
              { label: "وسط", price: 300 },
              { label: "كبير", price: 450 }
              
            ],
            STD_EXTRAS,
            "/images/products/products (4).webp"
          ),

          P(
            "sh2",
            "شاورما لحم",
            "شرائح لحم طرية ومتتبّلة بتوابل غنية، مشوية بعناية لتمنحك نكهة أصيلة ومميزة في كل لقمة.",
            [
              { label: "صغير", price: 400},
              { label: "كبير", price: 600 }
              
            ],
            STD_EXTRAS,
            "/images/products/products (3).webp"
          ),

          P(
            "sh3",
            "شاورما تركية",
            "شاورما على الطريقة التركية، شرائح لحم متبّلة بتوابل مميزة ومشوية بعناية لتمنحك مذاقًا غنيًا وأصيلًا.",
            [
              { label: "عادي", price: 500 },
              { label: "كومبو", price: 4.5 }
            ],
            STD_EXTRAS,
            "/images/products/prd (3).webp"
          )
        ]
      }
    ]
  },

  // ============================================================
  // سناك وبرغر
  // ============================================================

  {
    id: "snacks-burgers",
    name: "سناك و برغر",
    icon: "",
    image: "/images/products/foodbackg (1).webp",
    desc: "أكلات سريعة",
    tagline: "أقراص لحم مفرومة وقطع ذهبية — اصنعها بطريقتك.",

    subcats: [
      {
        id: "beef-burgers",
        name: "برغر لحم",
        icon: "",

        products: [
          P(
            "bb1",
            "برغر لحم كلاسيك",
            "برغر لحم بقري طري ومشوي بعناية، بنكهة غنية ومذاق شهي في كل لقمة.",
            [
              { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            BURGER_EXTRAS,
            "/images/products/products (2).webp"
          ),

          P(
            "bb2",
            "برغر بالجبنة",
            "برغر لحم شهي مع جبنة ذائبة، محضّر بعناية ليمنحك مذاقًا غنيًا ولذيذًا في كل لقمة.",
            [
             { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            BURGER_EXTRAS,
            "/images/products/products (1).webp"
          ),

          P(
            "bb3",
            "برغر مزدوج",
            "قرصان من اللحم، جبنة مزدوجة، مخلل وصلصة خاصة.",
            [
            { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            BURGER_EXTRAS,
            "/images/products/products (5).webp"
          ),

          P(
            "bb4",
            "ماشروم برغر",
            "برغر لحم شهي مع الفطر، محضّر بعناية ليمنحك مذاقًا غنيًا ولذيذًا في كل لقمة.",
            [
              { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            BURGER_EXTRAS,
            "/images/products/snack (2).webp"
          ),

          P(
            "bb5",
            "ليبانيز برغر",
            "قرص لحم، محضر على الطريقة",
            [
              { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            BURGER_EXTRAS,
            "/images/products/snack (3).webp"
          )
        ]
      },

      // ==================== السناك ====================

      {
        id: "snacks",
        name: "سناك",
        icon: "",

        products: [
          P(
            "sn1",
            "فاهيتا",
            "دجاج,فليفلة,بصل و افوكا محضرة بعناية .شهية و طازجة",
            [
            { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            SNACK_EXTRAS,
            "/images/products/prd (1).webp"
          ),

          P(
            "sn2",
            "شكن ساب",
            "دجاج,خس,درةوصوص المطعم.محضر بطريقة مميزة ",
            [
              { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            SNACK_EXTRAS,
            "/images/products/prd (2).webp"
          ),

          P(
            "sn3",
            "فيلاديفيا",
            "شرائح اللحم مع الجبن و الافوكا.شهية و مميزة",
            [
          { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (5).webp"
          ),

          P(
            "sn4",
            "Twister",
            "دجاج مقلي مع الخس و الدرة و صوص مميو يعطيك طعم جديد و مميو",
            [
              { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (6).webp"
          ),

          P(
            "sn5",
            "زنجر",
            "قطعة دجاج مقلية منبلة بأطيب النكهات بندورة وخس   وشرائح الجبن",
            [
              { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (7).webp"
          ),

          P(
            "sn6",
            "فرانسيسكو",
            "دجاج و كبيس و خس و درة و صوص .طعم مميز و شهي ",
            [
             { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (4).webp"
          ),

          P(
            "sn7",
            "Boneless",
            "دجاج مقلي و متبل تتبيلة مميزة و جبن و بطاطا",
            [
              { label: "عادي", price: 500},
              
              { label: "سبيشل", price: 650 },
              { label: "كومبو", price: 800 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (1).webp"
          )
        ]
      }
    ]
  },

  // ============================================================
  // الوجبات
  // ============================================================

  {
    id: "meals",
    name: "وجبات كاملة",
    icon: "",
    image: "/images/products/foodbackg (3).webp",
    desc: " تُحضّر بعناية وتُقدّم مع إضافات لذيذة تمنحك نكهة شهية في كل لقمة.",
    tagline: " تُحضّر بعناية وتُقدّم مع إضافات لذيذة تمنحك نكهة شهية في كل لقمة.",

    subcats: [
      {
        id: "shawarma-meals",
        name: "وجبات شاورما",
        icon: "",

        products: [
          P(
            "sm1",
            "وجبة شاورما دجاج",
            "ساندويش شاورما دجاج مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 500},
              { label: "كبير", price: 8.75 }
            ],
            STD_EXTRAS,
            "/images/products/wajbe (5).webp"
          ),

          P(
            "sm2",
            "وجبة شاورما لحم",
            "ساندويش شاورما لحم مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 800},
              { label: "كبير", price: 9.25 }
            ],
            STD_EXTRAS,
            "/images/products/wajbe (1).webp"
          ),

          P(
            "sm3",
            "وجبة ميكس",
            "ساندويش شاورما لحم و دجاج مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 650 },
              { label: "كبير", price: 9.25 }
            ],
            STD_EXTRAS,
            "/images/products/wajbe (2).webp"
          ),

          P(
            "sm4",
            "قالب شاورما",
            "قالب شاورما يحتوي على البطاطا وشرائح الشاورما على الوجه، السعر حسب الحجم.",
            [
              { label: "عادي", price: 500},
              { label: "كبير", price: 9.25 }
            ],
            STD_EXTRAS,
            "/images/products/welcompopup.webp"
          )
        ]
      }
    ]
  },

  // ============================================================
  // المشروبات
  // ============================================================

  {
    id: "drinks",
    name: "مشروبات",
    icon: "",
    image: "/images/products/drinks.webp",
    desc: "بارد، ومنعش.",
    tagline: "تُقدم مبردة.",

    subcats: [
      {
        id: "soft-drinks",
        name: "مشروبات غازية",
        icon: "",

        products: [
          P(
            "sd1",
            "بيبسي",
            "كولا كلاسيكية، تُقدم باردة جداً.",
            [
              { label: "علبة", price: 100 },
              { label: "قارورة ١.٥ لتر", price: 150 }
            ],
            [],
            "/images/products/drink1 (1).webp"
          ),

          P(
            "sd2",
            "ميرندا",
            "مشروب برتقال فوار.",
            [
              { label: "علبة", price: 100 },
              { label: "قارورة ١.٥ لتر", price: 150}
            ],
            [],
            "/images/products/drink1 (4).webp"
          ),

          P(
            "sd3",
            "سفن أب",
            "مشروب ليمون-لايم منعش.",
            [
              { label: "علبة", price: 100 },
              { label: "قارورة ١.٥ لتر", price: 150 }
            ],
            [],
            "/images/products/drink1 (5).webp"
          )
        ]
      }
    ]
  }
];

// ============ اختيارات الشيف ============

const picks = ["sh1", "bb2"];

// ============ البحث عن منتج ============

function findProduct(productId) {
  for (const cat of categories) {
    for (const sub of cat.subcats) {
      const product = sub.products.find((p) => p.id === productId);

      if (product) {
        return {
          product,
          sub,
          cat
        };
      }
    }
  }

  return null;
}

module.exports = {
  categories,
  picks,
  findProduct,
  CURRENCY
};