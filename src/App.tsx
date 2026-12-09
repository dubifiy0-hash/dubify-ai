
import React, { useState } from "react";

export default function App() {
  const [video, setVideo] = useState<File | null>(null);
  const [language, setLanguage] = useState("English");
  const [voice, setVoice] = useState("Neutral Female");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState("");

  const languages = [
    "English", "Bengali", "Hindi", "Arabic",
    "Spanish", "French", "German", "Japanese",
    "Korean", "Chinese", "Portuguese", "Russian",
    "Italian", "Turkish", "Urdu", "Indonesian",
    "Thai", "Vietnamese", "Tamil", "Telugu",
    "Marathi", "Dutch", "Polish", "Swedish",
    "Greek", "Hebrew", "Persian", "Malay",
    "Ukrainian", "Nepali"
  ];

  const handleVideo = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setStatus("Please select a valid video file.");
      return;
    }

    setVideo(file);
    setDownloadUrl("");
    setStatus("Video uploaded successfully!");
  };

  const startDubbing = async () => {
    if (!video) {
      setStatus("Please upload a video first.");
      return;
    }

    setLoading(true);
    setDownloadUrl("");
    setStatus("Connecting to AI dubbing server...");

    try {
      const formData = new FormData();
      formData.append("video", video);
      formData.append("language", language);
      formData.append("voice", voice);

      const response = await fetch("/api/dub", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Dubbing server is not available.");
      }

      const result = await response.json();

      if (!result.downloadUrl) {
        throw new Error("No dubbed video was returned.");
      }

      setDownloadUrl(result.downloadUrl);
      setStatus("Dubbing completed successfully!");
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const styles = `
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #080b16;
      color: white;
      font-family: Arial, sans-serif;
    }
    .app {
      min-height: 100vh;
      padding: 24px;
      max-width: 1150px;
      margin: auto;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #252b40;
      padding-bottom: 22px;
    }
    .logo {
      font-size: 26px;
      font-weight: 800;
      color: #a78bfa;
    }
    .logo span { color: white; }
    .tag {
      color: #a78bfa;
      background: #211a3d;
      padding: 9px 14px;
      border-radius: 20px;
      font-size: 12px;
    }
    .hero {
      text-align: center;
      padding: 55px 10px 35px;
    }
    .hero h1 {
      font-size: clamp(30px, 6vw, 48px);
      margin: 0 0 15px;
    }
    .gradient {
      background: linear-gradient(90deg,#a78bfa,#38bdf8);
      -webkit-background-clip: text;
      color: transparent;
    }
    .hero p { color: #9ca3b8; line-height: 1.7; }
    .card {
      background: #12182a;
      border: 1px solid #283149;
      border-radius: 18px;
      padding: 25px;
      margin-bottom: 22px;
    }
    .card h2 { font-size: 20px; margin-top: 0; }
    .upload {
      border: 2px dashed #6853a8;
      border-radius: 14px;
      padding: 38px 15px;
      text-align: center;
      background: #17152b;
    }
    .upload .icon { font-size: 42px; }
    .upload p { color: #a1a8bb; }
    input[type=file] {
      width: 100%;
      margin-top: 15px;
      color: #cbd5e1;
    }
    label {
      display: block;
      color: #cbd5e1;
      margin-bottom: 10px;
      font-size: 14px;
    }
    select {
      width: 100%;
      padding: 14px;
      border: 1px solid #39435d;
      background: #202940;
      color: white;
      border-radius: 10px;
      font-size: 15px;
      margin-bottom: 20px;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    button, .download {
      display: block;
      width: 100%;
      padding: 16px;
      background: linear-gradient(90deg,#8b5cf6,#0ea5e9);
      border: 0;
      border-radius: 11px;
      color: white;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      text-align: center;
      text-decoration: none;
    }
    button:disabled {
      opacity: .5;
      cursor: not-allowed;
    }
    .status {
      padding: 14px;
      background: #202940;
      border-radius: 10px;
      color: #c4b5fd;
      margin-top: 18px;
      overflow-wrap: anywhere;
    }
    .features {
      display: grid;
      grid-template-columns: repeat(3,1fr);
      gap: 15px;
    }
    .feature {
      background: #12182a;
      border: 1px solid #283149;
      border-radius: 14px;
      padding: 20px;
    }
    .feature h3 { font-size: 16px; }
    .feature p { color: #9ca3b8; font-size: 13px; line-height: 1.6; }
    footer {
      text-align: center;
      padding: 35px 10px;
      color: #78839a;
      font-size: 13px;
    }
    @media(max-width:650px) {
      .app { padding: 16px; }
      .grid { grid-template-columns: 1fr; gap: 0; }
      .features { grid-template-columns: 1fr; }
      .hero { padding-top: 40px; }
      .card { padding: 18px; }
    }
  `;

  return (
    <>
      <style>{styles}</style>

      <main className="app">
        <header>
          <div className="logo">DUBIFY<span> AI</span></div>
          <div className="tag">✦ AI POWERED</div>
        </header>

        <section className="hero">
          <h1>
            Break Language <span className="gradient">Barriers</span>
          </h1>
          <p>
            Transform your videos into any language with
            AI-powered voice dubbing.
          </p>
        </section>

        <section className="card">
          <h2>🎬 Upload Your Video</h2>

          <div className="upload">
            <div className="icon">☁️</div>
            <h3>Upload your video</h3>
            <p>Select a video to start your dubbing journey.</p>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => handleVideo(e.target.files?.[0])}
            />
          </div>

          {video && (
            <p className="status">
              Selected: {video.name}
            </p>
          )}
        </section>

        <section className="card">
          <h2>⚙️ Dubbing Settings</h2>

          <div className="grid">
            <div>
              <label>Target Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>

            <div>
              <label>AI Voice</label>
              <select
                value={voice}
                onChange={(e) => setVoice(e.target.value)}
              >
                <option>Neutral Female</option>
                <option>Professional Female</option>
                <option>Soft Female</option>
                <option>Neutral Male</option>
                <option>Professional Male</option>
                <option>Deep Male</option>
              </select>
            </div>
          </div>

          <button onClick={startDubbing} disabled={loading}>
            {loading ? "Processing..." : "✦ Generate AI Dubbing"}
          </button>

          {status && <div className="status">{status}</div>}

          {downloadUrl && (
            <a
              className="download"
              href={downloadUrl}
              download
              style={{ marginTop: 15 }}
            >
              ⬇ Download Dubbed Video
            </a>
          )}
        </section>

        <h2 style={{ textAlign: "center", margin: "45px 0 20px" }}>
          Powerful Features
        </h2>

        <section className="features">
          <div className="feature">
            <h3>🌍 30+ Languages</h3>
            <p>Prepare your content for audiences around the world.</p>
          </div>
          <div className="feature">
            <h3>🎙️ AI Voices</h3>
            <p>Choose from multiple male and female voice styles.</p>
          </div>
          <div className="feature">
            <h3>⚡ Fast Workflow</h3>
            <p>Upload, configure and process your video in one place.</p>
          </div>
        </section>

        <footer>
          © 2026 DUBIFY AI. All rights reserved.
          <br />
          Powered by Artificial Intelligence.
        </footer>
      </main>
    </>
  );
    }
