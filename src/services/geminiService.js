// ==========================================
// Gemini Service
// Handles all communication with Google's Gemini API.
// ==========================================

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

/**
 * Sends a chat prompt to the Gemini API, including full conversation history.
 *
 * @param {string} input - The current user message.
 * @param {Array<{role: string, content: string}>} history - Previous chat turns.
 * @param {string} language - BCP-47 language code (e.g. "en-US", "ar-SA").
 * @returns {Promise<string>} The AI-generated text response.
 */
export async function callGeminiAPI(input, history = [], language = "en-US") {
  if (!API_KEY) {
    throw new Error(
      "Missing Gemini API key. Ensure VITE_GEMINI_API_KEY is set in your .env file."
    );
  }

  // Map internal history format to Gemini's expected payload shape.
  // Gemini expects roles: "user" | "model".
  const contents = history.map((entry) => ({
    role: entry.role === "user" ? "user" : "model",
    parts: [{ text: entry.content }],
  }));

  // Append the latest user message.
  contents.push({
    role: "user",
    parts: [{ text: input }],
  });

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          systemInstruction: {
            parts: [
              {
                text: `You are a helpful AI assistant. Respond naturally in the language matching the locale ${language}.`,
              },
            ],
          },
        }),
      }
    );

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(
        errorBody.error?.message || `Gemini API returned ${response.status}`
      );
    }

    const data = await response.json();
    return (
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "I don't have an answer for that."
    );
  } catch (err) {
    console.error("[geminiService] callGeminiAPI failed:", err);
    throw err; // Let the hook decide how to surface this to the UI.
  }
}

/**
 * Placeholder image generation service.
 * NOTE: Replace the endpoint below with your actual image provider (e.g., Stability AI, OpenAI DALL·E).
 */
export async function generateImage(prompt) {
  if (!prompt?.trim()) {
    throw new Error("Prompt is required for image generation.");
  }

  const response = await fetch(
    "https://api.image-generation.com/v1/generate",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({ prompt }),
    }
  );

  if (!response.ok) {
    throw new Error(`Image generation request failed: ${response.status}`);
  }

  const data = await response.json();
  return data.image_url;
}