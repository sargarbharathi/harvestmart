import I from './Icons';
import { C } from '../styles/theme';

const Modal = ({ show, onClose, children, title }) => {
  if (!show) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,.55)", zIndex: 800,
        display: "flex", alignItems: "center",
        justifyContent: "center", padding: 20,
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="scaleIn"
        style={{
          background: "#fff", borderRadius: 24,
          width: "100%", maxWidth: 540,
          maxHeight: "92vh", overflowY: "auto",
          boxShadow: "0 32px 80px rgba(0,0,0,.25)",
        }}
      >
        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", padding: "24px 28px 0",
          position: "sticky", top: 0, background: "#fff",
          zIndex: 10, borderRadius: "24px 24px 0 0",
        }}>
          <h3 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 22, fontWeight: 700, color: C.text,
          }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}
          >
            <I n="x" s={20} col={C.muted} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "20px 28px 28px" }}>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
