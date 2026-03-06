import { useState, useEffect } from 'react';
import GlobalStyles from '../styles/GlobalStyles';
import { C, clamp } from '../styles/theme';

const CONFETTI = ["🥭","🍓","🥦","🍉","🥕","🫐","🌽","🥑","🍎","🥬"];
const SPEEDS   = [1.2, 0.9, 1.5, 0.7, 1.1, 1.8, 0.6, 1.3, 0.8, 1.6];
const ROTATES  = [2,  -3,   4,  -2,   3,  -4,   2,  -3,   4,  -2];
const LEFTS    = [5,  14,  25,  36,  47,  58,  69,  78,  87,  96];
const SIZES    = [22, 28,  18,  24,  32,  20,  26,  16,  30,  22];

const ThanksPage = ({ user, setPage }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 80);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      background: "linear-gradient(160deg,#0d3d05 0%,#1e6010 40%,#3a8c22 70%,#5ab03c 100%)",
      minHeight: "100vh",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: 24, position: "relative", overflow: "hidden",
    }}>
      <GlobalStyles />

      {/* Confetti rain */}
      {CONFETTI.map((e, i) => (
        <div key={i} style={{
          position: "absolute",
          fontSize: SIZES[i],
          top: `${(tick * SPEEDS[i] + i * 10) % 110}%`,
          left: `${LEFTS[i]}%`,
          opacity: 0.28,
          transform: `rotate(${tick * ROTATES[i]}deg)`,
          pointerEvents: "none",
          transition: "top .08s linear",
        }}>
          {e}
        </div>
      ))}

      <div className="scaleIn" style={{ textAlign:"center", maxWidth:560, position:"relative", zIndex:2 }}>

        {/* Check circle */}
        <div style={{
          width:110, height:110, borderRadius:"50%",
          background:"rgba(255,255,255,.2)",
          border:"3px solid rgba(255,255,255,.5)",
          display:"flex", alignItems:"center", justifyContent:"center",
          margin:"0 auto 28px", fontSize:52,
        }}>
          ✅
        </div>

        <h1 style={{
          fontFamily:"'Playfair Display',serif",
          fontSize: clamp(34, 6, 52), fontWeight:900, color:"#fff",
          lineHeight:1.1, marginBottom:14, letterSpacing:"-1px",
        }}>
          Thank You,<br/>
          <em style={{ color:"#a8e063" }}>{user?.name?.split(" ")[0]}!</em> 🌿
        </h1>

        <p style={{ color:"rgba(255,255,255,.85)", fontSize:18, lineHeight:1.7, marginBottom:8, fontWeight:600 }}>
          Your order has been placed successfully!
        </p>
        <p style={{ color:"rgba(255,255,255,.65)", fontSize:15, lineHeight:1.7, marginBottom:36 }}>
          Our farmers are packing your fresh produce with care.<br/>
          Your order will arrive within <strong style={{ color:"#a8e063" }}>2–4 hours</strong>.
        </p>

        {/* Order progress */}
        <div style={{
          background:"rgba(255,255,255,.12)", backdropFilter:"blur(16px)",
          borderRadius:20, padding:"20px 28px", marginBottom:32,
          border:"1px solid rgba(255,255,255,.2)",
        }}>
          <div style={{ display:"flex", justifyContent:"space-around", gap:20 }}>
            {[["📦","Order Placed"],["🌾","Packing Now"],["🚚","On the Way"],["🏠","Delivered"]].map(([e,t],i) => (
              <div key={t} style={{ textAlign:"center" }}>
                <div style={{ fontSize:28, marginBottom:6, opacity:i<=1?1:.4 }}>{e}</div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,.7)", fontWeight:700 }}>{t}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:16, background:"rgba(255,255,255,.15)", borderRadius:99, height:6, position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", left:0, top:0, height:"100%", width:"30%", background:"#a8e063", borderRadius:99 }}/>
          </div>
        </div>

        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button onClick={() => setPage("buyer")} className="btn-press" style={{ background:"#fff", border:"none", borderRadius:14, padding:"14px 32px", fontWeight:900, fontSize:16, color:C.green, cursor:"pointer", boxShadow:"0 8px 28px rgba(0,0,0,.2)" }}>
            🛒 Shop More
          </button>
          <button onClick={() => setPage("welcome")} className="btn-press" style={{ background:"rgba(255,255,255,.18)", border:"2px solid rgba(255,255,255,.4)", borderRadius:14, padding:"14px 28px", fontWeight:800, fontSize:16, color:"#fff", cursor:"pointer" }}>
            🏠 Home
          </button>
        </div>

        <p style={{ color:"rgba(255,255,255,.5)", fontSize:13, marginTop:28, lineHeight:1.7 }}>
          Questions? Call us at <strong style={{ color:"rgba(255,255,255,.75)" }}>1800-HARVEST</strong>
        </p>
      </div>
    </div>
  );
};

export default ThanksPage;
