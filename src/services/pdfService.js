import jsPDF from "jspdf";

// ==========================================
// PDF Export Service
// Exports chat history to a paginated, text-wrapped PDF.
// ==========================================

const MARGIN = 10;
const LINE_HEIGHT = 7;
const PAGE_BOTTOM_THRESHOLD = 20; // Safety margin before forcing a page break.

/**
 * Exports the provided chat history to a downloadable PDF.
 *
 * @param {Array<{role: string, content: string}>} chatHistory - Full conversation.
 */
export function downloadChatPDF(chatHistory) {
  if (!chatHistory || chatHistory.length === 0) {
    alert("No chat history to export.");
    return;
  }

  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxTextWidth = pageWidth - MARGIN * 2;

  let cursorY = MARGIN + 5;

  chatHistory.forEach((entry) => {
    const label = entry.role === "user" ? "You" : "AI";
    const fullText = `${label}: ${entry.content}`;
    const lines = doc.splitTextToSize(fullText, maxTextWidth);

    lines.forEach((line) => {
      if (cursorY + LINE_HEIGHT > pageHeight - PAGE_BOTTOM_THRESHOLD) {
        doc.addPage();
        cursorY = MARGIN + 5;
      }
      doc.text(line, MARGIN, cursorY);
      cursorY += LINE_HEIGHT;
    });

    // Breathing room between messages.
    cursorY += 3;
  });

  doc.save("chat_history.pdf");
}