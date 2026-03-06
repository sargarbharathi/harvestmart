import I from './Icons';
import { C } from '../styles/theme';

const Toast = ({ msg, show, type = "success" }) => (
  <div style={{
    position: "fixed", bottom: 28, right: 28, zIndex: 9999,
    background: type === "error" ? C.red : C.green,
    color: "#fff", padding: "13px 22px", borderRadius: 99,
    fontWeight: 700, fontSize: 14,
    display: "flex", alignItems: "center", gap: 10,
    boxShadow: "0 8px 32px rgba(0,0,0,.25)",
    transform: show ? "translateY(0)" : "translateY(100px)",
    opacity: show ? 1 : 0,
    transition: "all .4s cubic-bezier(.34,1.56,.64,1)",
    pointerEvents: "none",
  }}>
    {type === "success"
      ? <I n="check" s={16} col="#fff" />
      : <I n="x"     s={16} col="#fff" />
    }
    {msg}
  </div>
);

export default Toast;
