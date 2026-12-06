// ─── Design Tokens ─────────────────────────────────────────────────────────
// Single source of truth for all colors in Zyntara A.I.
// Import COLORS from here — never hardcode hex values in components.

export const COLORS = {
  navy:   "#0A0E1A",   // page / outermost background
  slate2: "#151C30",   // sidebar background
  slate:  "#1E2740",   // borders & dividers
  card:   "#16203A",   // card / panel surfaces
  text:   "#E8EDF8",   // primary text
  muted:  "#7A8BA8",   // secondary / placeholder text
  gold:   "#C9A84C",   // BookMind agent + brand accent
  teal:   "#00D4C8",   // StaffCore agent
  purple: "#A855F7",   // RevMax agent
  green:  "#3DD68C",   // success / online status
  red:    "#FF5C6A",   // danger / warning metric
};

// ─── Global CSS (injected once in main.jsx) ─────────────────────────────────
export const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${COLORS.navy}; font-family: 'Inter', system-ui, sans-serif; color: ${COLORS.text}; height: 100vh; overflow: hidden; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #2A3A5C; border-radius: 4px; }
  textarea { font-family: inherit; resize: none; outline: none; }
  button { font-family: inherit; }

  @keyframes pulse-ring  { 0%   { transform: scale(1);   opacity: 0.6; }
                           100% { transform: scale(1.7);  opacity: 0;   } }
  @keyframes dot-blink   { 0%,100% { opacity: 1;   } 50% { opacity: 0.3; } }
  @keyframes cursor-blink{ 0%,100% { opacity: 1;   } 50% { opacity: 0;   } }
  @keyframes float       { 0%,100% { transform: translateY(0px);  }
                           50%     { transform: translateY(-4px); } }
`;
