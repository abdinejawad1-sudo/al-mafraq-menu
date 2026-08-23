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

// ============ الفئات مع صور حقيقية ============
const categories = [
  {
    id: "sandwiches",
    name: "سندويشات",
    icon: "",  // تم إزالة الأيقونة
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
              { label: "صغير", price: 200 },
              { label: "وسط", price: 300 },
              { label: "كبير", price: 450},
              { label: "كومبو", price: 450},
             ],
            STD_EXTRAS,
            "/images/products/products (4).webp"
          ),
          P(
            "sh2",
            "شاورما لحم",
            "لحم بقري مشوي ببطء، طحينية، بصل سوماق وبقدونس ملفوفة في خبز الصاج.",
            [
              { label: "صغير", price: 400},
              { label: "كبير", price: 600 },
              { label: "كومبو", price: 450},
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
              { label: "كومبو", price: 450},
            ],
            STD_EXTRAS,
            "/images/products/prd (3).webp"
          )
        ]
      },
      /*{
        id: "tawook",
        name: "تاووق",
        icon: "",
        products: [
          P(
            "tw1",
            "تاووق كلاسيك",
            "مكعبات دجاج متبلة مشوية على الفحم مع صلصة الثوم والمخلل.",
            [
              { label: "صغير", price: 4.25 },
              { label: "وسط", price: 5.25 },
              { label: "كبير", price: 6.25 }
            ],
            STD_EXTRAS,
            "/images/products/tawook-classic.jpg"
          ),
          P(
            "tw2",
            "تاووق بالجبنة",
            "تاووق كلاسيك محمّل بالجبنة الذائبة وصلصة الثوم.",
            [
              { label: "صغير", price: 4.75 },
              { label: "وسط", price: 5.75 },
              { label: "كبير", price: 6.75 }
            ],
            STD_EXTRAS,
            "/images/products/tawook-cheese.jpg"
          ),
          P(
            "tw3",
            "تاووق حار",
            "تاووق متبل بالشطة مع صلصة حارة ولفت مخلل.",
            [
              { label: "صغير", price: 4.75 },
              { label: "وسط", price: 5.75 },
              { label: "كبير", price: 6.75 }
            ],
            STD_EXTRAS,
            "/images/products/tawook-spicy.jpg"
          )
        ]
      },
      {
        id: "crispy",
        name: "مقرمشات",
        icon: "",
        products: [
          P(
            "cr1",
            "ساندويش دجاج مقرمش",
            "صدور دجاج مقلية باللبن، خس، مخلل وصلصة المنزل.",
            [
              { label: "صغير", price: 4.25 },
              { label: "وسط", price: 5.25 },
              { label: "كبير", price: 6.25 }
            ],
            STD_EXTRAS,
            "/images/products/crispy-chicken.jpg"
          ),
          P(
            "cr2",
            "ساندويش مقرمش حار",
            "فيليه مقرمش مغطى بالصلصة الحارة مع كول سلو ومايونيز الهالبينو.",
            [
              { label: "صغير", price: 4.75 },
              { label: "وسط", price: 5.75 },
              { label: "كبير", price: 6.75 }
            ],
            STD_EXTRAS,
            "/images/products/crispy-spicy.jpg"
          )
        ]
      },
      {
        id: "zinger",
        name: "زنجر",
        icon: "",
        products: [
          P(
            "zg1",
            "ساندويش زنجر",
            "فيليه مقرمش بالبهارات، خس آيسبرغ وصلصة الزنجر على خبز محمص.",
            [
              { label: "صغير", price: 4.5 },
              { label: "وسط", price: 5.5 },
              { label: "كبير", price: 6.5 }
            ],
            STD_EXTRAS,
            "/images/products/zinger.jpg"
          ),
          P(
            "zg2",
            "زنجر مزدوج",
            "فيليهان مقرمشان من الزنجر مكدسان مع الجبنة والصلصة.",
            [
              { label: "صغير", price: 6.0 },
              { label: "وسط", price: 7.0 },
              { label: "كبير", price: 8.0 }
            ],
            STD_EXTRAS,
            "/images/products/zinger-double.jpg"
          )
        ]
      }*/
    ]
  },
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
              { label:"سبيشل",price:650},
              { label: "كومبو", price: 450},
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
              { label:"سبيشل",price:700},
              { label: "كومبو", price: 450},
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
              { label:"سبيشل",price:700},
              { label: "كومبو", price: 450},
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
              { label:"سبيشل",price:700},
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
              { label:"سبيشل",price:700},
            ],
            BURGER_EXTRAS,
            "/images/products/snack (3).webp"
          )
        ]
      },
      /*{
        id: "chicken-burgers",
        name: "برغر دجاج",
        icon: "",
        products: [
          P(
            "cb1",
            "برغر دجاج كلاسيك",
            "صدور دجاج مشوية، خس ومايونيز على خبز البريوش.",
            [
              { label: "عادي", price: 4.75 },
              { label: "كبير", price: 6.0 }
            ],
            BURGER_EXTRAS,
            "/images/products/chicken-burger-classic.jpg"
          ),
          P(
            "cb2",
            "برغر دجاج مقرمش",
            "فيليه مقلي مقرمش مع مخلل وصلصة المنزل.",
            [
              { label: "عادي", price: 5.0 },
              { label: "كبير", price: 6.25 }
            ],
            BURGER_EXTRAS,
            "/images/products/chicken-burger-crispy.jpg"
          ),
          P(
            "cb3",
            "برغر دجاج حار",
            "فيليه مقرمش، صلصة حارة، هالبينو وكول سلو.",
            [
              { label: "عادي", price: 5.25 },
              { label: "كبير", price: 6.5 }
            ],
            BURGER_EXTRAS,
            "/images/products/chicken-burger-spicy.jpg"
          )
        ]
      },*/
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
              { label:"سبيشل",price:700},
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
              { label:"سبيشل",price:700},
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
              { label:"سبيشل",price:700},
            ],
            SNACK_EXTRAS,
            "/images/products/snack (5).webp"
          ),
          P(
            "sn4",
            "twister",
            "موزاريلا مغطاة بالبقسماط، مقلية حتى الذوبان.",
            [
              { label: "عادي", price: 3.75 },
              { label:"سبيشل",price:700},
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
              { label:"سبيشل",price:700},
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
              { label:"سبيشل",price:700},
            ],
            SNACK_EXTRAS,
            "/images/products/snack (4).webp"
          ),
            P(
            "sn7",
            "boneless",
            "موزاريلا مغطاة بالبقسماط، مقلية حتى الذوبان.",
            [
              { label: "عادي", price: 3.75 },
              { label:"سبيشل",price:700},
            ],
            SNACK_EXTRAS,
            "/images/products/snack (1).webp"
          )
        ]
      }
    ]
  },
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
            "قالب شاورما يحتوي على البطاطا و شرائح الشاورما على الوجه السعر حسب الحجم",
            [
              { label: "عادي", price: 8.0 },
              { label: "كبير", price: 9.25 }
            ],
            STD_EXTRAS,
            "/images/products/welcompopup.webp"
          )
        ]
      },
      /*{
        id: "crispy-meals",
        name: "كرسبي",
        icon: "",
        products: [
          P(
            "crm1",
            "وجبة دجاج مقرمش",
            "ساندويش دجاج مقرمش مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 7.5 },
              { label: "كبير", price: 8.75 }
            ],
            STD_EXTRAS,
            "/images/products/wajbe (4).webp"
          
         /* P(
            "crm2",
            "وجبة مقرمش حار",
            "ساندويش مقرمش حار مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 7.75 },
              { label: "كبير", price: 9.0 }
            ],
            STD_EXTRAS,
            "/images/products/meal-crispy-spicy.jpg"
          )
        ]
      } */
     /* {
        id: "tawook-meals",
        name: "وجبات تاووق",
        icon: "",
        products: [
          P(
            "twm1",
            "وجبة تاووق",
            "ساندويش تاووق كلاسيك مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 7.75 },
              { label: "كبير", price: 9.0 }
            ],
            STD_EXTRAS,
            "/images/products/meal-tawook.jpg"
          ),
          P(
            "twm2",
            "وجبة تاووق بالجبنة",
            "ساندويش تاووق بالجبنة مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 8.25 },
              { label: "كبير", price: 9.5 }
            ],
            STD_EXTRAS,
            "/images/products/meal-tawook-cheese.jpg"
          )
        ]
      },
      {
        id: "burger-meals",
        name: "وجبات برغر",
        icon: "",
        products: [
          P(
            "bgm1",
            "وجبة برغر لحم",
            "برغر لحم كلاسيك مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 8.0 },
              { label: "كبير", price: 9.5 }
            ],
            BURGER_EXTRAS,
            "/images/products/meal-burger-beef.jpg"
          ),
          P(
            "bgm2",
            "وجبة برغر دجاج",
            "برغر دجاج كلاسيك مع بطاطا مقلية مقرمشة ومشروب غازي.",
            [
              { label: "عادي", price: 7.5 },
              { label: "كبير", price: 9.0 }
            ],
            BURGER_EXTRAS,
            "/images/products/meal-burger-chicken.jpg"
          )
        ]
      },
      {
        id: "chicken-meals",
        name: "وجبات دجاج",
        icon: "",
        products: [
          P(
            "chm1",
            "طبق دجاج مشوي",
            "نصف دجاجة مشوية، صلصة ثوم، بطاطا مقلية وخضار مخلل.",
            [
              { label: "عادي", price: 9.5 },
              { label: "كبير", price: 11.0 }
            ],
            STD_EXTRAS,
            "/images/products/grilled-chicken.jpg"
          ),
          P(
            "chm2",
            "وجبة أصابع دجاج",
            "أصابع دجاج مقرمشة مع بطاطا مقلية، صوص ومشروب غازي.",
            [
              { label: "عادي", price: 8.25 },
              { label: "كبير", price: 9.75 }
            ],
            STD_EXTRAS,
            "/images/products/chicken-tenders.jpg"
          )
        ]
      }*/
    ]
  },
  {
    id: "drinks",
    name: "مشروبات",
    icon: "",
    image: "/images/products/drinks.webp",
    desc: "بارد،ومنعش",
    tagline: "تُقدم مبردة ",
    subcats: [
      {
        id: "soft-drinks",
        name: "مشروبات غازية",
        icon: "",
        products: [
          P("sd1", "بيبسي", "كولا كلاسيكية، تُقدم باردة جداً.", [
            { label: "علبة", price: 1.5 },
            { label: "قارورة ١.٥ لتر", price: 3.0 }
          ], [], "/images/products/drink1 (1).webp"),
          P("sd2", "ميرندا", "مشروب برتقال فوار.", [
            { label: "علبة", price: 1.5 },
            { label: "قارورة ١.٥ لتر", price: 3.0 }
          ], [], "/images/products/drink1 (4).webp"),
          P("sd3", "سفن أب", "مشروب ليمون-لايم منعش.", [
            { label: "علبة", price: 1.5 },
            { label: "قارورة ١.٥ لتر", price: 3.0 }
          ], [], "/images/products/drink1 (5).webp")
        ]
      },
     /* {
        id: "water",
        name: "مياه",
        icon: "",
        products: [
          P("wt1", "ماء معدني", "ماء نبع طبيعي ساكن.", [
            { label: "٥٠٠ مل", price: 1.0 },
            { label: "١.٥ لتر", price: 1.75 }
          ], [], "/images/products/water.jpg")
        ]
      },
      {
        id: "juices",
        name: "عصائر",
        icon: "",
        products: [
          P("jc1", "عصير برتقال", "عصر طازج، بدون سكر مضاف.", [
            { label: "عادي", price: 2.5 },
            { label: "كبير", price: 3.5 }
          ], [], "/images/products/orange-juice.jpg"),
          P("jc2", "ليموناضة", "ليمون طازج، نعناع ولمسة من السكر.", [
            { label: "عادي", price: 2.5 },
            { label: "كبير", price: 3.5 }
          ], [], "/images/products/lemonade.jpg"),
          P("jc3", "عصير مانجو", "مانجو ناضجة مخلوطة طازجة.", [
            { label: "عادي", price: 2.75 },
            { label: "كبير", price: 3.75 }
          ], [], "/images/products/mango-juice.jpg")
        ]
      },
      {
        id: "energy-drinks",
        name: "مشروبات طاقة",
        icon: "",
        products: [
          P("en1", "ريد بول", "مشروب طاقة كلاسيكي، علبة ٢٥٠ مل.", [
            { label: "علبة", price: 3.0 }
          ], [], "/images/products/redbull.jpg"),
          P("en2", "إكس إل إنرجي", "مشروب طاقة عالي الكافيين، علبة ٢٥٠ مل.", [
            { label: "علبة", price: 2.5 }
          ], [], "/images/products/xl-energy.jpg")
        ]
      }*/
    ]
  }
];

// ============ اختيارات الشيف ============
const picks = ["sh1", "bb2", ];

// ============ البحث عن منتج ============
function findProduct(productId) {
  for (const cat of categories) {
    for (const sub of cat.subcats) {
      const product = sub.products.find((p) => p.id === productId);
      if (product) return { product, sub, cat };
    }
  }
  return null;
}

module.exports = { categories, picks, findProduct, CURRENCY };