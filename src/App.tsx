
import { useEffect, useState } from "react";
import "./style.css";

function App() {
  const [video, setVideo] = useState<File | null>(null);
  const [videoURL, setVideoURL] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("Chinese");
  const [targetLanguage, setTargetLanguage] = useState("English");
  const [voice, setVoice] = useState("Female - Neutral");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!video) {
      setVideoURL("");
      return;
    }

    const url = URL.createObjectURL(video);
    setVideoURL(url);

    return () => URL.revokeObjectURL(url);
  }, [video]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file && file.type.startsWith("video/")) {
      setVideo(file);
      setStatus("");
    } else if (file) {
      setStatus("Please select a valid video file.");
    }
  };

  const startDubbing = () => {
    if (!video) {
      setStatus("Please upload a video first.");
      return;
    }

    setStatus(
      "Your video is ready! Connect the AI dubbing engine to process it."
    );
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <span className="logo-icon">✦</span>
          DUBIFY <span>AI</span>
        </div>
        <div className="nav-right">
          <span className="status-dot"></span>
          AI Studio
        </div>
      </header>

      <main className="main-container">
        <section className="hero">
          <div className="hero-badge">
            ✨ AI POWERED VIDEO DUBBING
          </div>

          <h1>
            Break Language
            <br />
            <span>Barriers with AI</span>
          </h1>

          <p>
            Translate videos, create natural AI voices and
            bring every character to life with lip sync.
          </p>
        </section>

        <section className="studio">
          <div className="section-heading">
            <div>
              <h2>🎬 Dubbing Studio</h2>
              <p>Upload your video and customize your dubbing.</p>
            </div>
            <span className="free-badge">FREE START</span>
          </div>

          <div className="upload-box">
            <input
              type="file"
              accept="video/*"
              id="video-upload"
              onChange={handleUpload}
              hidden
            />

            <label htmlFor="video-upload" className="upload-label">
              <div className="upload-icon">⬆</div>
              <h3>Upload Your Video</h3>
              <p>Choose an MP4, MOV or other video file</p>
              <span className="upload-button">
                Browse Video
              </span>
            </label>

            {video && (
              <div className="video-details">
                <span>🎞️</span>
                <div>
                  <strong>{video.name}</strong>
                  <small>
                    {(video.size / (1024 * 1024)).toFixed(2)} MB
                  </small>
                </div>
                <button
                  className="remove-button"
                  onClick={() => {
                    setVideo(null);
                    setStatus("");
                  }}
                >
                  ✕
                </button>
              </div>
            )}

            {videoURL && (
              <video
                className="video-preview"
                src={videoURL}
                controls
                playsInline
              />
            )}
          </div>

          <div className="settings-grid">
            <div className="setting-card">
              <label>🌐 Original Language</label>
              <select
                value={sourceLanguage}
                onChange={(e) => setSourceLanguage(e.target.value)}
              >
                <option>Chinese</option>
                <option>English</option>
                <option>Korean</option>
                <option>Japanese</option>
                <option>Hindi</option>
                <option>Bengali</option>
                <option>Spanish</option>
                <option>Arabic</option>
              </select>
            </div>

            <div className="setting-card">
              <label>🌍 Target Language</label>
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
              >
                <option>English</option>
                <option>Bengali</option>
                <option>Hindi</option>
                <option>Chinese</option>
                <option>Korean</option>
                <option>Japanese</option>
                <option>Spanish</option>
                <option>Arabic</option>
              </select>
            </div>

            <div className="setting-card full-width">
              <label>🎙️ AI Voice Style</label>
              <select
                value={voice}
                onChange={(e) => setVoice(e.target.value)}
              >
                <option>Female - Neutral</option>
                <option>Female - Warm</option>
                <option>Female - Expressive</option>
                <option>Male - Neutral</option>
                <option>Male - Deep</option>
                <option>Male - Warm</option>
              </select>
            </div>
          </div>

          <div className="feature-list">
            <h3>✨ Dubbing Features</h3>
            <div>✓ AI Voice Translation</div>
            <div>✓ Natural Voice Generation</div>
            <div>✓ Automatic Lip Sync</div>
            <div>✓ Multiple Language Support</div>
          </div>

          <button
            className="start-button"
            onClick={startDubbing}
          >
            ✨ Start AI Dubbing
            <span>→</span>
          </button>

          {status && (
            <div className="status-message">
              {status}
            </div>
          )}
        </section>

        <section className="steps-section">
          <h2>How It Works</h2>
          <div className="steps-grid">
            <div className="step-card">
              <span>01</span>
              <h3>Upload</h3>
              <p>Choose your video.</p>
            </div>
            <div className="step-card">
              <span>02</span>
              <h3>Translate</h3>
              <p>Select your language.</p>
            </div>
            <div className="step-card">
              <span>03</span>
              <h3>Dub & Sync</h3>
              <p>Create your dubbed video.</p>
            </div>
          </div>
        </section>

        <footer>
          <div className="logo">
            ✦ DUBIFY <span>AI</span>
          </div>
          <p>AI Video Dubbing Platform</p>
          <small>© 2026 DUBIFY AI. All rights reserved.</small>
        </footer>
      </main>
    </div>
  );
}

export default App;
