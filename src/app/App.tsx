import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { PublicLayout } from "./components/PublicLayout";
import { DashboardLayout } from "./components/DashboardLayout";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ContactPage } from "./pages/ContactPage";
import { AuthPage } from "./pages/AuthPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ClientDashboardPage } from "./pages/client/ClientDashboardPage";
import { ClientProjectsPage } from "./pages/client/ClientProjectsPage";
import { ClientInvoicesPage } from "./pages/client/ClientInvoicesPage";
import { ClientNotificationsPage } from "./pages/client/ClientNotificationsPage";
import { TeamDashboardPage } from "./pages/team/TeamDashboardPage";
import { TeamProjectsPage } from "./pages/team/TeamProjectsPage";
import { TeamTasksPage } from "./pages/team/TeamTasksPage";
import { TeamDeliverablesPage } from "./pages/team/TeamDeliverablesPage";
import { TeamNotificationsPage } from "./pages/team/TeamNotificationsPage";
import { TeamPaymentsPage } from "./pages/team/TeamPaymentsPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminUsersPage } from "./pages/admin/AdminUsersPage";
import { AdminServicesPage } from "./pages/admin/AdminServicesPage";
import { AdminTestimonialsPage } from "./pages/admin/AdminTestimonialsPage";
import { AdminBlogsPage } from "./pages/admin/AdminBlogsPage";
import { AdminProjectsPage } from "./pages/admin/AdminProjectsPage";
import { AdminInvoicesPage } from "./pages/admin/AdminInvoicesPage";
import { AdminTeamPage } from "./pages/admin/AdminTeamPage";
import { AdminDeliverablesPage } from "./pages/admin/AdminDeliverablesPage";

const clientSidebarItems = [
  { label: "Dashboard", path: "/client/dashboard", icon: "LayoutDashboard" },
  { label: "Projects", path: "/client/projects", icon: "FolderOpen" },
  { label: "Invoices", path: "/client/invoices", icon: "FileText" },
  { label: "Notifications", path: "/client/notifications", icon: "Bell" },
  { label: "Profile", path: "/client/profile", icon: "UserCircle" },
];

const teamSidebarItems = [
  { label: "Dashboard", path: "/team/dashboard", icon: "LayoutDashboard" },
  { label: "Projects", path: "/team/projects", icon: "FolderOpen" },
  { label: "Tasks & Kanban", path: "/team/tasks", icon: "Kanban" },
  { label: "Deliverables", path: "/team/deliverables", icon: "Package" },
  { label: "Notifications", path: "/team/notifications", icon: "Bell" },
  { label: "Payments", path: "/team/payments", icon: "CreditCard" },
  { label: "Profile", path: "/team/profile", icon: "UserCircle" },
];

const adminSidebarItems = [
  { label: "Dashboard", path: "/admin/dashboard", icon: "LayoutDashboard" },
  { label: "Users", path: "/admin/users", icon: "Users" },
  { label: "Services", path: "/admin/services", icon: "Briefcase" },
  { label: "Testimonials", path: "/admin/testimonials", icon: "MessageSquare" },
  { label: "Blogs", path: "/admin/blogs", icon: "FileEdit" },
  { label: "Projects", path: "/admin/projects", icon: "FolderOpen" },
  { label: "Invoices", path: "/admin/invoices", icon: "FileText" },
  { label: "Team", path: "/admin/team", icon: "UserCheck" },
  { label: "Deliverables", path: "/admin/deliverables", icon: "Package" },
  { label: "Profile", path: "/admin/profile", icon: "UserCircle" },
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* Auth routes */}
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />

        {/* Client portal */}
        <Route element={<DashboardLayout role="client" sidebarItems={clientSidebarItems} userName="Firdaws Beauty Center" userRole="Client" />}>
          <Route path="/client/dashboard" element={<ClientDashboardPage />} />
          <Route path="/client/projects" element={<ClientProjectsPage />} />
          <Route path="/client/invoices" element={<ClientInvoicesPage />} />
          <Route path="/client/notifications" element={<ClientNotificationsPage />} />
          <Route path="/client/profile" element={<ProfilePage />} />
          <Route path="/client" element={<Navigate to="/client/dashboard" replace />} />
        </Route>

        {/* Team portal */}
        <Route element={<DashboardLayout role="team" sidebarItems={teamSidebarItems} userName="Salma Benhadi" userRole="Content Creator" />}>
          <Route path="/team/dashboard" element={<TeamDashboardPage />} />
          <Route path="/team/projects" element={<TeamProjectsPage />} />
          <Route path="/team/tasks" element={<TeamTasksPage />} />
          <Route path="/team/deliverables" element={<TeamDeliverablesPage />} />
          <Route path="/team/notifications" element={<TeamNotificationsPage />} />
          <Route path="/team/payments" element={<TeamPaymentsPage />} />
          <Route path="/team/profile" element={<ProfilePage />} />
          <Route path="/team" element={<Navigate to="/team/dashboard" replace />} />
        </Route>

        {/* Admin portal */}
        <Route element={<DashboardLayout role="admin" sidebarItems={adminSidebarItems} userName="Glorvia Admin" userRole="Administrator" />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/services" element={<AdminServicesPage />} />
          <Route path="/admin/testimonials" element={<AdminTestimonialsPage />} />
          <Route path="/admin/blogs" element={<AdminBlogsPage />} />
          <Route path="/admin/projects" element={<AdminProjectsPage />} />
          <Route path="/admin/invoices" element={<AdminInvoicesPage />} />
          <Route path="/admin/team" element={<AdminTeamPage />} />
          <Route path="/admin/deliverables" element={<AdminDeliverablesPage />} />
          <Route path="/admin/profile" element={<ProfilePage />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
