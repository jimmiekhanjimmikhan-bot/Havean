// Haven AI endpoint powered by Google Gemini.
// Property records and provider credentials stay server-side.
const LISTINGS_URL = "https://havean-74940-default-rtdb.firebaseio.com/properties.json";
const GEMINI_MODEL = "gemini-3.8-flash";
const LISTINGS_TIMEOUT_MS = 5000;
const GEMINI_TIMEOUT_MS = 20000;

export default async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ provider: "Google Gemini", model: GEMINI_MODEL, configured: Boolean(process.env.GEMINI_API_KEY) });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Haven AI is not configured yet. Add GEMINI_API_KEY in the Vercel project environment variables."
    });
  }

  const question = typeof req.body?.question === "string"
    ? req.body.question.trim().slice(0, 2000)
    : "";
  if (!question) {
    return res.status(400).json({ error: "Tell Haven what kind of property you are looking for." });
  }

  try {
    const listingsResponse = await fetch(LISTINGS_URL, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(LISTINGS_TIMEOUT_MS)
    });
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
    })).filter(p => p.title && raw[p.id]?.active !== false).sort((a,b)=>Number(Boolean(raw[b.id]?.featured))-Number(Boolean(raw[a.id]?.featured))).slice(0, 50);

    const systemInstruction = [
      "You are Haven Realty's intelligent property advisor.",
      "Understand customer requests naturally and ask one brief clarifying question when needed.",
      "Compare and recommend only the supplied Haven property listings.",
      "For each suggested property, explain specific pros and cons based strictly on supplied facts.",
      "Never invent availability, prices, facilities, school distances, neighbourhood facts, yields, or listing details.",
      "If no listing fits, say so and suggest which preference could be relaxed.",
      "Clearly identify demo=true listings as fictional examples, not verified homes for sale.",
      "Do not provide legal, financial, or valuation guarantees.",
      "Use friendly, clear language and readable headings."
    ].join(" ");

    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" +
        GEMINI_MODEL + ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }]
          },
          contents: [{
            role: "user",
            parts: [{
              text: "Customer conversation and latest request:\n" + question +
                "\n\nCurrent published Haven property listings (JSON):\n" +
                JSON.stringify(listings)
            }]
          }],
          generationConfig: {
            thinkingConfig: { thinkingLevel: "LOW" },
            maxOutputTokens: 1100
          }
        }),
        signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS)
      }
    );

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = result?.error?.message || "The Gemini service returned an error.";
      console.error("Gemini API error:", upstream.status, message);
      const friendly = upstream.status === 400
        ? "Gemini rejected the request format or settings. Check the latest Vercel function logs for details."
        : upstream.status === 401
          ? "Gemini API key was rejected. Check that GEMINI_API_KEY is copied correctly in Vercel."
          : upstream.status === 403
          ? "Gemini access is blocked. Check API restrictions, billing and Gemini API access for this key."
          : upstream.status === 404
            ? "The selected Gemini model or API endpoint was not found. Check the model configuration."
            : upstream.status === 429
              ? "Haven AI is receiving too many requests. Check Gemini quota or wait a moment and try again."
              : "Haven AI could not complete that request. Please try again shortly.";
      return res.status(502).json({ error: friendly });
    }

    const answer = (result?.candidates?.[0]?.content?.parts || [])
      .map(part => typeof part.text === "string" ? part.text : "")
      .join("\n")
      .trim();

    if (!answer) {
      return res.status(502).json({ error: "Gemini did not return an answer. Please try again." });
    }

    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({ answer });
  } catch (error) {
    console.error("Haven assistant error:", error);
    if (error?.name === "TimeoutError" || error?.name === "AbortError") return res.status(504).json({ error: "Haven AI took too long to respond. Please try again." });
    return res.status(502).json({
      error: "Haven could not reach the latest listings or AI service. Please try again shortly."
    });
  }
}
