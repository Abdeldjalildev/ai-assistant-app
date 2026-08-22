// ==========================================
// Text-to-Speech Service
// Includes a markdown stripper so the AI doesn't read
// hashtags, asterisks, or backticks aloud.
// ==========================================

/**
 * Strips common Markdown syntax so speech sounds natural.
 * Handles headings, bold/italic, inline code, code blocks, links, and blockquotes.
 *
 * @param {string} text - Raw markdown text.
 * @returns {string} Clean plain text suitable for TTS.
 */
export function sanitizeMarkdownForSpeech(text) {
  if (!text) return "";

  return (
    text
      // Remove fenced code blocks entirely (```lang ... ```)
      .replace(/```[\s\S]*?```/g, " ")
      // Remove inline code backticks
      .replace(/`([^`]+)`/g, "$1")
      // Remove heading markers
      .replace(/^#{1,6}\s+/gm, "")
      // Remove bold/italic asterisks and underscores
      .replace(/(\*\*|__)(.*?)\1/g, "$2")
      .replace(/(\*|_)(.*?)\1/g, "$2")
      // Convert markdown links [text](url) → text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      // Remove blockquote markers
      .replace(/^>\s?/gm, "")
      // Remove horizontal rules
      .replace(/^---+$/gm, "")
      // Remove images ![alt](url) → alt
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
      // Collapse multiple spaces/newlines
      .replace(/\s+/g, " ")
      .trim()
  );
}

/**
 * Speaks the provided text using the browser's native speech synthesis.
 * Markdown is sanitized before vocalization.
 *
 * @param {string} text - The text to vocalize.
 * @param {string} selectedLanguage - BCP-47 language code.
 */
export function speakText(text, selectedLanguage = "en-US") {
  if (!text) return;

  const cleanText = sanitizeMarkdownForSpeech(text);

  // Prevent utterance queue buildup if the user triggers speech rapidly.
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = selectedLanguage;
  speechSynthesis.speak(utterance);
}

