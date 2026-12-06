import { useState, useCallback } from "react";

// ── Constants ──────────────────────────────────────────────────────────────────
import { AGENTS } from "./constants/agents";

// ── Hooks ──────────────────────────────────────────────────────────────────────
import { useChat }    from "./hooks/useChat";
import { useHistory } from "./hooks/useHistory";

// ── Layout components ──────────────────────────────────────────────────────────
import Sidebar   from "./components/layout/Sidebar";
import NavBar    from "./components/layout/NavBar";
import MainPanel from "./components/layout/MainPanel";

// ── Agent components ───────────────────────────────────────────────────────────
import AgentSection from "./components/agents/AgentSection";

// ── Chat components ────────────────────────────────────────────────────────────
import ChatInterface from "./components/chat/ChatInterface";
import ChatInput     from "./components/chat/ChatInput";

// ─── App ──────────────────────────────────────────────────────────────────────
// Single root component. Owns:
//   • selectedAgent  – which agent is active
//   • inputValue     – controlled textarea string
//   • conversations  – from useChat (one msg array per agent)
//   • history        – from useHistory (sidebar list)
//
// Passes props down; never imports sibling components across feature folders.

export default function App() {
  // ── Agent selection ──────────────────────────────────────────────────────────
  const [selectedAgent, setSelectedAgent] = useState(AGENTS[0]);

  // ── Controlled input ─────────────────────────────────────────────────────────
  const [inputValue, setInputValue] = useState("");

  // ── Chat state + send logic ──────────────────────────────────────────────────
  // const { conversations, loading, sendMessage, clearChat } = useChat(AGENTS);
  const { conversations, loading, setConversations, setLoading, clearChat } = useChat(AGENTS); //Replaced code


  // ── Sidebar history ──────────────────────────────────────────────────────────
  const { history, activeHistId, addEntry, selectHistory } = useHistory();

  // ── Handlers ─────────────────────────────────────────────────────────────────

  /** Send the current inputValue to the active agent */
  // const handleSend = useCallback(async () => {
  //   const text = inputValue.trim();
  //   if (!text || loading) return;

  //   setInputValue("");
  //   addEntry(selectedAgent.id, text);      // add to sidebar history
  //   await sendMessage(text, selectedAgent); // stream to Claude
  // }, [inputValue, loading, selectedAgent, sendMessage, addEntry]);

    /** Send the current inputValue to the active agent API */

  const handleSend = useCallback(async () => {
    const text = inputValue.trim();
    if (!text || loading) return;

    // 1. Instantly clear input field and trigger global loading spinners
    setInputValue("");
    setLoading(true);

    // 2. Prep message formats with timestamps
    const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg = { role: "user", content: text, time: timestamp };
    
    // 3. Render user text on-screen immediately (Optimistic Update)
    setConversations(prev => ({
      ...prev,
      [selectedAgent.id]: [...(prev[selectedAgent.id] || []), userMsg]
    }));

    // 4. Save metadata to your sidebar history utility
    addEntry(selectedAgent.id, text);


    try {
      // 5. Send message to your FastAPI chat endpoint
      const response = await fetch("http://localhost:8000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          session_id: selectedAgent.id, 
        }),
      });


      if (!response.ok) throw new Error(`HTTP error status: ${response.status}`);
      const data = await response.json();

      // 6. Build assistant message block from API response
      const assistantMsg = { 
        role: "assistant", 
        content: data.response, 
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) 
      };

      // 7. Push response to screen layout state
      setConversations(prev => ({
        ...prev,
        [selectedAgent.id]: [...(prev[selectedAgent.id] || []), assistantMsg]
      }));

      // 8. Add assistant response to the sidebar history too
      addEntry(selectedAgent.id, data.response, "assistant");

    } catch (error) {
      console.error("FastAPI Target Request Failed:", error);
      
      // 9. Render local warning notice inside conversation array
      const errorMsg = { role: "assistant", content: `⚠ Connection Error: ${error.message}`, time: timestamp };
      setConversations(prev => ({
        ...prev,
        [selectedAgent.id]: [...(prev[selectedAgent.id] || []), errorMsg]
      }));
      
      addEntry(selectedAgent.id, `Error: ${error.message}`, "error");
    } finally {
      setLoading(false);
    }
  }, [inputValue, loading, selectedAgent, setConversations, setLoading, addEntry]);


  /** Quick-prompt button clicked → fill input & send immediately */
  // const handleQuickSelect = useCallback((prompt) => {
  //   setInputValue("");
  //   addEntry(selectedAgent.id, prompt);
  //   sendMessage(prompt, selectedAgent);
  // }, [selectedAgent, sendMessage, addEntry]);

    /** Quick-prompt button clicked → fill input & send immediately */
  const handleQuickSelect = useCallback((prompt) => {
    // We update the state input string value
    setInputValue(prompt);
    // Defer execution immediately to the main send function in the next tick
    setTimeout(() => {
      handleSend();
    }, 0);
  }, [handleSend]);


  /** Switch agent from sidebar history click */
  const handleHistorySelect = useCallback((item) => {
    selectHistory(item.id);
    const agent = AGENTS.find((a) => a.id === item.agent);
    if (agent) setSelectedAgent(agent);
  }, [selectHistory]);

  /** New conversation — clear current agent's messages */
  const handleNewChat = useCallback(() => {
    clearChat(selectedAgent.id);
  }, [selectedAgent, clearChat]);

  /** Switch active agent via AgentCard click */
  const handleSelectAgent = useCallback((agent) => {
    setSelectedAgent(agent);
    setInputValue("");
  }, []);

  // ── Active messages for selected agent ───────────────────────────────────────
  const activeMessages = conversations[selectedAgent.id] || [];

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>

      {/* 1. Sidebar */}
      <Sidebar
        history={history}
        activeHistId={activeHistId}
        onSelect={handleHistorySelect}
        onNew={handleNewChat}
      />

      {/* 2 + 3. MainPanel wraps NavBar + Body sections */}
      <MainPanel agent={selectedAgent}>

        {/* 2. NavBar */}
        <NavBar agentCount={AGENTS.length} />

        {/* 4. AgentSection (agent cards + metric bar) */}
        <AgentSection
          agents={AGENTS}
          selectedAgent={selectedAgent}
          onSelectAgent={handleSelectAgent}
        />

        {/* 5. ChatInterface (Body) */}
        <ChatInterface
          messages={activeMessages}
          agent={selectedAgent}
          onQuickSelect={handleQuickSelect}
        />

        {/* 6. ChatInput (Result Section) */}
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
