import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY, // ✅ correct env var
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return res.status(200).json({
      text: response.text,
    });
  } catch (err) {
    console.error(err);

    if (err.statusCode === 403) {
      return res.status(403).json({ error: "API access forbidden" });
    }

    if (err.statusCode === 429) {
      return res.status(429).json({ error: "Rate limit exceeded" });
    }

    return res.status(500).json({ error: "AI failed" });
  }
}
