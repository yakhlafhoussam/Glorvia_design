import { useState } from "react";
import { useLocation } from "react-router";
import {
  User, Mail, Phone, MapPin, Briefcase, Camera, Save,
  Lock, Eye, EyeOff, Shield, Activity, CheckCircle, Clock,
  Edit2, Globe, Linkedin, Instagram,
} from "lucide-react";

// Determine portal context from URL
function usePortalContext() {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin")) return { role: "admin", label: "ADMIN PORTAL", accent: "#ba1e1f" };
  if (pathname.startsWith("/team")) return { role: "team", label: "TEAM PORTAL", accent: "#8a0b0b" };
  return { role: "client", label: "CLIENT PORTAL", accent: "#ba1e1f" };
}

const profileData: Record<string, {
  name: string; title: string; email: string; phone: string;
  location: string; bio: string; website?: string; linkedin?: string; instagram?: string;
}> = {
  client: {
    name: "Firdaws Beauty Center",
    title: "Client",
    email: "contact@firdawsbeauty.ma",
    phone: "+212 6 12 34 56 78",
    location: "Casablanca, Morocco",
    bio: "Premium beauty center offering a curated range of aesthetic services. Partnering with Glorvia Media to elevate brand presence across social platforms.",
    website: "www.firdawsbeauty.ma",
    instagram: "@firdaws_beauty",
  },
  team: {
    name: "Salma Benhadi",
    title: "Content Creator",
    email: "salma@glorviamedia.ma",
    phone: "+212 6 98 76 54 32",
    location: "Rabat, Morocco",
    bio: "Creative content strategist specializing in UGC and social media production. Passionate about storytelling through compelling visual narratives.",
    linkedin: "linkedin.com/in/salmabenhadi",
    instagram: "@salma.creates",
  },
  admin: {
    name: "Glorvia Admin",
    title: "Administrator",
    email: "admin@glorviamedia.ma",
    phone: "+212 5 37 00 00 01",
    location: "Casablanca, Morocco",
    bio: "Full system access — managing platform users, projects, services, and agency operations for Glorvia Media.",
    website: "www.glorviamedia.ma",
    linkedin: "linkedin.com/company/glorvia-media",
  },
};

const activityLog = [
  { action: "Profile viewed", time: "Just now", icon: Eye },
  { action: "Password changed", time: "3 days ago", icon: Lock },
  { action: "Project 'Instagram Rebrand' updated", time: "5 days ago", icon: Activity },
  { action: "Invoice INV-002 downloaded", time: "1 week ago", icon: CheckCircle },
  { action: "Notification settings updated", time: "2 weeks ago", icon: Shield },
];

