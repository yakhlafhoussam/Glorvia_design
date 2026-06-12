import { useState } from "react";
import { Bell, CheckCircle, AlertCircle, FileText, FolderOpen, Check } from "lucide-react";

const notifications = [
  { id: 1, type: "invoice", icon: FileText, title: "Invoice Paid", message: "Invoice INV-001 for Instagram Rebrand (4,500 MAD) has been marked as paid.", time: "2 hours ago", read: false },
  { id: 2, type: "deliverable", icon: AlertCircle, title: "Deliverable Ready", message: "New deliverable 'Instagram Carousel — Week 3' is ready for your review and approval.", time: "Yesterday", read: false },
  { id: 3, type: "project", icon: FolderOpen, title: "Project Updated", message: "Ad Campaign — June has been updated with new creatives by your team.", time: "2 days ago", read: false },
  { id: 4, type: "general", icon: Bell, title: "Welcome to Glorvia Portal", message: "Your client portal is active. Track your projects, invoices, and deliverables here.", time: "Jun 10, 2025", read: true },
  { id: 5, type: "deliverable", icon: CheckCircle, title: "Deliverable Approved", message: "You approved 'Brand Kit v1' — great choice! Your team has been notified.", time: "Jun 8, 2025", read: true },
];

const typeColors: Record<string, string> = {
  invoice: "#22c55e",
  deliverable: "#ba1e1f",
  project: "#8a0b0b",
  general: "#c95859",
};

export function ClientNotificationsPage() {
  const [items, setItems] = useState(notifications);

  const unread = items.filter((n) => !n.read).length;

  const markAll = () => setItems(items.map((n) => ({ ...n, read: true })));
  const markOne = (id: number) => setItems(items.map((n) => n.id === id ? { ...n, read: true } : n));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">CLIENT PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">NOTIFICATIONS</h1>
          {unread > 0 && (
            <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm">{unread} unread notification{unread !== 1 ? "s" : ""}</p>
          )}
        </div>
        {unread > 0 && (
          <button
            onClick={markAll}
            style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }}
            className="flex items-center gap-2 text-xs tracking-widest hover:opacity-70 transition-opacity"
          >
            <Check size={14} /> MARK ALL READ
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {items.map((notif) => {
          const Icon = notif.icon;
          return (
            <div
              key={notif.id}
              className={`bg-white border p-5 flex items-start gap-4 transition-colors ${!notif.read ? "border-primary/30" : "border-border"}`}
              style={{ backgroundColor: !notif.read ? "rgba(186,30,31,0.02)" : "white" }}
            >
              <div
                className="w-9 h-9 flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: typeColors[notif.type] + "15" }}
              >
                <Icon size={16} style={{ color: typeColors[notif.type] }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{notif.title}</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground shrink-0">{notif.time}</p>
                </div>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground mt-1 leading-relaxed">{notif.message}</p>
              </div>
              {!notif.read && (
                <button
                  onClick={() => markOne(notif.id)}
                  className="text-muted-foreground hover:text-primary transition-colors shrink-0"
                  title="Mark as read"
                >
                  <div className="w-2 h-2 rounded-full mt-1" style={{ backgroundColor: "var(--glorvia-red)" }} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {unread === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <CheckCircle size={32} className="mx-auto mb-3 opacity-40" style={{ color: "var(--glorvia-red)" }} />
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm tracking-widest">ALL CAUGHT UP</p>
          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm">No unread notifications.</p>
        </div>
      )}
    </div>
  );
}
