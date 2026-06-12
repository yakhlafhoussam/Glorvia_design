import { useState } from "react";
import { Package, CheckCircle, Clock, AlertCircle, Archive, Eye } from "lucide-react";

const deliverables = [
  { id: 1, title: "Instagram Carousel — Week 4", project: "Instagram Rebrand", client: "Firdaws Beauty Center", team: "Salma B.", type: "Design", status: "pending_review", uploadedAt: "Jun 12, 2025" },
  { id: 2, title: "UGC Video Edit v1", project: "Instagram Rebrand", client: "Firdaws Beauty Center", team: "Salma B.", type: "Video", status: "changes_requested", uploadedAt: "Jun 10, 2025" },
  { id: 3, title: "Ad Creative Set — June", project: "Ad Campaign June", client: "Firdaws Beauty Center", team: "Amal B.", type: "Design", status: "approved", uploadedAt: "Jun 8, 2025" },
  { id: 4, title: "Brand Kit v2", project: "Naturia Rebrand", client: "Naturia.ma", team: "Amal B.", type: "Branding", status: "approved", uploadedAt: "Jun 5, 2025" },
  { id: 5, title: "Q2 Performance Report", project: "Atlas Lead Campaigns", client: "Atlas Digital", team: "Karim T.", type: "Report", status: "archived", uploadedAt: "Jun 1, 2025" },
  { id: 6, title: "Hook Scripts — Week 3", project: "Instagram Rebrand", client: "Firdaws Beauty Center", team: "Yasmine I.", type: "Copy", status: "pending_review", uploadedAt: "Jun 13, 2025" },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof CheckCircle }> = {
  pending_review: { label: "PENDING REVIEW", color: "#c95859", bg: "#fff0f0", icon: Clock },
  changes_requested: { label: "CHANGES REQUESTED", color: "#8a0b0b", bg: "#fef2f2", icon: AlertCircle },
  approved: { label: "APPROVED", color: "#16a34a", bg: "#dcfce7", icon: CheckCircle },
  archived: { label: "ARCHIVED", color: "#7a6060", bg: "#f5ede9", icon: Archive },
};

const typeColors: Record<string, string> = {
  Design: "#ba1e1f",
  Video: "#8a0b0b",
  Branding: "#c95859",
  Report: "#7a6060",
  Copy: "#ba1e1f",
};

export function AdminDeliverablesPage() {
  const [items, setItems] = useState(deliverables);
  const [filter, setFilter] = useState("all");

  const updateStatus = (id: number, newStatus: string) => {
    setItems(items.map((d) => d.id === id ? { ...d, status: newStatus } : d));
  };

  const filtered = filter === "all" ? items : items.filter((d) => d.status === filter);

  const counts = {
    pending_review: items.filter((d) => d.status === "pending_review").length,
    changes_requested: items.filter((d) => d.status === "changes_requested").length,
    approved: items.filter((d) => d.status === "approved").length,
    archived: items.filter((d) => d.status === "archived").length,
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
        <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">DELIVERABLES</h1>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "PENDING REVIEW", value: counts.pending_review, color: "#c95859" },
          { label: "CHANGES REQ.", value: counts.changes_requested, color: "#8a0b0b" },
          { label: "APPROVED", value: counts.approved, color: "#16a34a" },
          { label: "ARCHIVED", value: counts.archived, color: "#7a6060" },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-border p-4">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: item.color }} className="text-2xl">{item.value}</p>
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-muted-foreground mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-px flex-wrap">
        {["all", "pending_review", "changes_requested", "approved", "archived"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontFamily: "'Glacial Indifference', sans-serif",
              backgroundColor: filter === f ? "var(--glorvia-red)" : "white",
              color: filter === f ? "white" : "var(--foreground)",
            }}
            className="px-4 py-2 text-xs tracking-widest border border-border transition-colors"
          >
            {f === "all" ? "ALL" : f === "pending_review" ? "PENDING" : f === "changes_requested" ? "CHANGES REQ." : f.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Deliverables list */}
      <div className="flex flex-col gap-4">
        {filtered.map((item) => {
          const sc = statusConfig[item.status];
          const StatusIcon = sc.icon;
          return (
            <div key={item.id} className="bg-white border border-border p-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Left: icon + info */}
                <div className="flex items-start gap-4 flex-1">
                  <div
                    className="w-10 h-10 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: typeColors[item.type] + "15" }}
                  >
                    <Package size={18} style={{ color: typeColors[item.type] }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground">{item.title}</p>
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-0.5">
                      {item.project} · {item.client} · by {item.team}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <span
                        style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: typeColors[item.type] + "15", color: typeColors[item.type] }}
                        className="text-[9px] tracking-widest px-2 py-0.5"
                      >
                        {item.type.toUpperCase()}
                      </span>
                      <span style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock size={10} /> {item.uploadedAt}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: status + actions */}
                <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                  <span
                    style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: sc.bg, color: sc.color }}
                    className="inline-flex items-center gap-1 text-[9px] tracking-widest px-2 py-1 whitespace-nowrap"
                  >
                    <StatusIcon size={9} /> {sc.label}
                  </span>

                  {/* Admin action buttons */}
                  <div className="flex gap-2">
                    {item.status === "pending_review" && (
                      <>
                        <button
                          onClick={() => updateStatus(item.id, "approved")}
                          style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "#dcfce7", color: "#16a34a" }}
                          className="text-[9px] tracking-widest px-3 py-1.5 hover:opacity-80 transition-opacity"
                        >
                          APPROVE
                        </button>
                        <button
                          onClick={() => updateStatus(item.id, "changes_requested")}
                          style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "#fef2f2", color: "#8a0b0b" }}
                          className="text-[9px] tracking-widest px-3 py-1.5 hover:opacity-80 transition-opacity"
                        >
                          REQ. CHANGES
                        </button>
                      </>
                    )}
                    {item.status === "approved" && (
                      <button
                        onClick={() => updateStatus(item.id, "archived")}
                        style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "#f5ede9", color: "#7a6060" }}
                        className="text-[9px] tracking-widest px-3 py-1.5 hover:opacity-80 transition-opacity"
                      >
                        ARCHIVE
                      </button>
                    )}
                    {item.status === "changes_requested" && (
                      <button
                        onClick={() => updateStatus(item.id, "pending_review")}
                        style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "var(--glorvia-blush)", color: "var(--glorvia-red)" }}
                        className="text-[9px] tracking-widest px-3 py-1.5 hover:opacity-80 transition-opacity"
                      >
                        RESET TO REVIEW
                      </button>
                    )}
                    <button className="text-muted-foreground hover:text-primary transition-colors">
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
