import { useState } from "react";
import { Plus, Edit2, Trash2, UserPlus, Clock, Users } from "lucide-react";

const projects = [
  { id: 1, name: "Instagram Rebrand", client: "Firdaws Beauty Center", status: "in_progress", progress: 75, budget: "12,000 MAD", startDate: "May 10", endDate: "Jun 30", team: ["SM", "AB"], tasks: { total: 12, done: 9 } },
  { id: 2, name: "Ad Campaign — June", client: "Firdaws Beauty Center", status: "in_progress", progress: 40, budget: "8,500 MAD", startDate: "Jun 1", endDate: "Jun 30", team: ["KT"], tasks: { total: 8, done: 3 } },
  { id: 3, name: "Naturia Rebrand", client: "Naturia.ma", status: "in_progress", progress: 60, budget: "10,000 MAD", startDate: "May 20", endDate: "Jul 15", team: ["SM", "KT"], tasks: { total: 10, done: 6 } },
  { id: 4, name: "Content Plan Q3", client: "Firdaws Beauty Center", status: "pending", progress: 10, budget: "9,000 MAD", startDate: "Jul 1", endDate: "Sep 30", team: ["SM", "AB", "KT"], tasks: { total: 15, done: 1 } },
  { id: 5, name: "Atlas Lead Campaigns", client: "Atlas Digital", status: "in_progress", progress: 55, budget: "7,000 MAD + ad spend", startDate: "Jun 5", endDate: "Jun 30", team: ["AB"], tasks: { total: 9, done: 5 } },
];

const statusConfig: Record<string, { color: string; bg: string; label: string }> = {
  in_progress: { color: "#ba1e1f", bg: "rgba(186,30,31,0.08)", label: "In Progress" },
  pending: { color: "#7a6060", bg: "#f5ede9", label: "Pending" },
  completed: { color: "#16a34a", bg: "#dcfce7", label: "Completed" },
};

export function AdminProjectsPage() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">PROJECTS</h1>
        </div>
        <button style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }} className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2">
          <Plus size={14} /> CREATE PROJECT
        </button>
      </div>

      <div className="bg-white border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: "var(--glorvia-blush)" }}>
                {["Project", "Client", "Status", "Progress", "Budget", "Team", "Dates", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-foreground/70">{h}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => {
                const sc = statusConfig[project.status];
                return (
                  <tr key={project.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{project.name}</p>
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{project.tasks.done}/{project.tasks.total} tasks</p>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{project.client}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: sc.bg, color: sc.color }} className="text-[9px] tracking-widest px-2 py-0.5">
                        {sc.label.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 min-w-24">
                        <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                          <div className="h-full" style={{ width: `${project.progress}%`, backgroundColor: "var(--glorvia-red)" }} />
                        </div>
                        <span style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs text-muted-foreground">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-sm">{project.budget}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1">
                        {project.team.map((m, i) => (
                          <div key={i} className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px]" style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}>
                            {m}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock size={11} />
                        <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs">{project.startDate} — {project.endDate}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button className="text-muted-foreground hover:text-primary transition-colors"><UserPlus size={14} /></button>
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
