import React, { useState } from "react";
import { SiteSettings, SitemapItem } from "../types";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { addDoc, collection } from "firebase/firestore";
import { MapPin, Phone, Mail, Compass, Send, CheckCircle2, AlertTriangle, ArrowUp } from "lucide-react";

interface FooterProps {
  settings: SiteSettings;
}

export default function Footer({ settings }: FooterProps) {
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formScope, setFormScope] = useState("Residential");
  const [formMessage, setFormMessage] = useState("");
  
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorDetails, setErrorDetails] = useState("");

  // Handle commissioning inquiry form submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) {
      alert("Please fill out all required fields.");
      return;
    }

    setSubmitStatus("submitting");
    setErrorDetails("");

    const inquiryPayload = {
      name: formName,
      email: formEmail,
      scope: formScope,
      message: formMessage,
      createdAt: new Date().toISOString(),
      status: "unread"
    };

    try {
      // Save directly to Firestore 'inquiries' collection
      await addDoc(collection(db, "inquiries"), inquiryPayload);
      setSubmitStatus("success");
      setFormName("");
      setFormEmail("");
      setFormMessage("");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Failed to submit inquiry:", error);
      setSubmitStatus("error");
      setErrorDetails(error instanceof Error ? error.message : String(error));
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative w-full bg-slate-950 border-t border-slate-900 pt-24 pb-12 px-6 md:px-12 xl:px-16 overflow-hidden">
      
      {/* Structural layout outlines */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      
      <div className="relative w-full max-w-7xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-slate-900">
        
        {/* Left Columns (5/12): Studio Commissioning inquiry form */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
              VOLUME 04 // COMMISSION INQUIRIES
            </span>
            <h3 className="text-2xl font-bold tracking-tight text-white uppercase font-sans">
              INITIATE A BRIEF
            </h3>
            <p className="text-xs text-slate-400 font-sans max-w-sm">
              Connect with our design advisors to commission a new residence, cultural pavilion, or commercial headquarters.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-mono text-slate-400 uppercase">Your Name *</label>
                <input
                  type="text"
                  id="inquiry-name"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full bg-slate-900/60 border border-slate-800 focus:border-sky-500 text-slate-200 text-xs px-3.5 py-2.5 rounded focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-mono text-slate-400 uppercase">Your Email *</label>
                <input
                  type="email"
                  id="inquiry-email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="e.g. name@server.com"
                  className="w-full bg-slate-900/60 border border-slate-800 focus:border-sky-500 text-slate-200 text-xs px-3.5 py-2.5 rounded focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-mono text-slate-400 uppercase">Project Scope / Category</label>
              <select
                id="inquiry-scope"
                value={formScope}
                onChange={(e) => setFormScope(e.target.value)}
                className="w-full bg-slate-900/60 border border-slate-800 focus:border-sky-500 text-slate-200 text-xs px-3.5 py-2.5 rounded focus:outline-none transition-colors cursor-pointer"
              >
                <option value="Residential">Residential Commission</option>
                <option value="Cultural">Cultural / Monumental</option>
                <option value="Commercial">Commercial / Workplace</option>
                <option value="Research">Research Laboratory</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-mono text-slate-400 uppercase">Brief Narrative *</label>
              <textarea
                id="inquiry-message"
                required
                rows={4}
                value={formMessage}
                onChange={(e) => setFormMessage(e.target.value)}
                placeholder="Detail spatial desires, material goals, and coordinate boundaries..."
                className="w-full bg-slate-900/60 border border-slate-800 focus:border-sky-500 text-slate-200 text-xs p-3.5 rounded focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              id="inquiry-submit-btn"
              disabled={submitStatus === "submitting"}
              className="w-full py-3 bg-white text-slate-950 font-mono text-xs font-semibold tracking-wider uppercase rounded hover:bg-sky-400 hover:text-slate-950 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {submitStatus === "submitting" ? (
                "TRANSMITTING DATA..."
              ) : (
                <>
                  TRANSMIT BRIEF BRIEF <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>

            {/* Submission Status Alerts */}
            {submitStatus === "success" && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded flex items-center gap-2 text-xs font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Brief submitted successfully to Firestore logs.</span>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded flex flex-col gap-1 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <span className="font-semibold">Transmission Failed</span>
                </div>
                <p className="text-[10px] text-red-500/80 leading-relaxed">{errorDetails}</p>
              </div>
            )}
          </form>
        </div>

        {/* Right Columns (7/12): Dynamic Sitemap & Contacts */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
          
          {/* Dynamic Sitemap columns (Managed from database!) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {settings.sitemap && settings.sitemap.map((item: SitemapItem, idx: number) => (
              <div key={item.label || idx} className="space-y-4">
                <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  {item.label}
                </h4>
                <ul className="space-y-2 text-xs">
                  {item.subLinks && item.subLinks.map((sub, sidx) => (
                    <li key={sub.label || sidx}>
                      <a
                        href={sub.link}
                        id={`sitemap-link-${idx}-${sidx}`}
                        className="text-slate-400 hover:text-sky-400 hover:underline transition-colors"
                      >
                        {sub.label}
                      </a>
                    </li>
                  ))}
                  {(!item.subLinks || item.subLinks.length === 0) && (
                    <li>
                      <a
                        href={item.link}
                        className="text-slate-400 hover:text-sky-400 hover:underline transition-colors"
                      >
                        View Section
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>

          {/* Core Contacts block (Managed from database!) */}
          <div className="md:col-span-5 space-y-6">
            <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              OFFICE HEADQUARTERS
            </h4>
            <ul className="space-y-4 text-xs font-sans">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">
                  {settings.address || "847 Brutalist Way, Penthouse, NY"}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="text-slate-300">
                  {settings.phone || "+1 (212) 555-0198"}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                <a
                  href={`mailto:${settings.email || "studio@koral-arch.com"}`}
                  className="text-slate-300 hover:text-sky-400 transition-colors"
                >
                  {settings.email || "studio@koral-arch.com"}
                </a>
              </li>
              <li className="flex items-center gap-2.5 font-mono text-[10px]">
                <Compass className="w-4 h-4 text-sky-500 shrink-0" />
                <span className="text-sky-400">
                  {settings.coordinates || "40.7182° N, 74.0019° W"}
                </span>
              </li>
            </ul>

            <div className="p-3 bg-slate-900/40 border border-slate-800 rounded font-mono text-[9px] text-slate-500 uppercase space-y-1 text-left">
              <p>BIM REGISTRATION: #928-C01</p>
              <p>STRUCTURAL ENGINE: REVIT // ARCH_DOK_A9</p>
            </div>
          </div>

        </div>

      </div>

      {/* Footer Bottom credits */}
      <div className="w-full max-w-7xl mx-auto z-10 pt-12 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-[10px] text-slate-600 text-left">
        <div className="space-y-1">
          <p>© {new Date().getFullYear()} KORAL ARCHITECTURE STUDIO. ALL RIGHTS RESERVED.</p>
          <p className="text-[9px] text-slate-700 uppercase">
            DESIGNED BY PRO ARCHITECTS // ENCRYPTED SECURITY RULES DEPLOYED
          </p>
        </div>

        <button
          onClick={scrollToTop}
          id="btn-scroll-to-top"
          className="p-2.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-all flex items-center gap-1.5 uppercase cursor-pointer"
        >
          UP <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

    </footer>
  );
}
