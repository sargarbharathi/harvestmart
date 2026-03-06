import { useState } from 'react';
import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import Badge from '../components/Badge';
import I from '../components/Icons';
import { C, inp, lbl } from '../styles/theme';

const AuthPage = ({ role, onAuth, onSuccess, onBack, toast, flash }) => {
  const [mode, setMode]   = useState("signin");
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass]   = useState("");
  const [showP, setShowP] = useState(false);

  const submit = () => {
    if (!email || !pass || (mode === "signup" && !name)) {
      flash("Please fill all fields", "error");
      return;
    }
    const ok = onAuth(email, pass, name, mode === "signup");
    if (ok) onSuccess();
  };

  const rc = role === "farmer" ? C.earth : C.green;
  const re = role === "farmer" ? "🌾" : "🛒";

  return (
    <div style={{
      minHeight: "100vh", background: C.bg,
      display: "flex", alignItems: "center",
      justifyContent: "center", padding: 24,
    }}>
      <GlobalStyles />

      <div className="scaleIn" style={{
        background: "#fff", borderRadius: 28,
        border: `1px solid ${C.border}`, padding: 40,
        width: "100%", maxWidth: 420,
        boxShadow: "0 16px 60px rgba(0,0,0,.1)",
      }}>
        <button onClick={onBack} style={{ background:"none", border:"none", cursor:"pointer", color:C.muted, fontSize:13, fontWeight:700, display:"flex", alignItems:"center", gap:6, marginBottom:24 }}>
          ← Choose role
        </button>

        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 52, marginBottom: 10 }}>{re}</div>
          <Badge color={role==="farmer"?C.earthL:C.greenL} text={rc}>
            {role === "farmer" ? "Farmer Portal" : "Buyer Portal"}
          </Badge>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:C.text, margin:"12px 0 6px" }}>
            {mode === "signin" ? "Welcome Back!" : "Create Account"}
          </h2>
          <p style={{ color: C.muted, fontSize: 14 }}>
            {mode === "signin" ? "Sign in to continue" : `Join as a ${role}`}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {mode === "signup" && (
            <div>
              <label style={lbl}>Full Name</label>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Rajan Patel" style={inp} />
            </div>
          )}
          <div>
            <label style={lbl}>Email Address</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" style={inp} />
          </div>
          <div style={{ position: "relative" }}>
            <label style={lbl}>Password</label>
            <input
              type={showP ? "text" : "password"}
              value={pass} onChange={e=>setPass(e.target.value)}
              placeholder="••••••••"
              style={{ ...inp, paddingRight: 48 }}
            />
            <button onClick={()=>setShowP(x=>!x)} style={{ position:"absolute", right:14, bottom:12, background:"none", border:"none", cursor:"pointer" }}>
              <I n={showP ? "eyeOff" : "eye"} s={17} col={C.muted} />
            </button>
          </div>

          {mode === "signin" && (
            <div style={{ background:C.greenL, borderRadius:10, padding:"10px 14px", fontSize:13, color:C.green, fontWeight:600 }}>
              💡 Demo: {role === "farmer" ? "rajan@farm.com / farm123" : "meera@buyer.com / buy123"}
            </div>
          )}

          <button
            onClick={submit}
            className="btn-press"
            style={{
              background: rc, border: "none", borderRadius: 14, padding: "15px",
              color: "#fff", fontWeight: 900, fontSize: 16, cursor: "pointer",
              marginTop: 4, boxShadow: `0 6px 20px ${rc}55`,
            }}
          >
            {mode === "signin"
              ? `Sign In as ${role === "farmer" ? "Farmer" : "Buyer"} ${re}`
              : "Create Account"}
          </button>
        </div>

        <p style={{ textAlign:"center", color:C.muted, fontSize:14, marginTop:20 }}>
          {mode === "signin" ? "New here? " : "Already have an account? "}
          <button
            onClick={() => setMode(m => m === "signin" ? "signup" : "signin")}
            style={{ background:"none", border:"none", color:rc, fontWeight:900, cursor:"pointer", fontSize:14 }}
          >
            {mode === "signin" ? "Create account" : "Sign in"}
          </button>
        </p>
      </div>
      <Toast {...toast} />
    </div>
  );
};

export default AuthPage;
