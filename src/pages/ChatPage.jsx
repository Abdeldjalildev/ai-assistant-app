import React, { useEffect, useRef, useState } from "react";
import { useChat } from "../hooks/useChat";
import { downloadChatPDF } from "../services/pdfService";
import { MarkdownMessage } from "../components/MarkdownMessage";
import ChatThreadSidebar from "../components/ChatThreadSidebar";
import { ChatMessageActions } from "../components/ChatMessageActions";
import { useFileAttachments } from "../hooks/useFileAttachments";
import { useTranslation } from "../hooks/useTranslation";
import { PanelLeftOpen } from "lucide-react";
import {
  FiSend,
  FiTrash2,
  FiFileText,
  FiImage,
  FiX,
  FiDownload,
  FiPaperclip,
  FiMenu,
} from "react-icons/fi";

function ChatPage() {
  const { t } = useTranslation();
  const {
    userInput,
    setUserInput,
    chatHistory,
    imageURL,
    isLoading,
    isReady,
    conversations,
    activeId,
    handleSubmit,
    handleGenerateImage,
    clearChat,
    startNewChat,
    switchConversation,
    deleteConversation,
  } = useChat();

  const { files, addFiles, removeFile, clearFiles } = useFileAttachments();
  const fileInputRef = useRef(null);

  const [showImageModal, setShowImageModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const chatBoxRef = useRef(null);

  // Auto-scroll to the latest message whenever history or loading state changes.
  useEffect(() => {
    const box = chatBoxRef.current;
    if (!box) return;
    box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [chatHistory, isLoading, imageURL]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!userInput.trim() && files.length === 0) return;
    handleSubmit({ text: userInput, attachments: files });
    clearFiles();
  };

  const onGenerateImage = () => {
    if (!userInput.trim()) return;
    handleGenerateImage(userInput);
  };

  if (!isReady) {
    return (
      <div className="flex items-center justify-center h-full text-[var(--text-secondary)] animate-pulse">
        {t("chat.loading")}
      </div>
    );
  }

  return (
    <div className="flex h-full gap-0 lg:gap-5 animate-fade-in">
      {/* Sidebar — mobile overlay + desktop collapsible */}
      <ChatThreadSidebar
        conversations={conversations}
        activeId={activeId}
        onSwitch={switchConversation}
        onDelete={deleteConversation}
        onNewChat={startNewChat}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((v) => !v)}
        isCollapsed={sidebarCollapsed}
        onCollapse={() => setSidebarCollapsed(true)}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col gap-3 sm:gap-5 min-w-0 max-w-4xl mx-auto w-full px-3 sm:px-4 lg:px-0">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0 pt-1 sm:pt-2">
          <div className="flex items-center gap-2 min-w-0">
            {/* Mobile hamburger — opens the sidebar overlay */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl glass text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shrink-0"
              aria-label="Open sidebar"
            >
              <FiMenu className="w-5 h-5" />
            </button>

            {/* Desktop expand button — appears only when sidebar is collapsed */}
            {sidebarCollapsed && (
              <button
                type="button"
                onClick={() => setSidebarCollapsed(false)}
                className="hidden lg:flex p-2 rounded-xl glass text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5 transition-colors shrink-0"
                title="Show threads"
              >
                <PanelLeftOpen className="w-5 h-5" />
              </button>
            )}

            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight truncate">
                {t("chat.title")}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5 truncate">
                {activeId ? t("chat.subtitleActive") : t("chat.subtitleInactive")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-3">
            <button
              onClick={() => downloadChatPDF(chatHistory)}
              disabled={chatHistory.length === 0}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-xl glass text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5 transition-all disabled:opacity-30"
              title={t("chat.export")}
            >
              <FiFileText className="w-4 h-4" />
              <span className="hidden sm:inline">{t("chat.export")}</span>
            </button>

            <button
              onClick={clearChat}
              disabled={chatHistory.length === 0}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 rounded-xl glass text-xs sm:text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all disabled:opacity-30"
              title={t("chat.clear")}
            >
              <FiTrash2 className="w-4 h-4" />
              <span className="hidden sm:inline">{t("chat.clear")}</span>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={chatBoxRef}
          className="flex-1 overflow-y-auto rounded-2xl glass p-3 sm:p-5 space-y-3 sm:space-y-5 min-h-0"
        >
          {chatHistory.length === 0 && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center shadow-lg">
                <FiSend className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <p className="text-[var(--text-secondary)] font-medium text-sm sm:text-base">
                  {conversations.length === 0
                    ? t("chat.emptyStateTitle")
                    : t("chat.emptyStateSubtitle")}
                </p>
                <button
                  onClick={startNewChat}
                  className="mt-3 text-sm text-sky-400 hover:underline"
                >
                  {t("chat.startNewChat")}
                </button>
              </div>
            </div>
          )}

          {chatHistory.map((entry, idx) => (
            <div
              key={idx}
              className={`flex ${
                entry.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[92%] sm:max-w-[85%] lg:max-w-[80%] px-4 sm:px-5 py-3 sm:py-4 rounded-2xl text-sm sm:text-[15px] leading-relaxed ${
                  entry.role === "user"
                    ? "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20"
                    : "glass text-[var(--text-primary)]"
                }`}
              >
                {entry.role === "AI" ? (
                  <MarkdownMessage content={entry.content} />
                ) : (
                  <p>{entry.content}</p>
                )}

                {entry.role === "AI" && (
                  <ChatMessageActions text={entry.content} />
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="glass px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl flex items-center gap-2 text-[var(--text-secondary)] text-sm">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce [animation-delay:0.15s]" />
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-bounce [animation-delay:0.3s]" />
              </div>
            </div>
          )}

          {imageURL && (
            <div className="flex justify-start">
              <div
                className="glass p-2.5 sm:p-3 rounded-2xl max-w-xs sm:max-w-sm cursor-pointer hover:scale-[1.02] transition-transform"
                onClick={() => setShowImageModal(true)}
              >
                <img
                  src={imageURL}
                  alt={t("chat.aiGenerated")}
                  className="w-full h-auto rounded-xl object-cover"
                />
                <p className="text-xs text-[var(--text-secondary)] mt-2 text-center">
                  {t("chat.clickToExpand")}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* File Previews */}
        {files.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1 shrink-0">
            {files.map(({ id, file, url }) => (
              <div
                key={id}
                className="relative flex-shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 pr-6"
              >
                {url ? (
                  <img
                    src={url}
                    alt=""
                    className="h-12 w-12 sm:h-14 sm:w-14 object-cover rounded-lg"
                  />
                ) : (
                  <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                    <FiFileText className="h-4 w-4" />
                    <span className="text-xs truncate max-w-[80px]">
                      {file.name}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => removeFile(id)}
                  className="absolute -top-1.5 -right-1.5 p-0.5 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-red-400 transition-colors"
                >
                  <FiX className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <form
          onSubmit={onSubmit}
          className="shrink-0 flex items-center gap-2 sm:gap-3 glass-strong rounded-2xl px-3 sm:px-4 py-2 sm:py-3"
        >
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 sm:p-2.5 rounded-xl text-[var(--text-secondary)] hover:text-sky-400 hover:bg-sky-500/10 transition-all"
            title={t("chat.attachFile")}
          >
            <FiPaperclip className="w-5 h-5" />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              const selected = Array.from(e.target.files || []);
              if (selected.length > 0) addFiles(selected);
              e.target.value = "";
            }}
          />

          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={isLoading}
            placeholder={
              activeId ? t("chat.inputPlaceholder") : t("chat.newChatFirst")
            }
            className="flex-1 bg-transparent outline-none text-sm sm:text-[15px] placeholder:text-[var(--text-secondary)] disabled:opacity-50 min-w-0"
          />

          <button
            type="button"
            onClick={onGenerateImage}
            disabled={isLoading || !userInput.trim() || !activeId}
            className="p-2 sm:p-2.5 rounded-xl text-[var(--text-secondary)] hover:text-purple-400 hover:bg-purple-500/10 transition-all disabled:opacity-40"
            title={t("chat.generateImage")}
          >
            <FiImage className="w-5 h-5" />
          </button>

          <button
            type="submit"
            disabled={isLoading || (!userInput.trim() && files.length === 0)}
            className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-105 transition-all disabled:opacity-40 disabled:hover:scale-100"
          >
            <FiSend className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Image Modal */}
      {showImageModal && imageURL && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setShowImageModal(false)}
        >
          <div className="relative max-w-3xl w-full animate-fade-in">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 sm:-top-12 sm:right-0 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
            >
              <FiX className="w-5 h-5" />
            </button>
            <img
              src={imageURL}
              alt={t("chat.generatedPreview")}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            <a
              href={imageURL}
              download="generated-image.png"
              className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-colors text-sm font-medium"
            >
              <FiDownload className="w-4 h-4" />
              {t("chat.download")}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatPage;