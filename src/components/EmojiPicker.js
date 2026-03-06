import { EMOJI_MAP } from '../data/data';
import { C, lbl } from '../styles/theme';

const EmojiPicker = ({ category, selected, onSelect }) => {
  const emojis = EMOJI_MAP[category] || EMOJI_MAP["Fruits"];

  return (
    <div>
      <label style={lbl}>Choose Emoji 🎨</label>

      {/* Selected preview */}
      <div style={{
        display: "flex", alignItems: "center", gap: 12,
        marginBottom: 12, background: C.bg, borderRadius: 12,
        padding: "10px 14px",
        border: `1.5px solid ${selected ? C.green : C.border}`,
      }}>
        <span style={{ fontSize: 38 }}>{selected || "?"}</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: C.text }}>
            {selected ? "Selected ✓" : "No emoji selected"}
          </div>
          <div style={{ fontSize: 12, color: C.muted }}>
            Click any emoji below to pick
          </div>
        </div>
      </div>

      {/* Emoji grid */}
      <div style={{
        background: C.bg, borderRadius: 14, padding: 12,
        border: `1.5px solid ${C.border}`,
      }}>
        <div style={{
          fontSize: 11, fontWeight: 800, color: C.muted,
          textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8,
        }}>
          {category === "Fruits" ? "🍎 Fruit Emojis" : "🥦 Vegetable Emojis"}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gap: 4,
        }}>
          {emojis.map(e => (
            <div
              key={e}
              className="emoji-opt"
              onClick={() => onSelect(e)}
              title={e}
              style={{
                fontSize: 26, textAlign: "center", padding: "6px 4px",
                background: selected === e ? C.greenL : "transparent",
                border: selected === e
                  ? `2px solid ${C.green}`
                  : "2px solid transparent",
                borderRadius: 10, cursor: "pointer",
                transition: "all .15s",
              }}
            >
              {e}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmojiPicker;
