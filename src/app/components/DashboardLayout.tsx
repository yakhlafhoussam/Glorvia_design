import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import logoMark from "../../imports/7.png";
import {
  LayoutDashboard, FolderOpen, FileText, Bell, Kanban, Package,
  CreditCard, Users, Briefcase, MessageSquare, FileEdit, UserCheck,
  Menu, X, LogOut, ChevronRight, Settings, UserCircle
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  LayoutDashboard, FolderOpen, FileText, Bell, Kanban, Package,
  CreditCard, Users, Briefcase, MessageSquare, FileEdit, UserCheck, UserCircle,
};

interface SidebarItem {
  label: string;
  path: string;
  icon: string;
}

interface DashboardLayoutProps {
  role: "client" | "team" | "admin";
  sidebarItems: SidebarItem[];
  userName: string;
  userRole: string;
}

const roleColors: Record<string, string> = {
  client: "var(--glorvia-red)",
  team: "var(--glorvia-red-dark)",
  admin: "var(--glorvia-red)",
};

const roleBadgeColors: Record<string, string> = {
  client: "#ba1e1f",
  team: "#8a0b0b",
  admin: "#c95859",
};

export function DashboardLayout({ role, sidebarItems, userName, userRole }: DashboardLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const initials = userName.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();

  return (
    <div className="min-h-screen flex bg-secondary/30">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 z-40 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
        style={{ backgroundColor: "#0d0d0d" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-white/8" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <img src={logoMark} alt="Glorvia" className="h-8 w-auto brightness-0 invert" />
          <div>
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)", letterSpacing: "0.05em" }} className="text-xs">
              GLORVIA MEDIA
            </p>
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] text-white/30 tracking-widest uppercase">
              {role} portal
            </p>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="flex flex-col gap-1">
            {sidebarItems.map((item) => {
              const Icon = iconMap[item.icon] || LayoutDashboard;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all group ${
                    isActive
                      ? "text-white"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                  style={isActive ? { backgroundColor: "var(--glorvia-red)" } : {}}
                >
                  <Icon size={16} />
                  <span style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm tracking-wide">
                    {item.label}
                  </span>
                  {isActive && <ChevronRight size={14} className="ml-auto" />}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom user section */}
        <div className="px-3 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <div className="flex items-center gap-3 px-3 py-2.5">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs shrink-0"
              style={{ backgroundColor: roleBadgeColors[role], fontFamily: "'Glacial Indifference', sans-serif" }}
            >
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs truncate" style={{ fontFamily: "'Glacial Indifference', sans-serif" }}>{userName}</p>
              <p className="text-white/40 text-[10px] truncate" style={{ fontFamily: "'Times New Roman', serif" }}>{userRole}</p>
            </div>
            <button
              onClick={() => navigate("/login")}
              className="text-white/30 hover:text-white transition-colors"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Top header */}
        <header className="h-16 bg-white border-b border-border flex items-center px-6 gap-4 sticky top-0 z-20">
          <button
            className="md:hidden text-foreground/60 hover:text-foreground"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          <div className="flex-1">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-sm tracking-widest">
              {sidebarItems.find((i) => i.path === location.pathname)?.label?.toUpperCase() || "DASHBOARD"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="text-foreground/50 hover:text-foreground transition-colors">
              <Bell size={18} />
            </button>
            <Link to={`/${role}/profile`} className="text-foreground/50 hover:text-foreground transition-colors">
              <Settings size={18} />
            </Link>
            <Link
              to={`/${role}/profile`}
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs hover:opacity-80 transition-opacity"
              style={{ backgroundColor: roleBadgeColors[role], fontFamily: "'Glacial Indifference', sans-serif" }}
            >
              {initials}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
