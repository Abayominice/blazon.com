// Sponsored-content orders -> automatic Paystack invoices.
//
// Flow: an approved buyer submits site/order.html with their partner code.
// This function prices the order from PRICES, finds or creates the buyer as a
// Paystack customer, and creates a Paystack Invoice (payment request). Paystack
// emails the invoice to the buyer, sends reminders, and emails the merchant
// when it is paid. Nothing is published until the invoice is paid.
//
// Netlify environment variables (set in Netlify, never in this repo):
//   PAYSTACK_SECRET_KEY  live secret key of the AB Tech Solutions Paystack account
//   PARTNER_CODES        JSON: {"CODE": {"name": "...", "email": "...", "tier": "reseller"}}
//                        The invoice always goes to the email stored here, never
//                        to an address typed into the form.

// Prices in naira, per tier. Edit here to change rates.
export const PRICES = {
  retail: { article_supplied: 175000, article_written: 260000, link_insertion: 115000 },
  reseller: { article_supplied: 70000, article_written: 110000, link_insertion: 40000 },
};
export const VOLUME = { threshold: 10, percent: 10 }; // 10+ items in one order: 10% off

export const LABELS = {
  article_supplied: "Sponsored article (content supplied)",
  article_written: "Sponsored article (written by Blazonshots)",
  link_insertion: "Sponsored link insertion in an existing article",
};
const MAX_ITEMS = 30;
const MAX_FIELD = 300;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

const clean = (v) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, MAX_FIELD);
const isHttpsUrl = (v) => { try { return new URL(v).protocol === "https:"; } catch { return false; } };

export function priceOrder(tier, items) {
  const table = PRICES[tier];
  if (!table) throw new Error("unknown tier");
  const lines = items.map((it, i) => {
    const unit = table[it.type];
    if (!unit) throw new Error(`item ${i + 1}: unknown type`);
    return { ...it, unit };
  });
  const subtotal = lines.reduce((s, l) => s + l.unit, 0);
  const discount = lines.length >= VOLUME.threshold ? Math.round((subtotal * VOLUME.percent) / 100) : 0;
  return { lines, subtotal, discount, total: subtotal - discount };
}

export function validateOrder(body) {
  const errors = [];
  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length) errors.push("Add at least one item.");
  if (items.length > MAX_ITEMS) errors.push(`At most ${MAX_ITEMS} items per order.`);
  const out = items.slice(0, MAX_ITEMS).map((raw, i) => {
    const it = {
      type: clean(raw.type),
      target_url: clean(raw.target_url),
      anchor: clean(raw.anchor),
      topic: clean(raw.topic),
    };
    const n = i + 1;
    if (!LABELS[it.type]) errors.push(`Item ${n}: choose a type.`);
    if (!isHttpsUrl(it.target_url)) errors.push(`Item ${n}: the target URL must start with https://`);
    if (!it.anchor) errors.push(`Item ${n}: add the anchor text.`);
    if (!it.topic) errors.push(`Item ${n}: add the topic or the article you want the link in.`);
    return it;
  });
  return { errors, items: out, notes: clean(body.notes) };
}

async function paystack(path, key, payload) {
  const res = await fetch(`https://api.paystack.co${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.status) throw new Error(data.message || `Paystack error ${res.status}`);
  return data.data;
}

export default async (req) => {
  if (req.method !== "POST") return json(405, { ok: false, error: "Use POST." });
  const key = process.env.PAYSTACK_SECRET_KEY;
  let partners = {};
  try { partners = JSON.parse(process.env.PARTNER_CODES || "{}"); } catch { /* handled below */ }
  if (!key || !Object.keys(partners).length) {
    return json(503, { ok: false, error: "Ordering is not set up yet. Please email info@blazonshotsltd.com." });
  }

  let body;
  try { body = await req.json(); } catch { return json(400, { ok: false, error: "Invalid request." }); }
  if (clean(body.website)) return json(200, { ok: true }); // honeypot: bots fill the hidden field

  const code = clean(body.code).toUpperCase();
  const partner = partners[code];
  if (!partner || !partner.email) {
    return json(403, { ok: false, error: "That partner code is not recognised. Email info@blazonshotsltd.com to get one." });
  }
  const { errors, items, notes } = validateOrder(body);
  if (errors.length) return json(400, { ok: false, errors });

  let priced;
  try { priced = priceOrder(partner.tier || "retail", items); } catch { return json(500, { ok: false, error: "Pricing error." }); }

  try {
    const customer = await paystack("/customer", key, {
      email: partner.email,
      first_name: partner.name || undefined,
    });
    const due = new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString();
    const lineItems = priced.lines.map((l, i) => ({
      name: `${i + 1}. ${LABELS[l.type]} | ${l.topic} | anchor: ${l.anchor} | ${l.target_url}`.slice(0, 250),
      amount: l.unit * 100, // kobo
      quantity: 1,
    }));
    if (priced.discount) {
      // Paystack line items can't be negative, so the discount is applied to the
      // amounts and stated in the description.
      const factor = priced.total / priced.subtotal;
      lineItems.forEach((li) => { li.amount = Math.round(li.amount * factor); });
    }
    const description = [
      `Blazonshots LTD (RC 6906604) sponsored publishing order for ${partner.name || partner.email}.`,
      "Payment is collected by AB Tech Solutions, Blazonshots LTD's payment collection account.",
      priced.discount ? `Volume discount of ${VOLUME.percent}% applied (${items.length} items).` : "",
      "All sponsored content is labelled and paid links carry rel=\"sponsored\".",
      "Publication within 3-5 working days of payment and final content.",
      notes ? `Buyer notes: ${notes}` : "",
    ].filter(Boolean).join(" ");
    const request = await paystack("/paymentrequest", key, {
      customer: customer.customer_code,
      description,
      line_items: lineItems,
      due_date: due,
      currency: "NGN",
      send_notification: true,
    });
    return json(200, {
      ok: true,
      invoice_number: request.invoice_number ?? null,
      total: priced.total,
      discount: priced.discount,
      email: partner.email.replace(/^(.).*(@.*)$/, "$1***$2"),
    });
  } catch (e) {
    console.error("order failed:", e.message);
    return json(502, { ok: false, error: "We couldn't create the invoice just now. Please try again, or email info@blazonshotsltd.com." });
  }
};
