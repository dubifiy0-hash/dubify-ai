
import React, { useState } from "react";

export default function App() {
  const [video, setVideo] = useState<File | null>(null);
  const [source, setSource] = useState("Auto Detect");
  const [target, setTarget] = useState("English");
  const [voice, setVoice] = useState("Neutral Female");
  const [status, setStatus] = useState("");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideo(file);
      setStatus("");
    }
  };

  const startDubbing = () => {
    if (!video) {
      setStatus("Please upload a video first.");
      return;
    }
    setStatus(
      "Video uploaded! Connect the AI dubbing backend to start processing."
    );
  };

  const styles: Record<string, React.CSSProperties> = {
    app: {
      minHeight: "100vh",
      background: "#080b16",
      color: "white",
      fontFamily: "Arial, sans-serif",
      padding: "20px",
    },
    card: {
      background: "#121a2b",
      border: "1px solid #26334c",
      borderRadius: "16px",
      padding: "20px",
      marginTop: "18px",
    },
    input: {
      width: "100%",
      padding: "13px",
      marginTop: "9px",
      marginBottom: "16px",
      background: "#202c40",
      color: "white",
      border: "1px solid #34445e",
      borderRadius: "9px",
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "15px",
      background: "linear-gradient(90deg,#6957ff,#a13dff)",
      border: "none",
      borderRadius: "10px",
      color: "white",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.app}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #27334a",
        paddingBottom: "18px"
      }}>
        <h2 style={{color:"#9c87ff", margin:0}}>
          ✦ DUBIFY AI
        </h2>
        <span style={{
          background:"#202c40",
          padding:"8px 12px",
          borderRadius:"20px",
          fontSize:"12px"
        }}>AI STUDIO</span>
      </header>

      <section style={{textAlign:"center",padding:"35px 5px 20px"}}>
        <h1 style={{fontSize:"34px",lineHeight:1.2}}>
          Break Language <span style={{color:"#9b7cff"}}>Barriers.</span>
        </h1>
        <p style={{color:"#aab5cc",lineHeight:1.7}}>
          Translate, dub and transform your videos
          with AI-powered voice technology.
        </p>
      </section>

      <div style={styles.card}>
        <h3>🎬 Upload Your Video</h3>
        <p style={{color:"#aab5cc",fontSize:"13px"}}>
          Select your video file to get started.
        </p>

        <label style={{
          display:"block",
          border:"2px dashed #7765db",
          borderRadius:"12px",
          padding:"30px 12px",
          textAlign:"center",
          cursor:"pointer",
          background:"#19223a"
        }}>
          <div style={{fontSize:"35px"}}>☁️</div>
          <strong>Choose Video</strong>
          <p style={{color:"#aab5cc",fontSize:"12px"}}>
            MP4, MOV, WEBM
          </p>
          <input
            type="file"
            accept="video/*"
            onChange={handleFile}
            style={{width:"100%",marginTop:"10px"}}
          />
        </label>

        {video && (
          <div style={{
            background:"#202c40",
            padding:"12px",
            borderRadius:"9px",
            marginTop:"12px",
            overflowWrap:"anywhere"
          }}>
            ✅ {video.name}
            <video
              src={URL.createObjectURL(video)}
              controls
              playsInline
              style={{
                width:"100%",
                marginTop:"12px",
                borderRadius:"9px"
              }}
            />
          </div>
        )}
      </div>

      <div style={styles.card}>
        <h3>🌍 Translation Settings</h3>

        <label>Original Language</label>
        <select
          style={styles.input}
          value={source}
          onChange={e=>setSource(e.target.value)}
        >
          <option>Auto Detect</option>
          <option>English</option>
          <option>Chinese</option>
          <option>Korean</option>
          <option>Japanese</option>
          <option>Hindi</option>
          <option>Bangla</option>
        </select>

        <label>Target Language</label>
        <select
          style={styles.input}
          value={target}
          onChange={e=>setTarget(e.target.value)}
        >
          <option>English</option>
          <option>Bangla</option>
          <option>Hindi</option>
          <option>Chinese</option>
          <option>Korean</option>
          <option>Japanese</option>
          <option>Spanish</option>
          <option>Arabic</option>
        </select>

        <label>AI Voice</label>
        <select
          style={styles.input}
          value={voice}
          onChange={e=>setVoice(e.target.value)}
        >
          <option>Neutral Female</option>
          <option>Neutral Male</option>
          <option>Natural Female</option>
          <option>Natural Male</option>
          <option>Deep Male</option>
        </select>
      </div>

      <div style={styles.card}>
        <h3>✨ AI Dubbing Features</h3>
        {[
          "AI Voice Translation",
          "Natural Voice Generation",
          "Lip Sync Support",
          "Multiple Languages",
          "Video Preview",
          "Dubbed Video Export"
        ].map(item=>(
          <p key={item} style={{
            color:"#cbd5e8",
            padding:"9px 0",
            borderBottom:"1px solid #26334c"
          }}>
            ✓ {item}
          </p>
        ))}
        <p style={{fontSize:"12px",color:"#aab5cc"}}>
          These processing features require backend integration.
        </p>
      </div>

      <div style={styles.card}>
        <button style={styles.button} onClick={startDubbing}>
          ✨ START AI DUBBING
        </button>
        {status && (
          <p style={{
            color:"#c3b5ff",
            textAlign:"center",
            marginTop:"15px"
          }}>
            {status}
          </p>
        )}
      </div>

      <footer style={{
        textAlign:"center",
        padding:"30px 0",
        color:"#77849d",
        fontSize:"12px"
      }}>
        © 2026 DUBIFY AI · AI Video Studio
      </footer>
    </div>
  );
    }
            
