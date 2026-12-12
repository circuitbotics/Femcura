// Vercel serverless function: keeps the Gemini key on the server, never in the page.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY is not set" });
  const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  if (body.length > 20000) return res.status(413).json({ error: "Too large" });
  const models = ["gemini-flash-latest", "gemini-2.5-flash"];
  const urls = key.startsWith("AQ.")
    ? models.map(m => `https://aiplatform.googleapis.com/v1/publishers/google/models/${m}:generateContent`)
    : models.map(m => `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`);
  for (const url of urls) {
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body });
      if (r.ok) { res.setHeader("Content-Type", "application/json"); return res.status(200).send(await r.text()); }
    } catch (e) {}
  }
  return res.status(502).json({ error: "AI unavailable" });
}
