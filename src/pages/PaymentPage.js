import { useState } from 'react';
import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import I from '../components/Icons';
import { C, inp, lbl } from '../styles/theme';

const METHODS = [
  { id:"gpay",   emoji:"📱", label:"Google Pay",          sub:"Pay via UPI / GPay" },
  { id:"cod",    emoji:"💵", label:"Cash on Delivery",    sub:"Pay when delivered" },
  { id:"card",   emoji:"💳", label:"Debit / Credit Card", sub:"Visa, Mastercard, RuPay" },
  { id:"netb",   emoji:"🏦", label:"Net Banking",         sub:"All major banks" },
  { id:"wallet", emoji:"👛", label:"Paytm / PhonePe",     sub:"Wallet & UPI apps" },
];

const PaymentPage = ({ cart, cartTotal, payMethod, setPayMethod, formData, setPage, setCart, flash, Navbar, toast }) => {
  const [loading, setLoading] = useState(false);
  const [cardNum, setCardNum] = useState("");
  const [expiry,  setExpiry]  = useState("");
  const [cvv,     setCvv]     = useState("");
  const [upiId,   setUpiId]   = useState("");

  const place = () => {
    if (payMethod === "card" && (!cardNum || !expiry || !cvv)) { flash("Please fill card details","error"); return; }
    if ((payMethod === "gpay" || payMethod === "wallet") && !upiId) { flash("Please enter UPI ID","error"); return; }
    setLoading(true);
    setTimeout(() => { setCart([]); setLoading(false); setPage("thanks"); }, 2200);
  };

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      <GlobalStyles />
      <Navbar />

      <div style={{ maxWidth:880, margin:"0 auto", padding:"32px 24px" }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:900, color:C.text, marginBottom:8 }}>
          💳 Payment
        </h1>
        <p style={{ color:C.muted, fontSize:15, marginBottom:28 }}>
          Choose how you'd like to pay. All transactions are secure.
        </p>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:28, alignItems:"start" }}>
          <div>
            {/* Payment method selector */}
            <div className="fadeUp" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:24, marginBottom:20 }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.text, marginBottom:18 }}>
                Select Payment Method
              </h3>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {METHODS.map(m => (
                  <div key={m.id} onClick={() => setPayMethod(m.id)} style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px", borderRadius:14, border:`2px solid ${payMethod===m.id?C.green:C.border}`, background:payMethod===m.id?"#f0f9eb":"#fff", cursor:"pointer", transition:"all .18s" }}>
                    <div style={{ width:42, height:42, background:payMethod===m.id?C.greenL:C.bg, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>
                      {m.emoji}
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:800, fontSize:15, color:payMethod===m.id?C.green:C.text }}>{m.label}</div>
                      <div style={{ fontSize:12, color:C.muted, fontWeight:600 }}>{m.sub}</div>
                    </div>
                    <div style={{ width:20, height:20, borderRadius:"50%", border:`2px solid ${payMethod===m.id?C.green:C.border}`, background:payMethod===m.id?C.green:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      {payMethod === m.id && <I n="check" s={11} col="#fff"/>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card form */}
            {payMethod === "card" && (
              <div className="fadeUp" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:24 }}>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.text, marginBottom:18 }}>💳 Card Details</h3>
                <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                  <div>
                    <label style={lbl}>Card Number</label>
                    <input value={cardNum} onChange={e=>setCardNum(e.target.value.replace(/\D/g,"").slice(0,16))} placeholder="4242 4242 4242 4242" style={inp}/>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                    <div><label style={lbl}>Expiry</label><input value={expiry} onChange={e=>setExpiry(e.target.value)} placeholder="MM/YY" style={inp}/></div>
                    <div><label style={lbl}>CVV</label><input value={cvv} onChange={e=>setCvv(e.target.value.slice(0,4))} placeholder="•••" type="password" style={inp}/></div>
                  </div>
                  <div style={{ background:C.greenL, borderRadius:10, padding:"9px 14px", fontSize:13, color:C.green, fontWeight:600 }}>🔒 Encrypted & secure</div>
                </div>
              </div>
            )}

            {/* UPI form */}
            {(payMethod === "gpay" || payMethod === "wallet") && (
              <div className="fadeUp" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:24 }}>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.text, marginBottom:18 }}>📱 UPI ID</h3>
                <label style={lbl}>Enter UPI ID</label>
                <input value={upiId} onChange={e=>setUpiId(e.target.value)} placeholder="yourname@okaxis" style={inp}/>
              </div>
            )}

            {/* COD info */}
            {payMethod === "cod" && (
              <div className="fadeUp" style={{ background:C.goldL, borderRadius:20, border:"1.5px solid #f0d080", padding:24 }}>
                <div style={{ fontSize:40, marginBottom:10 }}>💵</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.earth, marginBottom:8 }}>Cash on Delivery</h3>
                <p style={{ color:C.earth, fontSize:14, lineHeight:1.6 }}>Keep exact change ready: <strong>₹{cartTotal}</strong>. Our delivery partner will collect at your doorstep.</p>
              </div>
            )}

            {/* Net banking */}
            {payMethod === "netb" && (
              <div className="fadeUp" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:24 }}>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.text, marginBottom:16 }}>🏦 Select Your Bank</h3>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                  {["SBI","HDFC","ICICI","Axis","Kotak","PNB"].map(b => (
                    <div key={b} style={{ background:C.bg, borderRadius:10, padding:"12px 16px", fontWeight:700, fontSize:14, color:C.text, cursor:"pointer", border:`1.5px solid ${C.border}` }}>{b}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right panel */}
          <div className="fadeUp d2" style={{ position:"sticky", top:80 }}>
            <div style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:24, marginBottom:14 }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:900, color:C.text, marginBottom:14 }}>Order Summary</h3>
              {cart.map(i => (
                <div key={i.id} style={{ display:"flex", gap:10, marginBottom:12, alignItems:"center" }}>
                  <span style={{ fontSize:24 }}>{i.emoji}</span>
                  <div style={{ flex:1, fontSize:13, fontWeight:700, color:C.text }}>
                    {i.name}<br/><span style={{ color:C.muted, fontWeight:600 }}>×{i.qty}</span>
                  </div>
                  <span style={{ fontWeight:800, color:C.green }}>₹{i.price*i.qty}</span>
                </div>
              ))}
              <div style={{ borderTop:`2px dashed ${C.border}`, paddingTop:14, marginTop:8 }}>
                <div style={{ display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:18 }}>Total</span>
                  <span style={{ fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:22, color:C.green }}>₹{cartTotal}</span>
                </div>
              </div>
            </div>

            <div style={{ background:C.bg, borderRadius:14, padding:"12px 16px", marginBottom:14, fontSize:13, color:C.muted, fontWeight:600, lineHeight:1.6 }}>
              📍 Delivering to: <strong style={{ color:C.text }}>{formData.address||"—"}</strong>{formData.city?`, ${formData.city}`:""}
            </div>

            <button onClick={place} disabled={loading} className="btn-press" style={{ background:loading?"#92c47a":C.green, border:"none", borderRadius:14, padding:"16px", width:"100%", color:"#fff", fontWeight:900, fontSize:17, cursor:loading?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
              {loading ? (
                <><div style={{ width:20, height:20, border:"3px solid rgba(255,255,255,.3)", borderTop:"3px solid #fff", borderRadius:"50%", animation:"spin 1s linear infinite" }}/> Processing…</>
              ) : `Place Order ₹${cartTotal}`}
            </button>
            <p style={{ textAlign:"center", fontSize:12, color:C.muted, marginTop:12 }}>🔒 256-bit SSL encrypted checkout</p>
          </div>
        </div>
      </div>
      <Toast {...toast} />
    </div>
  );
};

export default PaymentPage;
