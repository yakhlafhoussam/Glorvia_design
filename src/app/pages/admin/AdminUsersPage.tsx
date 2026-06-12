import { useState } from "react";
import { Plus, Search, Edit2, Trash2, User, Shield, UserCheck } from "lucide-react";

const users = [
  { id: 1, name: "Firdaws Beauty Center", email: "firdaws@gmail.com", role: "client", status: "active", joined: "May 10, 2025", projects: 3 },
  { id: 2, name: "Naturia.ma Admin", email: "contact@naturia.ma", role: "client", status: "active", joined: "Apr 22, 2025", projects: 2 },
  { id: 3, name: "Atlas Digital", email: "info@atlasdigital.ma", role: "client", status: "active", joined: "Jun 1, 2025", projects: 1 },
  { id: 4, name: "Salma Benhadi", email: "salma@glorvia.com", role: "team", status: "active", joined: "Jan 5, 2025", projects: 5 },
  { id: 5, name: "Amal Berrada", email: "amal@glorvia.com", role: "team", status: "active", joined: "Feb 14, 2025", projects: 4 },
  { id: 6, name: "Karim Tahiri", email: "karim@glorvia.com", role: "team", status: "active", joined: "Mar 1, 2025", projects: 3 },
  { id: 7, name: "Glorvia Admin", email: "admin@glorvia.com", role: "admin", status: "active", joined: "Jan 1, 2025", projects: 0 },
];

const roleConfig: Record<string, { label: string; color: string; icon: typeof User }> = {
  client: { label: "CLIENT", color: "#8a0b0b", icon: User },
  team: { label: "TEAM", color: "#ba1e1f", icon: UserCheck },
  admin: { label: "ADMIN", color: "#c95859", icon: Shield },
};

export function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || u.role === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">USER MANAGEMENT</h1>
        </div>
        <button
          style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
          className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2 hover:opacity-90 transition-opacity"
        >
          <Plus size={14} /> ADD USER
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full pl-9 pr-4 py-2.5 border border-border text-sm focus:outline-none focus:border-primary bg-white"
            style={{ fontFamily: "'Times New Roman', serif" }}
          />
        </div>
        <div className="flex gap-px">
          {["all", "client", "team", "admin"].map((role) => (
            <button
              key={role}
              onClick={() => setFilter(role)}
              style={{
                fontFamily: "'Glacial Indifference', sans-serif",
                backgroundColor: filter === role ? "var(--glorvia-red)" : "white",
                color: filter === role ? "white" : "var(--foreground)",
              }}
              className="px-4 py-2.5 text-xs tracking-widest border border-border transition-colors"
            >
              {role.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: "var(--glorvia-blush)" }}>
                {["User", "Email", "Role", "Projects", "Joined", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-foreground/70">{h}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => {
                const rc = roleConfig[user.role];
                const Icon = rc.icon;
                return (
                  <tr key={user.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 flex items-center justify-center text-white text-xs shrink-0"
                          style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
                        >
                          {user.name[0]}
                        </div>
                        <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{user.name}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{user.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: rc.color + "15", color: rc.color }}
                        className="inline-flex items-center gap-1 text-[9px] tracking-widest px-2 py-0.5"
                      >
                        <Icon size={9} /> {rc.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{user.projects}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{user.joined}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "#dcfce7", color: "#16a34a" }}
                        className="text-[9px] tracking-widest px-2 py-0.5"
                      >
                        {user.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={14} /></button>
                        <button className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
