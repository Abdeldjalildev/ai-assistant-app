import { useState, useEffect } from "react";
import { useSettings } from "../contexts/SettingsContext";
import "../styles/Settings.css";

function SettingsPage() {
  const { settings, updateSettings } = useSettings();

  // Local form state mirrors context so the user can edit before committing.
  const [form, setForm] = useState({
    darkMode: false,
    language: "en",
    apiKey: "",
    voice: true,
  });

  // Sync form to context whenever settings load or change externally.
  useEffect(() => {
    setForm({
      darkMode: settings.darkMode,
      language: settings.language,
      apiKey: settings.apiKey,
      voice: settings.voice,
    });
  }, [settings]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateSettings(form);
    alert("Settings saved!");
  };

  return (
    <div className="container settings-container">
      <h1>Settings</h1>

      <div className="setting-item">
        <label>Dark Mode</label>
        <input
          type="checkbox"
          checked={form.darkMode}
          onChange={(e) => handleChange("darkMode", e.target.checked)}
        />
      </div>

      <div className="setting-item">
        <label>Language</label>
        <select
          value={form.language}
          onChange={(e) => handleChange("language", e.target.value)}
        >
          <option value="en">English</option>
          <option value="ar">Arabic</option>
          <option value="fr">French</option>
        </select>
      </div>

      <div className="setting-item">
        <label>API Key</label>
        <input
          type="text"
          value={form.apiKey}
          onChange={(e) => handleChange("apiKey", e.target.value)}
          placeholder="Enter your API key..."
        />
      </div>

      <div className="setting-item">
        <label>Voice Assistant</label>
        <input
          type="checkbox"
          checked={form.voice}
          onChange={(e) => handleChange("voice", e.target.checked)}
        />
      </div>

      <button className="save-btn" onClick={handleSave}>
        Save Settings
      </button>
    </div>
  );
}

export default SettingsPage;