import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../hooks/useSettings";
import { useTranslation } from "../hooks/useTranslation";
import { callGeminiAPI } from "../services/geminiService";
import { speakText } from "../services/ttsService";
import { cleanTextForSpeech } from "../utils/cleanTextForSpeech";
import { FiMic, FiMicOff, FiMessageSquare, FiVolume2 } from "react-icons/fi";

const LOCALE_MAP = {
  en: "en-US",
  ar: "ar-SA",
  fr: "fr-FR",
};

function VoicePage() {
  const { t } = useTranslation();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [voiceResponse, setVoiceResponse] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const voiceLang = LOCALE_MAP[settings.language] || settings.language || "en-US";

  function handleVoice() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(t("voice.notSupported"));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = voiceLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);
      setIsProcessing(true);

      try {
        const answer = await callGeminiAPI(transcript, [], voiceLang);
        setVoiceResponse(answer);
        if (settings.voice) speakText(cleanTextForSpeech(answer), voiceLang);
      } catch (err) {
        console.error("[VoicePage] Gemini request failed:", err);
        const fallback = t("voice.processError");
        setVoiceResponse(fallback);
        if (settings.voice) speakText(cleanTextForSpeech(fallback), voiceLang);
      } finally {
        setIsProcessing(false);
      }
    };

    recognition.onerror = (event) => {
      console.error("[VoicePage] Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.start();
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      {/* Main Voice Orb */}
      <div className="relative mb-10">
        <div
          className={`w-32 h-32 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center shadow-2xl transition-all duration-500 ${
            isListening
              ? "scale-110 shadow-sky-500/40 animate-pulse"
              : "hover:scale-105 cursor-pointer"
          }`}
          onClick={!isListening ? handleVoice : undefined}
        >
          {isListening ? (
            <FiMic className="w-10 h-10 text-white" />
          ) : (
            <FiMicOff className="w-10 h-10 text-white/80" />
          )}
        </div>

        {isListening && (
          <>
            <span className="absolute inset-0 rounded-full border border-sky-400/30 animate-ping" />
            <span className="absolute inset-[-12px] rounded-full border border-sky-400/20 animate-ping [animation-delay:0.3s]" />
          </>
        )}
      </div>

      <h1 className="text-2xl font-bold mb-2">{t("voice.title")}</h1>
      <p className="text-sm text-[var(--text-secondary)] text-center max-w-sm mb-8">
        {t("voice.subtitle")}
      </p>

      {/* Status */}
      <div className="h-8 mb-6">
        {isListening && (
          <span className="text-sm font-medium text-sky-400 animate-pulse">
            {t("voice.listening")}
          </span>
        )}
        {isProcessing && !isListening && (
          <span className="text-sm font-medium text-[var(--text-secondary)]">
            {t("voice.processing")}
          </span>
        )}
      </div>

      {/* Transcript */}
      {text && (
        <div className="w-full glass rounded-2xl p-5 mb-4 animate-fade-in">
          <p className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1 font-medium">
            {t("voice.youSaid")}
          </p>
          <p className="text-[var(--text-primary)]">{text}</p>
        </div>
      )}

      {/* Response */}
      {voiceResponse && (
        <div className="w-full glass rounded-2xl p-5 mb-6 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <FiVolume2 className="w-4 h-4 text-sky-400" />
            <p className="text-xs uppercase tracking-wider text-sky-400 font-medium">
              {t("voice.aiResponse")}
            </p>
          </div>
          <p className="text-[var(--text-primary)] leading-relaxed">
            {voiceResponse}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleVoice}
          disabled={isListening}
          className={`px-6 py-3 rounded-xl font-medium text-sm transition-all shadow-lg ${
            isListening
              ? "bg-red-500/10 text-red-400 cursor-not-allowed"
              : "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sky-500/20 hover:shadow-sky-500/30 hover:scale-105"
          }`}
        >
          {isListening ? t("voice.listening") : t("voice.tapToSpeak")}
        </button>

        <button
          onClick={() => navigate("/chat")}
          className="flex items-center gap-2 px-5 py-3 rounded-xl glass text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5 transition-all"
        >
          <FiMessageSquare className="w-4 h-4" />
          {t("voice.openChat")}
        </button>
      </div>
    </div>
  );
}

export default VoicePage;