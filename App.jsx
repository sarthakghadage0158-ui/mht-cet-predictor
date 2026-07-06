import React, { useState, useEffect, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  GraduationCap, Search, BarChart2, Bookmark, User, LogOut, X, Plus,
  MapPin, Trash2, Play, Info, Check, ChevronRight, Database, Pencil, RotateCcw
} from "lucide-react";

// Initialize Supabase client using environment variables from your .env.local file
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/* ---------- palette ---------- */
const INK = "#152238";
const INK_SOFT = "#3C4A63";
const PAPER = "#EDF1F2";
const CARD = "#FFFFFF";
const LINE = "#D7DEE1";
const STAMP = "#A9333F";
const GOLD = "#A8801F";
const TEAL = "#286B60";
const RUST = "#B15C2A";
const GOLD_BG = "#F6EEDB";
const TEAL_BG = "#E2EEEA";
const RUST_BG = "#F5E9DE";

/* ---------- reference data ---------- */
const BRANCHES = [
  { code: "CS", label: "Computer Engineering", offset: 0 },
  { code: "AIDS", label: "AI & Data Science", offset: -0.25 },
  { code: "IT", label: "Information Technology", offset: -0.6 },
  { code: "ENTC", label: "Electronics & Telecommunication", offset: -3 },
  { code: "ELEC", label: "Electrical Engineering", offset: -6.5 },
  { code: "MECH", label: "Mechanical Engineering", offset: -8.5 },
  { code: "CIVIL", label: "Civil Engineering", offset: -10.5 },
];
const BRANCH_MAP = Object.fromEntries(BRANCHES.map(b => [b.code, b]));

const CATEGORIES = [
  { code: "OPEN", label: "Open (General)", offset: 0 },
  { code: "TFWS", label: "TFWS", offset: -0.15 },
  { code: "OBC", label: "OBC", offset: -0.9 },
  { code: "SEBC", label: "SEBC", offset: -1.0 },
  { code: "EWS", label: "EWS", offset: -1.2 },
  { code: "VJNT", label: "VJ / NT", offset: -5.5 },
  { code: "SC", label: "SC", offset: -11 },
  { code: "ST", label: "ST", offset: -16 },
];
const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.code, c]));

const COLLEGE_SEED = [
  { id: "coep", name: "College of Engineering, Pune (COEP Tech. University)", city: "Pune", type: "Government Autonomous", base: 99.85, branches: ["CS","IT","AIDS","ENTC","ELEC","MECH","CIVIL"] },
  { id: "vjti", name: "Veermata Jijabai Technological Institute (VJTI)", city: "Mumbai", type: "Government Autonomous", base: 99.92, branches: ["CS","IT","AIDS","ENTC","ELEC","MECH","CIVIL"] },
  { id: "pict", name: "Pune Institute of Computer Technology (PICT)", city: "Pune", type: "Unaided Autonomous", base: 99.55, branches: ["CS","IT","AIDS","ENTC","MECH"] },
  { id: "spit", name: "Sardar Patel Institute of Technology (SPIT)", city: "Mumbai", type: "Autonomous", base: 99.35, branches: ["CS","IT","AIDS","ENTC"] },
  { id: "djsce", name: "Dwarkadas J. Sanghvi College of Engineering", city: "Mumbai", type: "Autonomous", base: 99.15, branches: ["CS","IT","AIDS","ENTC","MECH"] },
  { id: "wce", name: "Walchand College of Engineering, Sangli", city: "Sangli", type: "Government Autonomous", base: 98.7, branches: ["CS","IT","ENTC","ELEC","MECH","CIVIL"] },
  { id: "pccoe", name: "Pimpri Chinchwad College of Engineering", city: "Pune", type: "Autonomous", base: 98.9, branches: ["CS","IT","AIDS","ENTC","MECH"] },
  { id: "vit_pune", name: "Vishwakarma Institute of Technology", city: "Pune", type: "Autonomous", base: 97.6, branches: ["CS","IT","AIDS","ENTC","MECH","CIVIL"] },
  { id: "ccoew", name: "Cummins College of Engineering for Women", city: "Pune", type: "Autonomous", base: 97.8, branches: ["CS","IT","AIDS","ENTC"] },
  { id: "kjsce", name: "K. J. Somaiya College of Engineering", city: "Mumbai", type: "Autonomous", base: 98.5, branches: ["CS","IT","AIDS","ENTC","MECH"] },
  { id: "tsec", name: "Thadomal Shahani Engineering College", city: "Mumbai", type: "Unaided", base: 96.9, branches: ["CS","IT","ENTC","MECH"] },
  { id: "gcoea", name: "Government College of Engineering, Chh. Sambhajinagar", city: "Chh. Sambhajinagar", type: "Government", base: 92.5, branches: ["CS","IT","ENTC","ELEC","MECH","CIVIL"] },
  { id: "gcoeamt", name: "Government College of Engineering, Amravati", city: "Amravati", type: "Government", base: 91.0, branches: ["CS","IT","ENTC","ELEC","MECH","CIVIL"] },
  { id: "gcoey", name: "Government College of Engineering, Yavatmal", city: "Yavatmal", type: "Government", base: 87.0, branches: ["CS","IT","ENTC","MECH","CIVIL"] },
  { id: "gcoek", name: "Government College of Engineering, Karad", city: "Karad", type: "Government", base: 90.0, branches: ["CS","IT","ENTC","MECH","CIVIL"] },
  { id: "gcoej", name: "Government College of Engineering, Jalgaon", city: "Jalgaon", type: "Government", base: 89.0, branches: ["CS","IT","ENTC","MECH","CIVIL"] },
  { id: "wit_solapur", name: "Walchand Institute of Technology, Solapur", city: "Solapur", type: "Unaided", base: 88.0, branches: ["CS","IT","ENTC","MECH","CIVIL"] },
  { id: "mitwpu", name: "MIT World Peace University", city: "Pune", type: "Private", base: 96.5, branches: ["CS","IT","AIDS","ENTC","MECH","CIVIL"] },
  { id: "spce", name: "Sardar Patel College of Engineering", city: "Mumbai", type: "Government Autonomous", base: 97.0, branches: ["CS","IT","ENTC","ELEC","MECH"] },
  { id: "frcrce", name: "Fr. Conceicao Rodrigues College of Engineering", city: "Mumbai", type: "Unaided", base: 95.5, branches: ["CS","IT","ENTC","MECH"] },
  { id: "rait", name: "Ramrao Adik Institute of Technology", city: "Navi Mumbai", type: "Unaided", base: 94.0, branches: ["CS","IT","AIDS","ENTC","MECH"] },
  { id: "gcoen", name: "Government College of Engineering, Nagpur", city: "Nagpur", type: "Government", base: 90.5, branches: ["CS","IT","ENTC","ELEC","MECH","CIVIL"] },
  { id: "sggsie", name: "Shri Guru Gobind Singhji Institute of Engg & Tech", city: "Nanded", type: "Government Autonomous", base: 89.5, branches: ["CS","IT","ENTC","MECH","CIVIL"] },
  { id: "bvcoe", name: "Bharati Vidyapeeth College of Engineering", city: "Pune", type: "Private", base: 93.0, branches: ["CS","IT","AIDS","ENTC","MECH","CIVIL"] },
  { id: "dypcoe", name: "D. Y. Patil College of Engineering, Akurdi", city: "Pune", type: "Private", base: 95.0, branches: ["CS","IT","AIDS","ENTC","MECH","CIVIL"] },
];

