import { useState } from "react";
import { FiVolume2, FiSquare, FiCopy, FiCheck } from "react-icons/fi";
import { useTextToSpeech } from "../hooks/useTextToSpeech";
import { useTranslation } from "../hooks/useTranslation";
import { cleanTextForSpeech } from "../utils/cleanTextForSpeech";

export const ChatMessageActions = ({ text }) => {
  const { t } = useTranslation();
  const { speak, stop, isSpeaking } = useTextToSpeech();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(cleanTextForSpeech(text));
    }
  };

  return (
    <div className="flex items-center gap-1 mt-2 pt-2 border-t border-[var(--border)]/30">
      <button
        onClick={handleSpeak}
        className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] transition-colors"
        title={isSpeaking ? t("chat.stop") : t("chat.readAloud")}
      >
        {isSpeaking ? (
          <FiSquare className="h-3.5 w-3.5" />
        ) : (
          <FiVolume2 className="h-3.5 w-3.5" />
        )}
      </button>
      <button
        onClick={handleCopy}
        className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] transition-colors"
        title={t("chat.copy")}
      >
        {copied ? (
          <FiCheck className="h-3.5 w-3.5 text-green-400" />
        ) : (
          <FiCopy className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
};