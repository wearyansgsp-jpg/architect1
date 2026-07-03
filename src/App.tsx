import React, { useState, useEffect } from "react";
import { db, handleFirestoreError, OperationType } from "./firebase";
import { doc, getDoc, getDocs, collection } from "firebase/firestore";
import { SiteSettings, Project } from "./types";
import { DEFAULT_SETTINGS, DEFAULT_PROJECTS } from "./defaultData";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import Portfolio from "./components/Portfolio";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";
import { Layers, Compass, ShieldAlert, Activity, Check, Menu, X } from "lucide-react";

export default function App() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [loading, setLoading] = useState(true);
  
  // Connection states
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(false);
  const [connectionCheckDone, setConnectionCheckDone] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load database on mount
  const loadDatabase = async () => {
    setLoading(true);
    let settingsFound = false;
    let projectsList: Project[] = [];

    try {
      // 1. Fetch site settings
      const settingsDocRef = doc(db, "settings", "global");
      const settingsSnap = await getDoc(settingsDocRef);
      
      if (settingsSnap.exists()) {
        const fetchedSettings = settingsSnap.data() as SiteSettings;
        setSettings(fetchedSettings);
        settingsFound = true;
      }

      // 2. Fetch projects
      const projectsSnap = await getDocs(collection(db, "projects"));
      if (!projectsSnap.empty) {
        projectsSnap.forEach((doc) => {
          projectsList.push(doc.data() as Project);
        });
        setProjects(projectsList);
      }

      setIsFirebaseConnected(true);
    } catch (error) {
      console.warn("Could not connect to Firebase Firestore. Falling back to luxury local mock states:", error);
      setIsFirebaseConnected(false);
      // We do NOT call handleFirestoreError here to prevent crashing the entire app on initial boot.
      // Instead, we gracefully fall back to local seed data so the user always sees a beautiful, fully operational site.
    } finally {
      setLoading(false);
      setConnectionCheckDone(true);
    }
  };

  useEffect(() => {
    loadDatabase();
  }, []);

  const handleExplorePortfolio = () => {
    const portfolioSection = document.getElementById("portfolio");
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-slate-950">
      
      {/* 1. Header Navigation Bar */}
      <header className="fixed top-0 inset-x-0 h-20 bg-slate-950/80 border-b border-slate-900/60 backdrop-blur-md z-40 transition-all">
        <div className="max-w-7xl mx-auto h-full px-6 md:px-12 xl:px-16 flex items-center justify-between">
          
          {/* Logo Brand Wordmark */}
          <a
            href="#"
            id="brand-logo"
            className="flex items-center space-x-2.5 hover:opacity-90 transition-opacity"
          >
            <Compass className="w-5 h-5 text-sky-400 rotate-45" />
            <span className="text-sm font-bold tracking-[0.35em] text-white font-mono uppercase">
              K O R A L
            </span>
          </a>

          {/* Desktop Navigation Links (Fetched dynamically from sitemap settings!) */}
          <nav className="hidden md:flex items-center space-x-8">
            {settings.sitemap && settings.sitemap.map((item, idx) => (
              <div key={item.label || idx} className="relative group py-2">
                <a
                  href={item.link}
                  id={`nav-link-${idx}`}
                  className="text-xs font-mono tracking-widest text-slate-400 group-hover:text-white uppercase transition-colors"
                >
                  {item.label}
                </a>

                {/* Hover dropdown for Sitemap sublinks */}
                {item.subLinks && item.subLinks.length > 0 && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-slate-900 border border-slate-800 p-2 rounded-lg shadow-2xl opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-t border-l border-slate-800 rotate-45" />
                    {item.subLinks.map((sub, sidx) => (
                      <a
                        key={sub.label || sidx}
                        href={sub.link}
                        id={`nav-sublink-${idx}-${sidx}`}
                        className="block px-3 py-2 text-[10px] text-left font-mono text-slate-400 hover:text-sky-400 hover:bg-slate-950 rounded transition-all"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Section: Telemetry / Status */}
          <div className="hidden md:flex items-center space-x-4 font-mono text-[10px]">
            {isFirebaseConnected ? (
              <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full">
                <Check className="w-3 h-3 shrink-0" />
                <span className="text-[9px]">DB_LIVE</span>
              </div>
            ) : (
              <div className="flex items-center space-x-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-full">
                <ShieldAlert className="w-3 h-3 shrink-0" />
                <span className="text-[9px]">LOCAL_SANDBOX</span>
              </div>
            )}

            <button
              id="header-nav-contact"
              onClick={() => {
                const contactSection = document.getElementById("contact");
                if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900/40 text-slate-300 hover:text-white rounded transition-colors"
            >
              COMMISSIONS
            </button>
          </div>

          {/* Mobile Hamburguer button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded bg-slate-900 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

        </div>
      </header>

      {/* 2. Mobile Nav Dropdown */}
      {isMobileMenuOpen && (
        <div className="fixed inset-x-0 top-20 bg-slate-950 border-b border-slate-900 z-30 p-6 flex flex-col space-y-4 md:hidden text-left shadow-2xl">
          {settings.sitemap && settings.sitemap.map((item, idx) => (
            <div key={idx} className="space-y-2">
              <a
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xs font-mono font-bold tracking-wider text-slate-300 block uppercase"
              >
                {item.label}
              </a>
              {item.subLinks && (
                <div className="pl-4 space-y-1.5 border-l border-slate-900">
                  {item.subLinks.map((sub, sidx) => (
                    <a
                      key={sidx}
                      href={sub.link}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-[10px] font-mono text-slate-500 hover:text-sky-400 block"
                    >
                      {sub.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              const contactSection = document.getElementById("contact");
              if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full py-2 bg-slate-900 text-slate-300 font-mono text-xs uppercase border border-slate-800 rounded mt-4"
          >
            COMMISSION INQUIRY
          </button>
        </div>
      )}

      {/* 3. Main Sections Layout */}
      <main className="flex-1 flex flex-col">
        {/* Hero Page */}
        <Hero settings={settings} onExplorePortfolio={handleExplorePortfolio} />

        {/* Manifesto Page */}
        <Manifesto settings={settings} />

        {/* Portfolio Section */}
        <Portfolio projects={projects} />
      </main>

      {/* 4. Footer & Contact sitemaps */}
      <Footer settings={settings} />

      {/* 5. Floating Admin Deck Dashboard */}
      <AdminPanel
        settings={settings}
        projects={projects}
        onRefreshData={loadDatabase}
      />

    </div>
  );
}
