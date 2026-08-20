// ==========================================
// Text-to-Speech Service
// Thin wrapper around the Web Speech API.
// ==========================================

/**
 * Speaks the provided text using the browser's native speech synthesis.
 *
 * @param {string} text - The text to vocalize.
 * @param {string} selectedLanguage - BCP-47 language code (defaults to "en-US").
 */
export function speakText(text, selectedLanguage = "en-US") {
  if (!text) return;

  // Prevent utterance queue buildup if the user triggers speech rapidly.
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = selectedLanguage;
  speechSynthesis.speak(utterance);
}