function round2(n) { return Math.round(n * 100) / 100; }
function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

function defaultCutoff(base, bcode, catCode) {
  const bOff = BRANCH_MAP[bcode] ? BRANCH_MAP[bcode].offset : 0;
  const cOff = CATEGORY_MAP[catCode] ? CATEGORY_MAP[catCode].offset : 0;
  return round2(clamp(base + bOff + cOff, 40, 99.95));
}

function buildCutoffs(college) {
  const cutoffs = {};
  college.branches.forEach(bcode => {
    cutoffs[bcode] = {};
    CATEGORIES.forEach(cat => {
      cutoffs[bcode][cat.code] = defaultCutoff(college.base, bcode, cat.code);
    });
  });
  return cutoffs;
}

function makeSeedDb() {
  return COLLEGE_SEED.map(college => ({ ...college, cutoffs: buildCutoffs(college) }));
}

function normalizeCollege(college) {
  const cutoffs = { ...(college.cutoffs || {}) };
  college.branches.forEach(bcode => {
    if (!cutoffs[bcode]) cutoffs[bcode] = {};
    CATEGORIES.forEach(cat => {
      if (cutoffs[bcode][cat.code] === undefined) {
        cutoffs[bcode][cat.code] = defaultCutoff(college.base, bcode, cat.code);
      }
    });
  });
  return { ...college, cutoffs };
}

function slugify(name) {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 24);
  return `${base || "college"}_${Date.now().toString(36).slice(-4)}`;
}

const ZONE_STYLE = {
  safe: { label: "Safe", color: GOLD, bg: GOLD_BG },
  moderate: { label: "Moderate", color: TEAL, bg: TEAL_BG },
  reach: { label: "Reach", color: RUST, bg: RUST_BG },
};

