import { useRef, useEffect } from "react";
import { COLORS } from "../../constants/theme";
import MessageBubble from "./MessageBubble";
import QuickPrompts from "../shared/QuickPrompts";
import PulseRing from "../shared/PulseRing";

// ─── ChatInterface ────────────────────────────────────────────────────────────
// The scrollable body of the chat panel (your "Body" section).
// - When messages array is empty → shows EmptyState with QuickPrompts
// - When messages exist         → renders a MessageBubble per message
// Props:
//   messages      – array of { role, content, time, streaming? }
//   agent         – current agent object
//   onQuickSelect – callback(promptText) when a quick-prompt button is clicked

export default function ChatInterface({ messages, agent, onQuickSelect }) {
  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "22px 26px",
        position: "relative",
        zIndex: 1,
      }}
    >
      {messages.length === 0 ? (
        <EmptyState agent={agent} onQuickSelect={onQuickSelect} />
      ) : (
        <>
          {messages.map((msg, i) => (
            <MessageBubble key={i} msg={msg} agent={agent} />
          ))}
          {/* Invisible anchor for auto-scroll */}
          <div ref={bottomRef} />
        </>
      )}
    </div>
  );
}

// ── EmptyState ─────────────────────────────────────────────────────────────────
// Shown when no messages exist yet for the active agent.
function EmptyState({ agent, onQuickSelect }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        gap: 22,
      }}
    >
      {/* Floating agent icon with pulse rings */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          position: "relative",
          background: `radial-gradient(circle, ${agent.color}22, transparent)`,
          border: `2px solid ${agent.color}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 32,
          animation: "float 3s ease-in-out infinite",
          boxShadow: `0 0 32px ${agent.glow}`,
        }}
      >
        {agent.icon}
        <PulseRing color={agent.color} active={true} />
      </div>

      {/* Headline */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: COLORS.text,
            marginBottom: 6,
          }}
        >
          {agent.name}{" "}
          <span style={{ color: agent.accent }}>ready</span>
        </div>
        <div
          style={{
            fontSize: 14,
            color: COLORS.muted,
            maxWidth: 400,
            lineHeight: 1.6,
          }}
        >
          Your {agent.role.toLowerCase()} agent is online. Ask anything about
          your hotel operations.
        </div>
      </div>

      {/* Quick start prompts */}
      <QuickPrompts
        prompts={agent.quickPrompts}
        agent={agent}
        onSelect={onQuickSelect}
      />
    </div>
  );
}
