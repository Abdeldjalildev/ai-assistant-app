
import { useState } from "react";
import { Volume2, Square, Copy, Check, FileText, Search } from "lucide-react";
import { useTextToSpeech } from "../hooks/useTextToSpeech";
import { useTranslation } from "../hooks/useTranslation";

export const ChatMessage = ({ message }) => {
  const { t } = useTranslation();
  const { speak, stop, isSpeaking } = useTextToSpeech();
  const [copied, setCopied] = useState(false);

  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";

  const allText = message.content
    .filter((c) => c.type === "text")
    .map((c) => c.text)
    .join(" ");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(allText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(allText);
    }
  };

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`relative max-w-[85%] lg:max-w-[75%] rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-indigo-600 text-white rounded-br-md"
            : "bg-[var(--accent)] border border-[var(--border)] text-[var(--foreground)] rounded-bl-md"
        }`}
      >
        {/* Web search badge */}
        {message.metadata?.tool === "web_search" && (
          <div className="flex items-center gap-1.5 mb-2 text-xs font-medium text-indigo-500 bg-indigo-500/10 w-fit px-2 py-1 rounded-md">
            <Search className="h-3 w-3" />
            Web search
          </div>
        )}

        {/* Content parts */}
        <div className="space-y-3">
          {message.content.map((part, idx) => {
            if (part.type === "text") {
              return (
                <p key={idx} className="text-sm leading-relaxed whitespace-pre-wrap">
                  {part.text}
                </p>
              );
            }
            if (part.type === "image_url") {
              return (
                <img
                  key={idx}
                  src={part.image_url.url}
                  alt="AI generated"
                  className="rounded-lg max-w-full border border-[var(--border)]"
                  loading="lazy"
                />
              );
            }
            if (part.type === "file") {
              return (
                <a
                  key={idx}
                  href={part.file.url}
                  download={part.file.name}
                  className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-xs text-[var(--foreground)] hover:bg-[var(--accent)] transition-colors w-fit"
                >
                  <FileText className="h-4 w-4 text-[var(--muted-foreground)]" />
                  <span className="font-medium">{part.file.name}</span>
                  <span className="text-[var(--muted-foreground)]">
                    {(part.file.size / 1024).toFixed(1)} KB
                  </span>
                </a>
              );
            }
            return null;
          })}
        </div>

        {/* Actions */}
        {isAssistant && (
          <div className="flex items-center gap-1 mt-2 pt-2 border-t border-[var(--border)]/30">
            <button
              onClick={handleSpeak}
              className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--muted-foreground)] hover:bg-[var(--background)] hover:text-[var(--foreground)] transition-colors"
              title={isSpeaking ? t("chat.stop") : t("chat.send")}
            >
              {isSpeaking ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={handleCopy}
              className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--muted-foreground)] hover:bg-[var(--background)] hover:text-[var(--foreground)] transition-colors"
              title={t("chat.copy")}
            >
              {copied ? <Check className="h-3.5 w-3.5 text-green-500" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};