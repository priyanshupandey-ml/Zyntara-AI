import { useState } from "react";
import { COLORS } from "../../constants/theme";
import { AGENTS } from "../../constants/agents";

// ─── Sidebar ──────────────────────────────────────────────────────────────────
// Left panel: brand logo, new-chat button, scrollable history list, user footer.
// Props:
//   history       – array of { id, agent, title, time, preview }
//   activeHistId  – currently selected history item id
//   onSelect      – called with a history item when clicked
//   onNew         – called when "+ New Conversation" is pressed

const agentMap = Object.fromEntries(AGENTS.map((a) => [a.id, a]));

export default function Sidebar({ history, activeHistId, onSelect, onNew }) {
  return (
    <aside
      style={{
        width: 250,
        minWidth: 250,
        height: "100vh",
        background: COLORS.slate2,
        borderRight: `1px solid ${COLORS.slate}`,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative vertical gold line on right edge */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: 1,
          background: `linear-gradient(to bottom, transparent, ${COLORS.gold}33, transparent)`,
          pointerEvents: "none",
        }}
      />

      <SidebarBrand />
      <NewChatButton onNew={onNew} />
      <HistoryLabel />
      <HistoryList history={history} activeHistId={activeHistId} onSelect={onSelect} />
      <UserFooter />
    </aside>
  );
}

// ── Brand ──────────────────────────────────────────────────────────────────────
function SidebarBrand() {
  return (
    <div
      style={{
        padding: "24px 18px 16px",
        borderBottom: `1px solid ${COLORS.slate}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: `linear-gradient(135deg, ${COLORS.gold}, #E8A020)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 17,
            fontWeight: 900,
            color: COLORS.navy,
            boxShadow: `0 0 14px ${COLORS.gold}55`,
          }}
        >
          Z
        </div>
        <div>
          <div
            style={{
              fontWeight: 800,
              fontSize: 17,
              letterSpacing: 2,
              color: COLORS.gold,
              fontFamily: "Georgia, serif",
            }}
          >
            ZYNTARA
          </div>
          <div
            style={{
              fontSize: 9,
              color: COLORS.teal,
              letterSpacing: 2.5,
              fontWeight: 700,
              marginTop: 1,
            }}
          >
            A.I. PLATFORM
          </div>
        </div>
      </div>
    </div>
  );
}

// ── New Chat Button ────────────────────────────────────────────────────────────
function NewChatButton({ onNew }) {
  const [hover, setHover] = useState(false);
  return (
    <div style={{ padding: "12px 14px 8px" }}>
      <button
        onClick={onNew}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          width: "100%",
          padding: "10px 14px",
          borderRadius: 10,
          background: hover ? `${COLORS.gold}28` : `${COLORS.gold}18`,
          border: `1px solid ${hover ? COLORS.gold : COLORS.gold + "55"}`,
          color: COLORS.gold,
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 8,
          justifyContent: "center",
          transition: "all 0.2s",
        }}
      >
        <span style={{ fontSize: 17, lineHeight: 1 }}>+</span>
        New Conversation
      </button>
    </div>
  );
}

// ── History Label ──────────────────────────────────────────────────────────────
function HistoryLabel() {
  return (
    <div
      style={{
        fontSize: 9,
        color: COLORS.muted,
        letterSpacing: 1.5,
        fontWeight: 700,
        padding: "8px 16px 4px",
        textTransform: "uppercase",
      }}
    >
      Recent
    </div>
  );
}

// ── History List ───────────────────────────────────────────────────────────────
function HistoryList({ history, activeHistId, onSelect }) {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "2px 8px" }}>
      {history.map((item) => (
        <HistoryItem
          key={item.id}
          item={item}
          isActive={activeHistId === item.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

// ── HistoryItem ────────────────────────────────────────────────────────────────
function HistoryItem({ item, isActive, onSelect }) {
  const [hover, setHover] = useState(false);
  const agent = agentMap[item.agent];

  return (
    <div
      onClick={() => onSelect(item)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "9px 10px",
        borderRadius: 10,
        marginBottom: 3,
        cursor: "pointer",
        background: isActive
          ? `${agent?.color}18`
          : hover
          ? "#1E2A4555"
          : "transparent",
        border: `1px solid ${isActive ? agent?.color + "44" : "transparent"}`,
        transition: "all 0.18s",
      }}
    >
      {/* Row: icon + title + time */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
        <span style={{ fontSize: 12 }}>{agent?.icon}</span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: isActive ? agent?.accent : COLORS.text,
            flex: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {item.title}
        </span>
        <span style={{ fontSize: 10, color: COLORS.muted, flexShrink: 0 }}>
          {item.time}
        </span>
      </div>
      {/* Preview line */}
      <div
        style={{
          fontSize: 11,
          color: COLORS.muted,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          paddingLeft: 18,
        }}
      >
        {item.preview}
      </div>
    </div>
  );
}

// ── User Footer ────────────────────────────────────────────────────────────────
function UserFooter() {
  return (
    <div
      style={{
        padding: "12px 14px",
        borderTop: `1px solid ${COLORS.slate}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${COLORS.slate}, #2A3A5C)`,
            border: `1px solid ${COLORS.gold}44`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
          }}
        >
          👤
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.text }}>
            Hotel Manager
          </div>
          <div style={{ fontSize: 10, color: COLORS.green }}>● Pro Plan Active</div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            fontSize: 16,
            color: COLORS.muted,
            cursor: "pointer",
          }}
        >
          ⚙
        </div>
      </div>
    </div>
  );
}
