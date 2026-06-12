import { useState } from "react";
import { Upload, Package, CheckCircle, Clock, AlertCircle, Plus } from "lucide-react";

const deliverables = [
  { id: 1, title: "Instagram Carousel — Week 4", project: "Instagram Rebrand", client: "Firdaws Beauty Center", type: "Design", status: "pending_review", uploadedAt: "Jun 12, 2025", notes: "Final carousel for week 4 content." },
  { id: 2, title: "UGC Video Edit v1", project: "Instagram Rebrand", client: "Firdaws Beauty Center", type: "Video", status: "changes_requested", uploadedAt: "Jun 10, 2025", notes: "Client requested subtitle changes and color correction." },
  { id: 3, title: "Ad Creative Set — June", project: "Ad Campaign June", client: "Firdaws Beauty Center", type: "Design", status: "approved", uploadedAt: "Jun 8, 2025", notes: "Approved by client on Jun 9." },
  { id: 4, title: "Brand Kit v2", project: "Naturia Rebrand", client: "Naturia.ma", type: "Branding", status: "approved", uploadedAt: "Jun 5, 2025", notes: "Full brand kit with logo, colors, and typography." },
  { id: 5, title: "Q2 Performance Report", project: "Atlas Lead Campaigns", client: "Atlas Digital", type: "Report", status: "archived", uploadedAt: "Jun 1, 2025", notes: "Archived after client confirmation." },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof CheckCircle }> = {
  pending_review: { label: "PENDING REVIEW", color: "#c95859", bg: "#fff0f0", icon: Clock },
  changes_requested: { label: "CHANGES REQUESTED", color: "#8a0b0b", bg: "#fef2f2", icon: AlertCircle },
  approved: { label: "APPROVED", color: "#16a34a", bg: "#dcfce7", icon: CheckCircle },
  archived: { label: "ARCHIVED", color: "#7a6060", bg: "#f5ede9", icon: Package },
};

const typeColors: Record<string, string> = {
  Design: "#ba1e1f",
  Video: "#8a0b0b",
  Branding: "#c95859",
  Report: "#7a6060",
};

export function TeamDeliverablesPage() {
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">TEAM PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">DELIVERABLES</h1>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
          className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2 hover:opacity-90 transition-opacity"
        >
          <Upload size={14} /> UPLOAD DELIVERABLE
        </button>
      </div>

      {/* Upload modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md p-6">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground tracking-wide mb-5">UPLOAD DELIVERABLE</p>
            <div className="flex flex-col gap-4">
              <div>
                <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground block mb-2">TITLE</label>
                <input className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:border-primary" placeholder="Deliverable title..." style={{ fontFamily: "'Times New Roman', serif" }} />
              </div>
              <div>
                <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground block mb-2">PROJECT</label>
                <select className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:border-primary" style={{ fontFamily: "'Times New Roman', serif" }}>
                  <option>Instagram Rebrand</option>
                  <option>Ad Campaign June</option>
                  <option>Naturia Rebrand</option>
                </select>
              </div>
              <div>
                <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground block mb-2">NOTES</label>
                <textarea rows={3} className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:border-primary resize-none" placeholder="Any notes for the client..." style={{ fontFamily: "'Times New Roman', serif" }} />
              </div>
              <div
                className="border-2 border-dashed border-border p-8 text-center cursor-pointer hover:border-primary transition-colors"
              >
                <Upload size={20} className="mx-auto mb-2 text-muted-foreground" />
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs text-muted-foreground tracking-wider">CLICK TO UPLOAD FILE</p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowUpload(false)}
                style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "var(--glorvia-red)" }}
                className="flex-1 text-white text-xs tracking-widest py-3 hover:opacity-90 transition-opacity"
              >
                SUBMIT
              </button>
              <button
                onClick={() => setShowUpload(false)}
                style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                className="flex-1 text-muted-foreground text-xs tracking-widest py-3 border border-border hover:border-primary transition-colors"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {deliverables.map((item) => {
          const sc = statusConfig[item.status];
          const Icon = sc.icon;
          return (
            <div key={item.id} className="bg-white border border-border p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: typeColors[item.type] + "15" }}
                  >
                    <Package size={18} style={{ color: typeColors[item.type] }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground">{item.title}</p>
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{item.project} · {item.client}</p>
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-1">{item.notes}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span
                    style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: sc.bg, color: sc.color }}
                    className="inline-flex items-center gap-1 text-[9px] tracking-widest px-2 py-1"
                  >
                    <Icon size={9} /> {sc.label}
                  </span>
                  <span style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock size={10} /> {item.uploadedAt}
                  </span>
                </div>
              </div>

              {item.status === "changes_requested" && (
                <div
                  className="mt-4 px-4 py-3 border-l-2"
                  style={{ borderColor: "var(--glorvia-red)", backgroundColor: "#fff0f0" }}
                >
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-xs tracking-widest mb-1">CLIENT FEEDBACK</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-foreground/80">
                    Please adjust the subtitle font and apply a warmer color grade to the video.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
