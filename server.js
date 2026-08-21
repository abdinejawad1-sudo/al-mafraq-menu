const express = require("express");
const path = require("path");
const fs = require("fs");
const { categories, picks, findProduct, CURRENCY } = require("./data/menu");

const app = express();
const PORT = process.env.PORT || 3000;

// Set this to the restaurant's real WhatsApp number (country code, digits only, no + or leading 0).
// It can also be supplied via the WHATSAPP_NUMBER environment variable at deploy time.
const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || "96181424663";
const RESTAURANT_NAME = "Grill house";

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
  return CURRENCY + n.toFixed(2);
}

function buildWhatsAppMessage({ orderId, tableNumber, items, total }) {
  const lines = [`New order — ${RESTAURANT_NAME}`];
  if (tableNumber) lines.push(`Table: ${tableNumber}`);
  lines.push("");
  items.forEach((item, idx) => {
    const extrasStr = item.extras.length ? item.extras.map((e) => e.label).join(", ") : "";
    lines.push(`${idx + 1}) ${item.name} (${item.sizeLabel}) x${item.qty}`);
    if (extrasStr) lines.push(`   + ${extrasStr}`);
    lines.push(`   ${fmt(item.lineTotal)}`);
  });
  lines.push("");
  lines.push(`Total: ${fmt(total)}`);
  lines.push(`Order ID: ${orderId}`);
  lines.push("");
  lines.push("Thank you!");
  return lines.join("\n");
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

app.listen(PORT, () => {
  console.log(`Al Mafraq menu server running → http://localhost:${PORT}`);
});
