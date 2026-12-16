// Vercel serverless endpoint. Configure OPENAI_API_KEY in Vercel Project Settings > Environment Variables.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "Haven AI is not configured yet. Add OPENAI_API_KEY in Vercel Environment Variables, then redeploy." });
  }
  const question = typeof req.body?.question === "string" ? req.body.question.trim().slice(0, 2000) : "";
  const properties = Array.isArray(req.body?.properties) ? req.body.properties.slice(0, 100) : [];
  if (!question) return res.status(400).json({ error: "Please describe the property you are looking for." });
  const safeProperties = properties.map((p) => ({
    id: String(p.id || "").slice(0, 80),
    title: String(p.title || "Untitled property").slice(0, 120),
    type: String(p.type || "").slice(0, 40),
    area: String(p.area || "").slice(0, 120),
    price: Number(p.price || 0),
    currency: String(p.currency || "USD").slice(0, 8),
    bedrooms: Number(p.beds || 0),
    bathrooms: Number(p.baths || 0),
    description: String(p.description || "").slice(0, 500),
    features: Array.isArray(p.features) ? p.features.slice(0, 12).map(x => String(x).slice(0, 80)) : [],
    monthlyRent: Number(p.monthlyRent || 0),
    schoolDistanceKm: Number.isFinite(Number(p.schoolDistanceKm)) ? Number(p.schoolDistanceKm) : null,
    estimatedGrossRentalYieldPercent: Number(p.rentalYield || 0),
    demo: Boolean(p.demo),
    active: p.active !== false
  })).filter(p => p.active);
  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions: "You are Haven Realty's property-search assistant. Help compare only the supplied property records. Never invent listings, prices, facilities, school distances, rental yields, availability, legal facts, or neighbourhood facts. If the data does not answer a request, say so clearly. Identify matching listings by their exact supplied title and ID. For each relevant listing, explain pros and cons using only supplied facts. Clearly label records with demo=true as fictional demo examples, not real available homes. Do not give financial, legal, or valuation guarantees. Keep the answer concise, structured and helpful.",
        input: "Customer request:\n" + question + "\n\nCurrent Haven property records (JSON):\n" + JSON.stringify(safeProperties),
        max_output_tokens: 700
      })
    });
    const result = await upstream.json();
    if (!upstream.ok) {
      const message = result?.error?.message || "The AI provider returned an error.";
      return res.status(502).json({ error: message.slice(0, 300) });
    }
    const answer = (result.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n").trim();
    if (!answer) return res.status(502).json({ error: "The AI service returned an empty answer. Please try again." });
    return res.status(200).json({ answer });
  } catch (error) {
    return res.status(502).json({ error: "Could not reach the AI service. Please try again shortly." });
  }
}
