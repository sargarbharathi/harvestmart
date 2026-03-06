import I from './Icons';
import Badge from './Badge';
import { C } from '../styles/theme';

const Navbar = ({ user, setPage, showCart, showBack, onBack, cartCount, onLogout }) => (
  <nav style={{
    background: "#fff",
    borderBottom: `1px solid ${C.border}`,
    padding: "0 24px", height: 62,
    display: "flex", alignItems: "center",
    justifyContent: "space-between",
    position: "sticky", top: 0, zIndex: 200,
  }}>
    {/* Brand */}
    <div
      style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
      onClick={() => {
        if (user?.role === "farmer") setPage("farmer");
        else if (user?.role === "buyer") setPage("buyer");
      }}
    >
      <span style={{ fontSize: 26 }}>🌾</span>
      <span style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 20, fontWeight: 700, color: C.green,
      }}>
        HarvestMart
      </span>
    </div>

    {/* Right side actions */}
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      {showBack && (
        <button
          onClick={onBack}
          style={{
            background: "none", border: `1.5px solid ${C.border}`,
            borderRadius: 10, padding: "7px 16px",
            fontWeight: 700, fontSize: 13, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 6, color: C.sub,
          }}
        >
          <I n="back" s={15} col={C.sub} /> Back
        </button>
      )}

      {user && (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 34, height: 34, borderRadius: "50%",
            background: user.role === "farmer" ? C.earth : C.green,
            color: "#fff", display: "flex", alignItems: "center",
            justifyContent: "center", fontWeight: 800, fontSize: 15,
          }}>
            {user.name[0].toUpperCase()}
          </div>
          <span style={{ fontSize: 14, fontWeight: 700, color: C.sub }}>{user.name}</span>
          <Badge
            color={user.role === "farmer" ? C.earthL : C.greenL}
            text={user.role === "farmer" ? C.earth : C.green}
          >
            {user.role === "farmer" ? "🌾 Farmer" : "🛒 Buyer"}
          </Badge>
        </div>
      )}

      {showCart && (
        <button
          onClick={() => setPage("cart")}
          className="btn-press"
          style={{
            background: C.green, border: "none", borderRadius: 99,
            padding: "8px 18px", color: "#fff",
            fontWeight: 800, fontSize: 14, cursor: "pointer",
            display: "flex", alignItems: "center", gap: 8,
          }}
        >
          <I n="cart" s={17} col="#fff" />
          {cartCount > 0 && (
            <span style={{
              background: C.gold, color: "#fff", borderRadius: 99,
              padding: "1px 8px", fontSize: 12, fontWeight: 800,
            }}>
              {cartCount}
            </span>
          )}
        </button>
      )}

      {user && (
        <button
          onClick={onLogout}
          style={{
            background: "none", border: `1.5px solid ${C.border}`,
            borderRadius: 99, padding: "7px 14px",
            fontSize: 12, fontWeight: 700, color: C.muted,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
          }}
        >
          <I n="logout" s={14} col={C.muted} /> Logout
        </button>
      )}
    </div>
  </nav>
);

export default Navbar;
