import React, { useState } from "react";
import { SiteSettings } from "../types";
import { motion } from "motion/react";
import { Hammer, Flame, Trees, Layers, Eye } from "lucide-react";

interface ManifestoProps {
  settings: SiteSettings;
}

interface Material {
  name: string;
  icon: React.ReactNode;
  description: string;
  specs: string;
  tag: string;
}

export default function Manifesto({ settings }: ManifestoProps) {
  const [activeMaterial, setActiveMaterial] = useState<number | null>(null);

  const materials: Material[] = [
    {
      name: "Basalt Monoliths",
      icon: <Hammer className="w-5 h-5 text-slate-400" />,
      description: "Sourced locally to anchor structures deeply into natural topographies. High density volcanic material serving as natural thermal batteries.",
      specs: "Density: 3,000 kg/m³ | Thermal Cap: 0.84 kJ/kg",
      tag: "OBSIDIAN"
    },
    {
      name: "Smart Bio-Algae",
      icon: <Flame className="w-5 h-5 text-emerald-400" />,
      description: "Bio-reactive glazing panels containing microalgae that harvest solar energy, absorb carbon dioxide, and provide dynamic acoustic insulation.",
      specs: "CO2 Absorption: 4.8 kg/m²/year | Efficiency: 42%",
      tag: "KINETIC"
    },
    {
      name: "Rammed Earth",
      icon: <Layers className="w-5 h-5 text-amber-500" />,
      description: "Compacted structural soils layered meticulously to create textured, load-bearing thermal mass walls with negligible embodied carbon.",
      specs: "Strength: 4.2 MPa | Embodied Carbon: ~0.015 kg/CO2",
      tag: "TACTILE"
    },
    {
      name: "Structural Timber",
      icon: <Trees className="w-5 h-5 text-yellow-600" />,
      description: "Double-curved glulam and cross-laminated structural timber panels replacing traditional carbon-heavy steel framing systems entirely.",
      specs: "Moisture Lock: 12% | Joint Tensile: 24 N/mm²",
      tag: "ORGANIC"
    }
  ];

  return (
    <section id="manifesto" className="relative w-full py-24 bg-slate-950 border-t border-slate-900 px-6 md:px-12 xl:px-16 overflow-hidden">
      
      {/* Decorative Blueprint Overlay Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Manifesto Text */}
        <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
              VOLUME 02 // STUDIO MANIFESTO
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white uppercase font-sans">
              Our Core Design Ethos
            </h2>
          </div>

          <div className="h-[1px] w-12 bg-sky-500/60" />

          <p className="text-xl md:text-2xl font-light text-slate-300 leading-relaxed font-sans italic">
            "Space is not empty. Space is a resource that measures the behavior of sunlight."
          </p>

          <p className="text-slate-400 text-sm md:text-base leading-relaxed font-sans">
            {settings.manifesto || "We believe architecture is not about filling space, but about sculpting light. We treat heavy raw concrete as a soft canvas, and empty voids as primary load-bearing structures. Our practice bridges the physical tactile weight of Earth with the transient fluid dynamics of Human Experience, ensuring every line drawn is in dialogue with its environment."}
          </p>

          <div className="p-4 bg-slate-900/30 border border-slate-800/80 rounded-lg">
            <h4 className="text-xs font-mono text-sky-400 uppercase tracking-widest mb-1">
              Zero-Waste Prefabrication
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed font-mono">
              All architectural modules are prototyped in our Virtual Reality sandbox, optimizing materials down to 0.05% tolerances before structural assembly begins on-site.
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Material Materiality Hub */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-1 text-left">
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
              TACTILE LAB
            </span>
            <h3 className="text-lg font-bold text-slate-200 uppercase tracking-wider">
              Materiality Exploration Sandbox
            </h3>
            <p className="text-xs text-slate-500 font-mono">
              Hover to trigger geometric stress analysis of our core tactile building blocks.
            </p>
          </div>

          {/* Interactive Material grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {materials.map((mat, idx) => (
              <div
                key={mat.name}
                id={`material-card-${idx}`}
                className={`relative p-5 rounded-lg border text-left transition-all duration-300 cursor-help flex flex-col justify-between h-48 select-none ${
                  activeMaterial === idx
                    ? "bg-slate-900 border-sky-500/60 shadow-[0_4px_24px_rgba(56,189,248,0.06)] scale-[1.02]"
                    : "bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/20"
                }`}
                onMouseEnter={() => setActiveMaterial(idx)}
                onMouseLeave={() => setActiveMaterial(null)}
              >
                {/* Header card with icon and tag */}
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-slate-950 rounded border border-slate-800/80">
                    {mat.icon}
                  </div>
                  <span className="text-[8px] font-mono tracking-widest px-2 py-0.5 rounded bg-slate-950 text-slate-500 border border-slate-800">
                    {mat.tag}
                  </span>
                </div>

                {/* Info */}
                <div className="space-y-2 mt-4">
                  <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wide">
                    {mat.name}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {mat.description}
                  </p>
                </div>

                {/* Specifications overlay */}
                <div className="border-t border-slate-800/60 pt-2 mt-2 flex justify-between items-center">
                  <span className="text-[9px] font-mono text-slate-500 uppercase">
                    METRIC DETAILS:
                  </span>
                  <span className="text-[9px] font-mono text-sky-400">
                    {activeMaterial === idx ? mat.specs : "HOVER TO QUERY"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Realtime Material analysis footer */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-lg flex items-center space-x-4 text-left">
            <div className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse shrink-0" />
            <div className="space-y-0.5">
              <p className="text-[10px] font-mono text-slate-500 uppercase">
                ACTIVE LAB TELEMETRY // MAT_INDEX
              </p>
              <p className="text-xs font-mono text-slate-300">
                {activeMaterial !== null
                  ? `SELECTED: ${materials[activeMaterial].name.toUpperCase()} // STATUS: IN_GRAVITY_COMP_TEST`
                  : "SELECT MATERIAL MODULE TO PROBE SPATIAL CHARACTERISTICS"}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
