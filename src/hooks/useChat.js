import { useState, useEffect, useCallback } from "react";
import { useSettings } from "./useSettings";
import { useConversations } from "./useConversations";
import { callGeminiAPI, generateImage } from "../services/geminiService";

const LOCALE_MAP = {
  en: "en-US",
  ar: "ar-SA",
  fr: "fr-FR",
};

/**
 * Orchestrates user input, AI responses, and image generation
 * against the active conversation thread.
 * TTS is manual only — no automatic speech on response arrival.
 */
export function useChat() {
  const { settings } = useSettings();
  const {
    conversations,
    activeId,
    activeConversation,
    isReady,
    createConversation,
    switchConversation,
    deleteConversation,
    updateMessages,
    updateTitle,
  } = useConversations();

  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [imageURL, setImageURL] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en-US");

  // Keep chat language in sync with global settings.
  useEffect(() => {
    const mapped = LOCALE_MAP[settings.language] || settings.language || "en-US";
    setSelectedLanguage(mapped);
  }, [settings.language]);

  // Derived message history from the active thread.
  const chatHistory = activeConversation?.messages || [];

  /**
   * Sends the user's message to Gemini and appends the AI reply
   * to the active conversation. Auto-creates a thread if none exists.
   */
  const handleSubmit = useCallback(async (payload = {}) => {
    const text = payload?.text ?? userInput;
    const attachments = payload?.attachments || [];
    const trimmed = text.trim();

    if ((!trimmed && attachments.length === 0) || isLoading) return;

    setIsLoading(true);

    // If the user hasn't opened a thread yet, create one on-the-fly.
    let targetId = activeId;
    let targetMessages = activeConversation?.messages || [];

    if (!targetId) {
      targetId = await createConversation(trimmed.slice(0, 40) || "New Chat");
      targetMessages = [];
    }

    const userMsg = {
      role: "user",
      content: trimmed,
      attachments,
      timestamp: Date.now(),
    };
    const withUser = [...targetMessages, userMsg];

    // Optimistically persist the user turn.
    await updateMessages(targetId, withUser);

    try {
      const aiResponse = await callGeminiAPI(
        trimmed,
        withUser,
        selectedLanguage,
        attachments
      );

      const aiMsg = {
        role: "AI",
        content: aiResponse,
        timestamp: Date.now(),
      };
      await updateMessages(targetId, [...withUser, aiMsg]);

      // Auto-rename the thread from the first user message.
      const conv = conversations.find((c) => c.id === targetId);
      if (conv?.title === "New Chat" && targetMessages.length === 0) {
        await updateTitle(targetId, trimmed.slice(0, 40) || "Attachment");
      }
    } catch (err) {
      console.error("[useChat] Submit error:", err);
      const errorMsg = "Sorry, something went wrong. Please try again.";
      await updateMessages(targetId, [
        ...withUser,
        { role: "AI", content: errorMsg, timestamp: Date.now() },
      ]);
    } finally {
      setIsLoading(false);
    }

    setUserInput("");
  }, [
    userInput,
    isLoading,
    activeId,
    activeConversation,
    conversations,
    selectedLanguage,
    createConversation,
    updateMessages,
    updateTitle,
  ]);

  /** Generates an image from the current prompt. */
  const handleGenerateImage = useCallback(
    async (prompt) => {
      if (!prompt?.trim()) return;
      try {
        const url = await generateImage(prompt);
        setImageURL(url);
      } catch (err) {
        console.error("[useChat] Image generation failed:", err);
      }
    },
    []
  );

  /** Clears messages in the active thread. */
  const clearChat = useCallback(async () => {
    if (activeId) await updateMessages(activeId, []);
    setImageURL("");
  }, [activeId, updateMessages]);

  /** Starts a fresh conversation. */
  const startNewChat = useCallback(async () => {
    await createConversation("New Chat");
    setImageURL("");
  }, [createConversation]);

  return {
    userInput,
    setUserInput,
    chatHistory,
    selectedLanguage,
    imageURL,
    isLoading,
    isReady,
    conversations,
    activeId,
    activeConversation,
    handleSubmit,
    handleGenerateImage,
    clearChat,
    startNewChat,
    switchConversation,
    deleteConversation,
  };
}