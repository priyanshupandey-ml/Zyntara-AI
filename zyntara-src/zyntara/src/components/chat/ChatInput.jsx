import { useRef, useState } from "react";
import { COLORS } from "../../constants/theme";

// ─── ChatInput ────────────────────────────────────────────────────────────────
// Bottom input bar (your "Result Section").
// Contains: agent icon | auto-growing textarea | send button | hint row.
// Props:
//   agent      – current agent (for placeholder, colors, icon)
//   value      – controlled input string
//   onChange   – (value: string) => void
//   onSend     – () => void  – fires on button click or Enter key
//   loading    – boolean, disables send while streaming
//   quickFill  – string | null; when set, fills textarea and clears itself

export default function ChatInput({ agent, value, onChange, onSend, loading }) {
  const textareaRef = useRef(null);
  const [focused, setFocused]   = useState(false);

  const canSend = !loading && value.trim().length > 0;

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) onSend();
    }
  };

  const handleChange = (e) => {
    onChange(e.target.value);
    // Auto-grow textarea height
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  };

  return (
    <div
      style={{
        padding: "14px 22px 18px",
        borderTop: `1px solid ${COLORS.slate}`,
        background: `${COLORS.slate2}ee`,
        backdropFilter: "blur(12px)",
        position: "relative",
        zIndex: 2,
        flexShrink: 0,
      }}
    >
      {/* Input box */}
      <div
        style={{
          display: "flex",
          gap: 10,
          alignItems: "flex-end",
          background: COLORS.card,
          border: `1.5px solid ${focused || value ? agent.color + "88" : "#2A3550"}`,
          borderRadius: 14,
          padding: "10px 14px",
          transition: "border-color 0.2s, box-shadow 0.2s",
          boxShadow: focused || value ? `0 0 20px ${agent.glow}` : "none",
        }}
      >
        {/* Agent mini-icon */}
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            flexShrink: 0,
            marginBottom: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            background: `${agent.color}22`,
            border: `1px solid ${agent.color}55`,
          }}
        >
          {agent.icon}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={`Ask ${agent.name} about ${agent.role.toLowerCase()}…`}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            color: COLORS.text,
            fontSize: 14,
            lineHeight: 1.6,
            maxHeight: 140,
            overflowY: "auto",
            outline: "none",
            fontFamily: "inherit",
          }}
        />

        {/* Send button */}
        <button
          onClick={onSend}
          disabled={!canSend}
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            flexShrink: 0,
            background: canSend
              ? `linear-gradient(135deg, ${agent.color}, ${agent.accent})`
              : "#1E2A45",
            border: "none",
            color: canSend ? COLORS.navy : COLORS.muted,
            fontSize: 16,
            fontWeight: 700,
            cursor: canSend ? "pointer" : "not-allowed",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s",
            boxShadow: canSend ? `0 0 16px ${agent.glow}` : "none",
          }}
        >
          {loading ? "⏳" : "↑"}
        </button>
      </div>

      {/* Hint row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 7,
          padding: "0 2px",
        }}
      >
        <span style={{ fontSize: 10, color: COLORS.muted }}>
          ↵ Send · Shift+↵ New line
        </span>
        <span style={{ fontSize: 10, color: agent.accent, fontWeight: 600 }}>
          {agent.icon} {agent.name} · {agent.role}
        </span>
      </div>
    </div>
  );
}
