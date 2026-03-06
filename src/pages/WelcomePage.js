import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import { C, clamp } from '../styles/theme';

const floating = ["🥭","🍓","🥦","🍉","🥕","🫐","🌽","🥑"];

const WelcomePage = ({ setPage, setRole, toast }) => (
  <div style={{
    minHeight: "100vh",
    background: "linear-gradient(160deg,#1a4d10 0%,#2e6b1e 40%,#4a8f32 70%,#7aaa5c 100%)",
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    padding: 24, position: "relative", overflow: "hidden",
  }}>
    <GlobalStyles />

    {/* Decorative blobs */}
    {[["#ffffff08",500,"-20%","70%"],["#ffffff06",350,"60%","-15%"],["#ffffff05",280,"30%","80%"]].map(([bg,w,t,l],i) => (
      <div key={i} style={{ position:"absolute", borderRadius:"50%", background:bg, width:w, height:w, top:t, left:l }}/>
    ))}

    {/* Floating emojis */}
    {floating.map((e, i) => (
      <div key={i} className="float" style={{
        position: "absolute",
        fontSize: [32,40,28,36,44,30,38,26][i],
        top: `${(i * 13) % 85}%`,
        left: `${(i * 15 + 5) % 90}%`,
        opacity: .22, animationDelay: `${i * 0.4}s`, userSelect: "none",
      }}>
        {e}
      </div>
    ))}

    <div className="fadeUp" style={{ textAlign: "center", maxWidth: 580, position: "relative", zIndex: 2 }}>
      <div style={{
        width: 90, height: 90, background: "rgba(255,255,255,.15)",
        borderRadius: "50%", display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: 44,
        margin: "0 auto 24px", border: "2px solid rgba(255,255,255,.3)",
      }}>🌾</div>

      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: clamp(40, 7, 64), fontWeight: 900, color: "#fff",
        lineHeight: 1.1, letterSpacing: "-1.5px", marginBottom: 16,
      }}>
        Welcome to<br />
        <em style={{ color: "#a8e063" }}>HarvestMart</em>
      </h1>

      <p style={{ color:"rgba(255,255,255,.8)", fontSize:18, lineHeight:1.7, marginBottom:12, fontWeight:600 }}>
        From the farm to your table — fresh, honest, direct.
      </p>
      <p style={{ color:"rgba(255,255,255,.6)", fontSize:15, lineHeight:1.7, marginBottom:40 }}>
        Join farmers and buyers building a better food system together.
      </p>

      <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
        <button
          onClick={() => setPage("role")}
          className="btn-press"
          style={{
            background:"#fff", border:"none", borderRadius:16,
            padding:"16px 40px", fontWeight:900, fontSize:17,
            color:C.green, cursor:"pointer",
            boxShadow:"0 8px 32px rgba(0,0,0,.2)",
          }}
        >
          Get Started →
        </button>
        <button
          onClick={() => { setRole("buyer"); setPage("auth"); }}
          className="btn-press"
          style={{
            background:"rgba(255,255,255,.15)",
            border:"2px solid rgba(255,255,255,.4)",
            borderRadius:16, padding:"16px 32px",
            fontWeight:800, fontSize:17, color:"#fff", cursor:"pointer",
          }}
        >
          Sign In
        </button>
      </div>

      <div style={{ display:"flex", gap:32, justifyContent:"center", marginTop:48 }}>
        {[["🌱","100% Organic"],["⚡","Same-Day Delivery"],["🤝","Direct from Farm"]].map(([e,t]) => (
          <div key={t} style={{ color:"rgba(255,255,255,.7)", fontSize:13, fontWeight:700, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:24 }}>{e}</span>{t}
          </div>
        ))}
      </div>
    </div>
    <Toast {...toast} />
  </div>
);

export default WelcomePage;
