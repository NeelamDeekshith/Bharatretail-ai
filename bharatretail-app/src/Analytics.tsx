export default function Analytics() {
  return (
    <div style={{ fontFamily: "Arial" }}>
      <div style={{ background: "linear-gradient(135deg,#2563eb,#7c3aed)", color: "white", padding: "24px", borderRadius: "18px" }}>
        <h2 style={{ margin: 0 }}>📈 Sales Analytics - Colourful!</h2>
        <p>Ee Varama Sales: ₹4,93,000 • Growth +18%</p>
        <div style={{ display: "flex", gap: "14px", marginTop: "16px" }}>
          {["Mon ₹42k","Tue ₹58k","Wed ₹51k","Thu ₹72k","Fri ₹89k","Sat ₹112k","Sun ₹98k"].map((d,i)=>(
            <div key={i} style={{ flex: 1, background: i===5?"#22c55e":"rgba(255,255,255,0.2)", padding: "14px 6px", borderRadius: "12px", textAlign: "center", fontWeight: "bold", fontSize: "12px" }}>{d}</div>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px", marginTop: "14px" }}>
        <div style={{ background: "#dcfce7", padding: "18px", borderRadius: "14px" }}><b>Best Seller</b><h3>Rice 5kg 🔥</h3></div>
        <div style={{ background: "#fef9c3", padding: "18px", borderRadius: "14px" }}><b>Low Stock Alert</b><h3>Oil - 5 Left ⚠️</h3></div>
        <div style={{ background: "#dbeafe", padding: "18px", borderRadius: "14px" }}><b>Top Customer</b><h3>Ramesh - ₹2,659 👑</h3></div>
      </div>
    </div>
  );
}