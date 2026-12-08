import { useState, useCallback } from "react";
import { sendChatMessage } from "../services/chatApi";

// ─── useChat ──────────────────────────────────────────────────────────────────
// Owns per-agent conversations, the loading flag and the send logic.
// Returns: { conversations, loading, sendMessage(text, agent), clearChat(agentId) }

const timestamp = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export function useChat(agents) {
  const [conversations, setConversations] = useState(() =>
    Object.fromEntries(agents.map((a) => [a.id, []]))
  );
  const [loading, setLoading] = useState(false);

  const appendMessage = useCallback((agentId, message) => {
    setConversations((prev) => ({
      ...prev,
      [agentId]: [...(prev[agentId] || []), message],
    }));
  }, []);

  const sendMessage = useCallback(
    async (text, agent) => {
      const content = text.trim();
      if (!content || loading) return;

      setLoading(true);
      appendMessage(agent.id, { role: "user", content, time: timestamp() });

      try {
        const reply = await sendChatMessage(content, agent.id);
        appendMessage(agent.id, { role: "assistant", content: reply, time: timestamp() });
      } catch (error) {
        console.error("Chat request failed:", error);
        appendMessage(agent.id, {
          role: "assistant",
          content: `⚠ Connection Error: ${error.message}`,
          time: timestamp(),
        });
      } finally {
        setLoading(false);
      }
    },
    [loading, appendMessage]
  );

  const clearChat = useCallback((agentId) => {
    setConversations((prev) => ({ ...prev, [agentId]: [] }));
  }, []);

  return { conversations, loading, sendMessage, clearChat };
}
