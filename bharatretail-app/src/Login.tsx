import { useState } from "react";

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const handleLogin = () => {
    if (user.trim() === "admin" && pass === "deekshith123") onLogin();
    else setErr("Username lo admin, Password lo deekshith123 kottu ra!");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial", background: "white" }}>
      {/* LEFT PHOTO - CLEAR */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#111827", minHeight: "100vh" }}>
        <img src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1200&q=80" alt="Store" style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", width: "100%", height: "100%", background: "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.1))" }}></div>
        <div style={{ position: "relative", padding: "36px", color: "white", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", boxSizing: "border-box" }}>
          <span style={{ background: "#f97316", padding: "8px 16px", borderRadius: "20px", fontWeight: "bold", fontSize: "14px", width: "fit-content" }}>🛒 BHARATRETAIL AI</span>
          <h1 style={{ fontSize: "44px", fontWeight: "900", lineHeight: "1.05", margin: "18px 0 0", color: "white" }}>Nee Store ni<br/>SUPERSTAR Cheyyi! ⭐</h1>
          <p style={{ fontSize: "16px", marginTop: "12px", color: "white", fontWeight: "bold" }}>Sales • Stock • AI • Anni Oka Chota</p>
        </div>
      </div>

      {/* RIGHT LOGIN - CLEAR USERNAME */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff", padding: "24px" }}>
        <div style={{ width: "100%", maxWidth: "420px" }}>
          <div style={{ width: "72px", height: "72px", background: "#111827", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "36px", margin: "0 auto" }}>🛒</div>
          <h2 style={{ textAlign: "center", fontSize: "32px", margin: "14px 0 4px", color: "#000000", fontWeight: "900" }}>Welcome Back!</h2>
          <p style={{ textAlign: "center", color: "#475569", fontSize: "15px", fontWeight: "bold", margin: 0 }}>Login ayyi Dashboard chudu</p>

          {/* USERNAME - IPPUDU CLEAR GA KANIPISTUNDI */}
          <label style={{ display: "block", marginTop: "26px", fontSize: "15px", fontWeight: "900", color: "#000000" }}>👤 USERNAME</label>
          <input value={user} onChange={(e) => setUser(e.target.value)} placeholder="admin ani type cheyyi"
            style={{ width: "100%", padding: "15px", marginTop: "8px", borderRadius: "12px", border: "2px solid #000000", outline: "none", boxSizing: "border-box", background: "#ffffff", fontSize: "16px", color: "#000000", fontWeight: "bold" }} />

          <label style={{ display: "block", marginTop: "18px", fontSize: "15px", fontWeight: "900", color: "#000000" }}>🔒 PASSWORD</label>
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="deekshith123"
            style={{ width: "100%", padding: "15px", marginTop: "8px", borderRadius: "12px", border: "2px solid #000000", outline: "none", boxSizing: "border-box", background: "#ffffff", fontSize: "16px", color: "#000000", fontWeight: "bold" }} />

          {err && <p style={{ color: "red", fontSize: "14px", fontWeight: "bold", textAlign: "center" }}>{err}</p>}

          <button onClick={handleLogin} style={{ width: "100%", marginTop: "22px", padding: "16px", background: "#f97316", color: "white", border: "none", borderRadius: "12px", fontSize: "18px", fontWeight: "900", cursor: "pointer" }}>Login →</button>
          <div style={{ marginTop: "14px", background: "#dcfce7", padding: "13px", borderRadius: "12px", fontSize: "14px", textAlign: "center", fontWeight: "bold", color: "#166534", border: "1px solid #22c55e" }}>Demo: admin / deekshith123</div>
          <p style={{ textAlign: "center", fontSize: "12px", color: "#64748b", marginTop: "10px" }}>Browser lo <b>Ctrl + 0</b> kottu - Zoom normal avthundi!</p>
        </div>
      </div>
    </div>
  );
}