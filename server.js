const express = require("express");
const path = require("path");
const fs = require("fs");
const { categories, picks, findProduct, CURRENCY } = require("./data/menu");

const app = express();
const PORT = process.env.PORT || 3000;

// Set this to the restaurant's real WhatsApp number (country code, digits only, no + or leading 0).
// It can also be supplied via the WHATSAPP_NUMBER environment variable at deploy time.
const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || "96181424663";
const RESTAURANT_NAME = "ع المفرق";

const ORDERS_FILE = path.join(__dirname, "data", "orders.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* ---------- Menu ---------- */
app.get("/api/menu", (req, res) => {
  res.json({ categories, picks, currency: CURRENCY });
});

app.get("/api/config", (req, res) => {
  res.json({ currency: CURRENCY, restaurantName: RESTAURANT_NAME });
});

/* ---------- Orders ---------- */
// Every price is recalculated here from data/menu.js — the client's numbers are
// never trusted directly, only the product id, size label, extra labels and quantity.
app.post("/api/orders", (req, res) => {
  const { cart, tableNumber } = req.body || {};

  if (!Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ error: "Cart is empty." });
  }

  const verifiedItems = [];
  let subtotal = 0;

  for (const rawItem of cart) {
    const found = findProduct(rawItem && rawItem.productId);
    if (!found) {
      return res.status(400).json({ error: `Unknown product: ${rawItem && rawItem.productId}` });
    }

    const size = found.product.sizes.find((s) => s.label === rawItem.sizeLabel);
    if (!size) {
      return res.status(400).json({ error: `Invalid size "${rawItem.sizeLabel}" for ${found.product.name}` });
    }

    const qty = Math.min(20, Math.max(1, parseInt(rawItem.qty, 10) || 1));
    const requestedExtraLabels = Array.isArray(rawItem.extras)
      ? rawItem.extras.map((e) => (e && e.label) || e)
      : [];
    const extras = found.product.extras.filter((e) => requestedExtraLabels.includes(e.label));

    const unitPrice = round2(size.price + extras.reduce((sum, e) => sum + e.price, 0));
    const lineTotal = round2(unitPrice * qty);
    subtotal = round2(subtotal + lineTotal);

    verifiedItems.push({
      productId: found.product.id,
      name: found.product.name,
      sizeLabel: size.label,
      extras,
      qty,
      unitPrice,
      lineTotal
    });
  }

  const orderId = "AM-" + Date.now().toString(36).toUpperCase();
  const cleanTable = typeof tableNumber === "string" ? tableNumber.trim().slice(0, 20) : "";

  const message = buildWhatsAppMessage({ orderId, tableNumber: cleanTable, items: verifiedItems, total: subtotal });
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const order = {
    orderId,
    tableNumber: cleanTable || null,
    items: verifiedItems,
    subtotal,
    total: subtotal,
    createdAt: new Date().toISOString()
  };
  appendOrder(order);

  res.json({ orderId, subtotal, total: subtotal, whatsappUrl });
});

// Lets kitchen staff (or an admin screen) pull recent orders.
app.get("/api/orders", (req, res) => {
  res.json(readOrders());
});

function round2(n) {
  return Math.round(n * 100) / 100;
}

function fmt(n) {
  return `${n} ${CURRENCY}`;
}
// ============ بناء رسالة واتساب ============
function buildWhatsAppMessage(order) {
  console.log('🔍 بناء الرسالة من:', JSON.stringify(order, null, 2));
  
  let message = '🛍️ طلب جديد من ع المفرق:\n\n';
  let total = 0;
  
  // جلب العناصر من أماكن مختلفة
  let items = [];
  if (order.items && Array.isArray(order.items)) {
    items = order.items;
  } else if (order.cart && Array.isArray(order.cart)) {
    items = order.cart;
  } else if (order.products && Array.isArray(order.products)) {
    items = order.products;
  } else if (typeof order === 'object') {
    // محاولة استخراج العناصر من الكائن
    for (let key in order) {
      if (Array.isArray(order[key]) && order[key].length > 0) {
        items = order[key];
        break;
      }
    }
  }
  
  if (items.length === 0) {
    return '⚠️ لا توجد عناصر في الطلب';
  }
  
  items.forEach((item, index) => {
    // محاولة قراءة السعر من عدة مصادر
    let price = 0;
    if (item.price !== undefined && item.price !== null) {
      price = parseFloat(item.price) || 0;
    } else if (item.total !== undefined && item.total !== null) {
      price = parseFloat(item.total) || 0;
    } else if (item.amount !== undefined && item.amount !== null) {
      price = parseFloat(item.amount) || 0;
    } else if (item.unitPrice !== undefined && item.unitPrice !== null) {
      price = parseFloat(item.unitPrice) || 0;
    } else if (item.cost !== undefined && item.cost !== null) {
      price = parseFloat(item.cost) || 0;
    }
    
    // قراءة الكمية
    let qty = 1;
    if (item.qty !== undefined && item.qty !== null) {
      qty = parseInt(item.qty) || 1;
    } else if (item.quantity !== undefined && item.quantity !== null) {
      qty = parseInt(item.quantity) || 1;
    } else if (item.count !== undefined && item.count !== null) {
      qty = parseInt(item.count) || 1;
    }
    
    const itemTotal = price * qty;
    total += itemTotal;
    
    // قراءة الاسم
    let name = 'منتج';
    if (item.name) name = item.name;
    else if (item.title) name = item.title;
    else if (item.productName) name = item.productName;
    else if (item.label) name = item.label;
    
    // بناء سطر المنتج
    message += `${index + 1}) ${name}`;
    
    // الحجم
    if (item.size) message += ` (${item.size})`;
    else if (item.variant) message += ` (${item.variant})`;
    else if (item.type) message += ` (${item.type})`;
    
    message += ` ×${qty}`;
    message += ` = ${itemTotal.toFixed(0)} ل.ل\n`;
    
    // الإضافات
    let extras = [];
    if (item.extras && Array.isArray(item.extras)) {
      extras = item.extras;
    } else if (item.toppings && Array.isArray(item.toppings)) {
      extras = item.toppings;
    } else if (item.addons && Array.isArray(item.addons)) {
      extras = item.addons;
    } else if (item.options && Array.isArray(item.options)) {
      extras = item.options;
    }
    
    if (extras.length > 0) {
      message += `   + ${extras.join('، ')}\n`;
    }
    
    // ملاحظات المنتج
    if (item.note) message += `   📝 ${item.note}\n`;
    if (item.notes) message += `   📝 ${item.notes}\n`;
  });
  
  // المجموع الكلي
  message += `\n💰 المجموع الكلي: ${total.toFixed(0)} ل.ل`;
  
  // ملاحظات الطلب
  if (order.note) message += `\n📝 ملاحظات: ${order.note}`;
  if (order.notes) message += `\n📝 ملاحظات: ${order.notes}`;
  
  // رقم الطلب
  const orderId = order.orderId || order.id || `AM-${Date.now().toString(36).toUpperCase()}`;
  message += `\n\n🆔 رقم الطلب: ${orderId}`;
  
  message += '\n\n🙏🏻 شكراً لاختياركم ع المفرق';
  
  return message;
}

function readOrders() {
  try {
    return JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8"));
  } catch (e) {
    return [];
  }
}

function appendOrder(order) {
  const orders = readOrders();
  orders.push(order);
  try {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
  } catch (e) {
    console.error("Could not persist order:", e.message);
  }
}
module.exports = app;
