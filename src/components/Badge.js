import { C } from '../styles/theme';

const Badge = ({ children, color = C.greenL, text = C.green }) => (
  <span style={{
    background: color, color: text,
    borderRadius: 99, padding: "3px 12px",
    fontSize: 12, fontWeight: 800, display: "inline-block",
  }}>
    {children}
  </span>
);

export default Badge;
