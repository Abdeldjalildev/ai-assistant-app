import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error(
    "[geminiService] VITE_GEMINI_API_KEY is missing. Add it to your .env file."
  );
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Converts a File/Blob to a Gemini inlineData part.
 */
function fileToInlineData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result.split(",")[1];
      resolve({
        inlineData: {
          mimeType: file.type || "application/octet-stream",
          data: base64,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Sends a conversational prompt to Gemini with full history, locale awareness,
 * and optional file attachments (images, PDFs, etc.).
 *
 * @param {string} input - Current user text
 * @param {Array} history - Previous messages
 * @param {string} language - Locale string
 * @param {Array} attachments - Current turn file attachments [{ file: File, ... }]
 */
export async function callGeminiAPI(
  input,
  history = [],
  language = "en-US",
  attachments = []
) {
  if (!API_KEY) throw new Error("Missing Gemini API key.");

  const contents = [];

  // Map historical messages (including their attachments if any)
  for (const entry of history) {
    const parts = [{ text: entry.content || "" }];
    if (entry.attachments?.length > 0) {
      for (const att of entry.attachments) {
        if (att?.file) {
          const inline = await fileToInlineData(att.file);
          parts.push(inline);
        }
      }
    }
    contents.push({
      role: entry.role === "user" ? "user" : "model",
      parts,
    });
  }

  // Current turn
  const currentParts = [{ text: input }];
  if (attachments?.length > 0) {
    for (const att of attachments) {
      if (att?.file) {
        const inline = await fileToInlineData(att.file);
        currentParts.push(inline);
      }
    }
  }
  contents.push({ role: "user", parts: currentParts });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction: {
          parts: [
            {
              text: `You are a helpful AI assistant. Respond naturally in the language matching the locale ${language}.`,
            },
          ],
        },
      },
    });

    return response.text?.trim() || "I don't have an answer for that.";
  } catch (err) {
    console.error("[geminiService] callGeminiAPI failed:", err);
    throw err;
  }
}

/**
 * Generates an image via Imagen.
 * Returns a base64 data URL ready for <img src="...">.
 */
export async function generateImage(prompt) {
  if (!API_KEY) throw new Error("Missing Gemini API key.");
  if (!prompt?.trim()) throw new Error("Prompt is required.");

  try {
    const response = await ai.models.generateContent({
      model: "imagen-3.0-generate-002",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const candidate = response.candidates?.[0];
    const part = candidate?.content?.parts?.[0];

    if (part?.inlineData?.data) {
      const mime = part.inlineData.mimeType || "image/png";
      return `data:${mime};base64,${part.inlineData.data}`;
    }

    throw new Error("No image data returned from Imagen.");
  } catch (err) {
    console.error("[geminiService] generateImage failed:", err);
    throw err;
  }
}