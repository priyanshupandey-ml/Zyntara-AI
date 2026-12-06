import { COLORS } from "../../constants/theme";

// ─── MessageBubble ────────────────────────────────────────────────────────────
// Renders a single message (user or assistant) in the chat thread.
// Props:
//   msg   – { role, content, time, streaming? }
//   agent – current agent (for colors, icon, name)

export default function MessageBubble({ msg, agent }) {
  const isUser = msg.role === "user";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isUser ? "row-reverse" : "row",
        gap: 10,
        marginBottom: 18,
        alignItems: "flex-start",
      }}
    >
      {/* Avatar */}
      <Avatar isUser={isUser} agent={agent} />

      {/* Bubble + meta */}
      <div style={{ maxWidth: "72%", minWidth: 60 }}>
        <div
          style={{
            fontSize: 10,
            color: COLORS.muted,
            marginBottom: 4,
            textAlign: isUser ? "right" : "left",
            letterSpacing: 0.3,
          }}
        >
          {isUser ? "You" : agent.name} · {msg.time}
        </div>

        <div
          style={{
            padding: "12px 15px",
            borderRadius: isUser
              ? "16px 4px 16px 16px"
              : "4px 16px 16px 16px",
            background: isUser
              ? `linear-gradient(135deg, ${COLORS.slate}, #253050)`
              : `linear-gradient(135deg, ${agent.color}18, ${COLORS.card})`,
            border: `1px solid ${isUser ? "#2A3A5C" : agent.color + "33"}`,
            color: COLORS.text,
            fontSize: 14,
            lineHeight: 1.65,
            boxShadow: isUser
              ? "0 2px 8px rgba(0,0,0,0.2)"
              : `0 2px 16px ${agent.glow}`,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {msg.content}

          {/* Streaming cursor */}
          {msg.streaming && (
            <span
              style={{
                display: "inline-block",
                width: 2,
                height: 14,
                background: agent.color,
                marginLeft: 2,
                verticalAlign: "middle",
                animation: "cursor-blink 0.75s step-end infinite",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Avatar ─────────────────────────────────────────────────────────────────────
function Avatar({ isUser, agent }) {
  return (
    <div
      style={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 15,
        background: isUser
          ? `linear-gradient(135deg, #2A3A5C, #1E2A45)`
          : `radial-gradient(circle, ${agent.color}33, ${agent.color}11)`,
        border: `1.5px solid ${isUser ? "#2A3A5C" : agent.color + "66"}`,
        boxShadow: isUser ? "none" : `0 0 10px ${agent.glow}`,
      }}
    >
      {isUser ? "👤" : agent.icon}
    </div>
  );
}
