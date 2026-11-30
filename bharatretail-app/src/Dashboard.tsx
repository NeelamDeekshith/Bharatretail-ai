export default function Dashboard() {
  const products = [
    { name: "Basmati Rice 5kg", price: "₹549", stock: "45 Left", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80", color: "#fef3c7" },
    { name: "Fresh Vegetables", price: "₹120", stock: "120 Left", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80", color: "#dcfce7" },
    { name: "Amul Milk 1L", price: "₹58", stock: "80 Left", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80", color: "#dbeafe" },
    { name: "Fruits Basket", price: "₹299", stock: "32 Left", img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80", color: "#ffe4e6" },
  ];

  return (
    <div style={{ padding: "24px", fontFamily: "Arial", background: "#f8fafc", minHeight: "100vh" }}>
      
      {/* TOP BANNER WITH IMAGE */}
      <div style={{ position: "relative", height: "180px", borderRadius: "20px", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1200&q=80" style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="store" />
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(to right, rgba(0,0,0,0.75), rgba(0,0,0,0.1))", display: "flex", flexDirection: "column", justifyContent: "center", padding: "30px", color: "white" }}>
          <h1 style={{ fontSize: "30px", margin: 0 }}>Namaste, Deekshith! 🙏</h1>
          <p style={{ margin: "8px 0 0", opacity: 0.9 }}>Eeroju Nee Store Super Ga Nadustundi!</p>
          <p style={{ marginTop: "12px", background: "#22c55e", display: "inline-block", width: "fit-content", padding: "6px 14px", borderRadius: "20px", fontSize: "13px", fontWeight: "bold" }}>● Live Sales ON</p>
        </div>
      </div>

      {/* 4 CARDS */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px", marginTop: "20px" }}>
        <div style={{ background: "white", padding: "20px", borderRadius: "16px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "28px" }}>💰</div>
          <p style={{ color: "#64748b", fontSize: "13px", margin: "8px 0 0" }}>Today Sales</p>
          <h2 style={{ margin: "4px 0 0", fontSize: "24px" }}>₹48,250</h2>
          <p style={{ color: "#22c55e", fontSize: "12px", margin: "4px 0 0" }}>▲ 12% Perigindi</p>
        </div>
        <div style={{ background: "white", padding: "20px", borderRadius: "16px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "28px" }}>📦</div>
          <p style={{ color: "#64748b", fontSize: "13px", margin: "8px 0 0" }}>Total Products</p>
          <h2 style={{ margin: "4px 0 0", fontSize: "24px" }}>1,240</h2>
          <p style={{ color: "#2563eb", fontSize: "12px", margin: "4px 0 0" }}>32 Low Stock</p>
        </div>
        <div style={{ background: "white", padding: "20px", borderRadius: "16px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "28px" }}>👥</div>
          <p style={{ color: "#64748b", fontSize: "13px", margin: "8px 0 0" }}>Customers</p>
          <h2 style={{ margin: "4px 0 0", fontSize: "24px" }}>356</h2>
          <p style={{ color: "#22c55e", fontSize: "12px", margin: "4px 0 0" }}>▲ 28 New Today</p>
        </div>
        <div style={{ background: "white", padding: "20px", borderRadius: "16px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
          <div style={{ fontSize: "28px" }}>🤖</div>
          <p style={{ color: "#64748b", fontSize: "13px", margin: "8px 0 0" }}>AI Suggestion</p>
          <h2 style={{ margin: "4px 0 0", fontSize: "16px" }}>Rice Stock Penchu!</h2>
          <p style={{ color: "#f59e0b", fontSize: "12px", margin: "4px 0 0" }}>Demand Ekkuva Undi</p>
        </div>
      </div>

      {/* PRODUCTS WITH IMAGES */}
      <h3 style={{ marginTop: "28px", fontSize: "20px" }}>🔥 Top Selling Products</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "16px", marginTop: "14px" }}>
        {products.map((p) => (
          <div key={p.name} style={{ background: "white", borderRadius: "16px", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
            <img src={p.img} alt={p.name} style={{ width: "100%", height: "140px", objectFit: "cover" }} />
            <div style={{ padding: "14px" }}>
              <p style={{ fontWeight: "bold", fontSize: "14px", margin: 0 }}>{p.name}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                <span style={{ fontWeight: "bold", color: "#2563eb" }}>{p.price}</span>
                <span style={{ background: p.color, padding: "4px 10px", borderRadius: "20px", fontSize: "12px" }}>{p.stock}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}