/* ---------- ladder visual ---------- */
function MeritLadder({ percentile, rows }) {
  const top = 22, bottom = 300, minV = 40, maxV = 100;
  const valueToY = v => bottom - ((clamp(v, minV, maxV) - minV) / (maxV - minV)) * (bottom - top);
  const ticks = [40, 50, 60, 70, 80, 90, 100];
  const shown = rows.slice(0, 15);
  return (
    <svg viewBox="0 0 320 320" style={{ width: "100%", maxWidth: 320, height: "auto" }} role="img" aria-label="Ladder showing your percentile against matched college cutoffs">
      <line x1="70" y1={top} x2="70" y2={bottom} stroke={LINE} strokeWidth="1.5" />
      {ticks.map(t => (
        <g key={t}>
          <line x1="64" y1={valueToY(t)} x2="70" y2={valueToY(t)} stroke={INK_SOFT} strokeWidth="1.5" />
          <text x="58" y={valueToY(t) + 4} fontSize="10" textAnchor="end" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">{t}</text>
        </g>
      ))}
      {shown.map((r, i) => {
        const x = 92 + (i % 5) * 42;
        const y = valueToY(r.cutoff);
        const c = ZONE_STYLE[r.zone].color;
        return <circle key={i} cx={x} cy={y} r="4" fill={c} />;
      })}
      {!isNaN(percentile) && percentile !== "" && (
        <>
          <line x1="70" y1={valueToY(parseFloat(percentile))} x2="316" y2={valueToY(parseFloat(percentile))} stroke={STAMP} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="316" y={valueToY(parseFloat(percentile)) - 6} fontSize="11" textAnchor="end" fill={STAMP} fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            you · {round2(parseFloat(percentile))}
          </text>
        </>
      )}
    </svg>
  );
}

