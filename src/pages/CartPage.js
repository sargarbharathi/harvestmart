import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import I from '../components/Icons';
import { C } from '../styles/theme';

const CartPage = ({ cart, removeCart, updateQty, cartSub, delivery, cartTotal, setPage, Navbar, toast }) => (
  <div style={{ background:C.bg, minHeight:"100vh" }}>
    <GlobalStyles />
    <Navbar />

    <div style={{ maxWidth:960, margin:"0 auto", padding:"32px 24px" }}>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:900, color:C.text, marginBottom:28 }}>
        🛒 Your Cart
      </h1>

      {cart.length === 0 ? (
        <div style={{ textAlign:"center", padding:"80px 0" }}>
          <div style={{ fontSize:72 }}>🥬</div>
          <p style={{ color:C.muted, fontSize:18, marginTop:16, fontWeight:700 }}>Your cart is empty</p>
          <button onClick={() => setPage("buyer")} style={{ marginTop:24, background:C.green, border:"none", borderRadius:12, padding:"13px 28px", color:"#fff", fontWeight:800, fontSize:15, cursor:"pointer" }}>
            Browse Products
          </button>
        </div>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:28, alignItems:"start" }}>

          {/* Cart items */}
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {cart.map((item, i) => (
              <div key={item.id} className={`fadeUp d${Math.min(i+1,5)}`} style={{ background:"#fff", borderRadius:18, border:`1px solid ${C.border}`, padding:"16px 20px", display:"flex", gap:16, alignItems:"center" }}>
                <div style={{ width:66, height:66, background:`linear-gradient(145deg,${item.cat==="Fruits"?"#fff8e8,#ffe8b8":"#f0f7e6,#dff0c8"})`, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:38, flexShrink:0 }}>
                  {item.emoji}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:17, color:C.text }}>{item.name}</div>
                  <div style={{ fontSize:13, color:C.muted, fontWeight:600, marginTop:2 }}>₹{item.price} / {item.unit}</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", background:C.bg, borderRadius:12, border:`1.5px solid ${C.border}` }}>
                  <button onClick={() => updateQty(item.id, -1)} style={{ background:"none", border:"none", cursor:"pointer", padding:"8px 12px", display:"flex" }}>
                    <I n="minus" s={14} col={C.muted}/>
                  </button>
                  <span style={{ fontWeight:900, minWidth:28, textAlign:"center", fontSize:16 }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} style={{ background:"none", border:"none", cursor:"pointer", padding:"8px 12px", display:"flex" }}>
                    <I n="plus" s={14} col={C.green}/>
                  </button>
                </div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:18, color:C.green, minWidth:72, textAlign:"right" }}>
                  ₹{item.price * item.qty}
                </div>
                <button onClick={() => removeCart(item.id)} style={{ background:"none", border:"none", cursor:"pointer", padding:8 }}>
                  <I n="trash" s={16} col={C.red}/>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="fadeUp d2" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:24, position:"sticky", top:80 }}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:900, color:C.text, marginBottom:18 }}>
              Order Summary
            </h3>
            {cart.map(i => (
              <div key={i.id} style={{ display:"flex", justifyContent:"space-between", fontSize:14, color:C.muted, fontWeight:600, marginBottom:9 }}>
                <span>{i.emoji} {i.name} ×{i.qty}</span>
                <span>₹{i.price * i.qty}</span>
              </div>
            ))}
            <div style={{ borderTop:`2px dashed ${C.border}`, margin:"14px 0", paddingTop:14 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, color:C.muted, fontWeight:600, marginBottom:8 }}>
                <span>Subtotal</span><span>₹{cartSub}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, fontWeight:700, marginBottom:8 }}>
                <span style={{ color:C.muted }}>Delivery</span>
                <span style={{ color:delivery===0?C.green:C.text }}>{delivery === 0 ? "FREE" : "₹"+delivery}</span>
              </div>
              {cartSub < 299 && (
                <p style={{ fontSize:11, color:C.muted, marginBottom:6 }}>Add ₹{299-cartSub} more for free delivery!</p>
              )}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:20 }}>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:19, fontWeight:900 }}>Total</span>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:900, color:C.green }}>₹{cartTotal}</span>
            </div>
            <button onClick={() => setPage("billing")} className="btn-press" style={{ background:C.green, border:"none", borderRadius:13, padding:"15px", width:"100%", color:"#fff", fontWeight:900, fontSize:16, cursor:"pointer" }}>
              Proceed to Billing →
            </button>
            <button onClick={() => setPage("buyer")} style={{ background:"none", border:`1.5px solid ${C.border}`, borderRadius:13, padding:"13px", width:"100%", color:C.muted, fontWeight:700, fontSize:14, cursor:"pointer", marginTop:10 }}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
    <Toast {...toast} />
  </div>
);

export default CartPage;
