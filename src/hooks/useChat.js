// ==========================================
// useChat Hook
// Centralizes chat state, persistence, and AI orchestration.
// ==========================================

import { useState, useEffect, useCallback } from "react";
import { useSettings } from "../contexts/SettingsContext";
import { callGeminiAPI, generateImage } from "../services/geminiService";
import { speakText } from "../services/ttsService";

// Bridges 2-letter settings codes to full BCP-47 locales.
const LOCALE_MAP = {
  en: "en-US",
  ar: "ar-SA",
  fr: "fr-FR",
};

export function useChat(initialLanguage = "en-US") {
  const { settings } = useSettings();

  const [userInput, setUserInput] = useState("");
  const [responseText, setResponseText] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState(initialLanguage);
  const [imageURL, setImageURL] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Keep chat language in sync with global preferences.
  useEffect(() => {
    const mapped = LOCALE_MAP[settings.language] || settings.language || initialLanguage;
    setSelectedLanguage(mapped);
  }, [settings.language, initialLanguage]);

  // Load persisted history safely on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("chatHistory");
      if (!raw) return;

      const savedHistory = JSON.parse(raw);
      if (Array.isArray(savedHistory) && savedHistory.length > 0) {
        setChatHistory(savedHistory);
      }
    } catch (err) {
      console.error("[useChat] Failed to parse chatHistory from localStorage:", err);
      localStorage.removeItem("chatHistory");
    }
  }, []);

  // Persist history whenever it changes.
  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
  }, [chatHistory]);

  /**
   * Sends the current user input to Gemini and updates the conversation.
   */
  const handleSubmit = useCallback(async () => {
    const trimmedInput = userInput.trim();
    if (!trimmedInput) return;

    setIsLoading(true);
    setResponseText("");

    const updatedHistory = [
      ...chatHistory,
      { role: "user", content: trimmedInput },
    ];
    setChatHistory(updatedHistory);

    try {
      const aiResponse = await callGeminiAPI(
        trimmedInput,
        updatedHistory,
        selectedLanguage
      );

      setResponseText(aiResponse);

      const finalHistory = [
        ...updatedHistory,
        { role: "AI", content: aiResponse },
      ];
      setChatHistory(finalHistory);

      speakText(aiResponse, selectedLanguage);
    } catch (err) {
      console.error("[useChat] handleSubmit error:", err);
      const errorMsg = "Sorry, something went wrong. Please try again.";
      setResponseText(errorMsg);
      setChatHistory((prev) => [...prev, { role: "AI", content: errorMsg }]);
    } finally {
      setIsLoading(false);
    }

    setUserInput("");
  }, [userInput, chatHistory, selectedLanguage]);

  /**
   * Generates an image from the provided prompt.
   */
  const handleGenerateImage = useCallback(async (prompt) => {
    if (!prompt?.trim()) return;
    try {
      const url = await generateImage(prompt);
      setImageURL(url);
    } catch (err) {
      console.error("[useChat] Image generation failed:", err);
    }
  }, []);

  /**
   * Wipes all chat state and localStorage.
   */
  const clearChat = useCallback(() => {
    setChatHistory([]);
    setResponseText("");
    setImageURL("");
    localStorage.removeItem("chatHistory");
  }, []);

  return {
    userInput,
    setUserInput,
    responseText,
    chatHistory,
    selectedLanguage,
    setSelectedLanguage,
    imageURL,
    isLoading,
    handleSubmit,
    handleGenerateImage,
    clearChat,
  };
}