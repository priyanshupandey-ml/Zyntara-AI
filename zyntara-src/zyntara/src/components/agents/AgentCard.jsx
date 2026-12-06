import { useState } from "react";
import { COLORS } from "../../constants/theme";
import PulseRing from "../shared/PulseRing";

// ─── AgentCard ────────────────────────────────────────────────────────────────
// One selectable card per AI agent shown in AgentSection.
// Handles its own hover state; selection state comes from parent.
// Props:
//   agent    – full agent config object from constants/agents.js
//   selected – boolean, true when this agent is active
//   onClick  – callback to select this agent

export default function AgentCard({ agent, selected, onClick }) {
  const [hover, setHover] = useState(false);
  const isActive = selected || hover;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        cursor: "pointer",
        borderRadius: 16,
        padding: "16px 18px",
        flex: 1,
        minWidth: 0,
        background: selected
          ? `linear-gradient(135deg, ${agent.color}22 0%, ${COLORS.card} 100%)`
          : hover
          ? `${COLORS.card}cc`
          : `${COLORS.card}88`,
        border: `1.5px solid ${
          selected ? agent.color : hover ? agent.color + "66" : "#2A3550"
        }`,
        transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
        boxShadow: selected
          ? `0 0 28px ${agent.glow}, 0 4px 24px rgba(0,0,0,0.4)`
          : hover
          ? `0 0 18px ${agent.glow}`
          : "none",
      }}
    >
      {/* Top selection indicator bar */}
      {selected && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 60,
            height: 2,
            borderRadius: 2,
            background: `linear-gradient(90deg, transparent, ${agent.color}, transparent)`,
          }}
        />
      )}

      {/* Icon + Name row */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        {/* Icon with pulse rings */}
        <div style={{ position: "relative", width: 42, height: 42, flexShrink: 0 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 19,
              background: `radial-gradient(circle, ${agent.color}33, ${agent.color}11)`,
              border: `1.5px solid ${agent.color}55`,
              position: "relative",
              zIndex: 1,
              boxShadow: selected ? `0 0 16px ${agent.glow}` : "none",
              transition: "box-shadow 0.25s",
            }}
          >
            {agent.icon}
          </div>
          <PulseRing color={agent.color} active={selected} />
        </div>

        {/* Name + role */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontWeight: 700,
              color: selected ? agent.accent : COLORS.text,
              fontSize: 14,
              letterSpacing: 0.3,
            }}
          >
            {agent.name}
          </div>
          <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 1 }}>
            {agent.role}
          </div>
        </div>

        {/* Online dot when selected */}
        {selected && (
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: COLORS.green,
              boxShadow: `0 0 8px ${COLORS.green}`,
              animation: "dot-blink 1.4s ease-in-out infinite",
              flexShrink: 0,
            }}
          />
        )}
      </div>

      {/* Description */}
      <p style={{ fontSize: 11, color: COLORS.muted, margin: "0 0 10px", lineHeight: 1.5 }}>
        {agent.description}
      </p>

      {/* Capability chips */}
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {agent.capabilities.map((cap) => (
          <span
            key={cap}
            style={{
              fontSize: 10,
              padding: "3px 8px",
              borderRadius: 20,
              background: `${agent.color}15`,
              color: agent.accent,
              border: `1px solid ${agent.color}30`,
              whiteSpace: "nowrap",
            }}
          >
            {cap}
          </span>
        ))}
      </div>
    </div>
  );
}
