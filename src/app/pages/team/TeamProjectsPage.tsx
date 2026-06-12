import { FolderOpen, Clock, Users } from "lucide-react";
import { Link } from "react-router";

const projects = [
  { id: 1, name: "Instagram Rebrand", client: "Firdaws Beauty Center", status: "in_progress", progress: 75, tasks: { total: 12, done: 9 }, dueDate: "Jun 30, 2025", team: ["SM", "AB"] },
  { id: 2, name: "Ad Campaign — June", client: "Firdaws Beauty Center", status: "in_progress", progress: 40, tasks: { total: 8, done: 3 }, dueDate: "Jun 30, 2025", team: ["KT"] },
  { id: 3, name: "Naturia Rebrand", client: "Naturia.ma", status: "in_progress", progress: 60, tasks: { total: 10, done: 6 }, dueDate: "Jul 15, 2025", team: ["SM", "KT"] },
  { id: 4, name: "Content Plan Q3", client: "Firdaws Beauty Center", status: "pending", progress: 10, tasks: { total: 15, done: 1 }, dueDate: "Sep 30, 2025", team: ["SM", "AB", "KT"] },
  { id: 5, name: "Atlas Lead Campaigns", client: "Atlas Digital", status: "in_progress", progress: 55, tasks: { total: 9, done: 5 }, dueDate: "Jun 30, 2025", team: ["AB"] },
];

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  in_progress: { label: "In Progress", color: "#ba1e1f", bg: "rgba(186,30,31,0.08)" },
  pending: { label: "Pending", color: "#7a6060", bg: "#f5ede9" },
  completed: { label: "Completed", color: "#16a34a", bg: "#dcfce7" },
};

export function TeamProjectsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">TEAM PORTAL</p>
        <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">MY PROJECTS</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((project) => {
          const sc = statusConfig[project.status];
          return (
            <div key={project.id} className="bg-white border border-border p-6 hover:border-primary transition-colors group">
              <div className="flex items-start justify-between gap-2 mb-4">
                <div>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground tracking-wide">{project.name}</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{project.client}</p>
                </div>
                <span
                  style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: sc.bg, color: sc.color }}
                  className="text-[9px] tracking-widest px-2 py-0.5 shrink-0"
                >
                  {sc.label.toUpperCase()}
                </span>
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">Progress</p>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-xs">{project.progress}%</p>
                </div>
                <div className="h-1 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full" style={{ width: `${project.progress}%`, backgroundColor: "var(--glorvia-red)" }} />
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 text-center border-t border-border pt-4">
                <div>
                  <div className="flex items-center gap-1 justify-center text-muted-foreground">
                    <FolderOpen size={11} />
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs">{project.tasks.done}/{project.tasks.total}</p>
                  </div>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[9px] text-muted-foreground tracking-wider mt-0.5">TASKS</p>
                </div>
                <div>
                  <div className="flex items-center gap-1 justify-center text-muted-foreground">
                    <Clock size={11} />
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs">{project.dueDate.split(",")[0]}</p>
                  </div>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[9px] text-muted-foreground tracking-wider mt-0.5">DUE</p>
                </div>
                <div>
                  <div className="flex items-center gap-1 justify-center">
                    <Users size={11} className="text-muted-foreground" />
                    <div className="flex gap-0.5">
                      {project.team.map((m, i) => (
                        <div
                          key={i}
                          className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[7px]"
                          style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
                        >
                          {m[0]}
                        </div>
                      ))}
                    </div>
                  </div>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[9px] text-muted-foreground tracking-wider mt-0.5">TEAM</p>
                </div>
              </div>

              <Link
                to={`/team/tasks`}
                style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }}
                className="flex items-center justify-center gap-1 text-[10px] tracking-widest mt-4 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                VIEW TASKS →
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
