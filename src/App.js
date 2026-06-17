import React, { useState, useRef } from "react";

// ── THEME ──────────────────────────────────────────────────────────────────
const T = {
  bg: "#080808", card: "#141414", card2: "#1c1c1c",
  red: "#E8190A", gold: "#D4951A", white: "#F5F5F5",
  muted: "#666", border: "#222", green: "#1A9E3F",
};

// ── REAL MENU DATA ─────────────────────────────────────────────────────────
const SECTIONS = [
  {
    id: "combos-single", label: "Single Combos", emoji: "🍱",
    items: [
      { n: "Quick Bite Combo", p: 149, v: true, d: "Veg Tadka Maggi + Classic Tea" },
      { n: "Morning Metro Combo", p: 159, v: true, d: "Veg Tadka Maggi + Classic Tea" },
      { n: "Idli Power Combo", p: 169, v: true, d: "Plain Poha + Filter Coffee" },
      { n: "Vada Chai Combo", p: 169, v: true, d: "Medu Vada + Ginger Tea" },
      { n: "Fries Chill Combo", p: 199, v: true, d: "French Fries + Cola" },
      { n: "Student Burger Combo", p: 229, v: false, d: "Smash Burger + Cola" },
      { n: "Maggi Lover Combo", p: 199, v: true, d: "Cheese Masala Maggi + Sandwich + Lemon Tea" },
      { n: "Simple Snack Combo", p: 188, v: true, d: "Cold Sandwich + Lemon Tea" },
    ],
  },
  {
    id: "combos-double", label: "Double Combos", emoji: "👫",
    items: [
      { n: "Cold Coffee Burger Combo", p: 349, v: false, d: "Smash Burger + Snack Plate + Cold Coffee" },
      { n: "Pav Bhaji Refresh Combo", p: 249, v: true, d: "Pav Bhaji + Fresh Lime Soda" },
      { n: "Breakfast Duo Combo", p: 259, v: true, d: "2 Veg Poha + 2 Masala Tea" },
      { n: "Dosa Date Combo", p: 299, v: true, d: "2 Masala Dosa + 2 Classic Tea" },
      { n: "Fries & Chili Duo", p: 299, v: true, d: "Cheesy Loaded Fries + 2 Fresh Lime Soda" },
      { n: "Burger Couple Combo", p: 349, v: false, d: "2 Smash Burgers + 2 Cola" },
      { n: "Sandwich Couple Combo", p: 429, v: true, d: "2 Club Veg Sandwich + 2 Cola" },
      { n: "Wrap Duo Combo", p: 419, v: false, d: "2 Club Veg Sandwich + 2 Lemon Tea" },
    ],
  },
  {
    id: "combos-group", label: "Group Combos", emoji: "🎉",
    items: [
      { n: "Friends Tea Combo", p: 479, v: true, d: "Veg Spring Roll + Chilli Potato + 4 Tea", hot: true },
      { n: "Breakfast Group Combo", p: 499, v: true, d: "4 Veg Poha + 4 Masala Tea" },
      { n: "Burger Party Combo", p: 699, v: false, d: "4 Smash Burgers + 4 Cola" },
      { n: "Sandwich Party Combo", p: 699, v: true, d: "4 Club Veg Sandwich + 4 Lemon Tea" },
      { n: "Pizza Friends Combo", p: 899, v: true, d: "2 Margherita Pizza + 4 Cola" },
      { n: "Chinese Party Combo", p: 899, v: true, d: "Veg Noodles + Fried Rice + Manchurian + 4 Cola" },
      { n: "Paneer Party Combo", p: 999, v: true, d: "Chilli Paneer + Noodles + Fried Rice + 4 Cola" },
      { n: "Third Level Mega Combo", p: 1199, v: false, d: "Paneer Tikka Pizza + Manchurian + Noodles + Chilli Potato + 4 Cola", hot: true },
      { n: "Pizza Coffee Feast", p: 1199, v: true, d: "Garden Veg Pizza (L) + Margherita + 4 Cold Coffee" },
      { n: "Cafe Special Combo", p: 379, v: true, d: "Garden Veg Pizza + Nachos + 2 Virgin Mojito", hot: true },
    ],
  },
  {
    id: "south-indian", label: "South Indian", emoji: "🥘",
    items: [
      { n: "Plain Dosa", p: 119, v: true, d: "Classic crispy dosa" },
      { n: "Butter Dosa", p: 139, v: true, d: "Crispy dosa with butter" },
      { n: "Masala Dosa", p: 159, v: true, d: "Classic potato filling dosa" },
      { n: "Mysore Masala Dosa", p: 189, v: true, d: "Spicy Mysore style dosa" },
      { n: "Cheese Masala Dosa", p: 199, v: true, d: "Dosa with cheese" },
      { n: "Jini Dosa", p: 249, v: true, d: "Loaded jini style dosa" },
      { n: "Idli (2pcs)", p: 99, v: true, d: "Soft steamed idlis with sambar & chutney" },
      { n: "Medu Vada", p: 99, v: true, d: "Crispy lentil fritters" },
      { n: "Masala Uttapam", p: 189, v: true, d: "Rice pancake with masala topping" },
      { n: "Vegetable Poha", p: 109, v: true, d: "Poha with mixed veggies" },
      { n: "Chole Bhature", p: 149, v: true, d: "Fluffy bhature with spicy chole" },
      { n: "Pav Bhaji", p: 149, v: true, d: "Spicy bhaji with buttered pav" },
    ],
  },
  {
    id: "burgers", label: "Burger Junction", emoji: "🍔",
    items: [
      { n: "Level One Smash Burger", p: 139, v: false, d: "Signature smash burger", hot: true },
      { n: "Crispy Aloo Crunch Burger", p: 149, v: true, d: "Crispy aloo patty burger" },
      { n: "Cheese Burst At Level Three", p: 199, v: true, d: "Triple cheese burst burger" },
      { n: "Peri Power Burger", p: 199, v: false, d: "Spicy peri peri chicken burger" },
      { n: "Paneer Grill Third Level", p: 199, v: true, d: "Grilled paneer burger" },
      { n: "Double Stack Level Up", p: 239, v: false, d: "Double patty smash burger" },
    ],
  },
  {
    id: "pizza", label: "Pizza Express", emoji: "🍕",
    items: [
      { n: "Level Three Margherita", p: 249, v: true, d: "Classic margherita (Reg ₹249 / Large ₹349)" },
      { n: "Garden Veg Level Pizza", p: 289, v: true, d: "Garden fresh veggie pizza (Reg ₹289 / Large ₹389)" },
      { n: "Paneer Tikka Spl.", p: 339, v: true, d: "Paneer tikka special pizza (Reg ₹339 / Large ₹439)", hot: true },
    ],
  },
  {
    id: "pasta", label: "Pasta Yard", emoji: "🍝",
    items: [
      { n: "Red Arrabbiata Pasta", p: 289, v: true, d: "Spicy tomato based pasta" },
      { n: "Alfredo Pasta", p: 299, v: true, d: "Creamy white sauce pasta" },
      { n: "Mixed Sauce Pasta", p: 319, v: true, d: "Red + White sauce combo" },
      { n: "Aglio e Olio Pasta", p: 349, v: true, d: "Classic Italian garlic olive oil pasta" },
    ],
  },
  {
    id: "chinese", label: "Noodles & Rice", emoji: "🍜",
    items: [
      { n: "Veg Hakka Noodles", p: 209, v: true, d: "Stir fried hakka noodles" },
      { n: "Chilli Garlic Noodles", p: 219, v: true, d: "Spicy chilli garlic noodles" },
      { n: "Schezwan Noodles", p: 239, v: true, d: "Spicy schezwan noodles" },
      { n: "Butter Chilli Garlic Noodles", p: 239, v: true, d: "Butter flavored chilli garlic" },
      { n: "Veg Fried Rice", p: 189, v: true, d: "Classic veg fried rice" },
      { n: "Burnt Garlic Fried Rice", p: 209, v: true, d: "Aromatic burnt garlic fried rice" },
      { n: "Schezwan Fried Rice", p: 229, v: true, d: "Spicy schezwan fried rice" },
    ],
  },
  {
    id: "sides", label: "Sides & Snacks", emoji: "🍟",
    items: [
      { n: "Classic French Fries", p: 119, v: true, d: "Crispy golden fries" },
      { n: "Peri Peri Fries", p: 149, v: true, d: "Fries with peri peri seasoning" },
      { n: "Cheesy Loaded Fries", p: 199, v: true, d: "Fries loaded with cheese" },
      { n: "Chilli Potato", p: 199, v: true, d: "Crispy potato in spicy sauce" },
      { n: "Honey Chilli Potato", p: 249, v: true, d: "Potato in honey chilli sauce" },
      { n: "Manchurian Dry", p: 199, v: true, d: "Crispy veggie balls dry" },
      { n: "Chilli Paneer Dry", p: 259, v: true, d: "Crispy paneer in chilli sauce" },
      { n: "Classic Nachos", p: 199, v: true, d: "Crispy nachos with dips" },
      { n: "Coated Paneer Fingers", p: 239, v: true, d: "Crispy paneer finger snacks" },
      { n: "Classic Garlic Bread", p: 199, v: true, d: "Crispy garlic bread" },
      { n: "Cheesy Garlic Bread", p: 249, v: true, d: "Garlic bread with cheese" },
    ],
  },
  {
    id: "wraps", label: "Wraps & Sandwiches", emoji: "🌯",
    items: [
      { n: "Hummus & Garden Wrap", p: 199, v: true, d: "Fresh hummus with garden veggies" },
      { n: "Mexican Veg Wrap", p: 199, v: true, d: "Spicy Mexican style veg wrap" },
      { n: "Paneer Tikka Wrap", p: 229, v: true, d: "Grilled paneer tikka wrap" },
      { n: "Plain Cold Sandwich", p: 99, v: true, d: "Classic cold sandwich" },
      { n: "Club Veg Sandwich", p: 129, v: true, d: "Loaded club veg sandwich" },
      { n: "Club Cheesy Corn Sandwich", p: 149, v: true, d: "Cheesy corn club sandwich" },
      { n: "Club Paneer Tikka Sandwich", p: 189, v: true, d: "Paneer tikka club sandwich" },
      { n: "Peri Cheesy Paneer Sandwich", p: 229, v: true, d: "Peri peri cheesy paneer tikka" },
    ],
  },
  {
    id: "maggi", label: "Maggi Zone", emoji: "🍲",
    items: [
      { n: "Veg Tadka Maggi", p: 119, v: true, d: "Classic maggi with tadka" },
      { n: "Peri Maggi", p: 139, v: true, d: "Maggi with peri peri twist" },
      { n: "Cheese Masala Maggi", p: 159, v: true, d: "Maggi with cheese and masala" },
      { n: "Cheese Butter Maggi", p: 169, v: true, d: "Rich cheese butter maggi" },
    ],
  },
  {
    id: "rolls-dimsums", label: "Rolls & Dim Sums", emoji: "🥟",
    items: [
      { n: "Veg Spring Roll", p: 149, v: true, d: "Crispy veg spring rolls" },
      { n: "Veg Kurkure Spring Roll", p: 199, v: true, d: "Crunchy kurkure veg roll" },
      { n: "Paneer Spring Roll", p: 179, v: true, d: "Crispy paneer spring roll" },
      { n: "Paneer Kurkure Spring Roll", p: 219, v: true, d: "Crunchy paneer kurkure roll" },
      { n: "Dim Sums - Steamed", p: 129, v: true, d: "Classic steamed dim sums" },
      { n: "Dim Sums - Fried", p: 149, v: true, d: "Crispy fried dim sums" },
      { n: "Dim Sums - Kurkure", p: 169, v: true, d: "Crunchy kurkure dim sums" },
      { n: "Dim Sums - Pan Chilli", p: 189, v: true, d: "Pan fried chilli dim sums" },
    ],
  },
];

