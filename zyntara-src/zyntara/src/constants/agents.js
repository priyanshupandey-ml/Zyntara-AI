import { COLORS } from "./theme";

// ─── Agent Definitions ───────────────────────────────────────────────────────
// Each object drives: AgentCard, MetricBar, ChatInterface empty-state,
// and QuickPrompts. Agent logic/prompts live in the backend.

export const AGENTS = [
  {
    id: "booking",
    name: "BookMind",
    role: "Room Booking Intelligence",
    icon: "🏨",
    color: COLORS.gold,
    glow: "rgba(201,168,76,0.35)",
    accent: "#E8C86A",
    description: "Manages reservations, availability, pricing & guest experience",
    capabilities: ["Real-time availability", "Dynamic pricing", "Guest profiling", "Upselling engine"],
    metrics: [
      { icon: "🏨", label: "Occupancy Rate", value: "82%",  sub: "+6% vs last week",   color: COLORS.gold  },
      { icon: "💰", label: "RevPAR",          value: "$148", sub: "Revenue per room",    color: COLORS.green },
      { icon: "📅", label: "Bookings Today",  value: "34",   sub: "12 pending approval", color: COLORS.teal  },
    ],
    quickPrompts: [
      "Check tonight's occupancy",
      "Suggest upsell for Suite 301",
      "Optimize weekend pricing",
    ],
  },
  {
    id: "staff",
    name: "StaffCore",
    role: "Staff Management System",
    icon: "👥",
    color: COLORS.teal,
    glow: "rgba(0,212,200,0.35)",
    accent: "#2EEEE6",
    description: "Schedules shifts, tracks performance & manages HR workflows",
    capabilities: ["Shift scheduling", "Performance metrics", "Payroll integration", "Training tracker"],
    metrics: [
      { icon: "👥", label: "Staff On Duty",     value: "47",   sub: "8 on leave",          color: COLORS.teal  },
      { icon: "⏱",  label: "Avg Shift Hours",   value: "8.2h", sub: "-0.3 vs target",      color: COLORS.gold  },
      { icon: "⭐", label: "Performance Score", value: "91%",  sub: "Top dept: F&B",       color: COLORS.green },
    ],
    quickPrompts: [
      "Generate next week's schedule",
      "Review overtime this month",
      "Onboarding checklist for new hire",
    ],
  },
  {
    id: "ota",
    name: "RevMax",
    role: "OTA & Commission Optimizer",
    icon: "📊",
    color: COLORS.purple,
    glow: "rgba(168,85,247,0.35)",
    accent: "#C084FC",
    description: "Reduces OTA dependency, cuts commissions & boosts direct bookings",
    capabilities: ["Commission analysis", "Direct booking funnel", "Channel management", "Rate parity"],
    metrics: [
      { icon: "📊", label: "OTA Commission",   value: "19.4%", sub: "Target: <12%",         color: COLORS.red   },
      { icon: "🎯", label: "Direct Bookings",  value: "38%",   sub: "+11% this quarter",     color: COLORS.green },
      { icon: "💸", label: "Saved This Month", value: "$6.2K", sub: "vs full OTA reliance",  color: COLORS.teal  },
    ],
    quickPrompts: [
      "Audit Booking.com commissions",
      "Build direct booking strategy",
      "Compare OTA vs direct revenue",
    ],
  },
];
