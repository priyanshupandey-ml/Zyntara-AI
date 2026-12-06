import { COLORS } from "../../constants/theme";

// ─── MainPanel ────────────────────────────────────────────────────────────────
// Right-side flex column that stacks NavBar → AgentSection → ChatInterface → ChatInput.
// Also renders the ambient background glow that changes with the active agent.
// Props:
//   agent    – currently selected agent (for the glow color)
//   children – NavBar, AgentSection, ChatInterface, ChatInput (passed from App)

export default function MainPanel({ agent, children }) {
  return (
    <main
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
        background: COLORS.navy,
      }}
    >
      {/* Ambient glow — shifts hue when agent changes */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -80,
          width: 500,
          height: 500,
          background: `radial-gradient(circle, ${agent.glow} 0%, transparent 65%)`,
          pointerEvents: "none",
          transition: "background 0.5s ease",
          zIndex: 0,
        }}
      />

      {/* All sections rendered on top of the glow */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </main>
  );
}
