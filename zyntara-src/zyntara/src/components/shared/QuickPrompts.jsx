import { useState } from "react";

// ─── QuickPrompts ─────────────────────────────────────────────────────────────
// Starter question buttons rendered when a chat thread is empty.
// Clicking fires onSelect(label) which pre-fills ChatInput.

export default function QuickPrompts({ prompts, agent, onSelect }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        justifyContent: "center",
        maxWidth: 560,
      }}
    >
      {prompts.map((q) => (
        <QuickButton key={q} label={q} agent={agent} onSelect={onSelect} />
      ))}
    </div>
  );
}

// ── internal sub-component keeps hover state local ──
function QuickButton({ label, agent, onSelect }) {
  const [hover, setHover] = useState(false);

  return (
    <button
      onClick={() => onSelect(label)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "10px 16px",
        borderRadius: 24,
        background: hover ? `${agent.color}28` : `${agent.color}15`,
        border: `1px solid ${hover ? agent.color : agent.color + "44"}`,
        color: agent.accent,
        fontSize: 13,
        cursor: "pointer",
        transition: "all 0.18s",
        fontWeight: 500,
      }}
    >
      {label}
    </button>
  );
}
