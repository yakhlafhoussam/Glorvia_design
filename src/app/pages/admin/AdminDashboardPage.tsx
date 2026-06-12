import { Users, FolderOpen, FileText, TrendingUp, Package, UserCheck, DollarSign, Bell } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const stats = [
  { icon: Users, label: "Total Users", value: "24", trend: "+3 this month" },
  { icon: FolderOpen, label: "Active Projects", value: "8" },
  { icon: FileText, label: "Invoices", value: "MAD 47,200", trend: "this month" },
  { icon: Package, label: "Deliverables", value: "32" },
  { icon: UserCheck, label: "Team Members", value: "6" },
  { icon: TrendingUp, label: "Avg Lead Growth", value: "+64%", trend: "across clients" },
  { icon: Bell, label: "Pending Reviews", value: "5" },
  { icon: DollarSign, label: "Revenue (MAD)", value: "142,500", trend: "total 2025" },
];

const revenueData = [
  { month: "Jan", revenue: 18000 },
  { month: "Feb", revenue: 22000 },
  { month: "Mar", revenue: 19500 },
  { month: "Apr", revenue: 28000 },
  { month: "May", revenue: 31000 },
  { month: "Jun", revenue: 24000 },
];

const projectStatusData = [
  { name: "In Progress", value: 5, color: "#ba1e1f" },
  { name: "Pending", value: 2, color: "#e4c4bd" },
  { name: "Completed", value: 3, color: "#8a0b0b" },
];

const recentActivity = [
  { msg: "New client registered: Atlas Digital", time: "1h ago", type: "user" },
  { msg: "Invoice INV-008 paid — 4,500 MAD", time: "2h ago", type: "invoice" },
  { msg: "Deliverable 'Brand Kit' approved by Naturia.ma", time: "3h ago", type: "deliverable" },
  { msg: "Team member Karim T. submitted Q3 reports", time: "Yesterday", type: "team" },
  { msg: "New blog post published: 'How UGC drives engagement'", time: "Yesterday", type: "blog" },
];

const topClients = [
  { name: "Firdaws Beauty Center", projects: 3, revenue: "18,200 MAD" },
  { name: "Naturia.ma", projects: 2, revenue: "12,000 MAD" },
  { name: "Atlas Digital", projects: 1, revenue: "8,500 MAD" },
];

export function AdminDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
        <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">OVERVIEW DASHBOARD</h1>
        <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm">Full agency performance — June 2025</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 flex items-center justify-center" style={{ backgroundColor: "var(--glorvia-blush)" }}>
                  <Icon size={16} style={{ color: "var(--glorvia-red)" }} />
                </div>
              </div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xl text-foreground">{stat.value}</p>
              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
              {stat.trend && <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-[10px] tracking-wider mt-1">{stat.trend.toUpperCase()}</p>}
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-border p-6">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide mb-5">MONTHLY REVENUE (MAD)</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ba1e1f" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#ba1e1f" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontFamily: "'Glacial Indifference', sans-serif", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip formatter={(v) => [`${Number(v).toLocaleString()} MAD`, "Revenue"]} contentStyle={{ fontFamily: "'Times New Roman', serif", fontSize: 12, border: "1px solid #e4c4bd", borderRadius: 0 }} />
              <Area type="monotone" dataKey="revenue" stroke="#ba1e1f" strokeWidth={2} fill="url(#revenueGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-border p-6">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide mb-5">PROJECT STATUS</p>
          <div className="flex justify-center mb-4">
            <PieChart width={140} height={140}>
              <Pie data={projectStatusData} cx={65} cy={65} innerRadius={40} outerRadius={65} dataKey="value" strokeWidth={0}>
                {projectStatusData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </div>
          {projectStatusData.map((item, i) => (
            <div key={i} className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{item.name}</p>
              </div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Activity + Top Clients */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-border p-6">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide mb-5">RECENT ACTIVITY</p>
          <div className="flex flex-col gap-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: "var(--glorvia-red)" }} />
                <div className="flex-1">
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-foreground">{item.msg}</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-border p-6">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide mb-5">TOP CLIENTS</p>
          <div className="flex flex-col gap-4">
            {topClients.map((client, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 flex items-center justify-center text-white text-xs"
                    style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
                  >
                    {client.name[0]}
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{client.name}</p>
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{client.projects} projects</p>
                  </div>
                </div>
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-sm">{client.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
