import React, { useState } from "react";
import { Project } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Calendar, Layers, Eye, X, Compass, CheckCircle2, ChevronRight, Sliders, Info } from "lucide-react";

interface PortfolioProps {
  projects: Project[];
}

export default function Portfolio({ projects }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isBlueprintMode, setIsBlueprintMode] = useState<boolean>(false);
  const [blueprintColor, setBlueprintColor] = useState<"cyan" | "gold" | "white">("cyan");

  const categories = ["All", "Residential", "Cultural", "Commercial"];

  // Filter projects based on choice
  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const getBlueprintFilterStyles = () => {
    switch (blueprintColor) {
      case "gold":
        return "invert brightness-90 hue-rotate-15 saturate-200 contrast-125 sepia-100 mix-blend-color-dodge";
      case "white":
        return "invert brightness-110 grayscale contrast-150 opacity-90";
      case "cyan":
      default:
        return "invert-[0.8] sepia-[0.4] saturate-[600%] hue-rotate-[170deg] brightness-[0.7] contrast-[1.2] mix-blend-screen";
    }
  };

  return (
    <section id="portfolio" className="relative w-full py-24 bg-slate-950 border-t border-slate-900 px-6 md:px-12 xl:px-16">
      
      <div className="relative w-full max-w-7xl mx-auto z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
              VOLUME 03 // ARCHITECTURAL PORTFOLIO
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase font-sans">
              FEATURED COMMISSIONS
            </h2>
            <div className="h-[1.5px] w-12 bg-sky-500/60 mt-2" />
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-slate-900/60 border border-slate-800/80 p-1 rounded-lg backdrop-blur-md self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`btn-filter-${cat.toLowerCase()}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono tracking-wider rounded uppercase transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-white text-slate-950 font-medium shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                id={`project-card-${project.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between bg-slate-900/30 border border-slate-900 hover:border-slate-800 rounded-xl overflow-hidden transition-all duration-300 shadow-xl cursor-pointer"
                onClick={() => {
                  setActiveProject(project);
                  setIsBlueprintMode(false); // Reset blueprint toggle on open
                }}
              >
                {/* Image Container with high-vibe overlays */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                  {/* Status Indicator Badges */}
                  <div className="absolute top-3 left-3 flex gap-1.5 z-10 font-mono text-[9px] uppercase tracking-wider">
                    <span className="px-2 py-0.5 bg-slate-950/90 text-slate-300 rounded backdrop-blur">
                      {project.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded backdrop-blur ${
                      project.status === "Completed"
                        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                        : "bg-sky-500/15 text-sky-400 border border-sky-500/20"
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Year Tag Badge */}
                  <span className="absolute top-3 right-3 px-2 py-0.5 bg-slate-950/90 text-slate-400 rounded backdrop-blur font-mono text-[9px] z-10">
                    {project.year}
                  </span>

                  {/* Project Image */}
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-90"
                  />

                  {/* Aesthetic grid coordinates line overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 pointer-events-none" />

                  {/* Interactive Probe Scan line on hover */}
                  <div className="absolute inset-0 bg-sky-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="px-3 py-1.5 bg-slate-950/90 border border-sky-500/30 rounded text-[10px] font-mono tracking-widest text-sky-400 uppercase shadow-lg shadow-sky-400/5">
                      OPEN STRUCTURAL BLUEPRINT
                    </div>
                  </div>
                </div>

                {/* Info and Specs */}
                <div className="p-5 flex flex-col space-y-4 text-left">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white uppercase tracking-wider group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-slate-400 text-xs space-x-1.5 font-sans">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>{project.location}</span>
                    </div>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex justify-between items-center border-t border-slate-900 pt-3 text-[10px] font-mono text-slate-500 uppercase">
                    <span>AREA: {project.area || "N/A"}</span>
                    <span className="flex items-center text-sky-400 gap-1 font-semibold group-hover:translate-x-1 transition-transform">
                      EXPLORE <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Project Expand Fullscreen Blueprint Viewer Overlay */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            id="blueprint-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-4 md:p-6 lg:p-8 backdrop-blur-md overflow-y-auto"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative w-full max-w-6xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col lg:grid lg:grid-cols-12 max-h-[90vh] lg:max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Close Button top right */}
              <button
                id="btn-close-portal"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-slate-950/90 text-slate-400 hover:text-white flex items-center justify-center border border-slate-800 hover:scale-105 transition-all cursor-pointer"
                title="Close Blueprint Portal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Side: Large Visual Viewport */}
              <div className="lg:col-span-7 relative bg-slate-950 h-64 sm:h-80 md:h-[400px] lg:h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-800">
                
                {/* Image and filter logic */}
                <div className="relative w-full h-full">
                  <img
                    id="portal-image-viewport"
                    src={isBlueprintMode ? (activeProject.blueprintUrl || activeProject.imageUrl) : activeProject.imageUrl}
                    alt={activeProject.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      isBlueprintMode ? getBlueprintFilterStyles() : ""
                    }`}
                  />

                  {/* Blueprint Grid Markings Overlay */}
                  {isBlueprintMode && (
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.15)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
                  )}

                  {/* Compass HUD overlay for blueprint mode */}
                  {isBlueprintMode && (
                    <div className="absolute bottom-6 left-6 p-3 bg-blue-950/80 border border-blue-500/30 text-blue-400 font-mono text-[9px] rounded flex items-center gap-3 backdrop-blur shadow-lg">
                      <Compass className="w-6 h-6 animate-spin-slow text-blue-400" />
                      <div>
                        <p className="font-bold">CAD ENG_REF_SYS_B09</p>
                        <p>COORD: {activeProject.year}-SPATIAL-NODE</p>
                      </div>
                    </div>
                  )}

                  {/* Blueprint scan line */}
                  {isBlueprintMode && (
                    <div className="absolute inset-x-0 h-0.5 bg-cyan-400/30 shadow-[0_0_10px_rgba(34,211,238,0.5)] pointer-events-none animate-[scan_4s_linear_infinite]" />
                  )}
                </div>

                {/* Interactive Toggles (Floating on Image) */}
                <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                  <button
                    id="btn-toggle-blueprint-mode"
                    onClick={() => setIsBlueprintMode(!isBlueprintMode)}
                    className={`px-3.5 py-1.5 text-[10px] font-mono rounded-full font-semibold uppercase flex items-center gap-1.5 shadow-lg backdrop-blur transition-all border ${
                      isBlueprintMode
                        ? "bg-sky-400 text-slate-950 border-sky-400"
                        : "bg-slate-950/90 text-sky-400 border-sky-500/20 hover:bg-slate-900"
                    }`}
                  >
                    <Sliders className="w-3 h-3" />
                    {isBlueprintMode ? "SURFACE VIEW" : "BLUEPRINT MODE"}
                  </button>

                  {isBlueprintMode && (
                    <div className="flex bg-slate-950/90 border border-slate-800 p-0.5 rounded-full backdrop-blur">
                      {(["cyan", "gold", "white"] as const).map((color) => (
                        <button
                          key={color}
                          id={`btn-color-${color}`}
                          onClick={() => setBlueprintColor(color)}
                          className={`w-4 h-4 rounded-full m-1 border border-transparent transition-all ${
                            blueprintColor === color ? "scale-125 border-white ring-1 ring-sky-400" : ""
                          }`}
                          style={{
                            backgroundColor: color === "cyan" ? "#22d3ee" : color === "gold" ? "#fbbf24" : "#ffffff"
                          }}
                          title={`Color schema ${color}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Narrative Details Panel */}
              <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between overflow-y-auto h-full text-left bg-slate-900 text-slate-200">
                <div className="space-y-6">
                  {/* Category, Year Header */}
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-slate-500 uppercase">
                    <span>{activeProject.category}</span>
                    <span>•</span>
                    <span>YEAR {activeProject.year}</span>
                    <span>•</span>
                    <span className="text-sky-400 font-semibold">{activeProject.status}</span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-white uppercase font-sans">
                    {activeProject.title}
                  </h3>

                  <div className="h-[1.5px] w-12 bg-sky-500/60" />

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-950/50 p-4 rounded-lg border border-slate-800/60 text-left font-mono text-xs">
                    <div>
                      <p className="text-slate-500 text-[10px] uppercase">PROJECT AREA</p>
                      <p className="text-slate-200 font-medium">{activeProject.area || "N/A"}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-[10px] uppercase">COORDINATE MAPPING</p>
                      <p className="text-slate-200 font-medium line-clamp-1">{activeProject.location}</p>
                    </div>
                  </div>

                  {/* Core Narrative description */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-sky-400" />
                      Design Concept & Narrative
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed font-sans font-light">
                      {activeProject.description}
                    </p>
                  </div>
                </div>

                {/* Commission / Inquiries CTA */}
                <div className="border-t border-slate-800/80 pt-6 mt-8 space-y-3">
                  <div className="flex items-center space-x-2.5 text-[10px] font-mono text-slate-500 uppercase">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>VERIFIED BIM PROJECT STRUCTURE</span>
                  </div>
                  <button
                    id="btn-modal-inquire"
                    onClick={() => {
                      setActiveProject(null);
                      const contactSection = document.getElementById("contact");
                      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full py-3 bg-white hover:bg-sky-400 text-slate-950 font-mono text-xs font-semibold tracking-wider uppercase rounded transition-all cursor-pointer"
                  >
                    INQUIRE ABOUT THIS COMMISSION
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
