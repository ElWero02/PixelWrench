import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { GoogleGenAI } from "@google/genai";

// --- Styles ---
const styles = {
  app: {
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#0f0f13",
    color: "#e0e0e0",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column" as const,
  },
  header: {
    padding: "20px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #2a2a35",
    background: "rgba(15, 15, 19, 0.9)",
    backdropFilter: "blur(10px)",
    position: "sticky" as const,
    top: 0,
    zIndex: 100,
  },
  logo: {
    fontSize: "24px",
    fontWeight: "800",
    background: "linear-gradient(90deg, #00f2ff, #008cff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "-1px",
  },
  hero: {
    textAlign: "center" as const,
    padding: "60px 20px",
    background: "radial-gradient(circle at 50% 50%, #1a1a2e 0%, #0f0f13 70%)",
  },
  h1: {
    fontSize: "48px",
    fontWeight: "700",
    marginBottom: "16px",
    color: "#ffffff",
  },
  subtitle: {
    fontSize: "18px",
    color: "#8888aa",
    maxWidth: "600px",
    margin: "0 auto 32px auto",
  },
  main: {
    flex: 1,
    maxWidth: "1200px",
    margin: "0 auto",
    width: "100%",
    padding: "20px",
    display: "flex",
    flexDirection: "column" as const,
    gap: "40px",
  },
  uploadSection: {
    border: "2px dashed #333",
    borderRadius: "16px",
    padding: "40px",
    textAlign: "center" as const,
    cursor: "pointer",
    transition: "all 0.2s ease",
    background: "#16161a",
  },
  uploadActive: {
    borderColor: "#00f2ff",
    background: "rgba(0, 242, 255, 0.05)",
  },
  controlPanel: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "20px",
    background: "#1e1e24",
    padding: "24px",
    borderRadius: "16px",
    border: "1px solid #333",
  },
  inputGroup: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap" as const,
  },
  textInput: {
    flex: 1,
    background: "#0f0f13",
    border: "1px solid #333",
    padding: "16px",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "16px",
    minWidth: "300px",
  },
  button: {
    background: "linear-gradient(135deg, #00f2ff 0%, #0066ff 100%)",
    border: "none",
    padding: "16px 32px",
    borderRadius: "8px",
    color: "#000",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "16px",
    transition: "transform 0.1s",
    whiteSpace: "nowrap" as const,
  },
  secondaryButton: {
    background: "#333",
    border: "none",
    padding: "8px 16px",
    borderRadius: "20px",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  chipContainer: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap" as const,
    marginTop: "8px",
  },
  chip: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid #333",
    padding: "6px 12px",
    borderRadius: "20px",
    color: "#ccc",
    fontSize: "12px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
    gap: "24px",
  },
  imageCard: {
    background: "#1e1e24",
    borderRadius: "16px",
    overflow: "hidden",
    border: "1px solid #333",
    position: "relative" as const,
  },
  cardHeader: {
    padding: "16px",
    borderBottom: "1px solid #2a2a30",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    fontWeight: "600",
    color: "#fff",
  },
  imageContainer: {
    position: "relative" as const,
    width: "100%",
    lineHeight: 0,
    backgroundColor: "#000",
  },
  image: {
    width: "100%",
    height: "auto",
    display: "block",
    userSelect: "none" as const,
  },
  referenceList: {
    display: "flex",
    gap: "12px",
    overflowX: "auto" as const,
    padding: "12px 0",
  },
  referenceItem: {
    width: "80px",
    height: "80px",
    borderRadius: "8px",
    border: "1px solid #444",
    position: "relative" as const,
    flexShrink: 0,
    backgroundImage: "linear-gradient(45deg, #222 25%, transparent 25%), linear-gradient(-45deg, #222 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #222 75%), linear-gradient(-45deg, transparent 75%, #222 75%)",
    backgroundSize: "10px 10px",
    backgroundPosition: "0 0, 0 5px, 5px -5px, -5px 0px",
  },
  referenceImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
    borderRadius: "7px",
  },
  removeRefBtn: {
    position: "absolute" as const,
    top: "-6px",
    right: "-6px",
    background: "red",
    color: "white",
    borderRadius: "50%",
    width: "18px",
    height: "18px",
    fontSize: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    cursor: "pointer",
  },
  addRefBtn: {
    width: "80px",
    height: "80px",
    borderRadius: "8px",
    border: "1px dashed #666",
    background: "transparent",
    color: "#888",
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "12px",
    flexShrink: 0,
    gap: "4px",
  },
  billingNote: {
    fontSize: "12px",
    color: "#666",
    marginTop: "8px",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid rgba(255,255,255,0.1)",
    borderTop: "4px solid #00f2ff",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};

const PRESETS = [
  "Widebody Kit + Matte Black Paint",
  "Cyberpunk Neon Glow + Spoiler",
  "Classic Rally Lights + Mud Flaps",
  "Gold Rims + Low Suspension",
  "Convertible Top Down + Red Leather",
];

// --- Helpers ---