const ALL_ITEMS = SECTIONS.flatMap(s => s.items.map(i => ({ ...i, section: s.label })));

export default function App() {
  const [cart, setCart] = useState({});
  const [vegOnly, setVegOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("menu"); // menu | cart | order | done
  const [form, setForm] = useState({ name: "", phone: "", table: "", type: "dine", note: "" });
  const [errors, setErrors] = useState({});
  const [orderId] = useState(() => Math.floor(Math.random() * 9000 + 1000));
  const topRef = useRef();

  const getKey = (sectionLabel, name) => `${sectionLabel}__${name}`;

  const qty = (s, n) => cart[getKey(s, n)] || 0;
  const add = (s, n, p) => setCart(c => ({ ...c, [getKey(s, n)]: (c[getKey(s, n)] || 0) + 1 }));
  const rem = (s, n) => setCart(c => ({ ...c, [getKey(s, n)]: Math.max(0, (c[getKey(s, n)] || 0) - 1) }));

  const cartEntries = Object.entries(cart).filter(([, q]) => q > 0).map(([k, q]) => {
    const [sec, name] = k.split("__");
    const item = ALL_ITEMS.find(i => i.section === sec && i.n === name);
    return item ? { ...item, q, key: k } : null;
  }).filter(Boolean);

  const totalItems = cartEntries.reduce((a, i) => a + i.q, 0);
  const subtotal = cartEntries.reduce((a, i) => a + i.p * i.q, 0);
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + gst;

  const sections = search
    ? [{ id: "search", label: "Search Results", emoji: "🔍", items: ALL_ITEMS.filter(i => i.n.toLowerCase().includes(search.toLowerCase()) && (!vegOnly || i.v)).map(i => ({ ...i })) }]
    : SECTIONS.map(s => ({ ...s, items: s.items.filter(i => !vegOnly || i.v) })).filter(s => s.items.length > 0);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Naam daalo";
    if (form.phone.length < 10) e.phone = "Sahi number daalo";
    if (form.type === "dine" && !form.table) e.table = "Table choose karo";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const placeOrder = () => { if (validate()) setPage("done"); };

  const scrollTop = () => topRef.current?.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div style={{ background: T.bg, minHeight: "100vh", color: T.white, fontFamily: "'Inter',system-ui,sans-serif", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column", height: "100dvh" }}>

      {/* ── STICKY HEADER ── */}
      <header style={{ background: "#0c0c0c", borderBottom: `2px solid ${T.red}`, padding: "10px 14px", flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: T.red, fontWeight: 900, fontSize: 17, letterSpacing: 0.5, fontFamily: "Georgia,serif" }}>THE THIRD LEVEL</div>
            <div style={{ color: T.gold, fontSize: 9, letterSpacing: 3, marginTop: 1 }}>CAFÉ • KASHMIRI GATE METRO</div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {page !== "menu" && (
              <button onClick={() => { setPage("menu"); scrollTop(); }} style={{ background: T.card2, border: `1px solid ${T.border}`, color: T.white, padding: "6px 12px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>← Menu</button>
            )}
            {totalItems > 0 && page === "menu" && (
              <button onClick={() => { setPage("cart"); scrollTop(); }} style={{ background: T.red, border: "none", color: T.white, padding: "8px 14px", borderRadius: 20, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
                🛒 {totalItems} · ₹{subtotal}
              </button>
            )}
          </div>
        </div>

        {page === "menu" && (
          <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search items..."
              style={{ flex: 1, background: T.card, border: `1px solid ${T.border}`, color: T.white, padding: "9px 12px", borderRadius: 10, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
            <button onClick={() => setVegOnly(v => !v)} style={{
              padding: "8px 12px", borderRadius: 10, border: `1px solid ${vegOnly ? T.green : T.border}`,
              background: vegOnly ? "#0a1f0f" : T.card, color: vegOnly ? T.green : T.muted,
              fontSize: 12, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap"
            }}>🟢 Veg</button>
          </div>
        )}
      </header>

      {/* ── SCROLLABLE BODY ── */}
      <main ref={topRef} style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch" }}>

        {/* ── MENU PAGE ── */}
        {page === "menu" && (
          <div>
            {/* Offer strip */}
            <div style={{ background: `linear-gradient(90deg,#1a0000,#0d0000)`, borderBottom: `1px solid ${T.red}33`, padding: "8px 14px", display: "flex", justifyContent: "space-between", fontSize: 12 }}>
              <span style={{ color: T.red, fontWeight: 700 }}>🔥 30% OFF Selected Items</span>
              <span style={{ color: T.gold }}>🎓 Students: 10% OFF</span>
            </div>

            {sections.map(sec => (
              <div key={sec.id}>
                {/* Section header */}
                <div style={{ padding: "14px 14px 8px", display: "flex", alignItems: "center", gap: 8, position: "sticky", top: 0, background: T.bg, zIndex: 5 }}>
                  <span style={{ fontSize: 18 }}>{sec.emoji}</span>
                  <span style={{ fontWeight: 800, fontSize: 15, color: T.gold }}>{sec.label}</span>
                  <span style={{ color: T.muted, fontSize: 11 }}>({sec.items.length})</span>
                </div>

                {sec.items.map((item, idx) => {
                  const q = qty(sec.label, item.n);
                  return (
                    <div key={idx} style={{ margin: "0 10px 6px", background: T.card, borderRadius: 12, padding: "12px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, border: `1px solid ${q > 0 ? T.red + "55" : T.border}`, transition: "border-color 0.2s" }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                          {/* Veg/nonveg dot */}
                          <span style={{ width: 12, height: 12, borderRadius: 2, border: `1.5px solid ${item.v ? T.green : T.red}`, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <span style={{ width: 6, height: 6, borderRadius: "50%", background: item.v ? T.green : T.red, display: "block" }} />
                          </span>
                          <span style={{ fontWeight: 700, fontSize: 13, lineHeight: 1.3 }}>{item.n}</span>
                          {item.hot && <span style={{ background: T.red, color: T.white, fontSize: 9, padding: "1px 6px", borderRadius: 10, fontWeight: 700 }}>🔥 Popular</span>}
                        </div>
                        <div style={{ color: T.muted, fontSize: 11, marginTop: 3, lineHeight: 1.4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.d}</div>
                        <div style={{ color: T.gold, fontWeight: 800, fontSize: 14, marginTop: 5 }}>₹{item.p}</div>
                      </div>
                      {/* Cart control */}
                      <div style={{ flexShrink: 0 }}>
                        {q === 0 ? (
                          <button onClick={() => add(sec.label, item.n, item.p)}
                            style={{ background: T.red, border: "none", color: T.white, width: 34, height: 34, borderRadius: 10, fontSize: 20, cursor: "pointer", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                        ) : (
                          <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#1a0000", borderRadius: 10, padding: "3px 6px", border: `1px solid ${T.red}` }}>
                            <button onClick={() => rem(sec.label, item.n)} style={{ background: "none", border: "none", color: T.red, fontSize: 18, cursor: "pointer", fontWeight: 800, lineHeight: 1, padding: "0 2px" }}>−</button>
                            <span style={{ fontWeight: 800, minWidth: 20, textAlign: "center", fontSize: 14 }}>{q}</span>
                            <button onClick={() => add(sec.label, item.n, item.p)} style={{ background: "none", border: "none", color: T.red, fontSize: 18, cursor: "pointer", fontWeight: 800, lineHeight: 1, padding: "0 2px" }}>+</button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}

            {/* Footer */}
            <Footer />
          </div>
        )}

        {/* ── CART PAGE ── */}
        {page === "cart" && (
          <div style={{ padding: 14 }}>
            <h2 style={{ margin: "0 0 14px", fontSize: 20, fontWeight: 800 }}>Your Cart</h2>

            {cartEntries.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 0", color: T.muted }}>
                <div style={{ fontSize: 44 }}>🛒</div>
                <div style={{ marginTop: 10, fontSize: 15 }}>Cart khaali hai!</div>
                <button onClick={() => setPage("menu")} style={{ marginTop: 14, background: T.red, border: "none", color: T.white, padding: "10px 24px", borderRadius: 10, cursor: "pointer", fontWeight: 700 }}>Menu dekho</button>
              </div>
            ) : (
              <>
                {cartEntries.map(item => (
                  <div key={item.key} style={{ background: T.card, borderRadius: 12, padding: "11px 13px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{item.n}</div>
                      <div style={{ color: T.gold, fontSize: 13, marginTop: 2 }}>₹{item.p} × {item.q} = <b>₹{item.p * item.q}</b></div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <button onClick={() => rem(item.section, item.n)} style={{ background: "#1a0000", border: `1px solid ${T.red}`, color: T.red, width: 30, height: 30, borderRadius: 8, cursor: "pointer", fontWeight: 800, fontSize: 16 }}>−</button>
                      <span style={{ fontWeight: 800, minWidth: 20, textAlign: "center" }}>{item.q}</span>
                      <button onClick={() => add(item.section, item.n, item.p)} style={{ background: "#1a0000", border: `1px solid ${T.red}`, color: T.red, width: 30, height: 30, borderRadius: 8, cursor: "pointer", fontWeight: 800, fontSize: 16 }}>+</button>
                    </div>
                  </div>
                ))}

                {/* Bill */}
                <div style={{ background: T.card2, borderRadius: 14, padding: 14, marginTop: 10, border: `1px solid ${T.gold}33` }}>
                  <div style={{ color: T.gold, fontWeight: 700, fontSize: 11, letterSpacing: 1, marginBottom: 10 }}>BILL SUMMARY</div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: T.muted, fontSize: 13, marginBottom: 4 }}><span>Subtotal ({totalItems} items)</span><span>₹{subtotal}</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between", color: T.muted, fontSize: 13, marginBottom: 8 }}><span>GST (5%)</span><span>₹{gst}</span></div>
                  <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 16 }}>
                    <span>Total</span><span style={{ color: T.gold }}>₹{grandTotal}</span>
                  </div>
                </div>

                {/* Offers */}
                <div style={{ background: "#0d0d00", border: `1px solid ${T.gold}33`, borderRadius: 10, padding: "10px 13px", marginTop: 10 }}>
                  <div style={{ color: T.gold, fontSize: 12 }}>🎓 Student ID dikhao — 10% aur off milega!</div>
                </div>

                <button onClick={() => setPage("order")} style={{ width: "100%", marginTop: 14, background: T.red, border: "none", color: T.white, padding: "15px", borderRadius: 12, fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
                  Aage → Details Bharo
                </button>
              </>
            )}
          </div>
        )}

        {/* ── ORDER FORM PAGE ── */}
        {page === "order" && (
          <div style={{ padding: 14 }}>
            <h2 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800 }}>Order Details</h2>
            <p style={{ color: T.muted, fontSize: 13, margin: "0 0 18px" }}>Bas 2 minute — order place ho jayega!</p>

            {/* Order type */}
            <label style={{ color: T.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>ORDER TYPE</label>
            <div style={{ display: "flex", gap: 8, marginTop: 6, marginBottom: 14 }}>
              {[["dine", "🍽️ Dine In"], ["takeaway", "📦 Takeaway"]].map(([v, l]) => (
                <button key={v} onClick={() => setForm(f => ({ ...f, type: v, table: "" }))} style={{
                  flex: 1, padding: "11px", borderRadius: 10, border: `2px solid ${form.type === v ? T.red : T.border}`,
                  background: form.type === v ? "#1a0000" : T.card, color: form.type === v ? T.red : T.muted,
                  fontWeight: 700, fontSize: 13, cursor: "pointer"
                }}>{l}</button>
              ))}
            </div>

            {/* Table — only dine in */}
            {form.type === "dine" && (
              <div style={{ marginBottom: 14 }}>
                <label style={{ color: T.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>TABLE NUMBER *</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginTop: 6 }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(t => (
                    <button key={t} onClick={() => { setForm(f => ({ ...f, table: t })); setErrors(e => ({ ...e, table: null })); }} style={{
                      padding: "12px", borderRadius: 10, border: `2px solid ${form.table === t ? T.red : T.border}`,
                      background: form.table === t ? "#1a0000" : T.card, color: form.table === t ? T.red : T.white,
                      fontWeight: 800, fontSize: 14, cursor: "pointer"
                    }}>T{t}</button>
                  ))}
                </div>
                {errors.table && <div style={{ color: T.red, fontSize: 11, marginTop: 4 }}>⚠ {errors.table}</div>}
              </div>
            )}

            {/* Name */}
            <div style={{ marginBottom: 12 }}>
              <label style={{ color: T.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>AAPKA NAAM *</label>
              <input value={form.name} onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: null })); }}
                placeholder="Jaise: Rahul Kumar"
                style={{ width: "100%", marginTop: 6, background: T.card, border: `1px solid ${errors.name ? T.red : T.border}`, color: T.white, padding: "12px", borderRadius: 10, fontSize: 14, boxSizing: "border-box", outline: "none" }} />
              {errors.name && <div style={{ color: T.red, fontSize: 11, marginTop: 4 }}>⚠ {errors.name}</div>}
            </div>

            {/* Phone */}
            <div style={{ marginBottom: 12 }}>
              <label style={{ color: T.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>PHONE NUMBER *</label>
              <input value={form.phone} onChange={e => { setForm(f => ({ ...f, phone: e.target.value.replace(/\D/g, "") })); setErrors(er => ({ ...er, phone: null })); }}
                placeholder="9876543210" maxLength={10} type="tel"
                style={{ width: "100%", marginTop: 6, background: T.card, border: `1px solid ${errors.phone ? T.red : T.border}`, color: T.white, padding: "12px", borderRadius: 10, fontSize: 14, boxSizing: "border-box", outline: "none" }} />
              {errors.phone && <div style={{ color: T.red, fontSize: 11, marginTop: 4 }}>⚠ {errors.phone}</div>}
            </div>

            {/* Special note */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ color: T.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>SPECIAL REQUEST (optional)</label>
              <textarea value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                placeholder="Koi special request? Jaise: less spicy, extra cheese..."
                rows={2}
                style={{ width: "100%", marginTop: 6, background: T.card, border: `1px solid ${T.border}`, color: T.white, padding: "12px", borderRadius: 10, fontSize: 13, boxSizing: "border-box", outline: "none", resize: "none", fontFamily: "inherit" }} />
            </div>

            {/* Payment info */}
            <div style={{ background: T.card2, borderRadius: 10, padding: "10px 13px", marginBottom: 16 }}>
              <div style={{ color: T.gold, fontSize: 11, fontWeight: 700, marginBottom: 6 }}>PAYMENT METHODS</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["💳 UPI", "📱 PhonePe", "🟡 Paytm", "💴 GPay", "💵 Cash"].map(p => (
                  <span key={p} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 8, padding: "5px 10px", fontSize: 12, color: T.muted }}>{p}</span>
                ))}
              </div>
              <div style={{ color: T.muted, fontSize: 11, marginTop: 6 }}>Counter pe ya online — dono option</div>
            </div>

            {/* Order summary mini */}
            <div style={{ background: "#0d0a00", border: `1px solid ${T.gold}44`, borderRadius: 12, padding: "12px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ color: T.muted, fontSize: 12 }}>{totalItems} items · {form.type === "dine" ? `Table T${form.table || "?"}` : "Takeaway"}</div>
                {form.note && <div style={{ color: T.muted, fontSize: 11, marginTop: 2 }}>📝 {form.note.slice(0, 30)}{form.note.length > 30 ? "..." : ""}</div>}
              </div>
              <div style={{ fontWeight: 800, fontSize: 18, color: T.gold }}>₹{grandTotal}</div>
            </div>

            <button onClick={placeOrder} style={{ width: "100%", background: T.red, border: "none", color: T.white, padding: "16px", borderRadius: 12, fontWeight: 800, fontSize: 16, cursor: "pointer", boxShadow: "0 4px 20px rgba(232,25,10,0.4)" }}>
              ✅ Order Place Karo — ₹{grandTotal}
            </button>
          </div>
        )}

        {/* ── ORDER DONE PAGE ── */}
        {page === "done" && (
          <div style={{ padding: 20, textAlign: "center" }}>
            <div style={{ fontSize: 64, marginTop: 20 }}>🎉</div>
            <h2 style={{ color: T.green, fontSize: 24, fontWeight: 900, margin: "12px 0 6px" }}>Order Confirmed!</h2>
            <div style={{ color: T.muted, fontSize: 14, marginBottom: 24 }}>Order #{orderId} · {form.name} · {form.type === "dine" ? `Table T${form.table}` : "Takeaway"}</div>

            {/* Tracking */}
            <div style={{ background: T.card, borderRadius: 16, padding: 18, textAlign: "left", marginBottom: 16 }}>
              <div style={{ color: T.gold, fontWeight: 700, fontSize: 11, letterSpacing: 1, marginBottom: 14 }}>LIVE ORDER STATUS</div>
              {[
                { l: "Order Mil Gaya", s: "Kitchen ko bheja ja raha hai", done: true },
                { l: "Kitchen Mein Hai", s: "Cook ne order dekha", done: true },
                { l: "Ban Raha Hai", s: "Thoda wait karein...", done: false },
                { l: "Ready!", s: "Aapka order tayar hoga", done: false },
              ].map((step, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: i < 3 ? 14 : 0 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: step.done ? T.green : T.card2, border: `2px solid ${step.done ? T.green : T.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>
                      {step.done ? "✓" : "○"}
                    </div>
                    {i < 3 && <div style={{ width: 2, height: 14, background: step.done ? T.green : T.border, marginTop: 2 }} />}
                  </div>
                  <div style={{ paddingTop: 4 }}>
                    <div style={{ fontWeight: 700, color: step.done ? T.white : T.muted, fontSize: 14 }}>{step.l}</div>
                    <div style={{ color: T.muted, fontSize: 12 }}>{step.s}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div style={{ background: T.card, borderRadius: 14, padding: 14, textAlign: "left", marginBottom: 16 }}>
              <div style={{ color: T.gold, fontWeight: 700, fontSize: 11, letterSpacing: 1, marginBottom: 10 }}>AAPKA ORDER</div>
              {cartEntries.map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", color: T.muted, fontSize: 13, marginBottom: 5 }}>
                  <span>{item.n} × {item.q}</span><span>₹{item.p * item.q}</span>
                </div>
              ))}
              <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 10, marginTop: 6, display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 15 }}>
                <span>Total Paid</span><span style={{ color: T.gold }}>₹{grandTotal}</span>
              </div>
            </div>

            <button onClick={() => { setPage("menu"); setCart({}); setForm({ name: "", phone: "", table: "", type: "dine", note: "" }); }} style={{ width: "100%", background: T.card2, border: `1px solid ${T.border}`, color: T.white, padding: "14px", borderRadius: 12, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
              🛒 Phir Se Order Karo
            </button>
          </div>
        )}
      </main>

      {/* Floating cart CTA */}
      {totalItems > 0 && page === "menu" && (
        <div style={{ padding: "10px 14px", background: T.bg, borderTop: `1px solid ${T.border}`, flexShrink: 0 }}>
          <button onClick={() => setPage("cart")} style={{ width: "100%", background: T.red, border: "none", color: T.white, padding: "14px 18px", borderRadius: 12, fontWeight: 800, fontSize: 15, cursor: "pointer", display: "flex", justifyContent: "space-between" }}>
            <span>🛒 {totalItems} items</span>
            <span>₹{subtotal} →</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ── FOOTER COMPONENT ───────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#0c0c0c", borderTop: `2px solid #1a1a1a`, marginTop: 20, padding: "24px 16px 16px" }}>
      {/* Logo */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ color: "#E8190A", fontWeight: 900, fontSize: 22, fontFamily: "Georgia,serif", letterSpacing: 1 }}>THE THIRD LEVEL</div>
        <div style={{ color: "#D4951A", fontSize: 10, letterSpacing: 4, marginTop: 2 }}>C A F É</div>
        <div style={{ color: "#444", fontSize: 12, marginTop: 6 }}>Flavors To Satisfy Every Craving</div>
      </div>

      {/* Social links */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: "#D4951A", fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 10, textAlign: "center" }}>FOLLOW US</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          {[
            { icon: "📸", label: "Instagram", handle: "@thethirdlevel_", url: "https://instagram.com/thethirdlevel_", color: "#E1306C" },
            { icon: "📘", label: "Facebook", handle: "Third Level Café", url: "https://facebook.com", color: "#1877F2" },
            { icon: "▶", label: "YouTube", handle: "@ThirdLevelCafe", url: "https://youtube.com", color: "#FF0000" },
            { icon: "💬", label: "WhatsApp", handle: "8527012247", url: "https://wa.me/918527012247", color: "#25D366" },
          ].map(s => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 8, background: "#181818", border: `1px solid #2a2a2a`, borderRadius: 10, padding: "9px 13px", textDecoration: "none", color: T.white, fontSize: 12, transition: "border-color 0.2s" }}
              onMouseOver={e => e.currentTarget.style.borderColor = s.color}
              onMouseOut={e => e.currentTarget.style.borderColor = "#2a2a2a"}
            >
              <span style={{ fontSize: 16 }}>{s.icon}</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 11, color: s.color }}>{s.label}</div>
                <div style={{ color: "#666", fontSize: 10 }}>{s.handle}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Contact & Location */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        <div style={{ background: "#141414", borderRadius: 12, padding: "12px" }}>
          <div style={{ color: "#D4951A", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>📞 CALL US</div>
          <a href="tel:8527012247" style={{ color: "#ccc", fontSize: 13, fontWeight: 700, textDecoration: "none", display: "block" }}>8527012247</a>
          <a href="tel:7701818750" style={{ color: "#ccc", fontSize: 13, fontWeight: 700, textDecoration: "none", display: "block", marginTop: 2 }}>7701818750</a>
        </div>
        <div style={{ background: "#141414", borderRadius: 12, padding: "12px" }}>
          <div style={{ color: "#D4951A", fontSize: 11, fontWeight: 700, marginBottom: 6 }}>🕐 TIMINGS</div>
          <div style={{ color: "#ccc", fontSize: 12 }}>Mon – Sun</div>
          <div style={{ color: "#ccc", fontSize: 12, fontWeight: 700 }}>8:00 AM – 10:00 PM</div>
        </div>
      </div>

      {/* Location */}
      <a href="https://maps.google.com/?q=Kashmiri+Gate+Metro+Station+Delhi" target="_blank" rel="noreferrer"
        style={{ display: "flex", gap: 10, background: "#141414", border: "1px solid #2a2a2a", borderRadius: 12, padding: "12px 14px", textDecoration: "none", color: T.white, marginBottom: 16 }}>
        <span style={{ fontSize: 24 }}>📍</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13, color: "#E8190A" }}>Find Us</div>
          <div style={{ color: "#888", fontSize: 12, marginTop: 2 }}>Concourse Level, Inside Kashmiri Gate Metro Station, Near State Bus Terminal, Delhi</div>
          <div style={{ color: "#D4951A", fontSize: 11, marginTop: 4 }}>Tap to open in Maps →</div>
        </div>
      </a>

      {/* Highlights */}
      <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 16 }}>
        {["50+ Combos", "🟢 Veg Friendly", "🎓 Student Discount", "30% OFF Selected"].map(tag => (
          <span key={tag} style={{ background: "#181818", border: "1px solid #2a2a2a", borderRadius: 20, padding: "5px 12px", fontSize: 11, color: "#888" }}>{tag}</span>
        ))}
      </div>

      {/* Bottom */}
      <div style={{ borderTop: "1px solid #1a1a1a", paddingTop: 12, textAlign: "center" }}>
        <div style={{ color: "#333", fontSize: 11 }}>© 2025 The Third Level Café • All rights reserved</div>
        <div style={{ color: "#222", fontSize: 10, marginTop: 4 }}>Made with ❤️ for our Metro family</div>
      </div>
    </footer>
  );
}
