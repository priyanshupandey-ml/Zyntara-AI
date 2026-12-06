import { COLORS } from "../../constants/theme";
import AgentCard from "./AgentCard";
import MetricBar from "./MetricBar";

// ─── AgentSection ─────────────────────────────────────────────────────────────
// Contains the horizontal row of 3 AgentCards and the MetricBar below them.
// Sits between NavBar and ChatInterface inside MainPanel.
// Props:
//   agents          – full AGENTS array from constants/agents.js
//   selectedAgent   – the currently active agent object
//   onSelectAgent   – callback(agent) to change the active agent

export default function AgentSection({ agents, selectedAgent, onSelectAgent }) {
  return (
    <section style={{ flexShrink: 0, position: "relative", zIndex: 2 }}>
      {/* Agent cards row */}
      <div
        style={{
          padding: "14px 22px",
          borderBottom: `1px solid ${COLORS.slate}`,
          background: `${COLORS.navy}cc`,
        }}
      >
        <div
          style={{
            fontSize: 9,
            color: COLORS.muted,
            letterSpacing: 1.5,
            fontWeight: 700,
            marginBottom: 10,
            textTransform: "uppercase",
          }}
        >
          Active Intelligence Agent
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              selected={selectedAgent.id === agent.id}
              onClick={() => onSelectAgent(agent)}
            />
          ))}
        </div>
      </div>

      {/* Metrics for selected agent */}
      <MetricBar metrics={selectedAgent.metrics} />
    </section>
  );
}
