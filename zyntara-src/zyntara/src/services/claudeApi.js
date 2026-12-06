// ─── Claude Streaming API ───────────────────────────────────────────────────
// All Anthropic API logic lives here. Components never call fetch() directly.

const API_URL   = "https://api.anthropic.com/v1/messages";
const MODEL     = "claude-sonnet-4-6";
const MAX_TOKENS = 1000;

/**
 * Stream a response from Claude.
 * @param {Array<{role:string, content:string}>} messages  - conversation history
 * @param {string}   systemPrompt  - agent system prompt
 * @param {Function} onChunk       - called with growing partial string on each token
 * @returns {Promise<string>}      - final complete response
 */
export async function callClaude(messages, systemPrompt, onChunk) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: systemPrompt,
      stream: true,
      messages,
    }),
  });

  if (!response.ok) {
    throw new Error(`API ${response.status}: ${response.statusText}`);
  }

  const reader  = response.body.getReader();
  const decoder = new TextDecoder();
  let fullText  = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const lines = decoder.decode(value).split("\n").filter(l => l.startsWith("data: "));
    for (const line of lines) {
      try {
        const json = JSON.parse(line.slice(6));
        if (json.type === "content_block_delta" && json.delta?.text) {
          fullText += json.delta.text;
          onChunk(fullText);
        }
      } catch { /* ignore malformed SSE frames */ }
    }
  }

  return fullText;
}
