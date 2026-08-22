/**
 * Strips Markdown, URLs, and formatting symbols to produce
 * clean, speech-ready plain text.
 */
export function cleanTextForSpeech(text) {
  if (!text) return "";

  return (
    text
      // Remove fenced code blocks (replace with brief cue)
      .replace(/```[\s\S]*?```/g, " [code snippet] ")
      // Remove inline code backticks but keep inner text
      .replace(/`([^`]+)`/g, "$1")
      // Convert Markdown links [text](url) to just text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      // Remove raw URLs entirely
      .replace(/https?:\/\/\S+/g, "")
      // Remove heading markers
      .replace(/^#{1,6}\s+/gm, "")
      // Remove list bullets, blockquote arrows
      .replace(/^[\s]*[-*+>]\s+/gm, "")
      // Remove bold/italic wrappers but preserve text
      .replace(/(\*\*|__)(.*?)\1/g, "$2")
      .replace(/(\*|_)(.*?)\1/g, "$2")
      // Remove strikethrough
      .replace(/~~(.*?)~~/g, "$1")
      // Collapse multiple whitespace/newlines into single spaces
      .replace(/\s+/g, " ")
      .trim()
  );
}