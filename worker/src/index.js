const ALLOWED_ORIGIN = "https://rayaansyed.github.io";
const MODES = {
  analyze: "Analyze the passage deeply. Return clear sections: Overall meaning, topic, intent, tone and emotions, key arguments or claims, important details, ambiguity or uncertainty, and a concise takeaway. Distinguish explicit facts from interpretations.",
  sentiment: "Analyze sentiment in context. Explain overall sentiment, mixed emotions, sarcasm, negation, target of sentiment, and evidence from the text. Do not rely on isolated positive/negative words.",
  summarize: "Write a faithful, concise abstractive summary. Preserve important facts, names, dates, caveats and conclusions. Do not invent details.",
  entities: "Extract named entities and relationships. Group people, organizations, locations, dates, products, events and other entities. Include the role or relationship supported by the passage. Mark uncertainty.",
  intent: "Identify the author's likely intent, audience, main topic, key claims, assumptions and any call to action. Separate evidence from inference.",
  improve: "Improve the writing for clarity, grammar, flow and professionalism while preserving the author's meaning. Return the revised text followed by a short list of meaningful changes.",
  ask: "Answer the user's question using only the supplied passage as evidence. If the passage does not contain the answer, say so clearly. Quote or point to the relevant detail."
};
const cors = origin => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});
function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cors(origin) }
  });
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = origin === ALLOWED_ORIGIN || origin === "http://localhost:8000" || origin === "http://127.0.0.1:8000";
    if (!allowed) return new Response("Origin not allowed", { status: 403 });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== "POST") return json({ error: "Use POST for AI requests." }, 405, origin);
    if (!env.OPENAI_API_KEY) return json({ error: "The server is missing its OPENAI_API_KEY secret. Add it in Cloudflare Worker settings." }, 503, origin);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Request body must be valid JSON." }, 400, origin); }
    const mode = String(body.mode || "analyze");
    const text = String(body.text || "").trim();
    const question = String(body.question || "").trim();
    if (!MODES[mode]) return json({ error: "Unsupported AI mode." }, 400, origin);
    if (!text || text.length > 12000) return json({ error: "Provide text between 1 and 12,000 characters." }, 400, origin);
    if (mode === "ask" && !question) return json({ error: "Add a question about your text." }, 400, origin);
    const userContent = mode === "ask" ? "PASSAGE:\n" + text + "\n\nQUESTION:\n" + question : "PASSAGE:\n" + text;
    try {
      const upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { "Authorization": "Bearer " + env.OPENAI_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-6.2-astra",
          instructions: MODES[mode] + " Be accurate, concise, structured and transparent about uncertainty. Never invent facts absent from the passage.",
          input: userContent,
          max_output_tokens: 1400
        })
      });
      const data = await upstream.json();
      if (!upstream.ok) {
        const message = data?.error?.message || "The language model API request failed.";
        return json({ error: message }, upstream.status === 429 ? 429 : 502, origin);
      }
      const output = data.output_text || (data.output || []).flatMap(item => item.content || []).filter(item => item.type === "output_text").map(item => item.text).join("\n");
      if (!output) return json({ error: "The model returned an empty response. Please try again." }, 502, origin);
      return json({ output, model: env.OPENAI_MODEL || "gpt-6.2-astra" }, 200, origin);
    } catch {
      return json({ error: "Could not reach the model provider. Check the Worker and try again." }, 502, origin);
    }
  }
};
