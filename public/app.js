(function () {
  "use strict";

  /* ============ RUNTIME CONFIG ============ */
  var CURRENCY = "ل.ل ";
  var CATEGORIES = [];
  var PICKS = [];

  /* ============ ICON MAP ============ */
  function iconFor(sub) {
    return (sub && sub.icon) || "i-plate";
  }

  /* ============ HELPERS ============ */
  function fmt(n) {
    return CURRENCY + n.toFixed(0);
  }
  function $(sel) {
    return document.querySelector(sel);
  }
  function $all(sel) {
    return Array.prototype.slice.call(document.querySelectorAll(sel));
  }
  function findProduct(id) {
    for (var c = 0; c < CATEGORIES.length; c++) {
      for (var s = 0; s < CATEGORIES[c].subcats.length; s++) {
        var sub = CATEGORIES[c].subcats[s];
        for (var p = 0; p < sub.products.length; p++) {
          if (sub.products[p].id === id) return { product: sub.products[p], sub: sub, cat: CATEGORIES[c] };
        }
      }
    }
    return null;
  }
  function uid() {
    return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  /* ============ STATE ============ */
  var state = {
    view: "home",
    activeCategory: null,
    activeSubcat: null,
    cart: [],
    tableNumber: "",
    editingUid: null,
    currentProduct: null,
    pSelectedSize: 0,
    pSelectedExtras: {},
    pQty: 1
  };

  try {
    var saved = JSON.parse(localStorage.getItem("almafraq_cart") || "[]");
    if (Array.isArray(saved)) state.cart = saved;
  } catch (e) {}

  var params = new URLSearchParams(window.location.search);
  var tbl = params.get("table");
  if (tbl) {
    state.tableNumber = tbl;
    var pill = $("#tablePill");
    pill.textContent = "طاولة " + tbl;
    pill.classList.add("show");
  }

  function saveCart() {
    try {
      localStorage.setItem("almafraq_cart", JSON.stringify(state.cart));
    } catch (e) {}
  }

  /* ============ TOAST ============ */
  var toastTimer;
  function showToast(msg) {
    var t = $("#toast");
    $("#toastMsg").textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* ============ OVERLAYS ============ */
  function openOverlay(id) {
    $("#" + id).classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeOverlay(id) {
    $("#" + id).classList.remove("open");
    if (!$all(".overlay.open").length) document.body.style.overflow = "";
  }
  $all(".overlay").forEach(function (ov) {
    ov.addEventListener("click", function (e) { if (e.target === ov) closeOverlay(ov.id); });
  });
  $("#productClose").addEventListener("click", function () { closeOverlay("productOverlay"); });
  $("#cartClose").addEventListener("click", function () { closeOverlay("cartOverlay"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { $all(".overlay.open").forEach(function (ov) { closeOverlay(ov.id); }); }
  });

  /* ============ CURRENT UNIT PRICE ============ */
  function currentUnitPrice() {
    var found = state.currentProduct;
    if (!found) return 0;
    var base = found.product.sizes[state.pSelectedSize].price;
    var extrasTotal = 0;
    found.product.extras.forEach(function (ex) {
      if (state.pSelectedExtras[ex.label]) extrasTotal += ex.price;
    });
    return base + extrasTotal;
  }

  function updateProductSheet() {
    var unit = currentUnitPrice();
    var total = unit * state.pQty;
    var amtEl = document.getElementById("pTotalAmt");
    if (amtEl) amtEl.textContent = fmt(total);
    
    var btns = document.querySelectorAll(".size-btn");
    btns.forEach(function(btn, idx) {
      btn.className = "size-btn" + (idx === state.pSelectedSize ? " active" : "");
      btn.style.borderColor = (idx === state.pSelectedSize) ? "var(--gold)" : "var(--border)";
      btn.style.background = (idx === state.pSelectedSize) ? "rgba(201,162,39,0.15)" : "var(--surface-2)";
    });
  }

  /* ============ OPEN PRODUCT ============ */
  function openProduct(productId, editUid) {
    console.log("🟢 فتح المنتج:", productId);
    
    var found = findProduct(productId);
    if (!found) {
      console.log("❌ المنتج غير موجود:", productId);
      return;
    }
    
    console.log("✅ تم العثور على المنتج:", found.product.name);
    
    state.currentProduct = found;
    state.editingUid = editUid || null;
    state.pSelectedSize = 0;
    state.pSelectedExtras = {};
    state.pQty = 1;

    if (editUid) {
      var item = state.cart.filter(function (i) { return i.uid === editUid; })[0];
      if (item) {
        state.pSelectedSize = found.product.sizes.findIndex(function (s) { return s.label === item.sizeLabel; });
        if (state.pSelectedSize < 0) state.pSelectedSize = 0;
        item.extras.forEach(function (ex) { state.pSelectedExtras[ex.label] = true; });
        state.pQty = item.qty;
      }
    }

    // ===== عرض الصورة =====
    var pImage = document.getElementById("pImage");
    var pHeroIcon = document.getElementById("pHeroIcon");
    
    if (pImage) {
      if (found.product.image && found.product.image.trim() !== "") {
        pImage.src = found.product.image;
        pImage.style.display = "block";
        if (pHeroIcon) pHeroIcon.style.display = "none";
      } else {
        pImage.style.display = "none";
        if (pHeroIcon) {
          pHeroIcon.style.display = "flex";
          pHeroIcon.setAttribute("href", "#" + iconFor(found.sub));
        }
      }
    }

    // ===== عرض الاسم والوصف =====
    var nameEl = document.getElementById("pName");
    var descEl = document.getElementById("pDesc");
    if (nameEl) nameEl.textContent = found.product.name;
    if (descEl) descEl.textContent = found.product.desc;
    
    // ===== عرض الخيارات (الأحجام) =====
    var optionsContainer = document.getElementById("pOptions");
    if (optionsContainer) {
      optionsContainer.innerHTML = "";
      optionsContainer.style.display = "flex";
      optionsContainer.style.flexWrap = "wrap";
      optionsContainer.style.gap = "10px";
      optionsContainer.style.marginTop = "14px";
      optionsContainer.style.padding = "12px 0";
      optionsContainer.style.borderTop = "1px solid var(--border)";
      
      var title = document.createElement("div");
      title.style.width = "100%";
      title.style.fontSize = "13px";
      title.style.fontWeight = "600";
      title.style.color = "var(--gold)";
      title.style.marginBottom = "6px";
      title.textContent = "📏 اختر الحجم:";
      optionsContainer.appendChild(title);
      
      found.product.sizes.forEach(function(sz, idx) {
        var btn = document.createElement("button");
        btn.className = "size-btn" + (idx === state.pSelectedSize ? " active" : "");
        btn.innerHTML = '<strong>' + sz.label + '</strong><br><span style="font-size:14px;color:var(--gold-light);">' + fmt(sz.price) + '</span>';
        btn.style.cssText = `
          flex: 1;
          min-width: 80px;
          padding: 12px 16px;
          border: 2px solid ${idx === state.pSelectedSize ? 'var(--gold)' : 'var(--border)'};
          border-radius: 12px;
          background: ${idx === state.pSelectedSize ? 'rgba(201,162,39,0.15)' : 'var(--surface-2)'};
          color: var(--ivory);
          cursor: pointer;
          font-family: inherit;
          font-size: 14px;
          transition: all 0.2s ease;
          text-align: center;
          line-height: 1.3;
        `;
        btn.onmouseover = function() {
          if (idx !== state.pSelectedSize) {
            this.style.borderColor = "var(--border-gold)";
            this.style.background = "var(--surface-3)";
          }
        };
        btn.onmouseout = function() {
          if (idx !== state.pSelectedSize) {
            this.style.borderColor = "var(--border)";
            this.style.background = "var(--surface-2)";
          }
        };
        btn.onclick = function(e) {
          e.stopPropagation();
          state.pSelectedSize = idx;
          document.querySelectorAll(".size-btn").forEach(function(b, i) {
            b.className = "size-btn" + (i === idx ? " active" : "");
            b.style.borderColor = (i === idx) ? "var(--gold)" : "var(--border)";
            b.style.background = (i === idx) ? "rgba(201,162,39,0.15)" : "var(--surface-2)";
          });
          updateProductSheet();
          showToast("تم اختيار: " + sz.label);
        };
        optionsContainer.appendChild(btn);
      });
    }

    // ===== إخفاء شبكة الأحجام القديمة =====
    var sizeSection = document.getElementById("pSizeSection");
    if (sizeSection) sizeSection.style.display = "none";

    // ===== عرض الإضافات =====
    var extraList = document.getElementById("pExtraList");
    var extraSection = document.getElementById("pExtraSection");
    
    if (extraList && extraSection) {
      extraList.innerHTML = "";
      if (!found.product.extras.length) {
        extraSection.style.display = "none";
      } else {
        extraSection.style.display = "";
        var extraTitle = document.createElement("div");
        extraTitle.style.cssText = "font-size:13px;font-weight:600;color:var(--gold);margin-bottom:8px;";
        extraTitle.textContent = "🧂 إضافات:";
        extraList.appendChild(extraTitle);
        
        found.product.extras.forEach(function(ex) {
          var row = document.createElement("div");
          row.className = "extra-row" + (state.pSelectedExtras[ex.label] ? " on" : "");
          var priceText = ex.price > 0 ? "+" + fmt(ex.price) : "مجاني";
          row.innerHTML =
            '<div class="extra-left"><div class="chk"><svg><use href="#i-check"/></svg></div><span class="extra-name">' + ex.label + '</span></div>' +
            '<span class="extra-price">' + priceText + '</span>';
          row.addEventListener("click", function(ex, row) { return function() {
            state.pSelectedExtras[ex.label] = !state.pSelectedExtras[ex.label];
            row.classList.toggle("on", !!state.pSelectedExtras[ex.label]);
            updateProductSheet();
          }; }(ex, row));
          extraList.appendChild(row);
        });
      }
    }

    // ===== الكمية =====
    var qtyVal = document.getElementById("pQtyVal");
    if (qtyVal) qtyVal.textContent = state.pQty;
    
    var addBtn = document.getElementById("pAddCart");
    if (addBtn) {
      var label = editUid ? "✅ حفظ التغييرات" : "🛒 أضف إلى السلة";
      addBtn.innerHTML = label + ' — <span class="amt" id="pTotalAmt"></span>';
    }
    
    updateProductSheet();
    
    var orderNow = document.getElementById("pOrderNow");
    if (orderNow) {
      orderNow.textContent = "اطلب الآن";
      orderNow.style.display = editUid ? "none" : "flex";
    }

    openOverlay("productOverlay");
  }

  /* ============ زر الإضافة إلى السلة ============ */
  function buildCartLine() {
    var found = state.currentProduct;
    var sz = found.product.sizes[state.pSelectedSize];
    var extras = found.product.extras.filter(function (ex) { return state.pSelectedExtras[ex.label]; });
    return {
      uid: state.editingUid || uid(),
      productId: found.product.id,
      name: found.product.name,
      subIcon: iconFor(found.sub),
      sizeLabel: sz.label,
      sizePrice: sz.price,
      extras: extras,
      qty: state.pQty,
      unitPrice: currentUnitPrice()
    };
  }

  function addOrUpdateCartLine() {
    var line = buildCartLine();
    if (state.editingUid) {
      var idx = state.cart.findIndex(function (i) { return i.uid === state.editingUid; });
      if (idx > -1) state.cart[idx] = line;
    } else {
      state.cart.push(line);
    }
    saveCart();
    renderCartBar();
  }

  $("#pAddCart").addEventListener("click", function () {
    addOrUpdateCartLine();
    closeOverlay("productOverlay");
    showToast(state.editingUid ? "✅ تم التحديث" : "✅ أضيف إلى السلة");
  });
  
  $("#pOrderNow").addEventListener("click", function () {
    addOrUpdateCartLine();
    closeOverlay("productOverlay");
    openCart();
  });

  $("#pQtyMinus").addEventListener("click", function () {
    if (state.pQty > 1) { state.pQty--; $("#pQtyVal").textContent = state.pQty; updateProductSheet(); }
  });
  $("#pQtyPlus").addEventListener("click", function () {
    state.pQty++; $("#pQtyVal").textContent = state.pQty; updateProductSheet();
  });

  /* ============ CART ============ */
  function cartCount() { return state.cart.reduce(function (s, i) { return s + i.qty; }, 0); }
  function cartSubtotal() { return state.cart.reduce(function (s, i) { return s + i.unitPrice * i.qty; }, 0); }

  function renderCartBar() {
    var count = cartCount();
    var bar = $("#cartBar");
    bar.classList.toggle("show", count > 0);
    $("#cbiBadge").textContent = count;
    $("#cbiTotal").textContent = fmt(cartSubtotal());
    
    var viewOrderLabel = document.querySelector(".cbi-left .lbl");
    if (viewOrderLabel) viewOrderLabel.textContent = "عرض الطلب";
  }

  function renderCart() {
    var body = $("#cartBody");
    var footer = $("#cartFooter");
    var itemLabel = cartCount() === 1 ? "عنصر" : "عناصر";
    $("#cartCountLabel").textContent = cartCount() + ' ' + itemLabel;

    if (!state.cart.length) {
      body.innerHTML = '<div class="cart-empty"><div class="mark"><svg class="mark" viewBox="0 0 100 100"><use href="#i-star"/></svg></div><p>سلتك فارغة.<br>أضف شيئاً لذيذاً للبدء</p></div>';
      footer.style.display = "none";
      return;
    }
    footer.style.display = "flex";

    var itemsHtml = '<div class="cart-items">';
    state.cart.forEach(function (item) {
      var extrasStr = item.extras.length ? item.extras.map(function (e) { return e.label; }).join(", ") : "";
      
      var thumbContent = '';
      var found = findProduct(item.productId);
      if (found && found.product.image && found.product.image.trim() !== "") {
        thumbContent = '<img src="' + found.product.image + '" alt="' + item.name + '" style="width:100%;height:100%;object-fit:cover;">';
      } else {
        thumbContent = '<svg><use href="#' + item.subIcon + '"/></svg>';
      }
      
      itemsHtml +=
        '<div class="cart-item" data-uid="' + item.uid + '">' +
        '<div class="thumb">' + thumbContent + '</div>' +
        '<div class="ci-body">' +
        '<div class="ci-top"><span class="nm">' + item.name + '</span><span class="lp">' + fmt(item.unitPrice * item.qty) + '</span></div>' +
        '<div class="ci-meta">' + item.sizeLabel + (extrasStr ? " · " + extrasStr : "") + '</div>' +
        '<div class="ci-actions">' +
        '<div class="ci-stepper">' +
        '<button class="ci-minus" aria-label="تقليل الكمية">−</button>' +
        '<span>' + item.qty + '</span>' +
        '<button class="ci-plus" aria-label="زيادة الكمية">+</button>' +
        '</div>' +
        '<div class="ci-links"><button class="ci-edit">تعديل</button><button class="ci-remove">حذف</button></div>' +
        '</div>' +
        '</div>' +
        '</div>';
    });
    itemsHtml += "</div>";

    var sub = cartSubtotal();
    var summaryHtml =
      '<div class="cart-summary">' +
      '<div class="sum-row"><span>المجموع الفرعي</span><span>' + fmt(sub) + '</span></div>' +
      '<div class="sum-row total"><span>المجموع الكلي</span><span class="amt">' + fmt(sub) + '</span></div>' +
      '</div>';

    body.innerHTML = itemsHtml + summaryHtml;
    $("#cartTotalAmt").textContent = fmt(sub);

    var whatsappBtn = document.querySelector("#whatsappBtn");
    if (whatsappBtn) {
      var icon = whatsappBtn.querySelector('svg');
      whatsappBtn.innerHTML = '';
      if (icon) whatsappBtn.appendChild(icon);
      whatsappBtn.appendChild(document.createTextNode(' اطلب عبر واتساب'));
    }
    
    var placeBtn = document.getElementById("placeOrderBtn");
    if (placeBtn) {
      var amtSpan = placeBtn.querySelector('.amt');
      placeBtn.innerHTML = '';
      var textSpan = document.createElement('span');
      textSpan.textContent = 'أرسل الطلب — ';
      placeBtn.appendChild(textSpan);
      if (amtSpan) {
        placeBtn.appendChild(amtSpan);
      } else {
        var newAmt = document.createElement('span');
        newAmt.className = 'amt';
        newAmt.textContent = fmt(sub);
        placeBtn.appendChild(newAmt);
      }
    }

    var cartTitle = document.querySelector('.cart-head h2');
    if (cartTitle) cartTitle.textContent = "طلبك";

    $all(".cart-item").forEach(function (row) {
      var uidVal = row.getAttribute("data-uid");
      row.querySelector(".ci-plus").addEventListener("click", function () { changeQty(uidVal, 1); });
      row.querySelector(".ci-minus").addEventListener("click", function () { changeQty(uidVal, -1); });
      row.querySelector(".ci-edit").addEventListener("click", function () {
        var item = state.cart.filter(function (i) { return i.uid === uidVal; })[0];
        if (item) { closeOverlay("cartOverlay"); setTimeout(function () { openProduct(item.productId, uidVal); }, 180); }
      });
      row.querySelector(".ci-remove").addEventListener("click", function () { removeItem(uidVal); });
    });
  }

  function changeQty(uidVal, delta) {
    var item = state.cart.filter(function (i) { return i.uid === uidVal; })[0];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeItem(uidVal); return; }
    saveCart(); renderCart(); renderCartBar();
  }
  function removeItem(uidVal) {
    state.cart = state.cart.filter(function (i) { return i.uid !== uidVal; });
    saveCart(); renderCart(); renderCartBar();
  }

  function openCart() { renderCart(); openOverlay("cartOverlay"); }
  $("#cartBarInner").addEventListener("click", openCart);

  /* ============ ORDER - FIXED WHATSAPP MESSAGE ============ */
  function sendWhatsApp() {
    if (!state.cart.length) return;

    var btn1 = $("#whatsappBtn"), btn2 = $("#placeOrderBtn");
    btn1.disabled = true; btn2.disabled = true;
    var originalLabel = btn2.innerHTML;
    btn2.textContent = "جاري إرسال الطلب…";

    // ===== بناء رسالة واتساب مباشرة من السلة =====
    var message = '🛍️ طلب جديد من المفرق:\n\n';
    var total = 0;
    
    state.cart.forEach(function (item, index) {
      var itemTotal = item.unitPrice * item.qty;
      total += itemTotal;
      
      message += (index + 1) + ') ' + item.name;
      if (item.sizeLabel) message += ' (' + item.sizeLabel + ')';
      message += ' ×' + item.qty;
      message += ' = ' + itemTotal.toFixed(0) + ' ل.ل\n';
      
      if (item.extras && item.extras.length > 0) {
        var extrasList = item.extras.map(function(e) { return e.label; }).join('، ');
        message += '   + ' + extrasList + '\n';
      }
    });
    
    message += '\n💰 المجموع الكلي: ' + total.toFixed(0) + ' ل.ل';
    
    // ===== رقم الطلب =====
    var orderId = 'AM-' + Date.now().toString(36).toUpperCase();
    message += '\n\n🆔 رقم الطلب: ' + orderId;
    
    message += '\n\n🙏 شكراً لاختياركم المفرق!';

    // ===== إرسال إلى واتساب =====
    var phone = '+96181424663'; // غيّر إلى رقم المطعم
    var whatsappUrl = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
    
    window.open(whatsappUrl, '_blank');
    
    state.cart = [];
    saveCart();
    renderCartBar();
    closeOverlay("cartOverlay");
    showToast("✅ تم إرسال الطلب #" + orderId);
    
    btn1.disabled = false; btn2.disabled = false;
    btn2.innerHTML = originalLabel;
  }
  
  $("#whatsappBtn").addEventListener("click", sendWhatsApp);
  $("#placeOrderBtn").addEventListener("click", sendWhatsApp);

  /* ============ RENDER: PICKS ============ */
  function renderPicks() {
    var wrap = $("#picksScroll");
    wrap.innerHTML = "";
    PICKS.forEach(function (pid) {
      var found = findProduct(pid);
      if (!found) return;
      var pr = found.product;
      var el = document.createElement("div");
      el.className = "pick-card";
      var thumbContent = '<svg><use href="#' + iconFor(found.sub) + '"/></svg>';
      if (pr.image && pr.image.trim() !== "") {
        thumbContent = '<img src="' + pr.image + '" alt="' + pr.name + '" style="width:100%;height:100%;object-fit:cover;">';
      }
      el.innerHTML =
        '<div class="pick-thumb thumb">' + thumbContent + '</div>' +
        '<div class="pick-body"><div class="nm">' + pr.name + '</div><div class="pr">' + fmt(pr.sizes[0].price) + '</div></div>';
      el.addEventListener("click", function (pid) { return function() { 
        console.log("🟢 Pick clicked:", pid);
        openProduct(pid); 
      }; }(pid));
      wrap.appendChild(el);
    });
  }

  /* ============ RENDER: CATEGORIES ============ */
  function renderCategories() {
    var grid = $("#catGrid");
    grid.innerHTML = "";
    var totalItems = 0;
    
    CATEGORIES.forEach(function (cat) {
      var count = 0;
      cat.subcats.forEach(function (s) { count += s.products.length; });
      totalItems += count;
      
      var el = document.createElement("button");
      el.className = "cat-card";
      
      var imageHtml = '';
      if (cat.image && cat.image.trim() !== "") {
        imageHtml = '<img src="' + cat.image + '" alt="' + cat.name + '" class="cat-card-image">';
      } else {
        imageHtml = '<div class="icon-box"><svg><use href="#i-plate"/></svg></div>';
      }
      
      el.innerHTML =
        '<div class="cat-image-wrapper">' + imageHtml + '</div>' +
        '<h3>' + cat.name + '</h3>' +
        '<p class="desc">' + cat.desc + '</p>' +
        '<div class="meta">' +
          '<span class="n">' + count + ' صنف</span>' +
          '<svg><use href="#i-chevron"/></svg>' +
        '</div>';
      
      el.addEventListener("click", function (cat) { return function () { openCategory(cat.id); }; }(cat));
      grid.appendChild(el);
    });
    
    $("#catCount").textContent = totalItems + ' صنف في ' + CATEGORIES.length + ' فئات';
  }

  /* ============ RENDER: CATEGORY VIEW ============ */
  function openCategory(catId) {
    var cat = CATEGORIES.filter(function (c) { return c.id === catId; })[0];
    if (!cat) return;
    state.activeCategory = cat;
    state.activeSubcat = cat.subcats[0].id;
    state.view = "category";
    $("#catTagline").textContent = cat.tagline;
    var catNames = {
      'sandwiches': 'سندويشات',
      'snacks-burgers': 'سناك و برغر',
      'meals': 'وجبات كاملة',
      'drinks': 'مشروبات'
    };
    $("#topbarTitle").textContent = catNames[cat.id] || cat.name;
    $("#topbar").classList.add("in-category");
    $("#backBtn").classList.add("show");
    renderSubcatTabs();
    renderProductList();
    switchView("category");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function goHome() {
    state.view = "home";
    $("#topbar").classList.remove("in-category");
    $("#backBtn").classList.remove("show");
    closeSearch();
    switchView("home");
  }

  function switchView(name) {
    $("#view-home").classList.toggle("active", name === "home");
    $("#view-category").classList.toggle("active", name === "category");
  }

  function renderSubcatTabs() {
    var wrap = $("#subcatTabs");
    wrap.innerHTML = "";
    state.activeCategory.subcats.forEach(function (sub) {
      var el = document.createElement("button");
      el.className = "tab" + (sub.id === state.activeSubcat ? " active" : "");
      el.textContent = sub.name;
      el.addEventListener("click", function (sub) { return function () {
        state.activeSubcat = sub.id;
        renderSubcatTabs();
        scrollToGroup(sub.id);
      }; }(sub));
      wrap.appendChild(el);
    });
  }

  function scrollToGroup(subId) {
    var el = document.getElementById("group-" + subId);
    if (el) {
      var headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
      var y = el.getBoundingClientRect().top + window.pageYOffset - (headerH + 120);
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }

  /* ============ RENDER: PRODUCT LIST ============ */
  function renderProductList() {
    var wrap = $("#productListWrap");
    wrap.innerHTML = "";
    state.activeCategory.subcats.forEach(function (sub) {
      var group = document.createElement("div");
      group.className = "prod-group";
      group.id = "group-" + sub.id;
      var h = document.createElement("h3");
      h.textContent = sub.name;
      group.appendChild(h);
      sub.products.forEach(function (pr) {
        var row = document.createElement("div");
        row.className = "prod-row";
        
        var thumbContent = '<svg><use href="#i-plate"/></svg>';
        if (pr.image && pr.image.trim() !== "") {
          thumbContent = '<img src="' + pr.image + '" alt="' + pr.name + '" loading="lazy">';
        }
        
        var fromPrice = pr.sizes[0].price;
        var priceLabel = pr.sizes.length > 1 ? "<span>من</span> " + fmt(fromPrice) : fmt(fromPrice);
        
        row.innerHTML =
          '<div class="prod-thumb">' + thumbContent + '</div>' +
          '<div class="prod-info">' +
          '<div class="nm">' + pr.name + '</div>' +
          '<div class="ds">' + pr.desc + '</div>' +
          '<div class="pr">' + priceLabel + '</div>' +
          '</div>' +
          '<div class="add-fab" aria-hidden="true"><svg><use href="#i-plus"/></svg></div>';
        
        row.addEventListener("click", function(pr) { 
          return function(e) {
            e.stopPropagation();
            console.log("🟢 تم الضغط على المنتج:", pr.id, pr.name);
            openProduct(pr.id);
          };
        }(pr));
        
        group.appendChild(row);
      });
      wrap.appendChild(group);
    });
  }

  /* ============ SEARCH ============ */
  var searchOpen = false;
  function toggleSearch() {
    searchOpen = !searchOpen;
    $("#searchWrap").classList.toggle("open", searchOpen);
    if (searchOpen) {
      if (state.view !== "home") goHome();
      setTimeout(function () { $("#searchInput").focus(); }, 150);
    } else {
      $("#searchInput").value = "";
      runSearch("");
    }
  }
  function closeSearch() {
    searchOpen = false;
    $("#searchWrap").classList.remove("open");
    $("#searchInput").value = "";
    runSearch("");
  }
  function allProducts() {
    var list = [];
    CATEGORIES.forEach(function (cat) {
      cat.subcats.forEach(function (sub) {
        sub.products.forEach(function (pr) {
          list.push({ product: pr, sub: sub, cat: cat });
        });
      });
    });
    return list;
  }
  function runSearch(q) {
    q = q.trim().toLowerCase();
    var introEl = $("#homeIntro"), catEl = $("#homeCategories"), resEl = $("#searchResultsWrap");
    if (!q) {
      introEl.style.display = ""; catEl.style.display = ""; resEl.style.display = "none";
      return;
    }
    introEl.style.display = "none"; catEl.style.display = "none"; resEl.style.display = "";
    var results = allProducts().filter(function (item) {
      return item.product.name.toLowerCase().indexOf(q) > -1 || item.product.desc.toLowerCase().indexOf(q) > -1;
    });
    $("#resultsLabel").textContent = results.length + (results.length === 1 ? " نتيجة" : " نتائج") + ' للبحث عن "' + q + '"';
    var listEl = $("#searchResultsList");
    listEl.innerHTML = "";
    if (!results.length) {
      listEl.innerHTML = '<div class="empty-state"><div class="mark"><svg class="mark" viewBox="0 0 100 100"><use href="#i-star"/></svg></div><p>لا توجد نتائج مطابقة للبحث.<br>جرب كلمة مختلفة</p></div>';
      return;
    }
    results.forEach(function (item) {
      var pr = item.product;
      var row = document.createElement("div");
      row.className = "prod-row";
      var thumbContent = '<svg><use href="#' + iconFor(item.sub) + '"/></svg>';
      if (pr.image && pr.image.trim() !== "") {
        thumbContent = '<img src="' + pr.image + '" alt="' + pr.name + '" style="width:100%;height:100%;object-fit:cover;">';
      }
      var fromPrice = pr.sizes[0].price;
      var priceLabel = pr.sizes.length > 1 ? "<span>من</span> " + fmt(fromPrice) : fmt(fromPrice);
      var catNames = {
        'sandwiches': 'سندويشات',
        'snacks-burgers': 'سناك و برغر',
        'meals': 'وجبات كاملة',
        'drinks': 'مشروبات'
      };
      row.innerHTML =
        '<div class="prod-thumb">' + thumbContent + '</div>' +
        '<div class="prod-info">' +
        '<div class="nm">' + pr.name + '</div>' +
        '<div class="ds">' + (catNames[item.cat.id] || item.cat.name) + " · " + item.sub.name + '</div>' +
        '<div class="pr">' + priceLabel + '</div>' +
        '</div>' +
        '<div class="add-fab" aria-hidden="true"><svg><use href="#i-plus"/></svg></div>';
      row.addEventListener("click", function (pr) { return function() { openProduct(pr.id); }; }(pr));
      listEl.appendChild(row);
    });
  }

  /* ============ NAV / SEARCH WIRES ============ */
  $("#backBtn").addEventListener("click", goHome);
  $("#brandBlock").addEventListener("click", function () { if (state.view !== "home") goHome(); });
  $("#searchToggle").addEventListener("click", toggleSearch);
  $("#searchInput").addEventListener("input", function (e) { runSearch(e.target.value); });

  /* ============ WELCOME ============ */
  function initWelcome() {
    if (sessionStorage.getItem("almafraq_welcome_seen")) return;
    setTimeout(function () {
      openOverlay("welcomeOverlay");
      sessionStorage.setItem("almafraq_welcome_seen", "1");
    }, 700);
  }
  $("#welcomeClose").addEventListener("click", function () { closeOverlay("welcomeOverlay"); });
  $("#welcomeCta").addEventListener("click", function () {
    closeOverlay("welcomeOverlay");
    openCategory("meals");
    setTimeout(function () { scrollToGroup("chicken-meals"); }, 250);
  });

  /* ============ INIT ============ */
  function boot() {
    console.log("🟢 جاري تحميل البيانات...");
    Promise.all([
      fetch("/api/config").then(function (r) { return r.json(); }),
      fetch("/api/menu").then(function (r) { return r.json(); })
    ])
      .then(function (results) {
        var config = results[0], menu = results[1];
        console.log("✅ تم تحميل البيانات بنجاح");
        CURRENCY = config.currency || "ل.ل ";
        CATEGORIES = menu.categories || [];
        PICKS = menu.picks || [];

        renderPicks();
        renderCategories();
        renderCartBar();
        initWelcome();
        
        console.log("✅ التطبيق جاهز!");
        console.log("💰 العملة:", CURRENCY);
        console.log("📦 الفئات:", CATEGORIES.length);
        console.log("⭐ المختارات:", PICKS.length);
      })
      .catch(function (err) {
        console.error("❌ خطأ في تحميل البيانات:", err);
        $("#catGrid").innerHTML =
          '<div class="empty-state"><div class="mark"><svg class="mark" viewBox="0 0 100 100"><use href="#i-star"/></svg></div><p>تعذر تحميل القائمة.<br>يرجى تحديث الصفحة</p></div>';
      });
  }

  boot();
})();