import { useState } from 'react';
import GlobalStyles from '../styles/GlobalStyles';
import Toast from '../components/Toast';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import EmojiPicker from '../components/EmojiPicker';
import I from '../components/Icons';
import { C, inp, lbl } from '../styles/theme';
import { EMOJI_MAP } from '../data/data';

const FarmerDashboard = ({ user, products, setProducts, flash, Navbar, toast }) => {
  const [tab, setTab]           = useState("products");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing]   = useState(null);
  const [searchF, setSearchF]   = useState("");

  const emptyForm = { name:"", emoji:"🌿", cat:"Fruits", price:"", unit:"kg", stock:"", origin:"", desc:"" };
  const [form, setForm] = useState(emptyForm);

  const myProducts = products.filter(p =>
    p.farmer === user?.email &&
    p.name.toLowerCase().includes(searchF.toLowerCase())
  );

  const openAdd  = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({ name:p.name, emoji:p.emoji, cat:p.cat, price:String(p.price), unit:p.unit, stock:String(p.stock), origin:p.origin||"", desc:p.desc||"" });
    setShowModal(true);
  };
  const del = (id) => { setProducts(ps => ps.filter(p => p.id !== id)); flash("Product deleted"); };
  const upf = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const changeCategory = (cat) => {
    upf("cat", cat);
    upf("emoji", EMOJI_MAP[cat][0]);
  };

  const save = () => {
    if (!form.name || !form.price || !form.stock) { flash("Name, price and stock are required","error"); return; }
    if (!form.emoji) { flash("Please choose an emoji","error"); return; }
    if (editing) {
      setProducts(ps => ps.map(p => p.id === editing.id ? { ...p, ...form, price:+form.price, stock:+form.stock } : p));
      flash("Product updated ✓");
    } else {
      setProducts(ps => [...ps, { ...form, id: Date.now(), price:+form.price, stock:+form.stock, farmer:user.email }]);
      flash("Product added ✓");
    }
    setShowModal(false);
  };

  const stats = [
    { e:"📦", label:"My Products", val: myProducts.length },
    { e:"🌱", label:"In Stock",    val: myProducts.filter(p=>p.stock>0).length },
    { e:"⚠️", label:"Low Stock",  val: myProducts.filter(p=>p.stock>0&&p.stock<=5).length },
    { e:"💰", label:"Avg. Price",  val: myProducts.length ? `₹${Math.round(myProducts.reduce((s,p)=>s+p.price,0)/myProducts.length)}` : "—" },
  ];

  return (
    <div style={{ background:C.bg, minHeight:"100vh" }}>
      <GlobalStyles />
      <Navbar />

      {/* Hero Banner */}
      <div style={{ background:"linear-gradient(120deg,#5a3e20,#7a5c38,#9a7a50)", padding:"32px 28px", display:"flex", alignItems:"center", gap:24 }}>
        <div style={{ width:68, height:68, background:"rgba(255,255,255,.15)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:34, border:"2px solid rgba(255,255,255,.3)" }}>
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <p style={{ color:"rgba(255,255,255,.7)", fontSize:14, fontWeight:600 }}>Good morning, Farmer</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:"#fff" }}>
            {user?.name}'s Dashboard 🌾
          </h2>
        </div>
        <button onClick={openAdd} className="btn-press" style={{ marginLeft:"auto", background:"#fff", border:"none", borderRadius:14, padding:"12px 24px", fontWeight:900, fontSize:15, color:C.earth, cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
          <I n="plus" s={16} col={C.earth}/> Add Product
        </button>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px 24px 0" }}>
        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
          {stats.map((s, i) => (
            <div key={s.label} className={`fadeUp d${i+1}`} style={{ background:"#fff", borderRadius:18, border:`1px solid ${C.border}`, padding:"20px 22px" }}>
              <div style={{ fontSize:30, marginBottom:8 }}>{s.e}</div>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:C.text }}>{s.val}</div>
              <div style={{ fontSize:13, color:C.muted, fontWeight:600, marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", borderBottom:`2px solid ${C.border}`, margin:"28px 0 0" }}>
          {["products","about"].map(t => (
            <button key={t} onClick={()=>setTab(t)} style={{ background:"none", border:"none", color:tab===t?C.earth:C.muted, fontWeight:800, fontSize:15, cursor:"pointer", padding:"13px 22px", borderBottom:`3px solid ${tab===t?C.earth:"transparent"}`, marginBottom:-2, textTransform:"capitalize" }}>
              {t === "products" ? "📦 My Products" : "ℹ️ About"}
            </button>
          ))}
        </div>
      </div>

      {/* Products Tab */}
      {tab === "products" && (
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>
          <div style={{ display:"flex", gap:12, marginBottom:20, alignItems:"center" }}>
            <input value={searchF} onChange={e=>setSearchF(e.target.value)} placeholder="🔍 Search your products…" style={{ flex:1, border:`1.5px solid ${C.border}`, borderRadius:12, padding:"11px 16px", fontSize:14, color:C.text, background:"#fff" }}/>
            <span style={{ color:C.muted, fontSize:14, fontWeight:600 }}>{myProducts.length} products</span>
          </div>

          {myProducts.length === 0 ? (
            <div style={{ textAlign:"center", padding:"60px 0" }}>
              <div style={{ fontSize:64 }}>🌱</div>
              <p style={{ color:C.muted, fontSize:18, marginTop:16, fontWeight:700 }}>No products yet!</p>
              <p style={{ color:C.muted, fontSize:14, marginTop:6, marginBottom:24 }}>Buyers will only see what you list here.</p>
              <button onClick={openAdd} style={{ background:C.earth, border:"none", borderRadius:12, padding:"13px 28px", color:"#fff", fontWeight:800, fontSize:15, cursor:"pointer" }}>+ Add First Product</button>
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {myProducts.map((p, i) => (
                <div key={p.id} className={`fadeUp d${Math.min(i+1,6)}`} style={{ background:"#fff", borderRadius:18, border:`1px solid ${C.border}`, padding:"18px 22px", display:"flex", alignItems:"center", gap:18, boxShadow:"0 2px 12px rgba(0,0,0,.04)" }}>
                  <div style={{ width:64, height:64, background:`linear-gradient(135deg,${p.cat==="Fruits"?"#fff8e8,#ffe8b8":"#f0f7e6,#dff0c8"})`, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36 }}>
                    {p.emoji}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.text }}>{p.name}</div>
                    <div style={{ display:"flex", gap:10, marginTop:4, flexWrap:"wrap" }}>
                      <Badge color={p.cat==="Fruits"?C.goldL:C.greenL} text={p.cat==="Fruits"?C.gold:C.green}>
                        {p.cat === "Fruits" ? "🍎 Fruits" : "🥦 Vegetables"}
                      </Badge>
                      {p.origin && <span style={{ fontSize:12, color:C.muted, fontWeight:600 }}>📍 {p.origin}</span>}
                    </div>
                    {p.desc && <p style={{ fontSize:13, color:C.muted, marginTop:6, lineHeight:1.5, maxWidth:400 }}>{p.desc.slice(0,80)}{p.desc.length>80?"…":""}</p>}
                  </div>
                  <div style={{ textAlign:"center", minWidth:90 }}>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:900, color:C.green }}>₹{p.price}</div>
                    <div style={{ fontSize:12, color:C.muted, fontWeight:600 }}>per {p.unit}</div>
                  </div>
                  <div style={{ textAlign:"center", minWidth:80 }}>
                    <div style={{ fontSize:20, fontWeight:900, color:p.stock<=5?C.red:C.text }}>{p.stock}</div>
                    <div style={{ fontSize:12, color:p.stock<=5?C.red:C.muted, fontWeight:600 }}>in stock</div>
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <button onClick={()=>openEdit(p)} className="btn-press" style={{ background:C.earthL, border:"none", borderRadius:10, padding:"9px 16px", color:C.earth, cursor:"pointer", fontWeight:700, fontSize:13, display:"flex", alignItems:"center", gap:6 }}>
                      <I n="edit" s={14} col={C.earth}/> Edit
                    </button>
                    <button onClick={()=>del(p.id)} className="btn-press" style={{ background:C.redL, border:"none", borderRadius:10, padding:"9px 16px", color:C.red, cursor:"pointer", fontWeight:700, fontSize:13, display:"flex", alignItems:"center", gap:6 }}>
                      <I n="trash" s={14} col={C.red}/> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* About Tab */}
      {tab === "about" && (
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>
          <div className="fadeUp" style={{ background:"#fff", borderRadius:20, border:`1px solid ${C.border}`, padding:32 }}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700, color:C.text, marginBottom:20 }}>Your Farmer Profile</h3>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
              {[["👤 Name",user?.name],["📧 Email",user?.email],["🌾 Role","Verified Farmer"],["📅 Joined","March 2026"]].map(([l,v]) => (
                <div key={l} style={{ background:C.bg, borderRadius:12, padding:"16px 18px" }}>
                  <div style={{ fontSize:12, color:C.muted, fontWeight:800, textTransform:"uppercase", letterSpacing:"0.5px", marginBottom:4 }}>{l}</div>
                  <div style={{ fontSize:16, fontWeight:700, color:C.text }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal show={showModal} onClose={()=>setShowModal(false)} title={editing ? "✏️ Edit Product" : "🌱 Add New Product"}>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {/* Category first */}
          <div>
            <label style={lbl}>Category *</label>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {["Fruits","Vegetables"].map(c => (
                <button key={c} onClick={()=>changeCategory(c)} style={{ padding:"12px", borderRadius:12, border:`2px solid ${form.cat===c?C.green:C.border}`, background:form.cat===c?C.greenL:"#fff", color:form.cat===c?C.green:C.muted, fontWeight:800, fontSize:15, cursor:"pointer" }}>
                  {c === "Fruits" ? "🍎 Fruits" : "🥦 Vegetables"}
                </button>
              ))}
            </div>
          </div>

          {/* Emoji Picker */}
          <EmojiPicker category={form.cat} selected={form.emoji} onSelect={e=>upf("emoji",e)} />

          {/* Name */}
          <div>
            <label style={lbl}>Product Name *</label>
            <input value={form.name} onChange={e=>upf("name",e.target.value)} placeholder="e.g. Red Apples" style={inp} />
          </div>

          {/* Price / Unit / Stock */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
            <div>
              <label style={lbl}>Price (₹) *</label>
              <input type="number" value={form.price} onChange={e=>upf("price",e.target.value)} placeholder="49" style={inp}/>
            </div>
            <div>
              <label style={lbl}>Unit</label>
              <select value={form.unit} onChange={e=>upf("unit",e.target.value)} style={{...inp,cursor:"pointer"}}>
                {["kg","500g","250g","200g","125g","pc","4pcs","bunch"].map(u=><option key={u}>{u}</option>)}
              </select>
            </div>
            <div>
              <label style={lbl}>Stock *</label>
              <input type="number" value={form.stock} onChange={e=>upf("stock",e.target.value)} placeholder="50" style={inp}/>
            </div>
          </div>

          {/* Origin */}
          <div>
            <label style={lbl}>Farm / Origin</label>
            <input value={form.origin} onChange={e=>upf("origin",e.target.value)} placeholder="e.g. Nashik, Maharashtra" style={inp}/>
          </div>

          {/* Description */}
          <div>
            <label style={lbl}>Description</label>
            <textarea value={form.desc} onChange={e=>upf("desc",e.target.value)} placeholder="Describe your product…" rows={3} style={{...inp,resize:"vertical",lineHeight:1.5}}/>
          </div>

          {/* Live preview */}
          {form.name && form.emoji && (
            <div style={{ background:`linear-gradient(135deg,${form.cat==="Fruits"?"#fff8e8,#ffe8b8":"#f0f7e6,#dff0c8"})`, borderRadius:14, padding:"14px 18px", display:"flex", alignItems:"center", gap:14, border:`1.5px solid ${C.border}` }}>
              <span style={{ fontSize:40 }}>{form.emoji}</span>
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:16, color:C.text }}>{form.name}</div>
                <div style={{ fontSize:13, color:C.muted, marginTop:2 }}>
                  {form.price ? `₹${form.price}` : ""}{form.price && form.unit ? " / "+form.unit : ""} {form.stock ? "· "+form.stock+" in stock" : ""}
                </div>
              </div>
            </div>
          )}

          <button onClick={save} className="btn-press" style={{ background:C.earth, border:"none", borderRadius:13, padding:"14px", color:"#fff", fontWeight:900, fontSize:16, cursor:"pointer" }}>
            {editing ? "💾 Save Changes" : "🌱 Add Product"}
          </button>
        </div>
      </Modal>

      <Toast {...toast} />
    </div>
  );
};

export default FarmerDashboard;
