export default function GenAI() {
  return (
    <div style={{ fontFamily: "Arial", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
      <div style={{ background: "linear-gradient(135deg,#f97316,#ef4444)", color: "white", padding: "22px", borderRadius: "18px" }}><h2>🤖 AI Suggestion</h2><p>Weekend ki Vegetables stock ekkuva pettu! Demand 40% perigindi!</p></div>
      <div style={{ background: "linear-gradient(135deg,#22c55e,#0ea5e9)", color: "white", padding: "22px", borderRadius: "18px" }}><h2>💡 Smart Offer</h2><p>Rice + Dal Combo pedithe Sales 25% peruguthundi! Combo Price: ₹799</p></div>
      <div style={{ background: "white", padding: "22px", borderRadius: "18px", gridColumn: "span 2" }}><h3>Ask AI - Emaina Adugu!</h3><input placeholder="Ex: Ee month lo emi ekkuva ammutundi?" style={{ width: "100%", padding: "13px", borderRadius: "12px", border: "2px solid #ddd", boxSizing: "border-box" }} /><button style={{ marginTop: "10px", background: "#7c3aed", color: "white", border: "none", padding: "12px 20px", borderRadius: "10px", fontWeight: "bold" }}>Ask AI →</button></div>
    </div>
  );
}