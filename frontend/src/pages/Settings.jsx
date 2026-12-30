
import { useState, useEffect } from "react";
import {
  UserRound,
  Bot,
  FileText,
  Save,
  RotateCcw,
} from "lucide-react";

const defaultSettings = {
  fullName: "Arjun M",
  email: "",
  organization: "",
  responseStyle: "balanced",
  aiModel: "default",
  temperature: 0.7,
  chunkSize: 1000,
  autoProcessing: true,
};

function Settings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("enterprise-ai-settings");

    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  };

  const handleSave = (event) => {
    event.preventDefault();

    localStorage.setItem(
      "enterprise-ai-settings",
      JSON.stringify(settings)
    );

    setMessage("Settings saved successfully!");
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    localStorage.removeItem("enterprise-ai-settings");
    setMessage("Settings restored to default.");
  };

  return (
    <div className="settings-page">

      <div className="settings-heading">
        <div>
          <span className="welcome-tag">WORKSPACE CONFIGURATION</span>
          <h1>Settings</h1>
          <p>Manage your account and AI assistant preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSave}>

        {/* PROFILE SETTINGS */}

        <section className="settings-card">

          <div className="settings-section-heading">
            <div className="settings-icon">
              <UserRound size={21} />
            </div>

            <div>
              <h2>Profile Information</h2>
              <p>Manage your personal and organization details.</p>
            </div>
          </div>

          <div className="settings-fields">

            <div className="settings-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={settings.fullName}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>

            <div className="settings-field full-width">
              <label>Organization</label>
              <input
                type="text"
                name="organization"
                value={settings.organization}
                onChange={handleChange}
                placeholder="Enter organization name"
              />
            </div>

          </div>
        </section>

        {/* AI PREFERENCES */}

        <section className="settings-card">

          <div className="settings-section-heading">
            <div className="settings-icon">
              <Bot size={21} />
            </div>

            <div>
              <h2>AI Assistant Preferences</h2>
              <p>Configure how the AI assistant responds.</p>
            </div>
          </div>

          <div className="settings-fields">

            <div className="settings-field">
              <label>AI Model</label>

              <select
                name="aiModel"
                value={settings.aiModel}
                onChange={handleChange}
              >
                <option value="default">Default Model</option>
                <option value="gemini">Gemini</option>
                <option value="openai">OpenAI</option>
              </select>
            </div>

            <div className="settings-field">
              <label>Response Style</label>

              <select
                name="responseStyle"
                value={settings.responseStyle}
                onChange={handleChange}
              >
                <option value="balanced">Balanced</option>
                <option value="concise">Concise</option>
                <option value="detailed">Detailed</option>
              </select>
            </div>

            <div className="settings-field full-width">
              <label>
                Temperature: {Number(settings.temperature).toFixed(1)}
              </label>

              <input
                type="range"
                name="temperature"
                min="0"
                max="1"
                step="0.1"
                value={settings.temperature}
                onChange={handleChange}
              />

              <small>
                Lower values produce more consistent responses.
                Higher values allow more creative responses.
              </small>
            </div>

          </div>
        </section>

        {/* DOCUMENT SETTINGS */}

        <section className="settings-card">

          <div className="settings-section-heading">
            <div className="settings-icon">
              <FileText size={21} />
            </div>

            <div>
              <h2>Document Processing</h2>
              <p>Configure document processing preferences.</p>
            </div>
          </div>

          <div className="settings-fields">

            <div className="settings-field">
              <label>Chunk Size</label>

              <select
                name="chunkSize"
                value={settings.chunkSize}
                onChange={handleChange}
              >
                <option value="500">500 Characters</option>
                <option value="1000">1000 Characters</option>
                <option value="1500">1500 Characters</option>
                <option value="2000">2000 Characters</option>
              </select>
            </div>

            <div className="settings-toggle">

              <div>
                <strong>Automatic Processing</strong>
                <p>Automatically process uploaded documents.</p>
              </div>

              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="autoProcessing"
                  checked={settings.autoProcessing}
                  onChange={handleChange}
                />
                <span className="toggle-slider"></span>
              </label>

            </div>

          </div>
        </section>

        {/* ACTION BUTTONS */}

        <div className="settings-actions">

          <div className="settings-message">
            {message}
          </div>

          <button
            type="button"
            className="reset-btn"
            onClick={handleReset}
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button type="submit" className="save-btn">
            <Save size={16} />
            Save Changes
          </button>

        </div>

      </form>
    </div>
  );
}

export default Settings;
