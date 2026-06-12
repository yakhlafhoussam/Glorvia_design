import { FolderOpen, CheckSquare, Package, Bell, TrendingUp, Clock } from "lucide-react";
import { Link } from "react-router";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const stats = [
  { icon: FolderOpen, label: "Active Projects", value: "5" },
  { icon: CheckSquare, label: "Tasks Due Today", value: "3" },
  { icon: Package, label: "Pending Deliverables", value: "2" },
  { icon: Bell, label: "New Notifications", value: "4" },
];

const taskData = [
  { day: "Mon", done: 4, pending: 2 },
  { day: "Tue", done: 6, pending: 1 },
  { day: "Wed", done: 3, pending: 4 },
  { day: "Thu", done: 7, pending: 2 },
  { day: "Fri", done: 5, pending: 3 },
  { day: "Sat", done: 2, pending: 1 },
];

const myTasks = [
  { id: 1, title: "Create Carousel — Firdaws Week 4", project: "Instagram Rebrand", priority: "high", due: "Today", status: "todo" },
  { id: 2, title: "Edit UGC Video — Beauty Center", project: "Instagram Rebrand", priority: "medium", due: "Tomorrow", status: "in_progress" },
  { id: 3, title: "Write ad scripts — June campaign", project: "Ad Campaign June", priority: "high", due: "Jun 18", status: "todo" },
  { id: 4, title: "Content calendar — Q3 planning", project: "Content Plan Q3", priority: "low", due: "Jul 1", status: "todo" },
];

const priorityColors: Record<string, string> = {
  high: "#ba1e1f",
  medium: "#c95859",
  low: "#e4c4bd",
};

export function TeamDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">TEAM PORTAL</p>
        <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">WELCOME, SALMA</h1>
        <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm">Your tasks and projects overview for this week.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white border border-border p-5">
              <div className="w-9 h-9 flex items-center justify-center mb-3" style={{ backgroundColor: "var(--glorvia-blush)" }}>
                <Icon size={16} style={{ color: "var(--glorvia-red)" }} />
              </div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">{stat.value}</p>
              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Chart + Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-border p-6">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide mb-5">WEEKLY TASK ACTIVITY</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={taskData} barSize={16} barGap={4}>
              <XAxis dataKey="day" tick={{ fontFamily: "'Glacial Indifference', sans-serif", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ fontFamily: "'Times New Roman', serif", fontSize: 12, border: "1px solid #e4c4bd", borderRadius: 0 }} />
              <Bar dataKey="done" fill="#ba1e1f" name="Completed" />
              <Bar dataKey="pending" fill="#e4c4bd" name="Pending" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-border p-6">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide mb-5">THIS WEEK</p>
          {[
            { label: "Tasks Completed", value: "27", icon: TrendingUp },
            { label: "Hours Logged", value: "32h", icon: Clock },
            { label: "Deliverables Submitted", value: "4", icon: Package },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div className="flex items-center gap-2">
                  <Icon size={13} style={{ color: "var(--glorvia-red)" }} />
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{item.label}</p>
                </div>
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground">{item.value}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* My Tasks */}
      <div className="bg-white border border-border p-6">
        <div className="flex items-center justify-between mb-5">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide">MY TASKS</p>
          <Link to="/team/tasks" style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-[10px] tracking-widest">VIEW KANBAN</Link>
        </div>
        <div className="flex flex-col gap-3">
          {myTasks.map((task) => (
            <div key={task.id} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
              <div className="w-1.5 h-8 rounded-full shrink-0" style={{ backgroundColor: priorityColors[task.priority] }} />
              <div className="flex-1 min-w-0">
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground truncate">{task.title}</p>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{task.project}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock size={11} />
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs">{task.due}</p>
                </div>
                <span
                  style={{
                    fontFamily: "'Glacial Indifference', sans-serif",
                    backgroundColor: priorityColors[task.priority] + "20",
                    color: priorityColors[task.priority],
                  }}
                  className="text-[9px] tracking-widest px-2 py-0.5"
                >
                  {task.priority.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
