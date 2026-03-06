import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import ProductCard from '../components/ProductCard';
import { C, clamp } from '../styles/theme';

const SectionHead = ({ emoji, title, count, onSeeAll }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
    <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:900, color:C.text }}>
      {emoji} {title} <span style={{ fontSize:16, color:C.muted, fontWeight:600 }}>({count})</span>
    </h2>
    <button onClick={onSeeAll} style={{ background:"none", border:`1.5px solid ${C.border}`, borderRadius:99, padding:"7px 18px", fontSize:13, fontWeight:800, color:C.green, cursor:"pointer" }}>
      See All →
    </button>
  </div>
);

const BuyerStore = ({ user, products, addCart, setPage, setDetail, buyerCat, setBuyerCat, searchQ, setSearchQ, Navbar, toast }) => {
  // Only show products added by farmers
  const farmerProducts = products.filter(p => p.farmer && p.stock > 0);
  const filtered = farmerProducts.filter(p =>
    (buyerCat === "All" || p.cat === buyerCat) &&
    p.name.toLowerCase().includes(searchQ.toLowerCase())
  );
  const fruits = farmerProducts.filter(p => p.cat === "Fruits");
  const vegs   = farmerProducts.filter(p => p.cat === "Vegetables");

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      <GlobalStyles />
      <Navbar />

      {/* Hero */}
      <div style={{ background:"linear-gradient(130deg,#1d4d0d 0%,#2e7d1e 50%,#5aaa38 100%)", padding:"40px 24px 48px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-60, top:-60, width:340, height:340, borderRadius:"50%", background:"rgba(255,255,255,.06)" }}/>
        <div style={{ maxWidth:700, position:"relative", zIndex:2 }}>
          <div className="fadeUp" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,255,255,.15)", borderRadius:99, padding:"5px 16px", marginBottom:16 }}>
            <span>👋</span>
            <span style={{ color:"rgba(255,255,255,.9)", fontSize:14, fontWeight:700 }}>Hello, {user?.name}!</span>
          </div>
          <h1 className="fadeUp d1" style={{ fontFamily:"'Playfair Display',serif", fontSize:clamp(32,6,52), fontWeight:900, color:"#fff", lineHeight:1.1, marginBottom:14, letterSpacing:"-1px" }}>
            Fresh from <em style={{ color:"#a8e063" }}>Local Farms</em>
          </h1>
          <p className="fadeUp d2" style={{ color:"rgba(255,255,255,.75)", fontSize:16, lineHeight:1.7, maxWidth:440, marginBottom:24 }}>
            Everything listed here was added fresh by our trusted farmers — no warehouses, no middlemen.
          </p>
          <div className="fadeUp d3" style={{ position:"relative", maxWidth:420 }}>
            <span style={{ position:"absolute", left:16, top:"50%", transform:"translateY(-50%)", fontSize:18 }}>🔍</span>
            <input
              value={searchQ} onChange={e => setSearchQ(e.target.value)}
              placeholder="Search fruits or vegetables…"
              style={{ width:"100%", border:"none", borderRadius:14, padding:"14px 16px 14px 46px", fontSize:15, fontWeight:600, outline:"none", background:"rgba(255,255,255,.95)", color:C.text }}
            />
          </div>
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 24px" }}>
        {/* Category Tabs */}
        <div style={{ display:"flex", gap:10, marginBottom:28, flexWrap:"wrap", alignItems:"center" }}>
          {["All","Fruits","Vegetables"].map(c => (
            <button key={c} onClick={() => setBuyerCat(c)} className="btn-press" style={{ border:`2px solid ${buyerCat===c?C.green:C.border}`, background:buyerCat===c?C.green:"#fff", color:buyerCat===c?"#fff":C.muted, borderRadius:99, padding:"9px 22px", fontWeight:800, fontSize:14, cursor:"pointer", transition:"all .18s" }}>
              {c==="All"?"🌿 All":c==="Fruits"?"🍎 Fruits":"🥦 Vegetables"}
            </button>
          ))}
          <span style={{ marginLeft:"auto", fontSize:14, color:C.muted, fontWeight:600 }}>{filtered.length} items</span>
        </div>

        {/* No products yet */}
        {farmerProducts.length === 0 && (
          <div style={{ textAlign:"center", padding:"80px 0" }}>
            <div style={{ fontSize:72 }}>🌾</div>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:900, color:C.text, marginTop:20, marginBottom:10 }}>
              No Products Listed Yet
            </h3>
            <p style={{ color:C.muted, fontSize:16, lineHeight:1.7, maxWidth:380, margin:"0 auto" }}>
              Our farmers haven't listed any products yet. Check back soon!
            </p>
          </div>
        )}

        {/* All view — split into Fruits + Vegetables sections */}
        {buyerCat === "All" && farmerProducts.length > 0 && (
          <>
            {fruits.length > 0 && (
              <>
                <SectionHead emoji="🍎" title="Fresh Fruits" count={fruits.length} onSeeAll={() => setBuyerCat("Fruits")} />
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:18, marginBottom:40 }}>
                  {fruits.map((p, i) => (
                    <ProductCard key={p.id} p={p} i={i} addCart={addCart} goDetail={() => { setDetail(p); setPage("buyerDetail"); }} />
                  ))}
                </div>
              </>
            )}
            {vegs.length > 0 && (
              <>
                <SectionHead emoji="🥦" title="Farm Vegetables" count={vegs.length} onSeeAll={() => setBuyerCat("Vegetables")} />
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:18, marginBottom:40 }}>
                  {vegs.map((p, i) => (
                    <ProductCard key={p.id} p={p} i={i} addCart={addCart} goDetail={() => { setDetail(p); setPage("buyerDetail"); }} />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* Filtered view */}
        {buyerCat !== "All" && (
          filtered.length === 0 ? (
            <div style={{ textAlign:"center", padding:"60px 0" }}>
              <div style={{ fontSize:60 }}>{buyerCat==="Fruits"?"🍎":"🥦"}</div>
              <p style={{ color:C.muted, fontSize:17, marginTop:16, fontWeight:700 }}>No {buyerCat.toLowerCase()} listed yet</p>
              <p style={{ color:C.muted, fontSize:14, marginTop:6 }}>Farmers will add products soon!</p>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:18 }}>
              {filtered.map((p, i) => (
                <ProductCard key={p.id} p={p} i={i} addCart={addCart} goDetail={() => { setDetail(p); setPage("buyerDetail"); }} />
              ))}
            </div>
          )
        )}
      </div>
      <Toast {...toast} />
    </div>
  );
};

export default BuyerStore;
