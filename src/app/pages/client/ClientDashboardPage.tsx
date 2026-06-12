import { TrendingUp, FileText, FolderOpen, Bell, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Link } from "react-router";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { month: "Jan", leads: 12 },
  { month: "Feb", leads: 19 },
  { month: "Mar", leads: 25 },
  { month: "Apr", leads: 31 },
  { month: "May", leads: 48 },
  { month: "Jun", leads: 64 },
];

const stats = [
  { icon: FolderOpen, label: "Active Projects", value: "3", trend: null, color: "#ba1e1f" },
  { icon: FileText, label: "Pending Invoices", value: "2", trend: null, color: "#8a0b0b" },
  { icon: TrendingUp, label: "Lead Growth", value: "+64%", trend: "this month", color: "#ba1e1f" },
  { icon: Bell, label: "Notifications", value: "5", trend: "unread", color: "#c95859" },
];

const recentProjects = [
  { name: "Instagram Rebrand", status: "in_progress", progress: 75, due: "Jun 30, 2025" },
  { name: "Ad Campaign — June", status: "in_progress", progress: 40, due: "Jun 20, 2025" },
  { name: "Content Plan Q3", status: "pending", progress: 10, due: "Jul 5, 2025" },
];

const recentInvoices = [
  { id: "INV-001", amount: "4,500 MAD", status: "paid", date: "Jun 1, 2025" },
  { id: "INV-002", amount: "3,200 MAD", status: "pending", date: "Jun 15, 2025" },
];

const statusColors: Record<string, string> = {
  in_progress: "#ba1e1f",
  pending: "#e4c4bd",
  completed: "#22c55e",
};

const statusLabels: Record<string, string> = {
  in_progress: "In Progress",
  pending: "Pending",
  completed: "Completed",
};

export function ClientDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">
            CLIENT PORTAL
          </p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">
            Welcome back, Firdaws Beauty
          </h1>
          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm">
            Here's an overview of your campaigns and projects.
          </p>
        </div>
        <div style={{ backgroundColor: "var(--glorvia-red)" }} className="px-4 py-2 text-center">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-white text-xs tracking-widest">JUNE 2025</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 flex items-center justify-center" style={{ backgroundColor: "var(--glorvia-blush)" }}>
                  <Icon size={16} style={{ color: stat.color }} />
                </div>
              </div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">{stat.value}</p>
              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              {stat.trend && <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-[10px] tracking-wider mt-1">{stat.trend.toUpperCase()}</p>}
            </div>
          );
        })}
      </div>

      {/* Chart + Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lead growth chart */}
        <div className="lg:col-span-2 bg-white border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground tracking-wide">LEAD GROWTH</p>
              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">Qualified leads per month</p>
            </div>
            <span style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-2xl">+64%</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ba1e1f" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ba1e1f" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontFamily: "'Glacial Indifference', sans-serif", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ fontFamily: "'Times New Roman', serif", fontSize: 12, border: "1px solid #e4c4bd", borderRadius: 0 }}
              />
              <Area type="monotone" dataKey="leads" stroke="#ba1e1f" strokeWidth={2} fill="url(#leadsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent invoices */}
        <div className="bg-white border border-border p-6">
          <div className="flex items-center justify-between mb-5">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground tracking-wide text-sm">INVOICES</p>
            <Link to="/client/invoices" style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-[10px] tracking-widest hover:opacity-70 transition-opacity">VIEW ALL</Link>
          </div>
          <div className="flex flex-col gap-3">
            {recentInvoices.map((inv, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs text-foreground">{inv.id}</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{inv.date}</p>
                </div>
                <div className="text-right">
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{inv.amount}</p>
                  <span
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      backgroundColor: inv.status === "paid" ? "#dcfce7" : "var(--glorvia-blush)",
                      color: inv.status === "paid" ? "#16a34a" : "var(--glorvia-red-dark)",
                    }}
                    className="text-[9px] tracking-widest px-2 py-0.5"
                  >
                    {inv.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Projects */}
      <div className="bg-white border border-border p-6">
        <div className="flex items-center justify-between mb-5">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground tracking-wide text-sm">ACTIVE PROJECTS</p>
          <Link to="/client/projects" style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-[10px] tracking-widest hover:opacity-70 transition-opacity">VIEW ALL</Link>
        </div>
        <div className="flex flex-col gap-4">
          {recentProjects.map((project, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{project.name}</p>
                  <div className="flex items-center gap-3">
                    <span style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock size={10} /> {project.due}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Glacial Indifference', sans-serif",
                        backgroundColor: statusColors[project.status] + "20",
                        color: statusColors[project.status],
                      }}
                      className="text-[9px] tracking-widest px-2 py-0.5"
                    >
                      {statusLabels[project.status].toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="h-1 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{ width: `${project.progress}%`, backgroundColor: "var(--glorvia-red)" }}
                  />
                </div>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-1">{project.progress}% complete</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications preview */}
      <div className="bg-white border border-border p-6">
        <div className="flex items-center justify-between mb-5">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground tracking-wide text-sm">RECENT NOTIFICATIONS</p>
          <Link to="/client/notifications" style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-[10px] tracking-widest">VIEW ALL</Link>
        </div>
        <div className="flex flex-col gap-3">
          {[
            { icon: CheckCircle, msg: "Invoice INV-001 has been marked as paid.", time: "2 hours ago", read: false },
            { icon: AlertCircle, msg: "Deliverable 'Instagram Carousel — Week 3' ready for review.", time: "Yesterday", read: false },
            { icon: Bell, msg: "Project 'Ad Campaign — June' updated by your team.", time: "2 days ago", read: true },
          ].map((notif, i) => {
            const Icon = notif.icon;
            return (
              <div key={i} className={`flex items-start gap-3 p-3 ${!notif.read ? "bg-secondary/40" : ""}`}>
                <Icon size={14} style={{ color: "var(--glorvia-red)" }} className="mt-0.5 shrink-0" />
                <div className="flex-1">
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-foreground">{notif.msg}</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-0.5">{notif.time}</p>
                </div>
                {!notif.read && <div className="w-2 h-2 rounded-full mt-1 shrink-0" style={{ backgroundColor: "var(--glorvia-red)" }} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
