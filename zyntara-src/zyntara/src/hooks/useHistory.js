import { useState, useCallback } from "react";
import { SAMPLE_HISTORY } from "../constants/agents";

// ─── useHistory ─────────────────────────────────────────────────────────────
// Manages the sidebar conversation history list.
// Exposes helpers to add a new entry and to track the active item.

export function useHistory() {
  const [history, setHistory]         = useState(SAMPLE_HISTORY);
  const [activeHistId, setActiveHistId] = useState(null);

  /** Called after a message is sent — prepends a new history entry */
  const addEntry = useCallback((agentId, firstUserMessage) => {
    const entry = {
      id:      Date.now(),
      agent:   agentId,
      title:   firstUserMessage.slice(0, 38) + (firstUserMessage.length > 38 ? "…" : ""),
      time:    "just now",
      preview: firstUserMessage.slice(0, 60),
    };
    setHistory(prev => [entry, ...prev].slice(0, 15));
    setActiveHistId(entry.id);
  }, []);

  const selectHistory = useCallback((id) => setActiveHistId(id), []);

  return { history, activeHistId, addEntry, selectHistory };
}
