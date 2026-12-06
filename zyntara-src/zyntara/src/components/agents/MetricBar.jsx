import { COLORS } from "../../constants/theme";

// ─── MetricBar ────────────────────────────────────────────────────────────────
// Displays three KPI metric cards for the currently active agent.
// Metrics data comes from agent.metrics in constants/agents.js.
// Props:
//   metrics – array of { icon, label, value, sub, color }

export default function MetricBar({ metrics }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        padding: "10px 24px",
        borderBottom: `1px solid ${COLORS.slate}`,
        background: `${COLORS.navy}dd`,
        flexShrink: 0,
        position: "relative",
        zIndex: 2,
      }}
    >
      {metrics.map((metric, i) => (
        <MetricCard key={i} {...metric} />
      ))}
    </div>
  );
}

// ── Single KPI card ────────────────────────────────────────────────────────────
function MetricCard({ icon, label, value, sub, color }) {
  return (
    <div
      style={{
        flex: 1,
        background: `${COLORS.card}cc`,
        border: `1px solid ${color}33`,
        borderRadius: 12,
        padding: "12px 14px",
      }}
    >
      <div style={{ fontSize: 18, marginBottom: 5 }}>{icon}</div>
      <div
        style={{
          fontSize: 20,
          fontWeight: 800,
          color,
          letterSpacing: -0.5,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: COLORS.text,
          marginTop: 2,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 2 }}>{sub}</div>
    </div>
  );
}
