import { COLORS } from "../../constants/theme";

// ─── NavBar ───────────────────────────────────────────────────────────────────
// Sticky top header inside MainPanel.
// Shows the platform name, live agent-count badge, and property info.
// Props:
//   agentCount – number of active agents (displayed as "N Agents Active")

export default function NavBar({ agentCount = 1 }) {
  return (
    <header
      style={{
        padding: "14px 28px",
        borderBottom: `1px solid ${COLORS.slate}`,
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: `${COLORS.slate2}cc`,
        backdropFilter: "blur(12px)",
        position: "relative",
        zIndex: 2,
        flexShrink: 0,
      }}
    >
      {/* Left: titles */}
      <div>
        <div
          style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 0.5 }}
        >
          ZYNTARA A.I.
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 800,
            color: COLORS.text,
            letterSpacing: 0.3,
          }}
        >
          Hotel Command Center
        </div>
      </div>

      {/* Right: status + property */}
      <div
        style={{
          marginLeft: "auto",
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <AgentsActiveBadge count={agentCount} />
        <div style={{ fontSize: 12, color: COLORS.muted }}>
          Grand Hyatt Property · Delhi
        </div>
      </div>
    </header>
  );
}

// ── Active agents badge ────────────────────────────────────────────────────────
function AgentsActiveBadge({ count }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: COLORS.green,
          boxShadow: `0 0 8px ${COLORS.green}`,
          animation: "dot-blink 2s infinite",
        }}
      />
      <span style={{ fontSize: 12, color: COLORS.green, fontWeight: 600 }}>
        {count} Agents Active
      </span>
    </div>
  );
}