export function ProfilePage() {
  const ctx = usePortalContext();
  const data = profileData[ctx.role];

  const initials = data.name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();

  const [form, setForm] = useState({ ...data });
  const [editMode, setEditMode] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showOldPw, setShowOldPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [passwords, setPasswords] = useState({ old: "", new: "", confirm: "" });
  const [activeTab, setActiveTab] = useState<"overview" | "security" | "activity">("overview");

  function handleSave() {
    setEditMode(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const tabStyle = (tab: string) => ({
    fontFamily: "'Glacial Indifference', sans-serif",
    letterSpacing: "0.1em",
    fontSize: "11px",
    padding: "8px 20px",
    cursor: "pointer",
    border: "none",
    background: "none",
    borderBottom: activeTab === tab ? `2px solid ${ctx.accent}` : "2px solid transparent",
    color: activeTab === tab ? ctx.accent : "#717182",
    transition: "all 0.2s",
  });

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <p
          style={{ fontFamily: "'Glacial Indifference', sans-serif", color: ctx.accent, letterSpacing: "0.15em" }}
          className="text-xs mb-1"
        >
          {ctx.label}
        </p>
        <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">
          MY PROFILE
        </h1>
        <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm">
          Manage your personal information, security, and account activity.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white border border-border p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
        {/* Avatar */}
        <div className="relative shrink-0">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl"
            style={{ backgroundColor: ctx.accent, fontFamily: "'Glacial Indifference', sans-serif" }}
          >
            {initials}
          </div>
          <button
            className="absolute bottom-0 right-0 w-7 h-7 rounded-full flex items-center justify-center bg-white border border-border shadow-sm hover:shadow transition-shadow"
            title="Change avatar"
          >
            <Camera size={13} style={{ color: ctx.accent }} />
          </button>
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left">
          <h2 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xl text-foreground">
            {form.name}
          </h2>
          <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
            <span
              style={{
                fontFamily: "'Glacial Indifference', sans-serif",
                backgroundColor: ctx.accent + "20",
                color: ctx.accent,
              }}
              className="text-[9px] tracking-widest px-2 py-0.5"
            >
              {form.title.toUpperCase()}
            </span>
          </div>
          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground mt-2 max-w-md">
            {form.bio}
          </p>
          <div className="flex items-center justify-center sm:justify-start gap-4 mt-3">
            {form.website && (
              <a href="#" style={{ color: ctx.accent }} className="flex items-center gap-1 text-xs hover:opacity-70 transition-opacity">
                <Globe size={12} />
                <span style={{ fontFamily: "'Glacial Indifference', sans-serif" }}>{form.website}</span>
              </a>
            )}
            {form.linkedin && (
              <a href="#" style={{ color: ctx.accent }} className="flex items-center gap-1 text-xs hover:opacity-70 transition-opacity">
                <Linkedin size={12} />
                <span style={{ fontFamily: "'Glacial Indifference', sans-serif" }}>{form.linkedin}</span>
              </a>
            )}
            {form.instagram && (
              <a href="#" style={{ color: ctx.accent }} className="flex items-center gap-1 text-xs hover:opacity-70 transition-opacity">
                <Instagram size={12} />
                <span style={{ fontFamily: "'Glacial Indifference', sans-serif" }}>{form.instagram}</span>
              </a>
            )}
          </div>
        </div>

        {/* Edit toggle */}
        <button
          onClick={() => editMode ? handleSave() : setEditMode(true)}
          className="flex items-center gap-2 px-4 py-2 text-white text-xs tracking-widest transition-opacity hover:opacity-85 shrink-0"
          style={{ backgroundColor: ctx.accent, fontFamily: "'Glacial Indifference', sans-serif" }}
        >
          {editMode ? <><Save size={13} /> SAVE</> : <><Edit2 size={13} /> EDIT</>}
        </button>
      </div>

      {saved && (
        <div
          className="flex items-center gap-2 px-4 py-3 text-sm"
          style={{ backgroundColor: "#dcfce7", color: "#16a34a", fontFamily: "'Glacial Indifference', sans-serif" }}
        >
          <CheckCircle size={14} />
          Profile saved successfully.
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white border border-border">
        <div className="flex border-b border-border overflow-x-auto">
          <button style={tabStyle("overview")} onClick={() => setActiveTab("overview")}>OVERVIEW</button>
          <button style={tabStyle("security")} onClick={() => setActiveTab("security")}>SECURITY</button>
          <button style={tabStyle("activity")} onClick={() => setActiveTab("activity")}>ACTIVITY</button>
        </div>

        <div className="p-6">
          {/* ── OVERVIEW TAB ── */}
          {activeTab === "overview" && (
            <div className="flex flex-col gap-5">
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-1">
                PERSONAL INFORMATION
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label
                    style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                    className="text-[10px] text-muted-foreground block mb-1.5"
                  >
                    FULL NAME
                  </label>
                  <div className="relative">
                    <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      disabled={!editMode}
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-border bg-white text-foreground disabled:bg-secondary/30 disabled:text-foreground focus:outline-none"
                      style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                    />
                  </div>
                </div>

                {/* Title / Role */}
                <div>
                  <label
                    style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                    className="text-[10px] text-muted-foreground block mb-1.5"
                  >
                    ROLE / TITLE
                  </label>
                  <div className="relative">
                    <Briefcase size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                    <input
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      disabled={!editMode}
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-border bg-white text-foreground disabled:bg-secondary/30 disabled:text-foreground focus:outline-none"
                      style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                    className="text-[10px] text-muted-foreground block mb-1.5"
                  >
                    EMAIL ADDRESS
                  </label>
                  <div className="relative">
                    <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                    <input
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      disabled={!editMode}
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-border bg-white text-foreground disabled:bg-secondary/30 disabled:text-foreground focus:outline-none"
                      style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label
                    style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                    className="text-[10px] text-muted-foreground block mb-1.5"
                  >
                    PHONE
                  </label>
                  <div className="relative">
                    <Phone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      disabled={!editMode}
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-border bg-white text-foreground disabled:bg-secondary/30 disabled:text-foreground focus:outline-none"
                      style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label
                    style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                    className="text-[10px] text-muted-foreground block mb-1.5"
                  >
                    LOCATION
                  </label>
                  <div className="relative">
                    <MapPin size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                    <input
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      disabled={!editMode}
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-border bg-white text-foreground disabled:bg-secondary/30 disabled:text-foreground focus:outline-none"
                      style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                    />
                  </div>
                </div>

                {/* Website */}
                {(form.website !== undefined) && (
                  <div>
                    <label
                      style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                      className="text-[10px] text-muted-foreground block mb-1.5"
                    >
                      WEBSITE
                    </label>
                    <div className="relative">
                      <Globe size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                      <input
                        value={form.website || ""}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                        disabled={!editMode}
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-border bg-white text-foreground disabled:bg-secondary/30 disabled:text-foreground focus:outline-none"
                        style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Bio */}
              <div>
                <label
                  style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                  className="text-[10px] text-muted-foreground block mb-1.5"
                >
                  BIO
                </label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  disabled={!editMode}
                  rows={3}
                  className="w-full px-3 py-2.5 text-sm border border-border bg-white text-foreground disabled:bg-secondary/30 disabled:text-foreground focus:outline-none resize-none"
                  style={{ fontFamily: "'Times New Roman', serif" }}
                />
              </div>

              {editMode && (
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-5 py-2.5 text-white text-xs tracking-widest transition-opacity hover:opacity-85"
                    style={{ backgroundColor: ctx.accent, fontFamily: "'Glacial Indifference', sans-serif" }}
                  >
                    <Save size={13} /> SAVE CHANGES
                  </button>
                  <button
                    onClick={() => { setEditMode(false); setForm({ ...data }); }}
                    className="px-5 py-2.5 text-xs tracking-widest border border-border bg-white text-foreground hover:bg-secondary/30 transition-colors"
                    style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                  >
                    CANCEL
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── SECURITY TAB ── */}
          {activeTab === "security" && (
            <div className="flex flex-col gap-6">
              <div>
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-4">
                  CHANGE PASSWORD
                </p>
                <div className="flex flex-col gap-4 max-w-sm">
                  {/* Current password */}
                  <div>
                    <label
                      style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                      className="text-[10px] text-muted-foreground block mb-1.5"
                    >
                      CURRENT PASSWORD
                    </label>
                    <div className="relative">
                      <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                      <input
                        type={showOldPw ? "text" : "password"}
                        value={passwords.old}
                        onChange={(e) => setPasswords({ ...passwords, old: e.target.value })}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-9 py-2.5 text-sm border border-border bg-white text-foreground focus:outline-none"
                        style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                      />
                      <button
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-muted-foreground"
                        onClick={() => setShowOldPw(!showOldPw)}
                        type="button"
                      >
                        {showOldPw ? <EyeOff size={13} /> : <Eye size={13} />}
                      </button>
                    </div>
                  </div>

                  {/* New password */}
                  <div>
                    <label
                      style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                      className="text-[10px] text-muted-foreground block mb-1.5"
                    >
                      NEW PASSWORD
                    </label>
                    <div className="relative">
                      <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                      <input
                        type={showNewPw ? "text" : "password"}
                        value={passwords.new}
                        onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-9 py-2.5 text-sm border border-border bg-white text-foreground focus:outline-none"
                        style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                      />
                      <button
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-muted-foreground"
                        onClick={() => setShowNewPw(!showNewPw)}
                        type="button"
                      >
                        {showNewPw ? <EyeOff size={13} /> : <Eye size={13} />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm password */}
                  <div>
                    <label
                      style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.08em" }}
                      className="text-[10px] text-muted-foreground block mb-1.5"
                    >
                      CONFIRM NEW PASSWORD
                    </label>
                    <div className="relative">
                      <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60" />
                      <input
                        type="password"
                        value={passwords.confirm}
                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-border bg-white text-foreground focus:outline-none"
                        style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                      />
                    </div>
                  </div>

                  <button
                    className="flex items-center gap-2 px-5 py-2.5 text-white text-xs tracking-widest transition-opacity hover:opacity-85 w-fit mt-1"
                    style={{ backgroundColor: ctx.accent, fontFamily: "'Glacial Indifference', sans-serif" }}
                  >
                    <Shield size={13} /> UPDATE PASSWORD
                  </button>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-4">
                  SESSION & ACCESS
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    { label: "Two-Factor Authentication", status: "Disabled", action: "Enable" },
                    { label: "Active Sessions", status: "1 active session", action: "Manage" },
                    { label: "Login Notifications", status: "Enabled", action: "Configure" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">
                          {item.label}
                        </p>
                        <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-0.5">
                          {item.status}
                        </p>
                      </div>
                      <button
                        className="text-[10px] tracking-widest px-3 py-1.5 border border-border hover:border-current transition-colors"
                        style={{ fontFamily: "'Glacial Indifference', sans-serif", color: ctx.accent }}
                      >
                        {item.action.toUpperCase()}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── ACTIVITY TAB ── */}
          {activeTab === "activity" && (
            <div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-4">
                RECENT ACCOUNT ACTIVITY
              </p>
              <div className="flex flex-col gap-0">
                {activityLog.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-4 py-3.5 border-b border-border last:border-0">
                      <div
                        className="w-8 h-8 flex items-center justify-center shrink-0"
                        style={{ backgroundColor: ctx.accent + "15" }}
                      >
                        <Icon size={13} style={{ color: ctx.accent }} />
                      </div>
                      <div className="flex-1">
                        <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">
                          {item.action}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground shrink-0">
                        <Clock size={11} />
                        <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs">{item.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
