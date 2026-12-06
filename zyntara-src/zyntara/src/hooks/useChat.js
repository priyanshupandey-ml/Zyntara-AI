import { useState, useCallback } from "react";
import { callClaude } from "../services/claudeApi";

const timeFmt = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export function useChat(agents) {
  const initialConvos = Object.fromEntries(agents.map(a => [a.id, []]));
  const [conversations, setConversations] = useState(initialConvos);
  const [loading, setLoading] = useState(false);

  const sendMessage = useCallback(async (text, agent) => {
    if (!text.trim() || loading) return;

    const userMsg = { role: "user", content: text, time: timeFmt() };
    const updatedMsgs = [...(conversations[agent.id] || []), userMsg];

    setConversations(prev => ({ ...prev, [agent.id]: updatedMsgs }));
    setLoading(true);

    const placeholder = { role: "assistant", content: "", time: timeFmt(), streaming: true };
    setConversations(prev => ({
      ...prev,
      [agent.id]: [...updatedMsgs, placeholder],
    }));

    try {
      const apiMsgs = updatedMsgs.map(m => ({ role: m.role, content: m.content }));
      await callClaude(apiMsgs, agent.systemPrompt, (partial) => {
        setConversations(prev => {
          const cur = [...prev[agent.id]];
          cur[cur.length - 1] = { ...cur[cur.length - 1], content: partial };
          return { ...prev, [agent.id]: cur };
        });
      });
      setConversations(prev => {
        const cur = [...prev[agent.id]];
        cur[cur.length - 1] = { ...cur[cur.length - 1], streaming: false };
        return { ...prev, [agent.id]: cur };
      });
    } catch (err) {
      setConversations(prev => {
        const cur = [...prev[agent.id]];
        cur[cur.length - 1] = { ...cur[cur.length - 1], content: `⚠ Error: ${err.message}`, streaming: false };
        return { ...prev, [agent.id]: cur };
      });
    } finally {
      setLoading(false);
    }
  }, [conversations, loading]);

  const clearChat = useCallback((agentId) => {
    setConversations(prev => ({ ...prev, [agentId]: [] }));
  }, []);

  // return { conversations, loading, sendMessage, clearChat };
  return { conversations, loading, setConversations, setLoading, sendMessage, clearChat }; //Replaced code 

}
