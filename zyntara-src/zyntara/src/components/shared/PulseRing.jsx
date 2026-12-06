// ─── PulseRing ───────────────────────────────────────────────────────────────
// Animated concentric rings rendered around an agent icon when active.
// Used inside AgentCard. Relies on `pulse-ring` keyframe in global CSS.

export default function PulseRing({ color, active }) {
  if (!active) return null;

  return (
    <div
      style={{ position: "absolute", inset: 0, borderRadius: "50%", pointerEvents: "none" }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: `-${(i + 1) * 6}px`,
            borderRadius: "50%",
            border: `1px solid ${color}`,
            opacity: 0.6 - i * 0.18,
            animation: `pulse-ring ${1.4 + i * 0.3}s ease-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}
