import { useState } from "react";
import { Plus, Edit2, Trash2, Mail, Phone } from "lucide-react";

const teamMembers = [
  { id: 1, name: "Salma Benhadi", role: "Content Creator", email: "salma@glorvia.com", phone: "+212 6XX-XXXXXX", projects: 5, status: "active", avatar: "SB", joined: "Jan 5, 2025" },
  { id: 2, name: "Amal Berrada", role: "Graphic Designer", email: "amal@glorvia.com", phone: "+212 6XX-XXXXXX", projects: 4, status: "active", avatar: "AB", joined: "Feb 14, 2025" },
  { id: 3, name: "Karim Tahiri", role: "Media Buyer", email: "karim@glorvia.com", phone: "+212 6XX-XXXXXX", projects: 3, status: "active", avatar: "KT", joined: "Mar 1, 2025" },
  { id: 4, name: "Nour El Hana", role: "Video Editor", email: "nour@glorvia.com", phone: "+212 6XX-XXXXXX", projects: 2, status: "active", avatar: "NH", joined: "Apr 10, 2025" },
  { id: 5, name: "Yasmine Idrissi", role: "Copywriter", email: "yasmine@glorvia.com", phone: "+212 6XX-XXXXXX", projects: 3, status: "active", avatar: "YI", joined: "May 3, 2025" },
  { id: 6, name: "Mehdi Bouazza", role: "Photographer", email: "mehdi@glorvia.com", phone: "+212 6XX-XXXXXX", projects: 1, status: "inactive", avatar: "MB", joined: "Jun 1, 2025" },
];

const avatarColors = ["#ba1e1f", "#8a0b0b", "#c95859", "#ba1e1f", "#8a0b0b", "#c95859"];

export function AdminTeamPage() {
  const [members, setMembers] = useState(teamMembers);
  const [showAdd, setShowAdd] = useState(false);

  const active = members.filter((m) => m.status === "active").length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">TEAM MANAGEMENT</h1>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
          className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2 hover:opacity-90 transition-opacity"
        >
          <Plus size={14} /> ADD MEMBER
        </button>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "TOTAL MEMBERS", value: members.length },
          { label: "ACTIVE", value: active },
          { label: "INACTIVE", value: members.length - active },
          { label: "TOTAL PROJECTS", value: members.reduce((a, m) => a + m.projects, 0) },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-border p-4">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">{item.value}</p>
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-muted-foreground mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Add member modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md p-6">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground tracking-wide mb-5">ADD TEAM MEMBER</p>
            <div className="flex flex-col gap-4">
              {[
                { label: "FULL NAME", placeholder: "Full name" },
                { label: "EMAIL", placeholder: "email@glorvia.com" },
                { label: "ROLE", placeholder: "Content Creator, Designer..." },
                { label: "PHONE", placeholder: "+212 6XX-XXXXXX" },
              ].map((field, i) => (
                <div key={i}>
                  <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground block mb-2">{field.label}</label>
                  <input
                    placeholder={field.placeholder}
                    className="w-full border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
                    style={{ fontFamily: "'Times New Roman', serif" }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setShowAdd(false)}
                style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "var(--glorvia-red)" }}
                className="flex-1 text-white text-xs tracking-widest py-3 hover:opacity-90"
              >
                ADD MEMBER
              </button>
              <button
                onClick={() => setShowAdd(false)}
                style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                className="flex-1 text-muted-foreground text-xs tracking-widest py-3 border border-border"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Team cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {members.map((member, i) => (
          <div
            key={member.id}
            className={`bg-white border p-6 ${member.status === "inactive" ? "opacity-60 border-border" : "border-border"}`}
          >
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: avatarColors[i % avatarColors.length], fontFamily: "'Glacial Indifference', sans-serif", fontSize: 14 }}
                >
                  {member.avatar}
                </div>
                <div>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground">{member.name}</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{member.role}</p>
                </div>
              </div>
              <span
                style={{
                  fontFamily: "'Glacial Indifference', sans-serif",
                  backgroundColor: member.status === "active" ? "#dcfce7" : "#f5f5f5",
                  color: member.status === "active" ? "#16a34a" : "#7a6060",
                }}
                className="text-[9px] tracking-widest px-2 py-0.5 shrink-0"
              >
                {member.status.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-col gap-2 mb-5">
              <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail size={12} />
                <span style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs">{member.email}</span>
              </a>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone size={12} />
                <span style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs">{member.phone}</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4">
              <div className="text-center">
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-lg">{member.projects}</p>
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[9px] tracking-widest text-muted-foreground">PROJECTS</p>
              </div>
              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">Since {member.joined}</p>
              <div className="flex gap-2">
                <button className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={14} /></button>
                <button className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
