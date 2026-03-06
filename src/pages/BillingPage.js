import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import { C, inp, lbl } from '../styles/theme';

const BillingPage = ({ cart, cartSub, delivery, cartTotal, formData, setFormData, setPage, flash, Navbar, toast }) => {
  const up = (k, v) => setFormData(f => ({ ...f, [k]: v }));

  const proceed = () => {
    if (!formData.name || !formData.phone || !formData.address) {
      flash("Please fill name, phone and address", "error");
      return;
    }
    setPage("payment");
  };

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      <GlobalStyles />
      <Navbar />

      <div style={{ maxWidth:960, margin:"0 auto", padding:"32px 24px" }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:900, color:C.text, marginBottom:8 }}>
          📋 Billing Details
        </h1>
        <p style={{ color:C.muted, fontSize:15, marginBottom:28 }}>
          Fill in your delivery information and review your order.
        </p>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:28, alignItems:"start" }}>
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>

            {/* Delivery form */}
            <div className="fadeUp" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:28 }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:C.text, marginBottom:20 }}>
                🏠 Delivery Information
              </h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                <div>
                  <label style={lbl}>Full Name *</label>
                  <input value={formData.name} onChange={e=>up("name",e.target.value)} placeholder="e.g. Meera Sharma" style={inp}/>
                </div>
                <div>
                  <label style={lbl}>Phone Number *</label>
                  <input value={formData.phone} onChange={e=>up("phone",e.target.value)} placeholder="9876543210" type="tel" style={inp}/>
                </div>
                <div>
                  <label style={lbl}>Email</label>
                  <input value={formData.email} onChange={e=>up("email",e.target.value)} placeholder="you@example.com" type="email" style={inp}/>
                </div>
                <div>
                  <label style={lbl}>City</label>
                  <input value={formData.city} onChange={e=>up("city",e.target.value)} placeholder="Mumbai" style={inp}/>
                </div>
                <div style={{ gridColumn:"1/-1" }}>
                  <label style={lbl}>Full Address *</label>
                  <textarea value={formData.address} onChange={e=>up("address",e.target.value)} placeholder="Flat No, Building, Street, Area…" rows={3} style={{...inp,resize:"vertical",lineHeight:1.5}}/>
                </div>
                <div>
                  <label style={lbl}>PIN Code</label>
                  <input value={formData.pin} onChange={e=>up("pin",e.target.value)} placeholder="400001" maxLength={6} style={inp}/>
                </div>
              </div>
            </div>

            {/* Items list */}
            <div className="fadeUp d2" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:28 }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:C.text, marginBottom:18 }}>🧺 Your Items</h3>
              {cart.map(item => (
                <div key={item.id} style={{ display:"flex", gap:14, marginBottom:14, alignItems:"center", padding:"12px 0", borderBottom:`1px solid ${C.border}` }}>
                  <span style={{ fontSize:32 }}>{item.emoji}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:15, color:C.text }}>{item.name}</div>
                    <div style={{ fontSize:13, color:C.muted }}>₹{item.price}/{item.unit} × {item.qty}</div>
                  </div>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:17, color:C.green }}>₹{item.price*item.qty}</div>
                </div>
              ))}
              <div style={{ display:"flex", justifyContent:"space-between", paddingTop:8 }}>
                <span style={{ fontSize:13, color:C.muted, fontWeight:600 }}>Delivery</span>
                <span style={{ fontWeight:700, color:delivery===0?C.green:C.text }}>{delivery===0?"FREE":"₹"+delivery}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginTop:10 }}>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:900 }}>Grand Total</span>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:900, color:C.green }}>₹{cartTotal}</span>
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="fadeUp d3" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:24, position:"sticky", top:80 }}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:900, color:C.text, marginBottom:16 }}>Order Total</h3>
            <div style={{ background:C.bg, borderRadius:14, padding:"16px 18px", marginBottom:20 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:14, color:C.muted, fontWeight:600 }}>
                <span>Items ({cart.reduce((s,i)=>s+i.qty,0)})</span><span>₹{cartSub}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10, fontSize:14, fontWeight:700 }}>
                <span style={{ color:C.muted }}>Delivery</span>
                <span style={{ color:delivery===0?C.green:C.text }}>{delivery===0?"FREE":"₹"+delivery}</span>
              </div>
              <div style={{ borderTop:`1.5px solid ${C.border}`, paddingTop:10, display:"flex", justifyContent:"space-between" }}>
                <span style={{ fontWeight:900, fontSize:17 }}>Total</span>
                <span style={{ fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:20, color:C.green }}>₹{cartTotal}</span>
              </div>
            </div>
            <div style={{ background:C.greenL, borderRadius:12, padding:"10px 14px", fontSize:13, color:C.green, fontWeight:700, marginBottom:20 }}>
              🌱 All products are farm-fresh!
            </div>
            <button onClick={proceed} className="btn-press" style={{ background:C.green, border:"none", borderRadius:13, padding:"15px", width:"100%", color:"#fff", fontWeight:900, fontSize:16, cursor:"pointer" }}>
              Choose Payment →
            </button>
          </div>
        </div>
      </div>
      <Toast {...toast} />
    </div>
  );
};

export default BillingPage;
