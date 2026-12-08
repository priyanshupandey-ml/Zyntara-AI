import { useState, useCallback } from "react";

import { AGENTS } from "./constants/agents";
import { useChat } from "./hooks/useChat";

import Sidebar from "./components/layout/Sidebar";
import NavBar from "./components/layout/NavBar";
import MainPanel from "./components/layout/MainPanel";
import AgentSection from "./components/agents/AgentSection";
import ChatInterface from "./components/chat/ChatInterface";
import ChatInput from "./components/chat/ChatInput";

// ─── App ──────────────────────────────────────────────────────────────────────
// Root component. Owns the selected agent and the input text; chat state and
// backend calls live in useChat.

export default function App() {
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0]);
  const [inputValue, setInputValue] = useState("");
  const { conversations, loading, sendMessage, clearChat } = useChat(AGENTS);

  const handleSend = useCallback(() => {
    if (!inputValue.trim() || loading) return;
    sendMessage(inputValue, selectedAgent);
    setInputValue("");
  }, [inputValue, loading, selectedAgent, sendMessage]);

  /** Quick-prompt clicked → send that prompt immediately */
  const handleQuickSelect = useCallback(
    (prompt) => sendMessage(prompt, selectedAgent),
    [selectedAgent, sendMessage]
  );

  const handleNewChat = useCallback(
    () => clearChat(selectedAgent.id),
    [selectedAgent, clearChat]
  );

  const handleSelectAgent = useCallback((agent) => {
    setSelectedAgent(agent);
    setInputValue("");
  }, []);

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar onNew={handleNewChat} />

      <MainPanel agent={selectedAgent}>
        <NavBar agentCount={AGENTS.length} />
        <AgentSection
          agents={AGENTS}
          selectedAgent={selectedAgent}
          onSelectAgent={handleSelectAgent}
        />
        <ChatInterface
          messages={conversations[selectedAgent.id] || []}
          agent={selectedAgent}
          onQuickSelect={handleQuickSelect}
        />
        <ChatInput
          agent={selectedAgent}
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSend}
          loading={loading}
        />
      </MainPanel>
    </div>
  );
}
