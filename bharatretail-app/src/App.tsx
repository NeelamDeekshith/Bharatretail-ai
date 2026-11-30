import { useState } from "react";
import Analytics from "./Analytics";
import GenAI from "./GenAI";
import Settings from "./Settings";
import Login from "./Login";

type Product = { id: number, name: string, price: number, mrp: number, img: string, stock: number };

const initialProducts: Product[] = [
  { id: 1, name: "Basmati Rice 5kg", price: 499, mrp: 649, img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80", stock: 45 },
  { id: 2, name: "Fresh Vegetables 1kg", price: 99, mrp: 140, img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80", stock: 120 },
  { id: 3, name: "Amul Milk 1L", price: 58, mrp: 68, img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80", stock: 80 },
  { id: 4, name: "Fruits Basket", price: 249, mrp: 399, img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80", stock: 32 },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("Dashboard");
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState<{p: Product, qty: number}[]>([]);
  const [showScanner, setShowScanner] = useState(false);
  const [billDone, setBillDone] = useState(false);
  const [receipt, setReceipt] = useState<any>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newMrp, setNewMrp] = useState("");
  const [custName, setCustName] = useState("Ramesh");

  // USER NAME - HEADER LO CLEAR GA KANIPISTUNDI
  const [userName] = useState("Deekshith Neelam");
  const [userRole] = useState("Store Owner • admin");

  // CUSTOMER REVIEWS - STATE
  const [reviews, setReviews] = useState([
    { name: "Ramesh", product: "Rice 5kg", stars: 5, text: "Rice quality super undi! Price kuda takkuva. Daily ikkade konthunna.", color: "#fffbeb", reply: "" },
    { name: "Priya", product: "Store Service", stars: 5, text: "Bill scanner tho 1 min lo aipoyindi! Staff chala manchiga matladaru.", color: "#ecfdf5", reply: "" },
    { name: "Suresh", product: "Vegetables", stars: 4, text: "Vegetables fresh ga unnai. Inka konchem discount iste super!", color: "#eff6ff", reply: "Owner Reply: Next time 10% OFF istam!" },
  ]);
  const [revName, setRevName] = useState("");
  const [revProduct, setRevProduct] = useState("Rice 5kg");
  const [revStars, setRevStars] = useState(5);
  const [revText, setRevText] = useState("");

  const topSellers = [
    { rank: 1, name: "Ramesh", total: 15680, items: 42, gift: "🎁 FREE Rice 5kg + ₹500 Coupon", coupon: "BR-TOP1-500", color: "#fef3c7" },
    { rank: 2, name: "Suresh", total: 12450, items: 35, gift: "🎁 FREE Oil 1L + ₹300 Coupon", coupon: "BR-TOP2-300", color: "#e0e7ff" },
    { rank: 3, name: "Priya", total: 9870, items: 28, gift: "🎁 FREE Dal 1kg + ₹200 Coupon", coupon: "BR-TOP3-200", color: "#fce7f3" },
  ];

  if (!isLoggedIn) return <Login onLogin={() => setIsLoggedIn(true)} />;

  const addToCart = (p: Product) => {
    const ex = cart.find(c => c.p.id === p.id);
    if (ex) setCart(cart.map(c => c.p.id === p.id ? { ...c, qty: c.qty + 1 } : c));
    else setCart([...cart, { p, qty: 1 }]);
  };

  const totalMRP = cart.reduce((s, c) => s + c.p.mrp * c.qty, 0);
  const totalPrice = cart.reduce((s, c) => s + c.p.price * c.qty, 0);
  const totalSave = totalMRP - totalPrice;

  const addProduct = () => {
    if (!newName || !newPrice) return alert("Name & Price pettu ra!");
    setProducts([...products, { id: Date.now(), name: newName, price: Number(newPrice), mrp: Number(newMrp) || Number(newPrice) + 50, img: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400&q=80", stock: 100 }]);
    setNewName(""); setNewPrice(""); setNewMrp(""); alert("Product Added! ✅");
  };

  const doPayment = () => {
    const txnId = "TXN" + Math.floor(Math.random() * 900000 + 100000);
    const billNo = "BR-" + Math.floor(Math.random() * 9000 + 1000);
    const newReceipt = { billNo, txnId, date: new Date().toLocaleString(), customer: custName || "Guest", items: [...cart], totalMRP, totalSave, totalPrice, payment: "UPI Scanner" };
    setReceipt(newReceipt);
    setBillDone(true);
  };

  const addReview = () => {
    if (!revName || !revText) return alert("Name & Feedback rayi ra!");
    setReviews([{ name: revName, product: revProduct, stars: revStars, text: revText, color: "#fff7ed", reply: "" }, ...reviews]);
    setRevName(""); setRevText(""); alert("Review Added! ⭐ Thank You!");
  };

  const menu = ["Dashboard", "Analytics", "GenAI", "Settings"];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial", background: "#fff7ed" }}>
      <div style={{ width: "230px", background: "linear-gradient(180deg,#1e1b4b,#7c3aed)", color: "white", padding: "22px 14px", flexShrink: 0 }}>
        <h1 style={{ margin: 0, fontSize: "22px" }}>🛒 BharatRetail</h1>
        <p style={{ color: "#ddd6fe", fontSize: "12px" }}>AI Powered Store</p>
        {/* SIDEBAR LO KUDA USER NAME */}
        <div style={{ background: "rgba(255,255,255,0.15)", padding: "12px", borderRadius: "12px", marginTop: "16px", display: "flex", gap: "10px", alignItems: "center" }}>
          <span style={{ background: "#f97316", width: "38px", height: "38px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900", fontSize: "18px", flexShrink: 0 }}>D</span>
          <div><div style={{ fontWeight: "900", fontSize: "14px", color: "white" }}>{userName}</div><div style={{ fontSize: "11px", color: "#ddd6fe" }}>{userRole}</div></div>
        </div>
        {menu.map(m => (
          <div key={m} onClick={() => setPage(m)} style={{ padding: "12px", borderRadius: "12px", cursor: "pointer", marginTop: "8px", background: page === m ? "#f97316" : "rgba(255,255,255,0.12)", fontWeight: "bold" }}>
            {m === "Dashboard" ? "📊 Dashboard" : m === "Analytics" ? "📈 Analytics" : m === "GenAI" ? "🤖 GenAI" : "⚙️ Settings"}
          </div>
        ))}
        <div style={{ background: "white", color: "black", borderRadius: "14px", padding: "14px", marginTop: "20px" }}>
          <b>🛒 Cart: {cart.reduce((s,c)=>s+c.qty,0)} Items</b>
          <p style={{ margin: "6px 0 0", fontSize: "13px", color: "#16a34a", fontWeight: "bold" }}>Total: ₹{totalPrice} | Save ₹{totalSave}</p>
        </div>
        <button onClick={() => setIsLoggedIn(false)} style={{ marginTop: "16px", width: "100%", padding: "10px", background: "#ef4444", color: "white", border: "none", borderRadius: "10px", cursor: "pointer" }}>Logout</button>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* HEADER - USER NAME CLEAR GA */}
        <div style={{ background: "white", padding: "12px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}>
          <h2 style={{ margin: 0 }}>{page}</h2>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <button onClick={() => setShowScanner(true)} style={{ background: "#22c55e", color: "white", border: "none", padding: "10px 16px", borderRadius: "20px", fontWeight: "bold", cursor: "pointer" }}>📷 Scanner - Bill Pay</button>
            <span style={{ fontSize: "20px" }}>🔔</span>
            {/* USER NAME BADGE */}
            <div style={{ display: "flex", gap: "10px", alignItems: "center", background: "#f8fafc", padding: "6px 12px 6px 6px", borderRadius: "30px", border: "2px solid #111827" }}>
              <span style={{ background: "#111827", color: "white", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900" }}>D</span>
              <div><div style={{ fontWeight: "900", fontSize: "14px", color: "#000", lineHeight: "1" }}>{userName}</div><div style={{ fontSize: "11px", color: "#16a34a", fontWeight: "bold" }}>● Online - Owner</div></div>
            </div>
          </div>
        </div>

        <div style={{ padding: "20px", overflow: "auto" }}>
          {page !== "Dashboard" ? (page === "Analytics" ? <Analytics /> : page === "GenAI" ? <GenAI /> : <Settings />) : (
            <>
              <div style={{ background: "white", padding: "18px", borderRadius: "18px" }}>
                <h3 style={{ margin: "0 0 12px" }}>➕ Add Product - Direct</h3>
                <div style={{ display: "flex", gap: "10px" }}>
                  <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="Product Name" style={{ flex: 2, padding: "12px", borderRadius: "10px", border: "2px solid #fed7aa", color: "black" }} />
                  <input value={newPrice} onChange={e=>setNewPrice(e.target.value)} placeholder="Price ₹" type="number" style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "2px solid #bbf7d0", color: "black" }} />
                  <input value={newMrp} onChange={e=>setNewMrp(e.target.value)} placeholder="MRP ₹" type="number" style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "2px solid #fecaca", color: "black" }} />
                  <button onClick={addProduct} style={{ background: "#f97316", color: "white", border: "none", padding: "12px 20px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" }}>Add +</button>
                </div>
              </div>

              <h3 style={{ margin: "22px 0 12px" }}>🛍️ Products - Discount Details</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "14px" }}>
                {products.map(p => {
                  const disc = Math.round((1 - p.price / p.mrp) * 100);
                  return (
                    <div key={p.id} style={{ background: "white", borderRadius: "16px", overflow: "hidden" }}>
                      <div style={{ position: "relative" }}>
                        <img src={p.img} style={{ width: "100%", height: "130px", objectFit: "cover" }} alt={p.name} />
                        <span style={{ position: "absolute", top: "8px", left: "8px", background: "#ef4444", color: "white", padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>{disc}% OFF</span>
                      </div>
                      <div style={{ padding: "12px" }}>
                        <b style={{ fontSize: "14px" }}>{p.name}</b>
                        <p style={{ margin: "6px 0" }}><span style={{ color: "#16a34a", fontWeight: "bold", fontSize: "16px" }}>₹{p.price}</span> <s style={{ color: "#94a3b8" }}>₹{p.mrp}</s></p>
                        <button onClick={() => addToCart(p)} style={{ width: "100%", background: "#2563eb", color: "white", border: "none", padding: "10px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" }}>Add to Cart 🛒</button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "14px", marginTop: "20px" }}>
                <div style={{ background: "white", padding: "18px", borderRadius: "16px" }}>
                  <h3 style={{ margin: "0 0 12px" }}>🛒 Cart - Direct Order</h3>
                  {cart.length === 0 ? <p style={{ color: "#94a3b8" }}>Cart Empty!</p> : cart.map(c => (
                    <div key={c.p.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f1f5f9" }}>
                      <span><b>{c.p.name}</b> x {c.qty}</span>
                      <span>₹{c.p.price*c.qty} <b style={{ color: "#16a34a" }}>Save ₹{(c.p.mrp-c.p.price)*c.qty}</b></span>
                    </div>
                  ))}
                  <div style={{ marginTop: "14px", background: "#fff7ed", padding: "12px", borderRadius: "12px" }}>
                    <p style={{ margin: "4px 0" }}>Total MRP: <s>₹{totalMRP}</s></p>
                    <p style={{ margin: "4px 0", color: "#16a34a", fontWeight: "bold" }}>Discount: - ₹{totalSave}</p>
                    <h3 style={{ margin: "6px 0 0" }}>Payable: ₹{totalPrice}</h3>
                  </div>
                  <button onClick={() => setShowScanner(true)} style={{ width: "100%", marginTop: "12px", background: "#22c55e", color: "white", border: "none", padding: "13px", borderRadius: "12px", fontWeight: "bold", cursor: "pointer" }}>📷 Scanner tho Pay Cheyyi →</button>
                </div>

                <div style={{ background: "white", padding: "18px", borderRadius: "16px" }}>
                  <h3 style={{ margin: "0 0 4px" }}>🏆 Top 3 Customers - Month End</h3>
                  <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 12px" }}>Ee month lo ekkuva konna vallaki Free Gift + Coupon!</p>
                  {topSellers.map(s => (
                    <div key={s.rank} style={{ background: s.color, padding: "12px", borderRadius: "12px", marginBottom: "10px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}><b>{s.rank === 1 ? "🥇" : s.rank === 2 ? "🥈" : "🥉"} #{s.rank} {s.name}</b><b style={{ color: "#2563eb" }}>₹{s.total}</b></div>
                      <p style={{ margin: "6px 0", fontSize: "13px" }}>{s.gift}</p>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ background: "white", padding: "5px 10px", borderRadius: "8px", fontSize: "12px", fontWeight: "bold", border: "1px dashed #f97316" }}>Coupon: {s.coupon}</span>
                        <button onClick={() => alert(`${s.name} ki Coupon Sent! ${s.coupon} - ${s.gift}`)} style={{ background: "#111827", color: "white", border: "none", padding: "7px 12px", borderRadius: "8px", fontSize: "12px", cursor: "pointer", fontWeight: "bold" }}>Send Gift 🎁</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CUSTOMER REVIEW & FEEDBACK - DENILO ADD CHESINA PART */}
              <div style={{ background: "white", padding: "20px", borderRadius: "18px", marginTop: "20px" }}>
                <h3 style={{ margin: "0 0 6px" }}>⭐ Customer Reviews - Store & Products Feedback</h3>
                <p style={{ color: "#64748b", fontSize: "13px", margin: "0 0 14px" }}>Overall Rating: 4.8 ⭐ ({reviews.length + 1237} Reviews) • Customers em anukuntunnaro chudu!</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                  {reviews.map((r, i) => (
                    <div key={i} style={{ background: r.color, padding: "14px", borderRadius: "14px" }}>
                      <p style={{ margin: 0, fontSize: "16px" }}>{"⭐".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</p>
                      <b style={{ fontSize: "14px" }}>{r.name} - {r.product}</b>
                      <p style={{ fontSize: "13px", color: "#475569", margin: "6px 0" }}>"{r.text}"</p>
                      <span style={{ fontSize: "12px", color: "#16a34a", fontWeight: "bold" }}>✅ Verified Purchase</span>
                      {r.reply && <p style={{ fontSize: "12px", color: "#f59e0b", fontWeight: "bold", margin: "6px 0 0" }}>💬 {r.reply}</p>}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "16px", background: "#f8fafc", padding: "16px", borderRadius: "14px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <input value={revName} onChange={e=>setRevName(e.target.value)} placeholder="Nee Name - ex: Deekshith" style={{ flex: 1, padding: "12px", borderRadius: "10px", border: "1px solid #ddd", color: "black" }} />
                  <select value={revProduct} onChange={e=>setRevProduct(e.target.value)} style={{ padding: "12px", borderRadius: "10px", border: "1px solid #ddd" }}>
                    {products.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}<option>Store Service</option>
                  </select>
                  <select value={revStars} onChange={e=>setRevStars(Number(e.target.value))} style={{ padding: "12px", borderRadius: "10px", border: "1px solid #ddd" }}>
                    <option value={5}>⭐⭐⭐⭐⭐ 5 Stars</option><option value={4}>⭐⭐⭐⭐ 4 Stars</option><option value={3}>⭐⭐⭐ 3 Stars</option>
                  </select>
                  <input value={revText} onChange={e=>setRevText(e.target.value)} placeholder="Product / Store gurinchi feedback rayi..." style={{ flex: 2, padding: "12px", borderRadius: "10px", border: "1px solid #ddd", color: "black" }} />
                  <button onClick={addReview} style={{ background: "#f97316", color: "white", border: "none", padding: "12px 18px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" }}>Submit Review →</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {showScanner && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: "white", padding: "26px", borderRadius: "22px", width: "380px", textAlign: "center" }}>
            {!billDone ? (
              <>
                <div style={{ fontSize: "60px" }}>📷</div>
                <h2 style={{ margin: "8px 0" }}>Scan to Pay</h2>
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=170x170&data=BharatRetail-Pay" style={{ width: "170px", height: "170px", border: "4px solid #22c55e", borderRadius: "14px" }} alt="QR" />
                <h3>Pay: ₹{totalPrice || 499} | Save: ₹{totalSave}</h3>
                <button onClick={doPayment} style={{ width: "100%", background: "#22c55e", color: "white", border: "none", padding: "13px", borderRadius: "12px", fontWeight: "bold", cursor: "pointer" }}>✅ Payment Done</button>
                <button onClick={() => setShowScanner(false)} style={{ width: "100%", marginTop: "8px", background: "#f1f5f9", border: "none", padding: "10px", borderRadius: "10px", cursor: "pointer" }}>Close</button>
              </>
            ) : (
              <>
                <div style={{ fontSize: "50px" }}>✅</div>
                <h2 style={{ color: "#16a34a", margin: "6px 0" }}>Payment Success!</h2>
                <p style={{ background: "#f1f5f9", padding: "10px", borderRadius: "10px", fontSize: "13px" }}><b>Txn ID:</b> {receipt?.txnId}<br/><b>Bill No:</b> {receipt?.billNo}</p>
                <button onClick={() => { setShowReceipt(true); setShowScanner(false); }} style={{ width: "100%", background: "#2563eb", color: "white", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" }}>🧾 View Bill Receipt →</button>
              </>
            )}
          </div>
        </div>
      )}

      {showReceipt && receipt && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}>
          <div style={{ background: "white", padding: "24px", borderRadius: "18px", width: "360px", fontFamily: "monospace" }}>
            <div style={{ textAlign: "center", borderBottom: "2px dashed #ddd", paddingBottom: "12px" }}>
              <h2 style={{ margin: 0, fontFamily: "Arial" }}>🛒 BharatRetail</h2>
              <p style={{ margin: "4px 0", fontSize: "12px" }}>Chanda Nagar, Hyderabad<br/>Ph: 90000 00000</p>
            </div>
            <div style={{ fontSize: "13px", marginTop: "12px" }}>
              <p style={{ margin: "4px 0" }}><b>Bill No:</b> {receipt.billNo}</p>
              <p style={{ margin: "4px 0" }}><b>Txn ID:</b> {receipt.txnId}</p>
              <p style={{ margin: "4px 0" }}><b>Date:</b> {receipt.date}</p>
              <p style={{ margin: "4px 0" }}><b>Customer:</b> {receipt.customer}</p>
              <p style={{ margin: "4px 0" }}><b>Payment:</b> {receipt.payment} ✅ Paid</p>
            </div>
            <div style={{ borderTop: "2px dashed #ddd", borderBottom: "2px dashed #ddd", margin: "12px 0", padding: "10px 0", fontSize: "13px" }}>
              {receipt.items.map((c: any) => (
                <div key={c.p.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}><span>{c.p.name} x {c.qty}</span><span>₹{c.p.price * c.qty}</span></div>
              ))}
            </div>
            <div style={{ fontSize: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Total MRP</span><span><s>₹{receipt.totalMRP}</s></span></div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#16a34a" }}><span>You Saved</span><span>- ₹{receipt.totalSave}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "16px", marginTop: "8px" }}><span>TOTAL PAID</span><span>₹{receipt.totalPrice}</span></div>
            </div>
            <p style={{ textAlign: "center", fontSize: "12px", color: "#64748b", marginTop: "14px" }}>Thank You! Visit Again 🙏</p>
            <button onClick={() => window.print()} style={{ width: "100%", background: "#111827", color: "white", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", marginTop: "8px" }}>🖨️ Print Receipt</button>
            <button onClick={() => { setShowReceipt(false); setBillDone(false); setCart([]); setShowScanner(false); }} style={{ width: "100%", marginTop: "8px", background: "#22c55e", color: "white", border: "none", padding: "12px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer" }}>Done - New Bill ✅</button>
          </div>
        </div>
      )}
    </div>
  );
}