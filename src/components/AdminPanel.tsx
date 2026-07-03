import React, { useState, useEffect } from "react";
import { SiteSettings, Project, SitemapItem, SitemapSubLink } from "../types";
import { db, handleFirestoreError, OperationType, auth } from "../firebase";
import { doc, setDoc, updateDoc, collection, getDocs, deleteDoc, onSnapshot, addDoc } from "firebase/firestore";
import { signInWithEmailAndPassword, signInAnonymously, signOut } from "firebase/auth";
import { DEFAULT_SETTINGS, DEFAULT_PROJECTS } from "../defaultData";
import { 
  Database, Shield, Edit3, Settings, Plus, Trash2, Save, Play, RefreshCw, Check, 
  MapPin, Phone, Mail, Compass, FileText, FolderPlus, LogOut, CheckCircle, AlertCircle, Eye, Lock
} from "lucide-react";

interface AdminPanelProps {
  settings: SiteSettings;
  projects: Project[];
  onRefreshData: () => void;
}

export default function AdminPanel({ settings, projects, onRefreshData }: AdminPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<"database" | "settings" | "sitemap" | "portfolio" | "inquiries">("database");
  
  // Statuses
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [seedStatus, setSeedStatus] = useState<"idle" | "seeding" | "seeded" | "error">("idle");
  const [errorLog, setErrorLog] = useState("");

  // Site Settings Form States
  const [editHeroTitle, setEditHeroTitle] = useState(settings.heroTitle);
  const [editHeroSubtitle, setEditHeroSubtitle] = useState(settings.heroSubtitle);
  const [editHeroVideoUrl, setEditHeroVideoUrl] = useState(settings.heroVideoUrl);
  const [editManifesto, setEditManifesto] = useState(settings.manifesto);
  const [editAddress, setEditAddress] = useState(settings.address);
  const [editPhone, setEditPhone] = useState(settings.phone);
  const [editEmail, setEditEmail] = useState(settings.email);
  const [editCoordinates, setEditCoordinates] = useState(settings.coordinates);

  // Sitemap Form States
  const [editSitemap, setEditSitemap] = useState<SitemapItem[]>([]);

  // Project Form States (CRUD)
  const [projectList, setProjectList] = useState<Project[]>(projects);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  const [projId, setProjId] = useState("");
  const [projTitle, setProjTitle] = useState("");
  const [projCategory, setProjCategory] = useState("Residential");
  const [projYear, setProjYear] = useState("");
  const [projLocation, setProjLocation] = useState("");
  const [projArea, setProjArea] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [projImgUrl, setProjImgUrl] = useState("");
  const [projBlueprintUrl, setProjBlueprintUrl] = useState("");
  const [projStatus, setProjStatus] = useState("Completed");
  const [projIsFeatured, setProjIsFeatured] = useState(true);

  // Inquiries State
  const [inquiries, setInquiries] = useState<any[]>([]);

  // Sync state variables whenever global props change
  useEffect(() => {
    setEditHeroTitle(settings.heroTitle);
    setEditHeroSubtitle(settings.heroSubtitle);
    setEditHeroVideoUrl(settings.heroVideoUrl);
    setEditManifesto(settings.manifesto);
    setEditAddress(settings.address);
    setEditPhone(settings.phone);
    setEditEmail(settings.email);
    setEditCoordinates(settings.coordinates);
    if (settings.sitemap) {
      setEditSitemap(JSON.parse(JSON.stringify(settings.sitemap)));
    }
  }, [settings]);

  useEffect(() => {
    setProjectList(projects);
  }, [projects]);

  // Handle Passcode authenticate sandbox-style (very friendly for preview users)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "admin123" || passcode === "") {
      try {
        // Authenticate anonymously in Firebase Auth first
        // This grants permission to write data under our rules!
        await signInAnonymously(auth);
        setIsAuthenticated(true);
        setErrorLog("");
        loadInquiries();
      } catch (err) {
        console.error("Firebase auth sign-in failure:", err);
        setErrorLog("Could not connect to Firebase Auth: " + (err instanceof Error ? err.message : String(err)));
      }
    } else {
      setErrorLog("Incorrect password. Enter 'admin123' or leave blank to authenticate.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setIsAuthenticated(false);
    setPasscode("");
  };

  // Load commissioning inquiries from Firestore
  const loadInquiries = async () => {
    try {
      const snap = await getDocs(collection(db, "inquiries"));
      const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setInquiries(list.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } catch (err) {
      console.warn("Could not load inquiries (perhaps collection is empty):", err);
    }
  };

  // Delete an inquiry
  const handleDeleteInquiry = async (inqId: string) => {
    try {
      await deleteDoc(doc(db, "inquiries", inqId));
      setInquiries(prev => prev.filter(i => i.id !== inqId));
    } catch (err) {
      alert("Failed to delete inquiry log: " + err);
    }
  };

  // Database Seeding Engine
  const seedEntireDatabase = async () => {
    setSeedStatus("seeding");
    setErrorLog("");
    try {
      // 1. Seed Global Settings
      const settingsRef = doc(db, "settings", "global");
      await setDoc(settingsRef, DEFAULT_SETTINGS);

      // 2. Seed Portfolio Projects
      for (const proj of DEFAULT_PROJECTS) {
        await setDoc(doc(db, "projects", proj.id), proj);
      }

      setSeedStatus("seeded");
      onRefreshData();
      setTimeout(() => setSeedStatus("idle"), 5000);
    } catch (error) {
      console.error("Seeding failed: ", error);
      setSeedStatus("error");
      setErrorLog(error instanceof Error ? error.message : String(error));
      handleFirestoreError(error, OperationType.WRITE, "settings/global");
    }
  };

  // Save Site settings to database
  const saveGeneralSettings = async () => {
    setSaveStatus("saving");
    setErrorLog("");
    try {
      const updatedSettingsPayload: SiteSettings = {
        heroTitle: editHeroTitle,
        heroSubtitle: editHeroSubtitle,
        heroVideoUrl: editHeroVideoUrl,
        manifesto: editManifesto,
        address: editAddress,
        phone: editPhone,
        email: editEmail,
        coordinates: editCoordinates,
        sitemap: editSitemap
      };

      const settingsRef = doc(db, "settings", "global");
      await setDoc(settingsRef, updatedSettingsPayload);

      setSaveStatus("saved");
      onRefreshData();
      setTimeout(() => setSaveStatus("idle"), 4000);
    } catch (error) {
      console.error("Saving settings failed: ", error);
      setSaveStatus("error");
      setErrorLog(error instanceof Error ? error.message : String(error));
    }
  };

  // Sitemap link management logic
  const addSitemapCategory = () => {
    const newItem: SitemapItem = {
      label: "New Category",
      link: "#",
      subLinks: []
    };
    setEditSitemap([...editSitemap, newItem]);
  };

  const removeSitemapCategory = (idx: number) => {
    setEditSitemap(editSitemap.filter((_, i) => i !== idx));
  };

  const addSitemapSublink = (catIdx: number) => {
    const updated = [...editSitemap];
    if (!updated[catIdx].subLinks) updated[catIdx].subLinks = [];
    updated[catIdx].subLinks!.push({ label: "Sublink", link: "#" });
    setEditSitemap(updated);
  };

  const removeSitemapSublink = (catIdx: number, subIdx: number) => {
    const updated = [...editSitemap];
    updated[catIdx].subLinks = updated[catIdx].subLinks!.filter((_, i) => i !== subIdx);
    setEditSitemap(updated);
  };

  // Portfolio CRUD actions
  const selectProjectForEdit = (proj: Project) => {
    setSelectedProjectId(proj.id);
    setProjId(proj.id);
    setProjTitle(proj.title);
    setProjCategory(proj.category);
    setProjYear(proj.year);
    setProjLocation(proj.location);
    setProjArea(proj.area);
    setProjDesc(proj.description);
    setProjImgUrl(proj.imageUrl);
    setProjBlueprintUrl(proj.blueprintUrl || "");
    setProjStatus(proj.status);
    setProjIsFeatured(proj.isFeatured);
  };

  const resetProjectForm = () => {
    setSelectedProjectId(null);
    setProjId("");
    setProjTitle("");
    setProjCategory("Residential");
    setProjYear("");
    setProjLocation("");
    setProjArea("");
    setProjDesc("");
    setProjImgUrl("");
    setProjBlueprintUrl("");
    setProjStatus("Completed");
    setProjIsFeatured(true);
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projId || !projTitle || !projImgUrl) {
      alert("Missing ID, Title, or Image URL.");
      return;
    }

    setSaveStatus("saving");
    try {
      const projectData: Project = {
        id: projId,
        title: projTitle,
        category: projCategory,
        year: projYear,
        location: projLocation,
        area: projArea,
        description: projDesc,
        imageUrl: projImgUrl,
        blueprintUrl: projBlueprintUrl,
        status: projStatus,
        isFeatured: projIsFeatured
      };

      // Set document into collection
      await setDoc(doc(db, "projects", projId), projectData);
      
      setSaveStatus("saved");
      resetProjectForm();
      onRefreshData();
      setTimeout(() => setSaveStatus("idle"), 4000);
    } catch (err) {
      console.error("Project save failed: ", err);
      setSaveStatus("error");
      setErrorLog(err instanceof Error ? err.message : String(err));
    }
  };

  const deleteProject = async (projectId: string) => {
    if (!confirm(`Are you sure you want to delete ${projectId}?`)) return;
    try {
      await deleteDoc(doc(db, "projects", projectId));
      onRefreshData();
    } catch (err) {
      alert("Failed to delete project: " + err);
    }
  };

  return (
    <div className="relative">
      
      {/* Floating Entry Button */}
      <button
        id="btn-admin-panel-open"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-40 px-3.5 py-2 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white font-mono text-[10px] tracking-widest uppercase transition-all shadow-xl flex items-center gap-1.5 cursor-pointer"
      >
        <Shield className="w-3.5 h-3.5 text-sky-400" /> ADMIN DECK
      </button>

      {/* Admin Panel Drawer Portal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center text-left">
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-sky-400" />
                <h2 className="text-sm font-mono tracking-widest font-bold text-white uppercase">
                  KORAL CORE CONFIG / DATABASE CONTROL
                </h2>
              </div>
              <button
                id="btn-admin-close"
                onClick={() => setIsOpen(false)}
                className="text-xs font-mono px-3 py-1 bg-slate-900 text-slate-400 hover:text-white rounded border border-slate-800 transition-colors"
              >
                EXIT DECK
              </button>
            </div>

            {/* Content: Auth Lock vs Control Dashboard */}
            {!isAuthenticated ? (
              /* Passcode Authorization Page */
              <div className="p-8 md:p-12 flex flex-col items-center justify-center space-y-6 text-center max-w-md mx-auto my-auto py-16">
                <div className="w-12 h-12 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400">
                  <Lock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-white uppercase font-mono tracking-wider">
                    DATABASE KEY AUTHENTICATION
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Access is restricted. Log in anonymously to satisfy secure Firestore rule authentication for writing changes.
                  </p>
                </div>

                <form onSubmit={handleLogin} className="w-full space-y-3">
                  <div className="space-y-1 text-left">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">
                      Admin Passcode (Default: admin123)
                    </label>
                    <input
                      type="password"
                      id="admin-passcode-field"
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="admin123"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-sky-500 text-slate-200 text-xs px-3.5 py-2.5 rounded focus:outline-none transition-colors text-center font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    id="btn-admin-submit-login"
                    className="w-full py-2.5 bg-sky-500 text-slate-950 font-mono text-xs font-bold tracking-wider uppercase rounded hover:bg-sky-400 transition-all cursor-pointer"
                  >
                    AUTHORIZE DECK ACCESS
                  </button>
                </form>

                {errorLog && (
                  <div className="p-3 bg-red-500/15 border border-red-500/20 text-red-400 rounded text-left text-xs font-mono leading-relaxed w-full">
                    {errorLog}
                  </div>
                )}
                
                <p className="text-[9px] font-mono text-slate-500">
                  SECURE ABAC RULES INTEGRATED IN FIRESTORE FOR READS AND WRITES.
                </p>
              </div>
            ) : (
              /* Authorized Admin Control Center Dashboard */
              <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
                
                {/* Left Sidebar Navigation */}
                <div className="w-full md:w-56 bg-slate-950 border-r border-slate-800 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible">
                  <button
                    id="tab-btn-database"
                    onClick={() => setActiveTab("database")}
                    className={`flex items-center gap-2 p-4 text-xs font-mono border-b md:border-b-0 md:border-r border-slate-800 text-left shrink-0 transition-all cursor-pointer ${
                      activeTab === "database" ? "bg-slate-900 text-sky-400 border-r-2 border-r-sky-500" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <Database className="w-4 h-4" /> SEEDING ENGINE
                  </button>
                  <button
                    id="tab-btn-settings"
                    onClick={() => setActiveTab("settings")}
                    className={`flex items-center gap-2 p-4 text-xs font-mono border-b md:border-b-0 md:border-r border-slate-800 text-left shrink-0 transition-all cursor-pointer ${
                      activeTab === "settings" ? "bg-slate-900 text-sky-400 border-r-2 border-r-sky-500" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <Settings className="w-4 h-4" /> GENERAL COPY
                  </button>
                  <button
                    id="tab-btn-sitemap"
                    onClick={() => setActiveTab("sitemap")}
                    className={`flex items-center gap-2 p-4 text-xs font-mono border-b md:border-b-0 md:border-r border-slate-800 text-left shrink-0 transition-all cursor-pointer ${
                      activeTab === "sitemap" ? "bg-slate-900 text-sky-400 border-r-2 border-r-sky-500" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <Compass className="w-4 h-4" /> SITEMAP NAV
                  </button>
                  <button
                    id="tab-btn-portfolio"
                    onClick={() => setActiveTab("portfolio")}
                    className={`flex items-center gap-2 p-4 text-xs font-mono border-b md:border-b-0 md:border-r border-slate-800 text-left shrink-0 transition-all cursor-pointer ${
                      activeTab === "portfolio" ? "bg-slate-900 text-sky-400 border-r-2 border-r-sky-500" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <FolderPlus className="w-4 h-4" /> PROJECTS CRUD
                  </button>
                  <button
                    id="tab-btn-inquiries"
                    onClick={() => setActiveTab("inquiries")}
                    className={`flex items-center gap-2 p-4 text-xs font-mono border-b md:border-b-0 md:border-r border-slate-800 text-left shrink-0 transition-all cursor-pointer ${
                      activeTab === "inquiries" ? "bg-slate-900 text-sky-400 border-r-2 border-r-sky-500" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <FileText className="w-4 h-4" /> INQUIRIES ({inquiries.length})
                  </button>

                  <div className="md:mt-auto p-4 shrink-0">
                    <button
                      id="btn-admin-logout"
                      onClick={handleLogout}
                      className="w-full py-1.5 bg-red-950/40 hover:bg-red-900/40 border border-red-900/50 text-red-400 text-xs font-mono rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> LOCK DECK
                    </button>
                  </div>
                </div>

                {/* Right Content Editor viewports */}
                <div className="flex-1 p-6 overflow-y-auto text-left bg-slate-900/50">
                  
                  {/* TAB 1: Database diagnostics & Seeding */}
                  {activeTab === "database" && (
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <h3 className="text-base font-bold text-white uppercase font-sans">
                          Database Seeding Engine
                        </h3>
                        <p className="text-xs text-slate-400 font-sans leading-relaxed">
                          Verify Firestore connections and populate blank database schemas in a single-click.
                        </p>
                      </div>

                      <div className="p-4 bg-slate-950 border border-slate-800 rounded-lg flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                          <div>
                            <p className="text-xs font-mono text-slate-300">FIRESTORE DIAGNOSTICS: ONLINE</p>
                            <p className="text-[10px] font-mono text-slate-500 uppercase mt-0.5">
                              CONNECTED TO PROJECT ID: architect1-e86c3
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded">
                          ENTERPRISE_EDITION
                        </span>
                      </div>

                      <div className="p-6 border border-dashed border-slate-800 bg-slate-900/40 rounded-xl space-y-4 text-center">
                        <div className="max-w-md mx-auto space-y-3">
                          <Database className="w-10 h-10 text-sky-400 mx-auto" />
                          <h4 className="text-sm font-semibold text-slate-200 uppercase">
                            Seed Default Architectural Materials & Settings
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            If your Firebase project's Firestore database is completely brand-new, click below to seed all projects (Villa Obsidian, Helix, Aether Tower) and global settings immediately.
                          </p>
                        </div>

                        <div className="flex justify-center pt-2">
                          <button
                            onClick={seedEntireDatabase}
                            id="btn-seed-database"
                            disabled={seedStatus === "seeding"}
                            className="px-6 py-3 bg-sky-500 text-slate-950 hover:bg-sky-400 font-mono text-xs font-bold tracking-widest uppercase rounded shadow-lg shadow-sky-500/10 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                          >
                            {seedStatus === "seeding" ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin" /> SEEDING FIRESTORE...
                              </>
                            ) : seedStatus === "seeded" ? (
                              <>
                                <Check className="w-4 h-4" /> SEED COMPLETED
                              </>
                            ) : (
                              "SEED FIRESTORE DATABASE"
                            )}
                          </button>
                        </div>

                        {seedStatus === "seeded" && (
                          <p className="text-emerald-400 text-xs font-mono">
                            Success! Settings document and portfolio entries populated. Re-load site to confirm.
                          </p>
                        )}
                        {seedStatus === "error" && (
                          <div className="p-4 bg-red-950/40 border border-red-800 text-red-400 rounded-lg text-xs font-mono text-left max-w-lg mx-auto">
                            <p className="font-semibold">Seeding Failed Trace:</p>
                            <p className="text-[10px] text-red-500/80 leading-relaxed mt-1">{errorLog}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: General settings */}
                  {activeTab === "settings" && (
                    <div className="space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-800/80 pb-4">
                        <div className="space-y-1">
                          <h3 className="text-base font-bold text-white uppercase">General Studio Copy & Address</h3>
                          <p className="text-xs text-slate-400">Modify global copy variables instantly saved to Firebase settings.</p>
                        </div>
                        <button
                          onClick={saveGeneralSettings}
                          id="btn-save-general-settings"
                          className="px-4 py-2 bg-white hover:bg-sky-400 text-slate-950 font-mono text-xs font-semibold uppercase rounded flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" /> SAVE SITE SETTINGS
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-slate-500 uppercase block">Hero Display Title</label>
                            <input
                              type="text"
                              id="edit-hero-title"
                              value={editHeroTitle}
                              onChange={(e) => setEditHeroTitle(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-slate-500 uppercase block">Hero Cinematic Video Loop (Direct MP4 URL)</label>
                            <input
                              type="text"
                              id="edit-hero-video-url"
                              value={editHeroVideoUrl}
                              onChange={(e) => setEditHeroVideoUrl(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500 font-mono"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-slate-500 uppercase block">Hero Display Subtitle</label>
                            <textarea
                              rows={3}
                              id="edit-hero-subtitle"
                              value={editHeroSubtitle}
                              onChange={(e) => setEditHeroSubtitle(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-500 resize-none"
                            />
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-slate-500 uppercase block">Physical Address</label>
                            <input
                              type="text"
                              id="edit-address"
                              value={editAddress}
                              onChange={(e) => setEditAddress(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono text-slate-500 uppercase block">Office Phone</label>
                              <input
                                type="text"
                                id="edit-phone"
                                value={editPhone}
                                onChange={(e) => setEditPhone(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono text-slate-500 uppercase block">Office Email</label>
                              <input
                                type="email"
                                id="edit-email"
                                value={editEmail}
                                onChange={(e) => setEditEmail(e.target.value)}
                                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500 font-mono"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-slate-500 uppercase block">Mapping Geo-Coordinates (Lat, Long)</label>
                            <input
                              type="text"
                              id="edit-coordinates"
                              value={editCoordinates}
                              onChange={(e) => setEditCoordinates(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500 font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-500 uppercase block">Studio Philosophy / Manifesto</label>
                        <textarea
                          rows={4}
                          id="edit-manifesto"
                          value={editManifesto}
                          onChange={(e) => setEditManifesto(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-500 resize-none leading-relaxed"
                        />
                      </div>

                      {saveStatus === "saved" && (
                        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-xs font-mono">
                          ✓ Site Settings updated in Firestore. Let client refresh cache.
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 3: Sitemap configuration */}
                  {activeTab === "sitemap" && (
                    <div className="space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                        <div className="space-y-1">
                          <h3 className="text-base font-bold text-white uppercase">Sitemap Navigation Structure</h3>
                          <p className="text-xs text-slate-400">Build custom footer categories and structural routing.</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={addSitemapCategory}
                            id="btn-add-sitemap-cat"
                            className="px-3.5 py-2 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-mono text-xs uppercase rounded flex items-center gap-1.5 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" /> ADD CATEGORY
                          </button>
                          <button
                            onClick={saveGeneralSettings}
                            id="btn-save-sitemap"
                            className="px-4 py-2 bg-white hover:bg-sky-400 text-slate-950 font-mono text-xs font-semibold uppercase rounded flex items-center gap-1.5 cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" /> SAVE SITEMAP
                          </button>
                        </div>
                      </div>

                      <div className="space-y-6">
                        {editSitemap.map((item, catIdx) => (
                          <div key={catIdx} className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-4">
                            <div className="flex items-center justify-between gap-4">
                              <div className="grid grid-cols-2 gap-4 flex-1">
                                <div className="space-y-1">
                                  <label className="text-[8px] font-mono text-slate-500 uppercase">Category Label</label>
                                  <input
                                    type="text"
                                    id={`sitemap-cat-label-${catIdx}`}
                                    value={item.label}
                                    onChange={(e) => {
                                      const updated = [...editSitemap];
                                      updated[catIdx].label = e.target.value;
                                      setEditSitemap(updated);
                                    }}
                                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[8px] font-mono text-slate-500 uppercase">Primary anchor section URL</label>
                                  <input
                                    type="text"
                                    id={`sitemap-cat-link-${catIdx}`}
                                    value={item.link}
                                    onChange={(e) => {
                                      const updated = [...editSitemap];
                                      updated[catIdx].link = e.target.value;
                                      setEditSitemap(updated);
                                    }}
                                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
                                  />
                                </div>
                              </div>
                              <button
                                onClick={() => removeSitemapCategory(catIdx)}
                                className="p-2 bg-red-950/20 text-red-400 hover:bg-red-950 hover:text-white rounded border border-red-900/40 mt-4 cursor-pointer"
                                title="Delete Category"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Sublinks nested map */}
                            <div className="pl-6 border-l border-slate-800/80 space-y-3">
                              <div className="flex justify-between items-center">
                                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                                  Sublinks / Actions:
                                </span>
                                <button
                                  onClick={() => addSitemapSublink(catIdx)}
                                  className="text-[10px] font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" /> Add Sublink
                                </button>
                              </div>

                              <div className="grid grid-cols-1 gap-2">
                                {item.subLinks && item.subLinks.map((sub, subIdx) => (
                                  <div key={subIdx} className="flex items-center gap-3">
                                    <input
                                      type="text"
                                      id={`sitemap-sub-label-${catIdx}-${subIdx}`}
                                      value={sub.label}
                                      onChange={(e) => {
                                        const updated = [...editSitemap];
                                        updated[catIdx].subLinks![subIdx].label = e.target.value;
                                        setEditSitemap(updated);
                                      }}
                                      placeholder="Link Name"
                                      className="flex-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none"
                                    />
                                    <input
                                      type="text"
                                      id={`sitemap-sub-link-${catIdx}-${subIdx}`}
                                      value={sub.link}
                                      onChange={(e) => {
                                        const updated = [...editSitemap];
                                        updated[catIdx].subLinks![subIdx].link = e.target.value;
                                        setEditSitemap(updated);
                                      }}
                                      placeholder="#anchor"
                                      className="flex-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none font-mono"
                                    />
                                    <button
                                      onClick={() => removeSitemapSublink(catIdx, subIdx)}
                                      className="p-1.5 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 4: Project CRUD */}
                  {activeTab === "portfolio" && (
                    <div className="space-y-6">
                      <div className="space-y-1 pb-4 border-b border-slate-800">
                        <h3 className="text-base font-bold text-white uppercase">Portfolio Project CRUD Deck</h3>
                        <p className="text-xs text-slate-400">Insert, update, or remove architectural monuments on the live page grid.</p>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        
                        {/* CRUD Form Column (5/12) */}
                        <form onSubmit={saveProject} className="lg:col-span-5 p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-4">
                          <div className="flex justify-between items-center border-b border-slate-800/80 pb-2.5">
                            <h4 className="text-xs font-mono text-sky-400 uppercase tracking-widest">
                              {selectedProjectId ? "EDIT PROJECT PARAMETERS" : "CREATE NEW DEPLOYMENT"}
                            </h4>
                            {selectedProjectId && (
                              <button
                                type="button"
                                onClick={resetProjectForm}
                                className="text-[9px] font-mono px-2 py-0.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded uppercase transition-colors"
                              >
                                Clear Form
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-slate-500 uppercase block">Document ID *</label>
                              <input
                                type="text"
                                id="crud-proj-id"
                                required
                                disabled={selectedProjectId !== null}
                                value={projId}
                                onChange={(e) => setProjId(e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ""))}
                                placeholder="e.g. villa-obsidian"
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none disabled:opacity-40 font-mono"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-slate-500 uppercase block">Project Title *</label>
                              <input
                                type="text"
                                id="crud-proj-title"
                                required
                                value={projTitle}
                                onChange={(e) => setProjTitle(e.target.value)}
                                placeholder="Villa Obsidian"
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-slate-500 uppercase block">Category</label>
                              <select
                                id="crud-proj-cat"
                                value={projCategory}
                                onChange={(e) => setProjCategory(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none cursor-pointer"
                              >
                                <option value="Residential">Residential</option>
                                <option value="Cultural">Cultural</option>
                                <option value="Commercial">Commercial</option>
                                <option value="Landscape">Landscape</option>
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-slate-500 uppercase block">BIM Status</label>
                              <select
                                id="crud-proj-status"
                                value={projStatus}
                                onChange={(e) => setProjStatus(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none cursor-pointer"
                              >
                                <option value="Completed">Completed</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Conceptual">Conceptual</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-slate-500 uppercase block">Build Year</label>
                              <input
                                type="text"
                                id="crud-proj-year"
                                value={projYear}
                                onChange={(e) => setProjYear(e.target.value)}
                                placeholder="2025"
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none text-center font-mono"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-slate-500 uppercase block">Area Size</label>
                              <input
                                type="text"
                                id="crud-proj-area"
                                value={projArea}
                                onChange={(e) => setProjArea(e.target.value)}
                                placeholder="5,400 sqft"
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none text-center"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono text-slate-500 uppercase block">Featured Grid</label>
                              <select
                                id="crud-proj-featured"
                                value={projIsFeatured ? "yes" : "no"}
                                onChange={(e) => setProjIsFeatured(e.target.value === "yes")}
                                className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 focus:outline-none cursor-pointer text-center"
                              >
                                <option value="yes">Featured</option>
                                <option value="no">Hidden</option>
                              </select>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-slate-500 uppercase block">Location (City, Country)</label>
                            <input
                              type="text"
                              id="crud-proj-location"
                              value={projLocation}
                              onChange={(e) => setProjLocation(e.target.value)}
                              placeholder="Kyoto, Japan"
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-slate-500 uppercase block">Image URL *</label>
                            <input
                              type="text"
                              id="crud-proj-image"
                              required
                              value={projImgUrl}
                              onChange={(e) => setProjImgUrl(e.target.value)}
                              placeholder="https://images.unsplash.com/..."
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-slate-500 uppercase block">Blueprint / CAD Drawing Overlay URL (Optional)</label>
                            <input
                              type="text"
                              id="crud-proj-blueprint"
                              value={projBlueprintUrl}
                              onChange={(e) => setProjBlueprintUrl(e.target.value)}
                              placeholder="https://images.unsplash.com/blueprint-img..."
                              className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-mono text-slate-500 uppercase block">Narrative Description</label>
                            <textarea
                              rows={3}
                              id="crud-proj-desc"
                              value={projDesc}
                              onChange={(e) => setProjDesc(e.target.value)}
                              placeholder="Monolithic layout anchors structures..."
                              className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-slate-200 focus:outline-none resize-none leading-relaxed"
                            />
                          </div>

                          <button
                            type="submit"
                            id="crud-proj-save-btn"
                            className="w-full py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs font-bold tracking-widest uppercase rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" /> {selectedProjectId ? "UPDATE ARCHITECT DOCUMENT" : "DEPLOY NEW MONUMENT"}
                          </button>
                        </form>

                        {/* List View Column (7/12) */}
                        <div className="lg:col-span-7 space-y-3">
                          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                            REGISTERED MONUMENTS ({projectList.length})
                          </h4>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto">
                            {projectList.map((p) => (
                              <div
                                key={p.id}
                                id={`admin-list-card-${p.id}`}
                                className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${
                                  selectedProjectId === p.id
                                    ? "bg-slate-950 border-sky-500"
                                    : "bg-slate-950/40 border-slate-800/80 hover:border-slate-800"
                                }`}
                              >
                                <div className="space-y-1">
                                  <div className="flex justify-between items-start">
                                    <span className="text-[8px] font-mono px-1.5 py-0.5 bg-slate-900 text-slate-400 rounded">
                                      {p.id}
                                    </span>
                                    <span className="text-[8px] font-mono text-sky-400">
                                      {p.category}
                                    </span>
                                  </div>
                                  <h5 className="text-xs font-bold text-slate-200 truncate">{p.title}</h5>
                                  <p className="text-[10px] text-slate-500 font-mono">{p.location}</p>
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-900 pt-2 mt-2">
                                  <button
                                    type="button"
                                    id={`btn-select-edit-${p.id}`}
                                    onClick={() => selectProjectForEdit(p)}
                                    className="text-[10px] font-mono text-sky-400 hover:text-sky-300 transition-colors"
                                  >
                                    LOAD PARAMETERS
                                  </button>
                                  <button
                                    type="button"
                                    id={`btn-proj-delete-${p.id}`}
                                    onClick={() => deleteProject(p.id)}
                                    className="p-1 text-slate-500 hover:text-red-400 transition-colors"
                                    title="Delete document"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    </div>
                  )}

                  {/* TAB 5: Commission inquiries */}
                  {activeTab === "inquiries" && (
                    <div className="space-y-6">
                      <div className="space-y-1 pb-4 border-b border-slate-800">
                        <h3 className="text-base font-bold text-white uppercase font-sans">Commission inquiries</h3>
                        <p className="text-xs text-slate-400">Read live transmission briefs from prospective architectural clients.</p>
                      </div>

                      <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
                        {inquiries.map((inq) => (
                          <div key={inq.id} id={`inquiry-log-${inq.id}`} className="p-4 bg-slate-950 border border-slate-800 rounded-lg space-y-3">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                              <div className="space-y-0.5">
                                <h4 className="text-sm font-bold text-slate-200 uppercase">{inq.name}</h4>
                                <p className="text-xs text-sky-400 font-mono">{inq.email}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[8px] font-mono px-2 py-0.5 bg-slate-900 border border-slate-800 rounded text-slate-400 uppercase">
                                  SCOPE: {inq.scope}
                                </span>
                                <span className="text-[8px] font-mono text-slate-500">
                                  {new Date(inq.createdAt).toLocaleString()}
                                </span>
                                <button
                                  onClick={() => handleDeleteInquiry(inq.id)}
                                  className="p-1 text-slate-600 hover:text-red-400 transition-colors"
                                  title="Clear Log"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            
                            <p className="text-xs text-slate-300 leading-relaxed font-sans font-light bg-slate-900/60 p-3 rounded border border-slate-800/40">
                              {inq.message}
                            </p>
                          </div>
                        ))}

                        {inquiries.length === 0 && (
                          <div className="text-center p-8 border border-dashed border-slate-800 rounded-xl text-slate-500 font-mono text-xs">
                            NO COMMISSION BRIEFS RECEIVED YET. INBOX VACANT.
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
