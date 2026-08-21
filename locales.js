// ============ ملف الترجمة ============
const translations = {
  ar: {
    // عام
    "app.name": "Grill house",
    "app.sub": "مشاوي وسندويشات",
    "app.tagline": "مشوي حسب الطلب. ملفوف، مكدس، أو على طبق — اختيارك",
    "app.open": "مفتوح الآن",
    "app.kitchen": "المطبخ يغلق الساعة ١:٠٠ صباحاً",
    
    // القائمة
    "menu.chef_picks": "اختيارات الشيف",
    "menu.most_ordered": "الأكثر طلباً",
    "menu.full_menu": "القائمة الكاملة",
    "menu.items": "صنف",
    "menu.categories": "فئة",
    "menu.search": "ابحث في القائمة — \"شاورما\"، \"بطاطا\"، \"جبنة\"…",
    
    // المنتج
    "product.choose_size": "📏 اختر الحجم:",
    "product.extras": "🧂 إضافات:",
    "product.quantity": "الكمية",
    "product.add_to_cart": "🛒 أضف إلى السلة",
    "product.save_changes": "✅ حفظ التغييرات",
    "product.order_now": "اطلب الآن",
    "product.from": "من",
    
    // السلة
    "cart.title": "طلبك",
    "cart.empty": "سلتك فارغة.\nأضف شيئاً لذيذاً للبدء",
    "cart.table": "رقم الطاولة (اختياري)",
    "cart.subtotal": "المجموع الفرعي",
    "cart.total": "المجموع",
    "cart.view_order": "عرض الطلب",
    "cart.order_via_whatsapp": "اطلب عبر واتساب",
    "cart.place_order": "أرسل الطلب — ",
    "cart.items": "عنصر",
    
    // الأزرار
    "btn.back": "رجوع",
    "btn.close": "إغلاق",
    
    // رسائل
    "msg.added": "✅ أضيف إلى السلة",
    "msg.updated": "✅ تم التحديث",
    "msg.sent": "✅ تم إرسال الطلب",
    "msg.error": "❌ حدث خطأ، حاول مرة أخرى",
    "msg.selected": "تم اختيار: ",
    
    // الأقسام
    "categories.sandwiches": "سندويشات",
    "categories.snacks_burgers": "سناك و برغر",
    "categories.meals": "وجبات كاملة",
    "categories.drinks": "مشروبات",
    
    // أيام الأسبوع
    "days.saturday": "السبت",
    "days.sunday": "الأحد",
    "days.monday": "الإثنين",
    "days.tuesday": "الثلاثاء",
    "days.wednesday": "الأربعاء",
    "days.thursday": "الخميس",
    "days.friday": "الجمعة"
  },
  en: {
    // General
    "app.name": "Al Mafraq",
    "app.sub": "Grill & Sandwiches",
    "app.tagline": "Grilled to order. Wrapped, stacked, or plated — your call",
    "app.open": "Open now",
    "app.kitchen": "Kitchen closes 1:00 AM",
    
    // Menu
    "menu.chef_picks": "Chef's Picks",
    "menu.most_ordered": "Most ordered",
    "menu.full_menu": "Full Menu",
    "menu.items": "items",
    "menu.categories": "categories",
    "menu.search": "Search the menu — \"shawarma\", \"fries\", \"cheese\"…",
    
    // Product
    "product.choose_size": "📏 Choose Size:",
    "product.extras": "🧂 Add Extras:",
    "product.quantity": "Quantity",
    "product.add_to_cart": "🛒 Add to Cart",
    "product.save_changes": "✅ Save Changes",
    "product.order_now": "Order Now",
    "product.from": "from",
    
    // Cart
    "cart.title": "Your Order",
    "cart.empty": "Your cart is empty.\nAdd something delicious to get started",
    "cart.table": "Table Number (optional)",
    "cart.subtotal": "Subtotal",
    "cart.total": "Total",
    "cart.view_order": "View Order",
    "cart.order_via_whatsapp": "Order via WhatsApp",
    "cart.place_order": "Place Order — ",
    "cart.items": "item",
    
    // Buttons
    "btn.back": "Back",
    "btn.close": "Close",
    
    // Messages
    "msg.added": "✅ Added to cart",
    "msg.updated": "✅ Updated",
    "msg.sent": "✅ Order sent",
    "msg.error": "❌ Error, please try again",
    "msg.selected": "Selected: ",
    
    // Categories
    "categories.sandwiches": "Sandwiches",
    "categories.snacks_burgers": "Snacks & Burgers",
    "categories.meals": "Meals",
    "categories.drinks": "Drinks",
    
    // Days
    "days.saturday": "Saturday",
    "days.sunday": "Sunday",
    "days.monday": "Monday",
    "days.tuesday": "Tuesday",
    "days.wednesday": "Wednesday",
    "days.thursday": "Thursday",
    "days.friday": "Friday"
  }
};

// ============ دالة الترجمة ============
let currentLang = 'ar'; // العربية افتراضياً

function t(key) {
  return translations[currentLang]?.[key] || key;
}

function setLanguage(lang) {
  if (translations[lang]) {
    currentLang = lang;
    localStorage.setItem('almafraq_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    updateUI();
  }
}

function getCurrentLang() {
  return currentLang;
}

// ============ تحديث الواجهة ============
function updateUI() {
  // تحديث كل العناصر التي تحمل data-i18n
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  
  // تحديث placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
  
  // تحديث زر الترجمة
  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.textContent = currentLang === 'ar' ? '🇬🇧 English' : '🇸🇦 العربية';
  }
}
// أسماء الفئات مترجمة
const categoryNames = {
  ar: {
    "sandwiches": "سندويشات",
    "snacks-burgers": "سناك و برغر",
    "meals": "وجبات كاملة",
    "drinks": "مشروبات"
  },
  en: {
    "sandwiches": "Sandwiches",
    "snacks-burgers": "Snacks & Burgers",
    "meals": "Meals",
    "drinks": "Drinks"
  }
};

function getCategoryName(catId) {
  return categoryNames[currentLang]?.[catId] || catId;
}