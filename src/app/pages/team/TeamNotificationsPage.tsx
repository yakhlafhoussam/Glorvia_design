import { useState } from "react";
import { Bell, CheckSquare, Package, MessageSquare, Check, AlertCircle } from "lucide-react";

const notifications = [
  { id: 1, icon: AlertCircle, type: "task", title: "Task Assigned", message: "You've been assigned 'Create Carousel — Firdaws Week 4' with high priority due today.", time: "1 hour ago", read: false },
  { id: 2, icon: MessageSquare, type: "comment", title: "New Comment", message: "Karim left a comment on 'A/B test creative variants': 'Check variant B performance — it's outperforming.'", time: "3 hours ago", read: false },
  { id: 3, icon: Package, type: "deliverable", title: "Changes Requested", message: "Client requested changes on 'UGC Video Edit v1'. Check the feedback and update accordingly.", time: "Yesterday", read: false },
  { id: 4, icon: CheckSquare, type: "task", title: "Task Status Updated", message: "Amal moved 'Brand kit final delivery' to Review. Your approval is needed.", time: "2 days ago", read: true },
  { id: 5, icon: Bell, type: "general", title: "Project Deadline Reminder", message: "Ad Campaign — June is due in 12 days. Make sure all tasks are on track.", time: "Jun 10, 2025", read: true },
];

const typeColors: Record<string, string> = {
  task: "#ba1e1f",
  comment: "#8a0b0b",
  deliverable: "#c95859",
  general: "#7a6060",
};

export function TeamNotificationsPage() {
  const [items, setItems] = useState(notifications);
  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">TEAM PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">NOTIFICATIONS</h1>
          {unread > 0 && <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm">{unread} unread</p>}
        </div>
        {unread > 0 && (
          <button
            onClick={() => setItems(items.map((n) => ({ ...n, read: true })))}
            style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }}
            className="flex items-center gap-2 text-xs tracking-widest"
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
              className={`bg-white border p-5 flex items-start gap-4 ${!notif.read ? "border-primary/30" : "border-border"}`}
              style={{ backgroundColor: !notif.read ? "rgba(186,30,31,0.02)" : "white" }}
            >
              <div className="w-9 h-9 flex items-center justify-center shrink-0" style={{ backgroundColor: typeColors[notif.type] + "15" }}>
                <Icon size={16} style={{ color: typeColors[notif.type] }} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{notif.title}</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground shrink-0">{notif.time}</p>
                </div>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground mt-1 leading-relaxed">{notif.message}</p>
              </div>
              {!notif.read && (
                <button onClick={() => setItems(items.map((n) => n.id === notif.id ? { ...n, read: true } : n))}>
                  <div className="w-2 h-2 rounded-full mt-1" style={{ backgroundColor: "var(--glorvia-red)" }} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
