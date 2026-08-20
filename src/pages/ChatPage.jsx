import React, { useEffect, useRef } from "react";
import { useChat } from "../hooks/useChat";
import { downloadChatPDF } from "../services/pdfService";
import "../styles/Chat.css";

function ChatPage() {
  const {
    userInput,
    setUserInput,
    chatHistory,
    selectedLanguage,
    setSelectedLanguage,
    imageURL,
    isLoading,
    handleSubmit,
    handleGenerateImage,
    clearChat,
  } = useChat("en-US");

  // Ref attached to the scrollable chat container so we can drive it programmatically.
  const chatBoxRef = useRef(null);

  /**
   * Auto-scroll effect.
   * Whenever the conversation grows, the typing indicator appears, or an image
   * is injected, we smoothly scroll the chat box to the very bottom so the
   * latest content is always in view.
   */
  useEffect(() => {
    const box = chatBoxRef.current;
    if (!box) return;

    box.scrollTo({
      top: box.scrollHeight,
      behavior: "smooth",
    });
  }, [chatHistory, isLoading, imageURL]);

  const languages = [
    { code: "en-US", name: "English" },
    { code: "ar-SA", name: "Arabic" },
    { code: "fr-FR", name: "French" },
    { code: "es-ES", name: "Spanish" },
    { code: "de-DE", name: "German" },
    { code: "ja-JP", name: "Japanese" },
  ];

  return (
    <div className="chat-container">
      <h1>AI Chat Assistant</h1>

      {/* Language selector */}
      <div className="language-selector">
        <label>Select Language:</label>
        <select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e.target.value)}
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>

      {/* 
        Native <form> gives us Enter-key submission for free, plus built-in 
        accessibility benefits. We stop the default page reload and hand 
        control to the hook.
      */}
      <form
        className="input-section"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <input
          type="text"
          placeholder="Type your question here..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          disabled={isLoading}
        />
        <button
          className="submit-btn"
          type="submit"
          disabled={isLoading || !userInput.trim()}
        >
          {isLoading ? "Sending..." : "Send"}
        </button>
      </form>

      {/* Chat history container — ref'd for auto-scroll. */}
      <div className="chat-history text-box" ref={chatBoxRef}>
        {isLoading && <p className="loading">AI is typing...</p>}

        {chatHistory.length === 0 && !isLoading && <p>No messages yet.</p>}

        {chatHistory.map((entry, idx) => (
          <div
            key={idx}
            className={`message ${entry.role === "user" ? "user" : "ai"}`}
          >
            {entry.content}
          </div>
        ))}

        {imageURL && (
          <img src={imageURL} alt="Generated" className="generated-image" />
        )}
      </div>

      {/* Action buttons */}
      <div className="actions home-buttons">
        <button
          className="pdf-btn"
          onClick={() => downloadChatPDF(chatHistory)}
        >
          Create PDF
        </button>
        <button
          className="submit-btn"
          onClick={() => handleGenerateImage(userInput)}
        >
          Generate Image
        </button>
        <button className="voice-btn" onClick={clearChat}>
          Clear Chat
        </button>
      </div>
    </div>
  );
}

export default ChatPage;