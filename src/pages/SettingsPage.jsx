import { useState } from "react";
import { useSettings } from "../hooks/useSettings";
import { useTranslation } from "../hooks/useTranslation";
import {
  FiMoon,
  FiSun,
  FiGlobe,
  FiKey,
  FiMic,
  FiUser,
  FiLogOut,
  FiCheck,
} from "react-icons/fi";

function SettingsPage() {
  const { settings, updateSettings, login, logout } = useSettings();
  const { t } = useTranslation();
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [savedFlash, setSavedFlash] = useState(false);

  const languages = [
    { code: "en", label: "English", flag: "🇺🇸" },
    { code: "ar", label: "العربية", flag: "🇸🇦" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
  ];

  const handleSave = () => {
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (nameInput.trim()) {
      login({ name: nameInput.trim(), email: emailInput.trim() });
      setNameInput("");
      setEmailInput("");
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in pb-12 px-3 sm:px-0">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">{t("settings.title")}</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          {t("settings.subtitle")}
        </p>
      </div>

      <div className="space-y-4 sm:space-y-5">
        {/* Profile */}
        <section className="glass rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 text-white">
              <FiUser className="w-5 h-5" />
            </div>
            <h2 className="text-base sm:text-lg font-semibold">{t("settings.sections.profile")}</h2>
          </div>

          {settings.user ? (
            <div className="flex items-center justify-between glass rounded-xl p-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white font-bold">
                  {settings.user.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="font-medium truncate">{settings.user.name}</p>
                  {settings.user.email && (
                    <p className="text-xs text-[var(--text-secondary)] truncate">
                      {settings.user.email}
                    </p>
                  )}
                  <p className="text-xs text-[var(--text-secondary)]">
                    {t("profile.signedInLocally")}
                  </p>
                </div>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors shrink-0 ml-3"
              >
                <FiLogOut className="w-4 h-4" />
                <span className="hidden sm:inline">{t("profile.signOut")}</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="flex flex-col gap-3">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={t("profile.namePlaceholder")}
                className="flex-1 bg-transparent outline-none text-sm px-4 py-3 rounded-xl glass placeholder:text-[var(--text-secondary)]"
              />
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={t("profile.emailPlaceholder")}
                className="flex-1 bg-transparent outline-none text-sm px-4 py-3 rounded-xl glass placeholder:text-[var(--text-secondary)]"
              />
              <button
                type="submit"
                disabled={!nameInput.trim()}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-medium shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 hover:scale-105 transition-all disabled:opacity-40"
              >
                {t("profile.signIn")}
              </button>
            </form>
          )}
        </section>

        {/* Appearance */}
        <section className="glass rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 text-white">
              {settings.darkMode ? (
                <FiMoon className="w-5 h-5" />
              ) : (
                <FiSun className="w-5 h-5" />
              )}
            </div>
            <h2 className="text-base sm:text-lg font-semibold">{t("settings.sections.appearance")}</h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl glass">
            <div>
              <p className="font-medium text-sm">{t("settings.darkMode")}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {t("settings.darkModeDesc")}
              </p>
            </div>
            <button
              onClick={() => updateSettings({ darkMode: !settings.darkMode })}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 shrink-0 ${
                settings.darkMode ? "bg-sky-500" : "bg-slate-300 dark:bg-slate-600"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${
                  settings.darkMode ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </section>

        {/* Language */}
        <section className="glass rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 text-white">
              <FiGlobe className="w-5 h-5" />
            </div>
            <h2 className="text-base sm:text-lg font-semibold">{t("settings.sections.language")}</h2>
          </div>

          {/* Responsive grid: 1 column on mobile, 3 on sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => updateSettings({ language: lang.code })}
                className={`p-4 rounded-xl text-center transition-all border ${
                  settings.language === lang.code
                    ? "border-sky-500 bg-sky-500/10 text-sky-400"
                    : "border-transparent glass hover:bg-white/5"
                }`}
              >
                <span className="text-2xl mb-1 block">{lang.flag}</span>
                <span className="text-sm font-medium">{lang.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* API Key */}
        <section className="glass rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white">
              <FiKey className="w-5 h-5" />
            </div>
            <h2 className="text-base sm:text-lg font-semibold">{t("settings.sections.apiConfig")}</h2>
          </div>

          <div className="space-y-3">
            <label className="text-sm text-[var(--text-secondary)]">
              {t("settings.apiKeyLabel")}
            </label>
            <input
              type="password"
              value={settings.apiKey}
              onChange={(e) => updateSettings({ apiKey: e.target.value })}
              placeholder={t("settings.apiKeyPlaceholder")}
              className="w-full bg-transparent outline-none text-sm px-4 py-3 rounded-xl glass placeholder:text-[var(--text-secondary)] font-mono"
            />
            <p className="text-xs text-[var(--text-secondary)]">
              {t("settings.apiKeyHelp")}
            </p>
          </div>
        </section>

        {/* Voice */}
        <section className="glass rounded-2xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-rose-400 to-pink-500 text-white">
              <FiMic className="w-5 h-5" />
            </div>
            <h2 className="text-base sm:text-lg font-semibold">{t("settings.sections.voiceAssistant")}</h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl glass">
            <div>
              <p className="font-medium text-sm">{t("settings.enableVoice")}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {t("settings.enableVoiceDesc")}
              </p>
            </div>
            <button
              onClick={() => updateSettings({ voice: !settings.voice })}
              className={`relative w-14 h-8 rounded-full transition-colors duration-300 shrink-0 ${
                settings.voice ? "bg-sky-500" : "bg-slate-300 dark:bg-slate-600"
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${
                  settings.voice ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </section>

        {/* Save */}
        <button
                  onClick={handleSave}
         className={`w-full py-3 sm:py-3.5 rounded-xl text-sm font-semibold shadow-lg transition-all ${
           savedFlash
             ? "bg-emerald-500 text-white shadow-emerald-500/20"
             : "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sky-500/20 hover:shadow-sky-500/30 hover:scale-[1.01]"
         }`}
       >
         {savedFlash ? (
           <span className="flex items-center justify-center gap-2">
             <FiCheck className="w-4 h-4" />
             {t("settings.savedSuccessfully")}
           </span>
         ) : (
           t("settings.saveChanges")
         )}
       </button>
     </div>
   </div>
 );
}

export default SettingsPage;