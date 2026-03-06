import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import { C } from '../styles/theme';

const RolePage = ({ setPage, setRole, toast }) => (
  <div style={{
    minHeight: "100vh", background: C.bg,
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", padding: 24,
  }}>
    <GlobalStyles />

    <div className="fadeUp" style={{ textAlign: "center", maxWidth: 680, width: "100%" }}>
      <button
        onClick={() => setPage("welcome")}
        style={{ background:"none", border:"none", cursor:"pointer", color:C.muted, fontSize:14, fontWeight:700, display:"flex", alignItems:"center", gap:6, margin:"0 auto 32px" }}
      >
        ← Back
      </button>

      <div style={{ fontSize: 40, marginBottom: 12 }}>👋</div>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:38, fontWeight:900, color:C.text, marginBottom:10, letterSpacing:"-1px" }}>
        Who are you?
      </h2>
      <p style={{ color:C.muted, fontSize:16, marginBottom:40 }}>
        Choose your role to get started with the right experience.
      </p>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, maxWidth:560, margin:"0 auto" }}>

        {/* Farmer Card */}
        <div
          className="card-lift scaleIn d1"
          onClick={() => { setRole("farmer"); setPage("auth"); }}
          style={{
            background:"#fff", borderRadius:24, border:`2px solid ${C.border}`,
            padding:36, cursor:"pointer", textAlign:"center",
            boxShadow:"0 4px 20px rgba(0,0,0,.06)",
          }}
        >
          <div style={{ fontSize:64, marginBottom:16 }}>🌾</div>
          <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:700, color:C.earth, marginBottom:8 }}>
            I'm a Farmer
          </h3>
          <p style={{ color:C.muted, fontSize:14, lineHeight:1.6, marginBottom:20 }}>
            List your fresh produce, manage inventory, and reach buyers directly.
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:24 }}>
            {["📦 Add & manage products","📊 Track your listings","🌱 Grow your farm business"].map(t => (
              <div key={t} style={{ background:C.earthL, borderRadius:8, padding:"7px 12px", fontSize:13, fontWeight:600, color:C.earth }}>{t}</div>
            ))}
          </div>
          <div style={{ background:C.earth, color:"#fff", borderRadius:12, padding:"12px", fontWeight:800, fontSize:15 }}>
            Enter as Farmer →
          </div>
        </div>

        {/* Buyer Card */}
        <div
          className="card-lift scaleIn d2"
          onClick={() => { setRole("buyer"); setPage("auth"); }}
          style={{
            background:"#fff", borderRadius:24, border:`2px solid ${C.border}`,
            padding:36, cursor:"pointer", textAlign:"center",
            boxShadow:"0 4px 20px rgba(0,0,0,.06)",
          }}
        >
          <div style={{ fontSize:64, marginBottom:16 }}>🛒</div>
          <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:700, color:C.green, marginBottom:8 }}>
            I'm a Buyer
          </h3>
          <p style={{ color:C.muted, fontSize:14, lineHeight:1.6, marginBottom:20 }}>
            Explore fresh produce from local farmers, delivered to your door.
          </p>
          <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:24 }}>
            {["🍎 Browse farm-fresh produce","🚚 Same-day delivery","💳 Easy & secure checkout"].map(t => (
              <div key={t} style={{ background:C.greenL, borderRadius:8, padding:"7px 12px", fontSize:13, fontWeight:600, color:C.green }}>{t}</div>
            ))}
          </div>
          <div style={{ background:C.green, color:"#fff", borderRadius:12, padding:"12px", fontWeight:800, fontSize:15 }}>
            Enter as Buyer →
          </div>
        </div>
      </div>
    </div>
    <Toast {...toast} />
  </div>
);

export default RolePage;
