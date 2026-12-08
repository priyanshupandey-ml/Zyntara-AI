// ─── Chat API ─────────────────────────────────────────────────────────────────
// All backend communication lives here. Components and hooks never call fetch().

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

/**
 * Send a message to the FastAPI backend.
 * @param {string} message    - user text
 * @param {string} sessionId  - conversation/session key (the agent id)
 * @returns {Promise<string>} - the assistant's reply text
 */
export async function sendChatMessage(message, sessionId) {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, session_id: sessionId }),
  });

  if (!response.ok) {
    throw new Error(`Request failed (HTTP ${response.status})`);
  }

  const data = await response.json();
  return data.response;
}
