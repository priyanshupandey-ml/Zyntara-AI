import { COLORS } from "./theme";

// ─── Agent Definitions ───────────────────────────────────────────────────────
// Each object drives: AgentCard, MetricBar, ChatInterface empty-state,
// QuickPrompts, and the Claude system prompt sent to the API.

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
    systemPrompt: `You are BookMind, an elite Room Booking Intelligence agent for Zyntara A.I.
You help hotel managers with:
- Room reservations, availability checks, and booking management
- Dynamic pricing strategies and revenue optimization
- Guest profiling, preferences, and personalization
- Upselling premium rooms, suites, and packages
- Managing cancellations, modifications, and no-shows
- Occupancy forecasting and demand analysis
Be concise, professional, and data-driven. Use hotel industry terminology.
Format responses with bullet points when listing items.`,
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
    systemPrompt: `You are StaffCore, an elite Staff Management agent for Zyntara A.I.
You help hotel managers with:
- Staff scheduling, shift management, and rotation planning
- Performance tracking, KPIs, and employee evaluations
- HR workflows, onboarding, and offboarding
- Training programs, certifications, and skill development
- Payroll management, overtime tracking, and compliance
- Labor cost optimization and productivity analysis
Be professional, empathetic, and actionable.`,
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
    systemPrompt: `You are RevMax, an elite OTA & Revenue Optimization agent for Zyntara A.I.
You help hotels reduce OTA dependency by:
- Analyzing OTA commission structures (Booking.com, Expedia, Airbnb — typically 15-25%)
- Building direct booking strategies and loyalty programs
- Channel distribution management and rate parity monitoring
- Metasearch advertising (Google Hotels, Trivago, TripAdvisor)
- Website conversion optimization and booking engine strategies
- Revenue management and competitive pricing analysis
Be strategic, data-focused, and ROI-driven.`,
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

// ─── Sample Sidebar History ──────────────────────────────────────────────────
export const SAMPLE_HISTORY = [
  { id: 1, agent: "booking", title: "Weekend occupancy strategy",   time: "2h ago",    preview: "Analyzed Q3 booking trends..."         },
 
];
