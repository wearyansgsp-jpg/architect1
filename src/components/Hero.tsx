import React, { useState, useRef, useEffect } from "react";
import { SiteSettings } from "../types";
import { motion, AnimatePresence } from "motion/react";
import BlueprintCanvas from "./BlueprintCanvas";
import { Play, Pause, RotateCcw, Video, Compass, Layers } from "lucide-react";

interface HeroProps {
  settings: SiteSettings;
  onExplorePortfolio: () => void;
}

export default function Hero({ settings, onExplorePortfolio }: HeroProps) {
  const [mediaMode, setMediaMode] = useState<"video" | "wireframe" | "hybrid">("hybrid");
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoSpeed, setVideoSpeed] = useState(1);
  const [videoTime, setVideoTime] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Play/pause video toggle
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  // Restart video to fulfill strict "3-second looping" timing
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const currentTime = videoRef.current.currentTime;
    setVideoTime(currentTime);
    
    // Strict 3-second cycle lock option or normal seamless loop
    if (currentTime >= 3.0) {
      videoRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = videoSpeed;
    }
  }, [videoSpeed]);

  return (
    <section id="hero-section" className="relative w-full min-h-screen bg-slate-950 flex flex-col justify-between pt-24 pb-12 px-6 md:px-12 xl:px-16 overflow-hidden">
      
      {/* Background ambient light nodes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-950/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-950/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero Core Content Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center my-auto z-10 w-full max-w-7xl mx-auto">
        
        {/* Left Column: Editorial Studio Manifesto & Headings */}
        <div className="lg:col-span-5 flex flex-col items-start justify-center space-y-6 md:space-y-8">
          
          <div className="flex items-center space-x-2 border border-slate-800 bg-slate-900/60 px-3 py-1 rounded-full backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
              REDEFINING SPATIAL BOUNDARIES
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.1] font-sans">
            {settings.heroTitle || "SPATIAL POETRY IN CONCRETE & LIGHT"}
          </h1>

          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-md font-sans">
            {settings.heroSubtitle || "Designing raw structural environments that negotiate the boundary between physical mass and the poetry of light."}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              id="hero-explore-btn"
              onClick={onExplorePortfolio}
              className="px-6 py-3 text-xs tracking-wider uppercase font-mono font-medium rounded bg-white text-slate-950 hover:bg-sky-400 hover:text-slate-950 transition-all duration-300 shadow-lg shadow-sky-400/5 hover:scale-[1.02]"
            >
              PROJECT PORTFOLIO
            </button>
            <a
              id="hero-contact-btn"
              href="#contact"
              className="px-6 py-3 text-xs tracking-wider uppercase font-mono font-medium rounded border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-all duration-300 backdrop-blur-sm"
            >
              COMMISSION INQUIRIES
            </a>
          </div>

          {/* Quick Stats Banner */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-800/80 w-full text-left">
            <div>
              <p className="text-xl md:text-2xl font-mono text-sky-400 font-medium">40° N</p>
              <p className="text-[9px] font-mono text-slate-500 uppercase mt-1">NY HEADQUARTERS</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-mono text-slate-300 font-medium">18+</p>
              <p className="text-[9px] font-mono text-slate-500 uppercase mt-1">GLOBAL MONUMENTS</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-mono text-slate-300 font-medium">BREEAM</p>
              <p className="text-[9px] font-mono text-slate-500 uppercase mt-1">EXCELLENCE CERT</p>
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Cinematic Viewer / Interactive Canvas HUD */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          
          {/* HUD Status Bar Header */}
          <div className="flex justify-between items-center bg-slate-900/40 border border-slate-800/60 p-2.5 rounded-lg px-4 backdrop-blur-md">
            <div className="flex items-center space-x-3 text-[10px] font-mono text-slate-400">
              <span className="flex items-center space-x-1.5">
                <Layers className="w-3.5 h-3.5 text-sky-400" />
                <span className="uppercase text-slate-200">VIEWPORT PORTAL</span>
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-emerald-400 animate-pulse font-medium">SYS_READY_OK</span>
            </div>

            {/* View Mode Controller */}
            <div className="flex bg-slate-950 p-0.5 rounded border border-slate-800">
              <button
                id="btn-view-video"
                onClick={() => setMediaMode("video")}
                className={`p-1 px-2 text-[9px] font-mono rounded flex items-center gap-1 transition-all ${
                  mediaMode === "video" ? "bg-slate-800 text-sky-400" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Cinematic Camera Feed"
              >
                <Video className="w-3 h-3" /> FEED
              </button>
              <button
                id="btn-view-hybrid"
                onClick={() => setMediaMode("hybrid")}
                className={`p-1 px-2 text-[9px] font-mono rounded flex items-center gap-1 transition-all ${
                  mediaMode === "hybrid" ? "bg-slate-800 text-sky-400" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Spatially Augmented Feed"
              >
                <Layers className="w-3 h-3" /> HYBRID
              </button>
              <button
                id="btn-view-wireframe"
                onClick={() => setMediaMode("wireframe")}
                className={`p-1 px-2 text-[9px] font-mono rounded flex items-center gap-1 transition-all ${
                  mediaMode === "wireframe" ? "bg-slate-800 text-sky-400" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Wireframe CAD Canvas"
              >
                <Compass className="w-3 h-3" /> CAD
              </button>
            </div>
          </div>

          {/* Interactive Screen container */}
          <div className="relative aspect-video w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
            
            {/* Cinematic Camera loop (Always loaded but selectively rendered depending on mediaMode) */}
            <video
              ref={videoRef}
              id="hero-loop-video"
              src={settings.heroVideoUrl || "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c022718e6e3c233c4627d31221b2d7f8&profile_id=139&oauth2_token_id=57447761"}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                mediaMode === "wireframe" ? "opacity-0 pointer-events-none" : "opacity-80"
              } ${mediaMode === "hybrid" ? "mix-blend-luminosity brightness-90 saturate-50" : ""}`}
              loop
              muted
              playsInline
              autoPlay
              onTimeUpdate={handleTimeUpdate}
            />

            {/* Wireframe Canvas Overlay */}
            <div
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
                mediaMode === "video" ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <BlueprintCanvas />
            </div>

            {/* Visual Grid HUD alignment markings (Pure design details) */}
            <div className="absolute inset-0 pointer-events-none border border-sky-500/10 m-4 flex justify-between items-start font-mono text-[8px] text-slate-600/70">
              <div className="p-1 border-t border-l border-sky-500/20">A1_SYS_GRID</div>
              <div className="p-1 border-t border-r border-sky-500/20">B1_SEC_PLAN</div>
            </div>

            {/* Subtitles & Video Timestamp Timeline */}
            {mediaMode !== "wireframe" && (
              <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center text-[9px] font-mono text-slate-400 bg-slate-900/85 p-1.5 px-3 rounded border border-slate-800 backdrop-blur">
                <span className="flex items-center gap-1.5 text-sky-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  3-SEC STRICT VIDEO CYCLE
                </span>
                <span>TIME INDEX: {videoTime.toFixed(2)}S / 3.00S</span>
              </div>
            )}
          </div>

          {/* Bottom HUD: Playback controls for the video loops */}
          <div className="flex flex-wrap items-center justify-between bg-slate-900/30 border border-slate-800/50 p-2.5 rounded-lg px-4 gap-3">
            <div className="flex items-center space-x-2">
              <button
                id="btn-video-play-pause"
                onClick={togglePlay}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition-all border border-slate-700/60"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 pl-0.5" />}
              </button>
              <button
                id="btn-video-rewind"
                onClick={() => { if (videoRef.current) videoRef.current.currentTime = 0; }}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-slate-700/60"
                title="Rewind Timeline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Velocity control HUD */}
            <div className="flex items-center space-x-2 font-mono text-[9px] text-slate-500">
              <span>SCAN VELOCITY:</span>
              <div className="flex bg-slate-950 p-0.5 rounded border border-slate-800">
                {([0.5, 1.0, 1.5] as const).map((spd) => (
                  <button
                    key={spd}
                    id={`btn-speed-${spd}`}
                    onClick={() => setVideoSpeed(spd)}
                    className={`px-2 py-0.5 rounded transition-all ${
                      videoSpeed === spd ? "bg-slate-800 text-slate-200" : "text-slate-600 hover:text-slate-400"
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Floating coordinates details in background */}
      <div className="w-full flex justify-between text-left font-mono text-[10px] text-slate-600 border-t border-slate-900 pt-6 mt-12 z-10 max-w-7xl mx-auto">
        <span className="hidden md:inline">SYSTEM: FIRESTORE INTEGRATION ONLINE // APP_VER: 2.1.0</span>
        <span className="uppercase">SYS_COORDINATES: {settings.coordinates || "40.7182° N, 74.0019° W"}</span>
        <span>LATENCY TRACE: 22MS</span>
      </div>
    </section>
  );
}
