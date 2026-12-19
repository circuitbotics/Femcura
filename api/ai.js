// Vercel serverless function: keeps the Gemini key on the server, never in the page.
// Must live at /api/ai.js in the repo so it is served at /api/ai.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY is not set" });
  const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  if (body.length > 20000) return res.status(413).json({ error: "Too large" });

  const models = ["gemini-flash-latest", "gemini-2.5-flash"];
  const urls = key.startsWith("AQ.")
    ? models.map(m => `https://aiplatform.googleapis.com/v1/publishers/google/models/${m}:generateContent`)
    : models.map(m => `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`);

  const errors = [];
  for (const url of urls) {
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body
      });
      const text = await r.text();
      if (r.ok) {
        res.setHeader("Content-Type", "application/json");
        return res.status(200).send(text);
      }
      // Shows up in Vercel -> Deployments -> Logs
      console.error("Gemini error", r.status, url, text.slice(0, 500));
      errors.push({ url, status: r.status, detail: text.slice(0, 300) });
    } catch (e) {
      console.error("Gemini fetch failed", url, String(e));
      errors.push({ url, error: String(e) });
    }
  }
  return res.status(502).json({ error: "AI unavailable", attempts: errors });
}
