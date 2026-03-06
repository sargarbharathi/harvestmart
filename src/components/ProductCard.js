import { useState } from 'react';
import Badge from './Badge';
import I from './Icons';
import { C } from '../styles/theme';

const ProductCard = ({ p, i, addCart, goDetail }) => {
  const [hov, setHov] = useState(false);

  return (
    <div
      className={`card-lift fadeUp d${Math.min(i + 1, 6)}`}
      style={{
        background: "#fff", borderRadius: 20,
        border: `1px solid ${C.border}`, overflow: "hidden",
        boxShadow: "0 2px 10px rgba(0,0,0,.05)",
      }}
    >
      {/* Image area */}
      <div
        onClick={goDetail}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: `linear-gradient(145deg,${p.cat === "Fruits"
            ? "#fff8e8,#ffe8b8" : "#f0f7e6,#dff0c8"})`,
          height: 160,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", position: "relative",
        }}
      >
        <span style={{
          fontSize: 72,
          filter: "drop-shadow(0 8px 16px rgba(0,0,0,.12))",
          transition: "transform .3s",
          transform: hov ? "scale(1.15) rotate(-6deg)" : "scale(1)",
        }}>
          {p.emoji}
        </span>
        {p.stock <= 5 && (
          <span style={{
            position: "absolute", top: 10, left: 10,
            background: C.red, color: "#fff", borderRadius: 6,
            padding: "3px 9px", fontSize: 11, fontWeight: 800,
          }}>
            Low Stock
          </span>
        )}
      </div>

      {/* Info area */}
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <Badge
            color={p.cat === "Fruits" ? C.goldL : C.greenL}
            text={p.cat === "Fruits" ? C.gold : C.green}
          >
            {p.cat === "Fruits" ? "🍎" : "🥦"} {p.cat}
          </Badge>
          <span style={{ fontSize: 12, color: C.muted, fontWeight: 600 }}>
            {p.stock} left
          </span>
        </div>

        <h4
          onClick={goDetail}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 16, fontWeight: 700, color: C.text,
            cursor: "pointer", margin: "6px 0 4px", lineHeight: 1.3,
          }}
        >
          {p.name}
        </h4>

        {p.origin && (
          <p style={{ fontSize: 12, color: C.muted, fontWeight: 600, marginBottom: 10 }}>
            📍 {p.origin}
          </p>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20, fontWeight: 900, color: C.green,
            }}>
              ₹{p.price}
            </span>
            <span style={{ fontSize: 12, color: C.muted }}>/{p.unit}</span>
          </div>
          <button
            onClick={() => addCart(p)}
            className="btn-press"
            style={{
              background: C.green, border: "none", borderRadius: 10,
              padding: "9px 14px", color: "#fff",
              fontWeight: 800, fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 5,
            }}
          >
            <I n="plus" s={13} col="#fff" /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
