// Haven AI endpoint: property records and provider credentials stay server-side.
const LISTINGS_URL = "https://havean-74940-default-rtdb.firebaseio.com/properties.json";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "Haven AI is getting ready. Please try again shortly." });
  }
  const question = typeof req.body?.question === "string" ? req.body.question.trim().slice(0, 2000) : "";
  if (!question) return res.status(400).json({ error: "Tell Haven what kind of property you are looking for." });

  try {
    const listingsResponse = await fetch(LISTINGS_URL, { headers: { "Accept": "application/json" } });
    if (!listingsResponse.ok) throw new Error("Listings are temporarily unavailable.");
    const raw = await listingsResponse.json() || {};
    const listings = Object.entries(raw).map(([id, p]) => ({
      id,
      title: String(p?.title || "Untitled property").slice(0, 120),
      type: String(p?.type || "").slice(0, 40),
      location: String(p?.location || "").slice(0, 120),
      price: Number(p?.price || 0),
      currency: String(p?.currency || "USD").slice(0, 8),
      bedrooms: Number(p?.beds || 0),
      bathrooms: Number(p?.baths || 0),
      size: String(p?.size || "").slice(0, 60),
      description: String(p?.description || "").slice(0, 500),
      features: Array.isArray(p?.features) ? p.features.slice(0, 12).map(x => String(x).slice(0, 80)) : [],
      monthlyRent: Number(p?.monthlyRent || 0),
      schoolDistanceKm: Number.isFinite(Number(p?.schoolDistanceKm)) ? Number(p.schoolDistanceKm) : null,
      estimatedGrossRentalYieldPercent: Number(p?.rentalYield || 0),
      demo: Boolean(p?.demo),
      status: String(p?.status || "For sale").slice(0, 40)
    })).filter(p => p.title && raw[p.id]?.active !== false).slice(0, 100);

    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions: "You are Haven Realty's intelligent property advisor. Understand the customer's request naturally, ask a brief clarifying question if the request is too vague, and compare only the supplied Haven property listings. Select relevant properties using the full meaning of the request, not keyword-only or fixed rules. For each suggested property, explain specific pros and cons based strictly on the supplied facts. Never invent availability, prices, facilities, school distances, neighbourhood facts, yields, or listing details. If no listing fits, say so and suggest which preference could be relaxed. Clearly mark demo=true listings as fictional examples, not verified homes for sale. Do not provide legal, financial, or valuation guarantees. Use friendly, clear language and headings.",
        input: "Customer request:\n" + question + "\n\nCurrent published property listings (JSON):\n" + JSON.stringify(listings),
        max_output_tokens: 900
      })
    });
    const result = await upstream.json();
    if (!upstream.ok) {
      const message = result?.error?.message || "The AI service returned an error.";
      return res.status(502).json({ error: message.slice(0, 260) });
    }
    const answer = (result.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n").trim();
    if (!answer) return res.status(502).json({ error: "No answer came back. Please try again." });
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ answer });
  } catch (error) {
    return res.status(502).json({ error: "Haven could not reach the latest listings or AI service. Please try again shortly." });
  }
}
