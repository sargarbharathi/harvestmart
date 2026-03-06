import { useState } from 'react';
import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import Badge from '../components/Badge';
import I from '../components/Icons';
import { C } from '../styles/theme';

const ProductDetail = ({ product: p, products, addCart, setPage, setDetail, Navbar, toast }) => {
  const [qty, setQty] = useState(1);
  const related = products.filter(x => x.cat === p.cat && x.id !== p.id && x.stock > 0 && x.farmer).slice(0, 4);

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      <GlobalStyles />
      <Navbar />

      <div style={{ maxWidth:1000, margin:"0 auto", padding:"32px 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, alignItems:"start" }}>

          {/* Emoji display */}
          <div className="scaleIn" style={{
            background: `linear-gradient(145deg,${p.cat==="Fruits"?"#fff8e8,#ffe8b8":"#f0f7e6,#dff0c8"})`,
            borderRadius:28, height:380,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:140, filter:"drop-shadow(0 24px 48px rgba(0,0,0,.12))",
          }}>
            {p.emoji}
          </div>

          {/* Details */}
          <div className="fadeUp">
            <Badge
              color={p.cat==="Fruits"?C.goldL:C.greenL}
              text={p.cat==="Fruits"?C.gold:C.green}
            >
              {p.cat==="Fruits"?"🍎 Fruit":"🥦 Vegetable"}
            </Badge>

            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:38, fontWeight:900, color:C.text, margin:"12px 0 10px", lineHeight:1.1 }}>
              {p.name}
            </h1>

            {p.origin && (
              <p style={{ color:C.muted, fontSize:14, fontWeight:700, marginBottom:12 }}>📍 {p.origin}</p>
            )}
            <p style={{ color:C.sub, fontSize:15, lineHeight:1.75, marginBottom:24 }}>
              {p.desc || "Farm-fresh produce, delivered with care."}
            </p>

            <div style={{ display:"flex", gap:14, alignItems:"baseline", marginBottom:8 }}>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:42, fontWeight:900, color:C.green }}>₹{p.price}</span>
              <span style={{ color:C.muted, fontSize:16 }}>per {p.unit}</span>
            </div>

            <p style={{ fontSize:13, color:p.stock<=5?C.red:C.muted, fontWeight:700, marginBottom:26 }}>
              {p.stock <= 5 ? `⚠️ Only ${p.stock} left!` : `✓ ${p.stock} units available`}
            </p>

            {/* Quantity selector */}
            <div style={{ display:"flex", gap:16, alignItems:"center", marginBottom:22 }}>
              <div style={{ display:"flex", alignItems:"center", background:"#fff", border:`2px solid ${C.border}`, borderRadius:14 }}>
                <button onClick={() => setQty(q => Math.max(1, q-1))} style={{ background:"none", border:"none", cursor:"pointer", padding:"10px 16px", display:"flex" }}>
                  <I n="minus" s={16} col={C.muted}/>
                </button>
                <span style={{ fontWeight:900, fontSize:20, minWidth:36, textAlign:"center" }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(p.stock, q+1))} style={{ background:"none", border:"none", cursor:"pointer", padding:"10px 16px", display:"flex" }}>
                  <I n="plus" s={16} col={C.green}/>
                </button>
              </div>
              <span style={{ fontSize:15, color:C.muted, fontWeight:700 }}>
                Total: <strong style={{ color:C.green, fontSize:18 }}>₹{p.price * qty}</strong>
              </span>
            </div>

            <div style={{ display:"flex", gap:12 }}>
              <button onClick={() => addCart(p, qty)} className="btn-press" style={{ flex:1, background:C.green, border:"none", borderRadius:14, padding:"15px", color:"#fff", fontWeight:900, fontSize:16, cursor:"pointer" }}>
                🛒 Add to Cart
              </button>
              <button onClick={() => { addCart(p, qty); setPage("cart"); }} className="btn-press" style={{ flex:1, background:C.gold, border:"none", borderRadius:14, padding:"15px", color:"#fff", fontWeight:900, fontSize:16, cursor:"pointer" }}>
                ⚡ Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop:48 }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:900, color:C.text, marginBottom:20 }}>
              More {p.cat}
            </h2>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
              {related.map(r => (
                <div key={r.id} onClick={() => setDetail(r)} className="card-lift" style={{ background:"#fff", borderRadius:16, border:`1px solid ${C.border}`, overflow:"hidden", cursor:"pointer" }}>
                  <div style={{ background:`linear-gradient(145deg,${r.cat==="Fruits"?"#fff8e8,#ffe8b8":"#f0f7e6,#dff0c8"})`, height:100, display:"flex", alignItems:"center", justifyContent:"center", fontSize:50 }}>
                    {r.emoji}
                  </div>
                  <div style={{ padding:"12px" }}>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:15, color:C.text }}>{r.name}</div>
                    <div style={{ color:C.green, fontWeight:900, fontSize:16, marginTop:4 }}>₹{r.price}/{r.unit}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Toast {...toast} />
    </div>
  );
};

export default ProductDetail;
