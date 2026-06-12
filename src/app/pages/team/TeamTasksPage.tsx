import { useState } from "react";
import { Plus, MessageSquare, Clock, User } from "lucide-react";

type TaskStatus = "todo" | "in_progress" | "review" | "done";

interface Task {
  id: number;
  title: string;
  project: string;
  priority: "high" | "medium" | "low";
  assignee: string;
  due: string;
  comments: number;
  status: TaskStatus;
}

const initialTasks: Task[] = [
  { id: 1, title: "Create Carousel — Firdaws Week 4", project: "Instagram Rebrand", priority: "high", assignee: "SM", due: "Today", comments: 2, status: "todo" },
  { id: 2, title: "Write ad scripts — June campaign", project: "Ad Campaign June", priority: "high", assignee: "KT", due: "Jun 18", comments: 0, status: "todo" },
  { id: 3, title: "Edit UGC Video — Beauty Center", project: "Instagram Rebrand", priority: "medium", assignee: "SM", due: "Tomorrow", comments: 1, status: "in_progress" },
  { id: 4, title: "A/B test creative variants", project: "Ad Campaign June", priority: "medium", assignee: "AB", due: "Jun 20", comments: 3, status: "in_progress" },
  { id: 5, title: "Brand kit final delivery", project: "Naturia Rebrand", priority: "high", assignee: "AB", due: "Jun 22", comments: 0, status: "review" },
  { id: 6, title: "Q2 performance report", project: "Atlas Lead Campaigns", priority: "low", assignee: "KT", due: "Jun 30", comments: 1, status: "review" },
  { id: 7, title: "Instagram bio optimized", project: "Instagram Rebrand", priority: "low", assignee: "SM", due: "Jun 5", comments: 2, status: "done" },
  { id: 8, title: "Logo design v2 approved", project: "Naturia Rebrand", priority: "medium", assignee: "AB", due: "Jun 8", comments: 4, status: "done" },
];

const columns: { id: TaskStatus; label: string; color: string }[] = [
  { id: "todo", label: "TO DO", color: "#7a6060" },
  { id: "in_progress", label: "IN PROGRESS", color: "#ba1e1f" },
  { id: "review", label: "REVIEW", color: "#c95859" },
  { id: "done", label: "DONE", color: "#22c55e" },
];

const priorityColors: Record<string, string> = {
  high: "#ba1e1f",
  medium: "#c95859",
  low: "#e4c4bd",
};

export function TeamTasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [dragging, setDragging] = useState<number | null>(null);

  const moveTask = (taskId: number, newStatus: TaskStatus) => {
    setTasks((prev) => prev.map((t) => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    if (dragging !== null) {
      moveTask(dragging, status);
      setDragging(null);
    }
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">TEAM PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">KANBAN BOARD</h1>
        </div>
        <button
          style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
          className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2 hover:opacity-90 transition-opacity"
        >
          <Plus size={14} /> ADD TASK
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-h-[500px]">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.id);
          return (
            <div
              key={col.id}
              className="flex flex-col gap-3 min-h-64"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              {/* Column header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: col.color }} />
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: col.color }} className="text-xs tracking-widest">{col.label}</p>
                </div>
                <span
                  style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: col.color + "20", color: col.color }}
                  className="text-[9px] w-5 h-5 flex items-center justify-center rounded-full"
                >
                  {colTasks.length}
                </span>
              </div>

              {/* Drop zone */}
              <div className="flex-1 flex flex-col gap-2 p-2 bg-secondary/40 min-h-48 rounded-sm">
                {colTasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => setDragging(task.id)}
                    onDragEnd={() => setDragging(null)}
                    className="bg-white border border-border p-3 cursor-grab active:cursor-grabbing hover:border-primary transition-colors"
                    style={{ opacity: dragging === task.id ? 0.5 : 1 }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs text-foreground leading-snug">{task.title}</p>
                      <div className="w-1.5 h-1.5 rounded-full mt-1 shrink-0" style={{ backgroundColor: priorityColors[task.priority] }} />
                    </div>
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-[10px] text-muted-foreground mb-2">{task.project}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[8px]"
                          style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
                        >
                          {task.assignee}
                        </div>
                        {task.comments > 0 && (
                          <span className="flex items-center gap-0.5 text-muted-foreground">
                            <MessageSquare size={10} />
                            <span style={{ fontFamily: "'Times New Roman', serif" }} className="text-[10px]">{task.comments}</span>
                          </span>
                        )}
                      </div>
                      <span className="flex items-center gap-0.5 text-muted-foreground">
                        <Clock size={10} />
                        <span style={{ fontFamily: "'Times New Roman', serif" }} className="text-[10px]">{task.due}</span>
                      </span>
                    </div>
                  </div>
                ))}

                {colTasks.length === 0 && (
                  <div className="flex-1 flex items-center justify-center text-muted-foreground/50 border-2 border-dashed border-border">
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs">Drop tasks here</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
