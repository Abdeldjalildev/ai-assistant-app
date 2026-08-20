import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../contexts/SettingsContext";
import { callGeminiAPI } from "../services/geminiService";
import { speakText } from "../services/ttsService";
import "../styles/Voice.css";

// Bridges 2-letter settings codes to BCP-47 locales used by the Web Speech API.
const LOCALE_MAP = {
  en: "en-US",
  ar: "ar-SA",
  fr: "fr-FR",
};

function VoicePage() {
  const [text, setText] = useState("");
  const [voiceResponse, setVoiceResponse] = useState("");
  const [isListening, setIsListening] = useState(false);
  const { settings } = useSettings();
  const navigate = useNavigate();

  // Derive the active speech locale from global settings.
  const voiceLang = LOCALE_MAP[settings.language] || settings.language || "en-US";

  function handleVoice() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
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

      try {
        const answer = await callGeminiAPI(transcript);
        setVoiceResponse(answer);
        speakText(answer, voiceLang);
      } catch (err) {
        console.error("[VoicePage] Gemini request failed:", err);
        const fallback = "Sorry, I couldn't process that. Please try again.";
        setVoiceResponse(fallback);
        speakText(fallback, voiceLang);
      }
    };

    recognition.onerror = (event) => {
      console.error("[VoicePage] Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.start();
  }

  return (
    <div className="container">
      <h1>Quick Voice Question</h1>

      <button
        onClick={handleVoice}
        className="voice-btn"
        disabled={isListening}
      >
        {isListening ? "Listening..." : "Use Voice"}
      </button>

      <p>{text || "Speak something..."}</p>

      <button onClick={() => navigate("/chat")} className="submit-btn">
        Open AI Chat Assistant
      </button>

      <div className="text-box voice-response-box">
        {voiceResponse && (
          <p>
            <strong>AI:</strong> {voiceResponse}
          </p>
        )}
      </div>
    </div>
  );
}

export default VoicePage;