/* ---------- main app ---------- */
export default function MeritLadderApp() {
  const [tab, setTab] = useState("predict");
  const [percentile, setPercentile] = useState("");
  const [category, setCategory] = useState("OPEN");
  const [selectedBranches, setSelectedBranches] = useState(BRANCHES.map(b => b.code));
  const [cityFilter, setCityFilter] = useState("");
  const [compareList, setCompareList] = useState([]);
  
  // Auth state now tracks user object from Supabase Auth
  const [authUser, setAuthUser] = useState(null); 
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ email: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [savedSearches, setSavedSearches] = useState([]);
  const [toast, setToast] = useState(null);

  const [collegesDb, setCollegesDb] = useState([]);
  const [dbLoading, setDbLoading] = useState(true);
  const [adminEditingId, setAdminEditingId] = useState(null);
  const [adminForm, setAdminForm] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [adminView, setAdminView] = useState("colleges");

  function flash(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  // 1. Listen for Supabase Authentication changes
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthUser(session?.user ?? null);
      if (session?.user) loadSavedSearches(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUser(session?.user ?? null);
      if (session?.user) {
        loadSavedSearches(session.user.id);
      } else {
        setSavedSearches([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Fetch Colleges from Supabase 'colleges' table
  const loadColleges = async () => {
    setDbLoading(true);
    try {
      const { data, error } = await supabase.from("colleges").select("*");
      if (error) throw error;

      if (data && data.length > 0) {
        setCollegesDb(data.map(normalizeCollege));
      } else {
        // If table is empty, seed it with initial dataset
        const seed = makeSeedDb();
        const { error: insertError } = await supabase.from("colleges").insert(seed);
        if (insertError) throw insertError;
        setCollegesDb(seed);
      }
    } catch (e) {
      console.error(e);
      setCollegesDb(makeSeedDb());
    } finally {
      setDbLoading(false);
    }
  };

  useEffect(() => {
    loadColleges();
  }, []);

  // 3. Save / Update / Delete College details in Supabase
  async function submitCollegeForm() {
    if (!adminForm.name.trim() || !adminForm.city.trim()) { flash("Name and city are required."); return; }
    if (!adminForm.branches.length) { flash("Pick at least one branch."); return; }
    
    try {
      if (adminEditingId === "new") {
        const cutoffs = adminForm.cutoffs || buildCutoffs({ base: adminForm.base, branches: adminForm.branches });
        const record = { id: slugify(adminForm.name), name: adminForm.name.trim(), city: adminForm.city.trim(), type: adminForm.type, base: parseFloat(adminForm.base) || 90, branches: adminForm.branches, cutoffs };
        
        const { error } = await supabase.from("colleges").insert([record]);
        if (error) throw error;
        flash("College added.");
      } else {
        const updatedRecord = { name: adminForm.name.trim(), city: adminForm.city.trim(), type: adminForm.type, base: parseFloat(adminForm.base), branches: adminForm.branches, cutoffs: adminForm.cutoffs };
        
        const { error } = await supabase.from("colleges").update(updatedRecord).eq("id", adminEditingId);
        if (error) throw error;
        flash("College updated.");
      }
      loadColleges();
      closeAdminForm();
    } catch (e) {
      flash("Error updating database entry.");
    }
  }

  async function deleteCollege(id) {
    try {
      const { error } = await supabase.from("colleges").delete().eq("id", id);
      if (error) throw error;
      setCompareList(prev => prev.filter(c => c.collegeId !== id));
      setConfirmDeleteId(null);
      flash("College deleted.");
      loadColleges();
    } catch (e) {
      flash("Failed to delete record.");
    }
  }

  async function resetToSeed() {
    try {
      await supabase.from("colleges").delete().neq("id", "0"); // wipe table
      const seed = makeSeedDb();
      await supabase.from("colleges").insert(seed);
      setConfirmReset(false);
      flash("Database reset to starter dataset.");
      loadColleges();
    } catch (e) {
      flash("Reset failed.");
    }
  }

  // 4. Handle Saved Searches from Supabase 'saved_searches' table
  async function loadSavedSearches(userId) {
    try {
      const { data, error } = await supabase.from("saved_searches").select("*").eq("user_id", userId);
      if (error) throw error;
      setSavedSearches(data || []);
    } catch (e) {
      setSavedSearches([]);
    }
  }

  async function saveCurrentSearch() {
    if (!authUser) { setTab("account"); flash("Sign in to save searches."); return; }
    if (!validPercentile) { flash("Enter a valid percentile first."); return; }
    
    const entry = {
      user_id: authUser.id,
      percentile, 
      category, 
      branches: selectedBranches, 
      city: cityFilter,
      saved_at: new Date().toISOString(),
    };

    try {
      const { error } = await supabase.from("saved_searches").insert([entry]);
      if (error) throw error;
      flash("Search saved.");
      loadSavedSearches(authUser.id);
    } catch (e) {
      flash("Couldn't save your search selection.");
    }
  }

  async function deleteSaved(id) {
    try {
      const { error } = await supabase.from("saved_searches").delete().eq("id", id);
      if (error) throw error;
      loadSavedSearches(authUser.id);
    } catch (e) {}
  }

  // 5. Auth Handlers for Production Subabase Auth
  async function handleAuthSubmit() {
    setAuthError("");
    const email = authForm.email.trim();
    const pass = authForm.password;

    if (!email || !pass) { setAuthError("Email and password fields are required."); return; }
    
    try {
      if (authMode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password: pass });
        if (error) throw error;
        flash("Check your email context box for a confirmation link!");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
        if (error) throw error;
        flash("Successfully signed in.");
      }
      setAuthForm({ email: "", password: "" });
    } catch (e) {
      setAuthError(e.message || "Authentication system failure.");
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setAuthUser(null);
    setSavedSearches([]);
    flash("Signed out.");
  }

  /* Admin Configuration Helpers */
  function openNewCollegeForm() { setAdminEditingId("new"); setAdminForm({ name: "", city: "", type: "Government", base: 90, branches: ["CS"] }); }
  function openEditCollegeForm(college) { setAdminEditingId(college.id); setAdminForm({ name: college.name, city: college.city, type: college.type, base: college.base, branches: [...college.branches], cutoffs: college.cutoffs }); }
  function closeAdminForm() { setAdminEditingId(null); setAdminForm(null); }
  function toggleAdminBranch(code) {
    setAdminForm(f => {
      const has = f.branches.includes(code);
      const branches = has ? f.branches.filter(c => c !== code) : [...f.branches, code];
      const cutoffs = { ...(f.cutoffs || {}) };
      if (!has) {
        cutoffs[code] = {};
        CATEGORIES.forEach(cat => { cutoffs[code][cat.code] = defaultCutoff(f.base, code, cat.code); });
      } else { delete cutoffs[code]; }
      return { ...f, branches, cutoffs };
    });
  }
  function updateCutoffCell(bcode, catCode, value) {
    setAdminForm(f => {
      const cutoffs = { ...f.cutoffs, [bcode]: { ...f.cutoffs[bcode], [catCode]: value === "" ? "" : parseFloat(value) } };
      return { ...f, cutoffs };
    });
  }

  function toggleBranch(code) { setSelectedBranches(prev => prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]); }
  function runSaved(entry) { setPercentile(entry.percentile); setCategory(entry.category); setSelectedBranches(entry.branches); setCityFilter(entry.city || ""); setTab("predict"); }
  function isInCompare(collegeId, branch) { return compareList.some(c => c.collegeId === collegeId && c.branch === branch); }
  function toggleCompare(row) {
    if (isInCompare(row.collegeId, row.branch)) { setCompareList(prev => prev.filter(c => !(c.collegeId === row.collegeId && c.branch === row.branch))); return; }
    if (compareList.length >= 4) { flash("You can compare up to 4 at a time."); return; }
    setCompareList(prev => [...prev, { collegeId: row.collegeId, branch: row.branch }]);
  }

  const p = parseFloat(percentile);
  const validPercentile = percentile !== "" && !isNaN(p) && p >= 0 && p <= 100;

  const results = useMemo(() => {
    if (!validPercentile) return null;
    const rows = [];
    collegesDb.forEach(college => {
      if (cityFilter && !college.city.toLowerCase().includes(cityFilter.toLowerCase())) return;
      college.branches.forEach(bcode => {
        if (selectedBranches.length && !selectedBranches.includes(bcode)) return;
        const cutoff = college.cutoffs?.[bcode]?.[category];
        if (cutoff === undefined) return;
        const diff = round2(p - cutoff);
        if (diff < -3) return;
        const zone = diff >= 5 ? "safe" : diff >= 0 ? "moderate" : "reach";
        rows.push({ collegeId: college.id, name: college.name, city: college.city, type: college.type, branch: bcode, cutoff, diff, zone });
      });
    });
    rows.sort((a, b) => b.cutoff - a.cutoff);
    return rows;
  }, [percentile, category, selectedBranches, cityFilter, collegesDb]);

  const compareRows = compareList.map(c => {
    const college = collegesDb.find(d => d.id === c.collegeId);
    return { college, branch: c.branch };
  }).filter(r => r.college);

  const safeRows = results ? results.filter(r => r.zone === "safe") : [];
  const modRows = results ? results.filter(r => r.zone === "moderate") : [];
  const reachRows = results ? results.filter(r => r.zone === "reach") : [];

  // Check if current authenticated email matches admin designation
  const isAdminUser = authUser?.email === "admin@meritladder.com";

  const navItems = [
    { id: "predict", label: "Predict", icon: Search },
    { id: "compare", label: "Compare", icon: BarChart2 },
    { id: "saved", label: "Saved", icon: Bookmark },
    ...(isAdminUser ? [{ id: "admin", label: "Admin", icon: Database }] : []),
    { id: "account", label: "Account", icon: User },
  ];

  useEffect(() => {
    if (tab === "admin" && !isAdminUser) setTab("predict");
  }, [tab, authUser]);

  return (
    <div style={{ minHeight: "100vh", background: PAPER, color: INK, fontFamily: "Inter, system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600&display=swap');
        .ml-serif { font-family: 'Fraunces', serif; }
        .ml-mono { font-family: 'IBM Plex Mono', monospace; }
        .ml-btn { border: 1px solid ${INK}; background: transparent; color: ${INK}; padding: 8px 14px; font-size: 14px; cursor: pointer; }
        .ml-btn:hover { background: ${INK}; color: ${PAPER}; }
        .ml-btn-primary { background: ${STAMP}; color: white; border: 1px solid ${STAMP}; padding: 10px 18px; font-size: 14px; cursor: pointer; font-weight: 600; }
        .ml-btn-primary:hover { opacity: 0.9; }
        .ml-input { border: 1px solid ${LINE}; background: white; padding: 8px 10px; font-size: 14px; color: ${INK}; width: 100%; }
        .ml-input:focus { outline: 2px solid ${STAMP}; outline-offset: 1px; }
        .ml-chip { border: 1px solid ${LINE}; padding: 6px 12px; font-size: 13px; cursor: pointer; background: white; }
        .ml-chip.active { background: ${INK}; color: ${PAPER}; border-color: ${INK}; }
      `}</style>

      {/* header */}
      <header style={{ borderBottom: `1px solid ${LINE}`, background: CARD }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <GraduationCap size={24} color={STAMP} aria-hidden="true" />
            <div>
              <div className="ml-serif" style={{ fontSize: 20, fontWeight: 600, lineHeight: 1 }}>MeritLadder</div>
              <div style={{ fontSize: 11, color: INK_SOFT }}>MHT CET college predictor · 2025 CAP reference data</div>
            </div>
          </div>
          <nav style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {navItems.map(item => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button key={item.id} onClick={() => setTab(item.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 6, padding: "8px 12px",
                    border: `1px solid ${active ? INK : LINE}`, background: active ? INK : "white",
                    color: active ? PAPER : INK, fontSize: 13, cursor: "pointer",
                  }}>
                  <Icon size={15} aria-hidden="true" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {toast && (
        <div style={{ maxWidth: 960, margin: "12px auto 0", padding: "0 20px" }}>
          <div style={{ background: INK, color: PAPER, padding: "8px 14px", fontSize: 13 }}>{toast}</div>
        </div>
      )}

      <main style={{ maxWidth: 960, margin: "0 auto", padding: "24px 20px 60px" }}>

        {tab === "predict" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr)", gap: 16, marginBottom: 24 }}>
              <div style={{ background: CARD, border: `1px solid ${LINE}`, padding: 20 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>Your percentile</label>
                    <input className="ml-input ml-mono" type="number" min="0" max="100" step="0.01" placeholder="e.g. 96.42"
                      value={percentile} onChange={e => setPercentile(e.target.value)} />
                    {percentile !== "" && !validPercentile && (
                      <div style={{ fontSize: 11, color: STAMP, marginTop: 4 }}>Enter a number between 0 and 100.</div>
                    )}
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>Category</label>
                    <select className="ml-input" value={category} onChange={e => setCategory(e.target.value)}>
                      {CATEGORIES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>City contains (optional)</label>
                    <input className="ml-input" type="text" placeholder="e.g. Pune"
                      value={cityFilter} onChange={e => setCityFilter(e.target.value)} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 6 }}>Branches</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {BRANCHES.map(b => (
                      <button key={b.code} className={`ml-chip ${selectedBranches.includes(b.code) ? "active" : ""}`}
                        onClick={() => toggleBranch(b.code)}>
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button className="ml-btn-primary" onClick={saveCurrentSearch}>Save this search</button>
                </div>
              </div>
            </div>

            {!validPercentile && (
              <div style={{ textAlign: "center", padding: "40px 0", color: INK_SOFT }}>
                <Info size={20} style={{ marginBottom: 8 }} aria-hidden="true" />
                <div>Enter your percentile above to see matching colleges.</div>
              </div>
            )}

            {validPercentile && results && results.length === 0 && (
              <div style={{ textAlign: "center", padding: "40px 0", color: INK_SOFT }}>
                No colleges in this dataset match those filters yet. Try widening branches or category.
              </div>
            )}

            {validPercentile && results && results.length > 0 && (
              <>
                <div style={{ display: "flex", gap: 32, flexWrap: "wrap", marginBottom: 24, alignItems: "flex-start" }}>
                  <MeritLadder percentile={percentile} rows={results} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 8 }}>
                    {Object.entries(ZONE_STYLE).map(([key, z]) => (
                      <div key={key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                        <span style={{ width: 10, height: 10, borderRadius: "50%", background: z.color, display: "inline-block" }} />
                        <span>{z.label}</span>
                      </div>
                    ))}
                    <div style={{ fontSize: 12, color: INK_SOFT, maxWidth: 220, marginTop: 6 }}>
                      Safe: comfortable margin above last year's cutoff. Moderate: close match. Reach: slightly below last year's line.
                    </div>
                  </div>
                </div>

                {[["safe", safeRows], ["moderate", modRows], ["reach", reachRows]].map(([zoneKey, rows]) => rows.length > 0 && (
                  <div key={zoneKey} style={{ marginBottom: 28 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: ZONE_STYLE[zoneKey].color, display: "inline-block" }} />
                      <h2 className="ml-serif" style={{ fontSize: 18, margin: 0 }}>{ZONE_STYLE[zoneKey].label} ({rows.length})</h2>
                    </div>
                    <div style={{ display: "grid", gap: 10 }}>
                      {rows.map((r, i) => (
                        <div key={i} style={{ background: CARD, border: `1px solid ${LINE}`, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                          <div style={{ minWidth: 220 }}>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{r.name}</div>
                            <div style={{ fontSize: 12, color: INK_SOFT, display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                              <MapPin size={12} aria-hidden="true" /> {r.city} · {r.type}
                            </div>
                          </div>
                          <div style={{ fontSize: 13 }}>{BRANCH_MAP[r.branch].label}</div>
                          <div className="ml-mono" style={{ fontSize: 13, textAlign: "right" }}>
                            <div>cutoff {r.cutoff}</div>
                            <div style={{ fontSize: 11, color: ZONE_STYLE[r.zone].color }}>{r.diff >= 0 ? "+" : ""}{r.diff}</div>
                          </div>
                          <button className="ml-btn" onClick={() => toggleCompare(r)}>
                            {isInCompare(r.collegeId, r.branch) ? "Remove" : "Compare"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {tab === "compare" && (
          <div>
            <h2 className="ml-serif" style={{ fontSize: 20, marginBottom: 16 }}>Compare</h2>
            {compareRows.length === 0 ? (
              <div style={{ color: INK_SOFT, padding: "20px 0" }}>
                No colleges added yet. Go to Predict and use the Compare button on any result.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button className="ml-btn" onClick={() => setCompareList([])}>Clear all</button>
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: `1px solid ${LINE}` }}>
                        <th style={{ textAlign: "left", padding: "8px 10px" }}>College / branch</th>
                        {CATEGORIES.map(c => <th key={c.code} className="ml-mono" style={{ textAlign: "right", padding: "8px 10px" }}>{c.code}</th>)}
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map((r, i) => (
                        <tr key={i} style={{ borderBottom: `1px solid ${LINE}` }}>
                          <td style={{ padding: "8px 10px" }}>
                            <div style={{ fontWeight: 600 }}>{r.college.name}</div>
                            <div style={{ fontSize: 11, color: INK_SOFT }}>{BRANCH_MAP[r.branch].label} · {r.college.city}</div>
                          </td>
                          {CATEGORIES.map(c => {
                            const val = r.college.cutoffs?.[r.branch]?.[c.code];
                            const qualifies = validPercentile && val !== undefined && p >= val;
                            return (
                              <td key={c.code} className="ml-mono" style={{ textAlign: "right", padding: "8px 10px", color: qualifies ? TEAL : INK }}>
                                {val !== undefined ? val : "–"}
                              </td>
                            );
                          })}
                          <td style={{ padding: "8px 10px" }}>
                            <button className="ml-btn" onClick={() => setCompareList(prev => prev.filter((_, idx) => idx !== i))}>
                              <X size={13} aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ fontSize: 12, color: INK_SOFT }}>
                  Green values are within reach at your current percentile ({validPercentile ? p : "enter one on Predict"}).
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "saved" && (
          <div>
            <h2 className="ml-serif" style={{ fontSize: 20, marginBottom: 16 }}>Saved searches</h2>
            {!authUser ? (
              <div style={{ color: INK_SOFT }}>
                Sign in to save and revisit your searches.
                <div style={{ marginTop: 12 }}>
                  <button className="ml-btn-primary" onClick={() => setTab("account")}>Go to account</button>
                </div>
              </div>
            ) : savedSearches.length === 0 ? (
              <div style={{ color: INK_SOFT }}>No saved searches yet. Save one from the Predict tab.</div>
            ) : (
              <div style={{ display: "grid", gap: 10 }}>
                {savedSearches.map(s => (
                  <div key={s.id || s.saved_at} style={{ background: CARD, border: `1px solid ${LINE}`, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                    <div>
                      <div className="ml-mono" style={{ fontWeight: 600, fontSize: 14 }}>{s.percentile} percentile · {CATEGORY_MAP[s.category]?.label || s.category}</div>
                      <div style={{ fontSize: 12, color: INK_SOFT }}>
                        {s.branches?.length === BRANCHES.length ? "All branches" : s.branches?.map(b => BRANCH_MAP[b]?.label).join(", ")}
                        {s.city ? ` · city: ${s.city}` : ""}
                      </div>
                      <div style={{ fontSize: 11, color: INK_SOFT, marginTop: 2 }}>{new Date(s.saved_at).toLocaleString()}</div>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="ml-btn" onClick={() => runSaved(s)}><Play size={13} aria-hidden="true" /></button>
                      <button className="ml-btn" onClick={() => deleteSaved(s.id)}><Trash2 size={13} aria-hidden="true" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "admin" && (
          <div>
            <h2 className="ml-serif" style={{ fontSize: 20, marginBottom: 6 }}>Database admin</h2>
            <p style={{ fontSize: 13, color: INK_SOFT, marginBottom: 16 }}>
              Add, edit, or remove colleges and their cutoffs. Changes save to the live Supabase dataset immediately.
            </p>

            {!isAdminUser ? (
              <div style={{ background: CARD, border: `1px solid ${LINE}`, padding: 20, color: INK_SOFT }}>
                Sign in with the administrator account (<span className="ml-mono">admin@meritladder.com</span>) to manage colleges.
                <div style={{ marginTop: 12 }}>
                  <button className="ml-btn-primary" onClick={() => setTab("account")}>Go to account</button>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {dbLoading ? (
                  <div style={{ color: INK_SOFT }}>Loading database…</div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                      <div style={{ fontSizw: 13, color: INK_SOFT }}>{collegesDb.length} colleges in the database</div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button className="ml-btn" onClick={() => setConfirmReset(true)}><RotateCcw size={13} aria-hidden="true" style={{ marginRight: 6 }} />Reset database</button>
                        <button className="ml-btn-primary" onClick={openNewCollegeForm}><Plus size={13} aria-hidden="true" style={{ marginRight: 6 }} />Add college</button>
                      </div>
                    </div>

                    {confirmReset && (
                      <div style={{ background: RUST_BG, border: `1px solid ${RUST}`, padding: 14, fontSize: 13 }}>
                        This replaces current records with the 25-college starter dataset. Continue?
                        <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                          <button className="ml-btn" onClick={resetToSeed}>Yes, reset</button>
                          <button className="ml-btn" onClick={() => setConfirmReset(false)}>Cancel</button>
                        </div>
                      </div>
                    )}

                    {adminEditingId && adminForm && (
                      <div style={{ background: CARD, border: `1px solid ${INK}`, padding: 20 }}>
                        <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 600 }}>
                          {adminEditingId === "new" ? "New college" : "Edit college"}
                        </h3>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 12 }}>
                          <div>
                            <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>Name</label>
                            <input className="ml-input" value={adminForm.name} onChange={e => setAdminForm(f => ({ ...f, name: e.target.value }))} />
                          </div>
                          <div>
                            <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>City</label>
                            <input className="ml-input" value={adminForm.city} onChange={e => setAdminForm(f => ({ ...f, city: e.target.value }))} />
                          </div>
                          <div>
                            <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>Type</label>
                            <input className="ml-input" value={adminForm.type} onChange={e => setAdminForm(f => ({ ...f, type: e.target.value }))} placeholder="e.g. Government, Private" />
                          </div>
                          {adminEditingId === "new" && (
                            <div>
                              <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>Base percentile (CS, Open)</label>
                              <input className="ml-input ml-mono" type="number" step="0.01" value={adminForm.base} onChange={e => setAdminForm(f => ({ ...f, base: e.target.value }))} />
                            </div>
                          )}
                        </div>

                        <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 6 }}>Branches offered</label>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                          {BRANCHES.map(b => (
                            <button key={b.code} type="button" className={`ml-chip ${adminForm.branches.includes(b.code) ? "active" : ""}`} onClick={() => toggleAdminBranch(b.code)}>
                              {b.label}
                            </button>
                          ))}
                        </div>

                        {adminForm.cutoffs && adminForm.branches.length > 0 && (
                          <>
                            <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 6 }}>Cutoff percentiles by category</label>
                            <div style={{ overflowX: "auto", marginBottom: 16 }}>
                              <table style={{ borderCollapse: "collapse", fontSize: 12 }}>
                                <thead>
                                  <tr>
                                    <th style={{ textAlign: "left", padding: "4px 8px" }}>Branch</th>
                                    {CATEGORIES.map(c => <th key={c.code} className="ml-mono" style={{ padding: "4px 8px" }}>{c.code}</th>)}
                                  </tr>
                                </thead>
                                <tbody>
                                  {adminForm.branches.map(bcode => (
                                    <tr key={bcode}>
                                      <td style={{ padding: "4px 8px", whiteSpace: "nowrap" }}>{BRANCH_MAP[bcode].label}</td>
                                      {CATEGORIES.map(cat => (
                                        <td key={cat.code} style={{ padding: "4px 4px" }}>
                                          <input className="ml-input ml-mono" style={{ width: 64, padding: "4px 6px" }} type="number" step="0.01"
                                            value={adminForm.cutoffs[bcode] ? adminForm.cutoffs[bcode][cat.code] : ""}
                                            onChange={e => updateCutoffCell(bcode, cat.code, e.target.value)} />
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </>
                        )}

                        <div style={{ display: "flex", gap: 8 }}>
                          <button className="ml-btn-primary" onClick={submitCollegeForm}>Save</button>
                          <button className="ml-btn" onClick={closeAdminForm}>Cancel</button>
                        </div>
                      </div>
                    )}

                    <div style={{ display: "grid", gap: 8 }}>
                      {collegesDb.map(college => (
                        <div key={college.id} style={{ background: CARD, border: `1px solid ${LINE}`, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{college.name}</div>
                            <div style={{ fontSize: 12, color: INK_SOFT }}>{college.city} · {college.type} · {college.branches?.length} branches</div>
                          </div>
                          <div style={{ display: "flex", gap: 8 }}>
                            <button className="ml-btn" onClick={() => openEditCollegeForm(college)}><Pencil size={13} aria-hidden="true" /></button>
                            {confirmDeleteId === college.id ? (
                              <>
                                <button className="ml-btn" onClick={() => deleteCollege(college.id)}>Confirm</button>
                                <button className="ml-btn" onClick={() => setConfirmDeleteId(null)}>Cancel</button>
                              </>
                            ) : (
                                <button className="ml-btn" onClick={() => setConfirmDeleteId(college.id)}><Trash2 size={13} aria-hidden="true" /></button>
                              )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {tab === "account" && (
          <div style={{ maxWidth: 380 }}>
            <h2 className="ml-serif" style={{ fontSize: 20, marginBottom: 16 }}>Account</h2>
            {authUser ? (
              <div style={{ background: CARD, border: `1px solid ${LINE}`, padding: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: INK, color: PAPER, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>
                    {authUser.email[0].toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, wordBreak: "break-all" }}>{authUser.email}</div>
                    <div style={{ fontSize: 12, color: INK_SOFT }}>{savedSearches.length} saved search{savedSearches.length === 1 ? "" : "es"}</div>
                  </div>
                </div>
                <button className="ml-btn" onClick={handleLogout}><LogOut size={14} aria-hidden="true" style={{ marginRight: 6 }} />Sign out</button>
              </div>
            ) : (
              <div style={{ background: CARD, border: `1px solid ${LINE}`, padding: 20 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                  <button className={`ml-chip ${authMode === "login" ? "active" : ""}`} onClick={() => { setAuthMode("login"); setAuthError(""); }}>Log in</button>
                  <button className={`ml-chip ${authMode === "signup" ? "active" : ""}`} onClick={() => { setAuthMode("signup"); setAuthError(""); }}>Sign up</button>
                </div>
                <div style={{ display: "grid", gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>Email Address</label>
                    <input className="ml-input" type="email" value={authForm.email} onChange={e => setAuthForm(f => ({ ...f, email: e.target.value }))} placeholder="name@domain.com" />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, color: INK_SOFT, display: "block", marginBottom: 4 }}>Password</label>
                    <input className="ml-input" type="password" value={authForm.password} onChange={e => setAuthForm(f => ({ ...f, password: e.target.value }))} placeholder="min 6 characters" />
                  </div>
                  {authError && <div style={{ color: STAMP, fontSize: 12 }}>{authError}</div>}
                  <button className="ml-btn-primary" onClick={handleAuthSubmit}>
                    {authMode === "login" ? "Log in" : "Create account"}
                  </button>
                  <div style={{ fontSize: 11, color: INK_SOFT }}>
                    To access admin privileges, sign in with the email <span className="ml-mono">admin@meritladder.com</span>.
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer style={{ borderTop: `1px solid ${LINE}`, padding: "20px", fontSize: 12, color: INK_SOFT, textAlign: "center" }}>
        Cutoffs shown are an illustrative starter dataset built from publicly reported 2025 CAP trends, not the official CET Cell record.
        For authoritative figures, check the State CET Cell's Cutoff Explorer at cetcell.mahacet.org before finalising choices.
      </footer>
    </div>
  );
}