import { Clock, FileText, CheckCircle, AlertCircle, ChevronRight } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    id: 1,
    name: "Instagram Rebrand",
    description: "Complete overhaul of Instagram profile — new logo, bio, aesthetic, and content strategy.",
    status: "in_progress",
    progress: 75,
    startDate: "May 10, 2025",
    endDate: "Jun 30, 2025",
    team: ["Sarah M.", "Amal B."],
    invoices: ["INV-001"],
    timeline: [
      { label: "Brand Discovery", done: true, date: "May 12" },
      { label: "Logo Design", done: true, date: "May 18" },
      { label: "Content Strategy", done: true, date: "May 25" },
      { label: "Feed Aesthetic Design", done: false, date: "Jun 10" },
      { label: "Launch & Go-Live", done: false, date: "Jun 30" },
    ],
  },
  {
    id: 2,
    name: "Ad Campaign — June",
    description: "Performance ad campaign targeting local beauty customers in Oujda region.",
    status: "in_progress",
    progress: 40,
    startDate: "Jun 1, 2025",
    endDate: "Jun 30, 2025",
    team: ["Karim T."],
    invoices: ["INV-002"],
    timeline: [
      { label: "Campaign Setup", done: true, date: "Jun 1" },
      { label: "Creative Assets", done: true, date: "Jun 5" },
      { label: "A/B Testing Phase", done: false, date: "Jun 15" },
      { label: "Optimization", done: false, date: "Jun 22" },
      { label: "Final Report", done: false, date: "Jun 30" },
    ],
  },
  {
    id: 3,
    name: "Content Plan Q3",
    description: "Quarterly content strategy and production plan for July–September 2025.",
    status: "pending",
    progress: 10,
    startDate: "Jul 1, 2025",
    endDate: "Sep 30, 2025",
    team: ["Sarah M.", "Amal B.", "Karim T."],
    invoices: [],
    timeline: [
      { label: "Brief & Discovery", done: false, date: "Jul 1" },
      { label: "Content Calendar", done: false, date: "Jul 8" },
      { label: "Production Start", done: false, date: "Jul 15" },
    ],
  },
];

const statusConfig: Record<string, { color: string; label: string; icon: typeof CheckCircle }> = {
  in_progress: { color: "#ba1e1f", label: "In Progress", icon: AlertCircle },
  pending: { color: "#e4c4bd", label: "Pending", icon: Clock },
  completed: { color: "#22c55e", label: "Completed", icon: CheckCircle },
};

export function ClientProjectsPage() {
  const [selected, setSelected] = useState<number | null>(1);

  const selectedProject = projects.find((p) => p.id === selected);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">CLIENT PORTAL</p>
        <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">MY PROJECTS</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Projects list */}
        <div className="flex flex-col gap-3">
          {projects.map((project) => {
            const sc = statusConfig[project.status];
            const Icon = sc.icon;
            return (
              <button
                key={project.id}
                onClick={() => setSelected(project.id)}
                className={`text-left p-5 border transition-all ${selected === project.id ? "border-primary shadow-sm" : "border-border bg-white hover:border-primary/50"}`}
                style={{ backgroundColor: selected === project.id ? "var(--glorvia-blush)" + "30" : "white" }}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{project.name}</p>
                  <ChevronRight size={14} style={{ color: selected === project.id ? "var(--glorvia-red)" : "transparent" }} className="shrink-0 mt-0.5" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Icon size={11} style={{ color: sc.color }} />
                  <span style={{ fontFamily: "'Glacial Indifference', sans-serif", color: sc.color }} className="text-[10px] tracking-widest">{sc.label.toUpperCase()}</span>
                </div>
                <div className="h-1 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full" style={{ width: `${project.progress}%`, backgroundColor: "var(--glorvia-red)" }} />
                </div>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-1">{project.progress}%</p>
              </button>
            );
          })}
        </div>

        {/* Project detail */}
        {selectedProject && (
          <div className="lg:col-span-2 bg-white border border-border p-6">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">PROJECT DETAIL</p>
                <h2 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xl text-foreground">{selectedProject.name}</h2>
              </div>
              <span
                style={{
                  fontFamily: "'Glacial Indifference', sans-serif",
                  backgroundColor: statusConfig[selectedProject.status].color + "20",
                  color: statusConfig[selectedProject.status].color,
                }}
                className="text-[9px] tracking-widest px-3 py-1 shrink-0"
              >
                {statusConfig[selectedProject.status].label.toUpperCase()}
              </span>
            </div>

            <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground leading-relaxed mb-6">{selectedProject.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {[
                { label: "START DATE", value: selectedProject.startDate },
                { label: "END DATE", value: selectedProject.endDate },
                { label: "PROGRESS", value: `${selectedProject.progress}%` },
                { label: "TEAM SIZE", value: `${selectedProject.team.length} members` },
              ].map((item, i) => (
                <div key={i} className="border border-border p-3">
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] text-muted-foreground tracking-widest mb-1">{item.label}</p>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-sm">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="mb-6">
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-4">PROJECT TIMELINE</p>
              <div className="flex flex-col gap-3">
                {selectedProject.timeline.map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                      style={{ backgroundColor: step.done ? "var(--glorvia-red)" : "var(--glorvia-blush)" }}
                    >
                      {step.done && <CheckCircle size={11} className="text-white" />}
                    </div>
                    <div className="flex-1 flex items-center justify-between">
                      <p
                        style={{ fontFamily: "'Times New Roman', serif" }}
                        className={`text-sm ${step.done ? "text-foreground line-through opacity-60" : "text-foreground"}`}
                      >
                        {step.label}
                      </p>
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team */}
            <div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-3">ASSIGNED TEAM</p>
              <div className="flex gap-2">
                {selectedProject.team.map((member, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-1.5 border border-border"
                  >
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[8px]"
                      style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
                    >
                      {member.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-foreground">{member}</p>
                  </div>
                ))}
              </div>
            </div>

            {selectedProject.invoices.length > 0 && (
              <div className="mt-6 pt-5 border-t border-border">
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-3">RELATED INVOICES</p>
                <div className="flex gap-2">
                  {selectedProject.invoices.map((inv, i) => (
                    <span
                      key={i}
                      style={{ fontFamily: "'Glacial Indifference', sans-serif", borderColor: "var(--glorvia-blush)", color: "var(--glorvia-red)" }}
                      className="text-xs px-3 py-1 border flex items-center gap-1"
                    >
                      <FileText size={11} /> {inv}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
