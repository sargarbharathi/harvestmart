// ── Colour Palette ────────────────────────────────────────
export const C = {
  bg:      "#f9f6ef",
  surface: "#ffffff",
  green:   "#3d7a2e",
  greenM:  "#5a9e48",
  greenL:  "#d4ebb8",
  gold:    "#e8a020",
  goldL:   "#fef3d0",
  earth:   "#7a5c38",
  earthL:  "#f5ece0",
  red:     "#d94f3d",
  redL:    "#fdecea",
  text:    "#1e2a14",
  sub:     "#5a6650",
  muted:   "#92a085",
  border:  "#e4dece",
};

// ── Shared input/label style atoms ────────────────────────
export const lbl = {
  display: "block",
  fontSize: 12,
  fontWeight: 800,
  color: C.muted,
  marginBottom: 6,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

export const inp = {
  width: "100%",
  border: `1.5px solid ${C.border}`,
  borderRadius: 12,
  padding: "11px 14px",
  fontSize: 14,
  color: C.text,
  background: C.bg,
  fontFamily: "'Nunito', sans-serif",
  boxSizing: "border-box",
};

// ── CSS clamp helper ──────────────────────────────────────
export const clamp = (mn, vw, mx) => `clamp(${mn}px,${vw}vw,${mx}px)`;