const getClosestAspectRatio = (width: number, height: number): "1:1" | "3:4" | "4:3" | "9:16" | "16:9" => {
  const ratio = width / height;
  const ratios = {
    "1:1": 1,
    "3:4": 3/4,
    "4:3": 4/3,
    "9:16": 9/16,
    "16:9": 16/9
  };
  
  let closest = "1:1" as const;
  let minDiff = Infinity;
  
  for (const [key, val] of Object.entries(ratios)) {
    const diff = Math.abs(ratio - val);
    if (diff < minDiff) {
      minDiff = diff;
      closest = key as any;
    }
  }
  return closest;
};

// --- Application ---

function App() {
  const [apiKeySet, setApiKeySet] = useState(false);
  
  // Main Image State
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Reference State
  const [referenceImages, setReferenceImages] = useState<File[]>([]);
  const [referenceUrls, setReferenceUrls] = useState<string[]>([]);

  // Generation State
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [resolution, setResolution] = useState<"1K" | "2K">("1K");
  
  // Refs
  const fileInputRef = useRef<HTMLInputElement>(null);
  const refInputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    checkApiKey();
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
      @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
    `;
    document.head.appendChild(styleSheet);
  }, []);

  const checkApiKey = async () => {
    if (window.aistudio && window.aistudio.hasSelectedApiKey) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      setApiKeySet(hasKey);
    }
  };

  const handleConnect = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
      setApiKeySet(true);
    }
  };

  const handleFileChange = (selectedFile: File) => {
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      setGeneratedImage(null);
    } else {
      alert("Please upload a valid image file.");
    }
  };

  const handleAddReference = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
        const newFiles = (Array.from(e.target.files) as File[]).filter(f => f.type.startsWith("image/"));
        setReferenceImages(prev => [...prev, ...newFiles]);
        const newUrls = newFiles.map(f => URL.createObjectURL(f));
        setReferenceUrls(prev => [...prev, ...newUrls]);
    }
  };

  const removeReference = (index: number) => {
    setReferenceImages(prev => prev.filter((_, i) => i !== index));
    setReferenceUrls(prev => prev.filter((_, i) => i !== index));
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const base64Data = result.split(",")[1];
        resolve(base64Data);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  // --- Generation ---

  const handleGenerate = async () => {
    if (!file || !prompt) return;

    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = await fileToBase64(file);

      // Determine Aspect Ratio
      let aspectRatio = "16:9";
      if (imageRef.current) {
         aspectRatio = getClosestAspectRatio(imageRef.current.naturalWidth, imageRef.current.naturalHeight);
      }

      // Prepare parts
      const parts: any[] = [];
      
      let textPrompt = `Task: ${prompt}. Photorealistic.`;
      textPrompt += " Maintain the original angle and lighting where possible. Keep the image consistent.";
      
      if (referenceImages.length > 0) {
        textPrompt += " I have provided additional reference images. Use them to guide the style/parts.";
      }

      parts.push({ text: textPrompt });

      // 1. Main Image
      parts.push({
        inlineData: {
          mimeType: file.type,
          data: base64Data,
        },
      });

      // 2. Reference Images
      for (const refFile of referenceImages) {
        const refBase64 = await fileToBase64(refFile);
        parts.push({
          inlineData: {
            mimeType: refFile.type,
            data: refBase64,
          },
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3-pro-image-preview",
        contents: { parts },
        config: {
          imageConfig: {
            imageSize: resolution,
            aspectRatio: aspectRatio,
          },
        },
      });

      // Extract Output
      let foundImage = false;
      const resParts = response.candidates?.[0]?.content?.parts;
      if (resParts) {
        for (const part of resParts) {
          if (part.inlineData) {
            const rawGeneratedUrl = `data:image/png;base64,${part.inlineData.data}`;
            setGeneratedImage(rawGeneratedUrl);
            foundImage = true;
            break;
          }
        }
      }

      if (!foundImage) {
        console.warn("No image found in response", response);
        alert("The AI tuned the car but returned text instead of an image. Try refining your prompt.");
      }

    } catch (error) {
      console.error("Generation error:", error);
      alert("Something went wrong while tuning the car. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.logo}>HYPERTUNE // SAAS</div>
        {!apiKeySet ? (
          <button style={styles.button} onClick={handleConnect}>
            Connect API Key
          </button>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ color: "#00f2ff", fontSize: "14px" }}>● System Online</span>
            <button 
                style={{...styles.secondaryButton, fontSize: '10px'}} 
                onClick={handleConnect}
            >
                Switch Key
            </button>
          </div>
        )}
      </header>

      <div style={styles.hero}>
        <h1 style={styles.h1}>Tune Your Ride with AI</h1>
        <p style={styles.subtitle}>
          Upload your car. Describe your dream modifications. Add references for precision tuning.
        </p>
      </div>

      <main style={styles.main}>
        {!previewUrl && (
          <div
            style={{
              ...styles.uploadSection,
              ...(isDragOver ? styles.uploadActive : {}),
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              accept="image/*"
              onChange={(e) =>
                e.target.files && handleFileChange(e.target.files[0])
              }
            />
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🚗</div>
            <h3 style={{ color: "#fff", marginBottom: "8px" }}>
              Drop your car here
            </h3>
            <p style={{ color: "#888" }}>or click to browse</p>
          </div>
        )}

        {previewUrl && (
          <div style={styles.gallery}>
            {/* Editor Workspace */}
            <div style={styles.imageCard}>
              <div style={styles.cardHeader}>
                <span style={styles.cardTitle}>Original</span>
                <button
                  style={styles.secondaryButton}
                  onClick={() => {
                    setPreviewUrl(null);
                    setGeneratedImage(null);
                    setFile(null);
                    setReferenceImages([]);
                    setReferenceUrls([]);
                  }}
                >
                  Reset All
                </button>
              </div>
              
              <div style={styles.imageContainer}>
                <img 
                    ref={imageRef} 
                    src={previewUrl} 
                    alt="Original" 
                    style={styles.image}
                />
              </div>
            </div>

            {/* Controls & Result */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              
              <div style={styles.controlPanel}>
                
                {/* Reference Upload Section */}
                <div>
                    <div style={{display:'flex', justifyContent: 'space-between', alignItems:'center', marginBottom: '8px'}}>
                        <label style={{ color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                        Reference Parts
                        </label>
                        <span style={{fontSize: '10px', color: '#666'}}>{referenceImages.length} images</span>
                    </div>
                    
                    <div style={styles.referenceList}>
                        <button style={styles.addRefBtn} onClick={() => refInputRef.current?.click()}>
                            <span style={{fontSize: '20px'}}>+</span>
                            <span>Add</span>
                        </button>
                        <input 
                            type="file" 
                            multiple 
                            ref={refInputRef} 
                            style={{display: 'none'}} 
                            accept="image/*"
                            onChange={handleAddReference}
                        />
                        
                        {referenceUrls.map((url, i) => (
                            <div key={i} style={styles.referenceItem}>
                                <img src={url} alt="ref" style={styles.referenceImg} />
                                <button style={styles.removeRefBtn} onClick={() => removeReference(i)}>×</button>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{borderTop: '1px solid #333', margin: '10px 0'}}></div>

                {/* Prompt Section */}
                <label style={{ color: "#888", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Tuning Configuration
                </label>
                
                <div style={styles.inputGroup}>
                  <input
                    type="text"
                    style={styles.textInput}
                    placeholder="Describe your modifications..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                  />
                  <button
                    style={{
                      ...styles.button,
                      opacity: loading || !apiKeySet ? 0.5 : 1,
                      cursor: loading || !apiKeySet ? "not-allowed" : "pointer",
                    }}
                    onClick={handleGenerate}
                    disabled={loading || !apiKeySet}
                  >
                    {loading ? "Tuning..." : "TUNE IT"}
                  </button>
                </div>

                 {/* Resolution Toggle */}
                 <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                    <span style={{color: '#666', fontSize: '14px'}}>Quality:</span>
                    <button 
                        onClick={() => setResolution("1K")}
                        style={{...styles.chip, background: resolution === '1K' ? '#00f2ff' : 'transparent', color: resolution === '1K' ? '#000' : '#ccc', borderColor: resolution === '1K' ? '#00f2ff' : '#333'}}
                    >
                        Standard (1K)
                    </button>
                    <button 
                         onClick={() => setResolution("2K")}
                         style={{...styles.chip, background: resolution === '2K' ? '#00f2ff' : 'transparent', color: resolution === '2K' ? '#000' : '#ccc', borderColor: resolution === '2K' ? '#00f2ff' : '#333'}}
                    >
                        High Res (2K)
                    </button>
                 </div>

                <div>
                    <div style={{fontSize: '12px', color: '#666', marginBottom: '8px'}}>Quick Mods</div>
                    <div style={styles.chipContainer}>
                    {PRESETS.map((preset) => (
                        <button
                        key={preset}
                        style={styles.chip}
                        onClick={() => setPrompt(preset)}
                        >
                        {preset}
                        </button>
                    ))}
                    </div>
                </div>

                {!apiKeySet && (
                   <p style={styles.billingNote}>
                     * Tuning requires a paid API key via Google AI Studio. <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" style={{color: '#00f2ff'}}>Billing Info</a>
                   </p>
                )}
              </div>

              {/* Generated Result */}
              {generatedImage && (
                <div style={styles.imageCard}>
                  <div style={styles.cardHeader}>
                    <span style={styles.cardTitle}>Tuned Result</span>
                    <a
                      href={generatedImage}
                      download="hypertune-result.png"
                      style={{...styles.secondaryButton, textDecoration: 'none'}}
                    >
                      Download
                    </a>
                  </div>
                  <img src={generatedImage} alt="Tuned" style={styles.image} />
                </div>
              )}
               
               {loading && !generatedImage && (
                   <div style={{...styles.imageCard, minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <div style={{textAlign: 'center'}}>
                            <div style={styles.spinner} />
                            <p style={{marginTop: '20px', color: '#00f2ff'}}>
                                Installing upgrades...
                            </p>
                        </div>
                   </div>
               )}

            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const root = createRoot(document.getElementById("app")!);
root.render(<App />);