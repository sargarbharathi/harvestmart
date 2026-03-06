import { useState } from 'react';

// Pages
import WelcomePage     from './pages/WelcomePage';
import RolePage        from './pages/RolePage';
import AuthPage        from './pages/AuthPage';
import FarmerDashboard from './pages/FarmerDashboard';
import BuyerStore      from './pages/BuyerStore';
import ProductDetail   from './pages/ProductDetail';
import CartPage        from './pages/CartPage';
import BillingPage     from './pages/BillingPage';
import PaymentPage     from './pages/PaymentPage';
import ThanksPage      from './pages/ThanksPage';

// Components
import Navbar from './components/Navbar';
import Toast  from './components/Toast';

// Data
import { SEED, DEMO_USERS } from './data/data';

export default function App() {
  // ── Routing ──────────────────────────────────────────
  const [page, setPage] = useState("welcome");

  // ── Auth ─────────────────────────────────────────────
  const [role,  setRole]  = useState(null);   // "farmer" | "buyer"
  const [user,  setUser]  = useState(null);   // { name, email, role }
  const [users, setUsers] = useState(DEMO_USERS);

  // ── Products ──────────────────────────────────────────
  const [products, setProducts] = useState(SEED);

  // ── Cart ─────────────────────────────────────────────
  const [cart, setCart] = useState([]);

  // ── Buyer UI state ────────────────────────────────────
  const [detail,    setDetail]    = useState(null);
  const [buyerCat,  setBuyerCat]  = useState("All");
  const [searchQ,   setSearchQ]   = useState("");

  // ── Payment state ─────────────────────────────────────
  const [payMethod, setPayMethod] = useState("gpay");
  const [formData,  setFormData]  = useState({ name:"", email:"", address:"", city:"", pin:"", phone:"" });

  // ── Toast ─────────────────────────────────────────────
  const [toast, setToast] = useState({ msg:"", show:false, type:"success" });
  const flash = (msg, type = "success") => {
    setToast({ msg, show:true, type });
    setTimeout(() => setToast(t => ({ ...t, show:false })), 2800);
  };

  // ── Cart helpers ──────────────────────────────────────
  const addCart = (p, qty = 1) => {
    setCart(c => {
      const ex = c.find(i => i.id === p.id);
      if (ex) return c.map(i => i.id === p.id ? { ...i, qty: i.qty + qty } : i);
      return [...c, { ...p, qty }];
    });
    flash(`${p.emoji} ${p.name} added to cart!`);
  };
  const removeCart = (id) => setCart(c => c.filter(i => i.id !== id));
  const updateQty  = (id, d) => setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i));

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartSub   = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery  = cartSub >= 299 ? 0 : 49;
  const cartTotal = cartSub + delivery;

  // ── Auth handler ──────────────────────────────────────
  const handleAuth = (email, password, name, isSignup) => {
    if (isSignup) {
      if (users.find(u => u.email === email)) { flash("Email already registered","error"); return false; }
      const nu = { email, password, name, role };
      setUsers(u => [...u, nu]);
      setUser(nu);
      flash(`Welcome, ${name}! 🌿`);
      return true;
    } else {
      const found = users.find(u => u.email === email && u.password === password);
      if (!found) { flash("Invalid email or password","error"); return false; }
      if (found.role !== role) { flash(`This account is for ${found.role}s.`,"error"); return false; }
      setUser(found);
      flash(`Welcome back, ${found.name}! 🌿`);
      return true;
    }
  };

  // ── Logout ────────────────────────────────────────────
  const logout = () => { setUser(null); setRole(null); setPage("welcome"); setCart([]); };

  // ── Shared Navbar (pre-wired with all state) ──────────
  const Nav = ({ showCart=false, showBack=false, onBack }) => (
    <Navbar
      user={user}
      setPage={setPage}
      showCart={showCart}
      showBack={showBack}
      onBack={onBack}
      cartCount={cartCount}
      onLogout={logout}
    />
  );

  // ── Router ────────────────────────────────────────────
  if (page === "welcome") return (
    <WelcomePage setPage={setPage} setRole={setRole} toast={toast} />
  );

  if (page === "role") return (
    <RolePage setPage={setPage} setRole={setRole} toast={toast} />
  );

  if (page === "auth") return (
    <AuthPage
      role={role}
      onAuth={handleAuth}
      onSuccess={() => setPage(role === "farmer" ? "farmer" : "buyer")}
      onBack={() => setPage("role")}
      toast={toast}
      flash={flash}
    />
  );

  if (page === "farmer") return (
    <FarmerDashboard
      user={user}
      products={products}
      setProducts={setProducts}
      flash={flash}
      Navbar={() => <Nav />}
      toast={toast}
    />
  );

  if (page === "buyer") return (
    <BuyerStore
      user={user}
      products={products}
      addCart={addCart}
      setPage={setPage}
      setDetail={setDetail}
      buyerCat={buyerCat}
      setBuyerCat={setBuyerCat}
      searchQ={searchQ}
      setSearchQ={setSearchQ}
      Navbar={() => <Nav showCart />}
      toast={toast}
    />
  );

  if (page === "buyerDetail" && detail) return (
    <ProductDetail
      product={detail}
      products={products}
      addCart={addCart}
      setPage={setPage}
      setDetail={setDetail}
      Navbar={() => <Nav showCart showBack onBack={() => setPage("buyer")} />}
      toast={toast}
    />
  );

  if (page === "cart") return (
    <CartPage
      cart={cart}
      removeCart={removeCart}
      updateQty={updateQty}
      cartSub={cartSub}
      delivery={delivery}
      cartTotal={cartTotal}
      setPage={setPage}
      Navbar={() => <Nav showBack onBack={() => setPage("buyer")} />}
      toast={toast}
    />
  );

  if (page === "billing") return (
    <BillingPage
      cart={cart}
      cartSub={cartSub}
      delivery={delivery}
      cartTotal={cartTotal}
      formData={formData}
      setFormData={setFormData}
      setPage={setPage}
      flash={flash}
      Navbar={() => <Nav showBack onBack={() => setPage("cart")} />}
      toast={toast}
    />
  );

  if (page === "payment") return (
    <PaymentPage
      cart={cart}
      cartTotal={cartTotal}
      payMethod={payMethod}
      setPayMethod={setPayMethod}
      formData={formData}
      setPage={setPage}
      setCart={setCart}
      flash={flash}
      Navbar={() => <Nav showBack onBack={() => setPage("billing")} />}
      toast={toast}
    />
  );

  if (page === "thanks") return (
    <ThanksPage user={user} setPage={setPage} />
  );

  return null;
}
