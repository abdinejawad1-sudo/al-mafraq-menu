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
    name: "سندويشات",
    icon: "",
    image: "/images/products/foodbackg (4).webp",
    desc: "ملفوفة طازجة، مشوية حسب الطلب.",
    tagline: "ملفوفة طازجة في خبز الصاج أو خبز محمص — اختر حجمك.",

    subcats: [
      {
        id: "shawarma",
        name: "شاورما",
        icon: "",

        products: [
          P(
            "sh1",
            "شاورما دجاج",
            "فخذ دجاج متبل، صلصة ثوم، مخلل وبطاطا مقلية ملفوفة في خبز الصاج.",
            [
              { label: "صغير", price: 2.0 },
              { label: "وسط", price: 3.0 },
              { label: "كبير", price: 4.5 },
              { label: "كومبو", price: 4.5 }
            ],
            STD_EXTRAS,
            "/images/products/products (4).webp"
          ),

          P(
            "sh2",
            "شاورما لحم",
            "لحم بقري مشوي ببطء، طحينية، بصل سوماق وبقدونس ملفوفة في خبز الصاج.",
            [
              { label: "صغير", price: 4.0 },
              { label: "كبير", price: 6.0 },
              { label: "كومبو", price: 4.5 }
            ],
            STD_EXTRAS,
            "/images/products/products (3).webp"
          ),

          P(
            "sh3",
            "شاورما خاصة",
            "لحم مزدوج، صلصة ثوم إضافية، جبنة وبطاطا مقلية مدمجة بالداخل.",
            [
              { label: "صغير", price: 5.5 },
              { label: "وسط", price: 6.5 },
              { label: "كبير", price: 7.75 },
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
    desc: "مكدسة، ومتبلة.",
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
            "قرص لحم مشوي، خس، طماطم وصلصة المنزل على خبز البريوش.",
            [
              { label: "عادي", price: 5.0 },
              { label: "كبير", price: 6.5 },
              { label: "سبيشل", price: 6.5 },
              { label: "كومبو", price: 4.5 }
            ],
            BURGER_EXTRAS,
            "/images/products/products (2).webp"
          ),

          P(
            "bb2",
            "برغر بالجبنة",
            "قرص لحم كلاسيك مغطى بجبنة الشيدر الذائبة.",
            [
              { label: "عادي", price: 5.5 },
              { label: "كبير", price: 7.0 },
              { label: "سبيشل", price: 7.0 },
              { label: "كومبو", price: 4.5 }
            ],
            BURGER_EXTRAS,
            "/images/products/products (1).webp"
          ),

          P(
            "bb3",
            "برغر مزدوج",
            "قرصان من اللحم، جبنة مزدوجة، مخلل وصلصة خاصة.",
            [
              { label: "عادي", price: 7.0 },
              { label: "كبير", price: 8.5 },
              { label: "سبيشل", price: 7.0 },
              { label: "كومبو", price: 4.5 }
            ],
            BURGER_EXTRAS,
            "/images/products/products (5).webp"
          ),

          P(
            "bb4",
            "ماشروم برغر",
            "قرص لحم، بيض مقلي، جبنة، بصل كراميل وصلصة مدخنة.",
            [
              { label: "عادي", price: 7.5 },
              { label: "كبير", price: 9.0 },
              { label: "سبيشل", price: 7.0 }
            ],
            BURGER_EXTRAS,
            "/images/products/snack (2).webp"
          ),

          P(
            "bb5",
            "ليبانيز برغر",
            "قرص لحم، بيض مقلي، جبنة، بصل كراميل وصلصة مدخنة.",
            [
              { label: "عادي", price: 7.5 },
              { label: "كبير", price: 9.0 },
              { label: "سبيشل", price: 7.0 }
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
            "ذهبية ومقرمشة، مملحة بخفة.",
            [
              { label: "عادي", price: 2.5 },
              { label: "كبير", price: 3.5 },
              { label: "سبيشل", price: 7.0 }
            ],
            SNACK_EXTRAS,
            "/images/products/prd (1).webp"
          ),

          P(
            "sn2",
            "شكن ساب",
            "بطاطا مقلية محمّلة بالجبنة الذائبة الدافئة.",
            [
              { label: "عادي", price: 3.5 },
              { label: "كبير", price: 4.5 },
              { label: "سبيشل", price: 7.0 }
            ],
            SNACK_EXTRAS,
            "/images/products/prd (2).webp"
          ),

          P(
            "sn3",
            "فيلاديفيا",
            "حلقات بصل مقرمشة مغطاة بالخليط.",
            [
              { label: "عادي", price: 3.0 },
              { label: "كبير", price: 4.0 },
              { label: "سبيشل", price: 7.0 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (5).webp"
          ),

          P(
            "sn4",
            "Twister",
            "موزاريلا مغطاة بالبقسماط، مقلية حتى الذوبان.",
            [
              { label: "عادي", price: 3.75 },
              { label: "سبيشل", price: 7.0 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (6).webp"
          ),

          P(
            "sn5",
            "زنجر",
            "موزاريلا مغطاة بالبقسماط، مقلية حتى الذوبان.",
            [
              { label: "عادي", price: 3.75 },
              { label: "سبيشل", price: 7.0 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (7).webp"
          ),

          P(
            "sn6",
            "فرانسيسكو",
            "موزاريلا مغطاة بالبقسماط، مقلية حتى الذوبان.",
            [
              { label: "عادي", price: 3.75 },
              { label: "سبيشل", price: 7.0 }
            ],
            SNACK_EXTRAS,
            "/images/products/snack (4).webp"
          ),

          P(
            "sn7",
            "Boneless",
            "موزاريلا مغطاة بالبقسماط، مقلية حتى الذوبان.",
            [
              { label: "عادي", price: 3.75 },
              { label: "سبيشل", price: 7.0 }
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
    desc: "طبق كامل، بدون تنازلات.",
    tagline: "ساندويش، بطاطا مقلية مقرمشة ومشروب غازي — الطبق الكامل.",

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
              { label: "عادي", price: 7.5 },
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
              { label: "عادي", price: 8.0 },
              { label: "كبير", price: 9.25 }
            ],
            STD_EXTRAS,
            "/images/products/wajbe (1).webp"
          ),

          P(
            "sm3",
            "وجبة ميكس",
            "ساندويش شاورما لحم مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 8.0 },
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
              { label: "عادي", price: 8.0 },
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
              { label: "علبة", price: 1.5 },
              { label: "قارورة ١.٥ لتر", price: 3.0 }
            ],
            [],
            "/images/products/drink1 (1).webp"
          ),

          P(
            "sd2",
            "ميرندا",
            "مشروب برتقال فوار.",
            [
              { label: "علبة", price: 1.5 },
              { label: "قارورة ١.٥ لتر", price: 3.0 }
            ],
            [],
            "/images/products/drink1 (4).webp"
          ),

          P(
            "sd3",
            "سفن أب",
            "مشروب ليمون-لايم منعش.",
            [
              { label: "علبة", price: 1.5 },
              { label: "قارورة ١.٥ لتر", price: 3.0 }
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