import { useState } from "react";
import { Plus, Edit2, Trash2, Eye, Clock, CheckCircle, FileEdit } from "lucide-react";

const blogs = [
  { id: 1, title: "How UGC Drives 3x More Engagement Than Branded Content", slug: "ugc-drives-engagement", status: "published", date: "Jun 5, 2025", author: "Salma B.", views: 248 },
  { id: 2, title: "5 Hooks That Stop the Scroll Every Time", slug: "5-scroll-stopping-hooks", status: "published", date: "May 28, 2025", author: "Amal B.", views: 412 },
  { id: 3, title: "Why Your Brand Needs a Content Calendar in 2025", slug: "content-calendar-2025", status: "draft", date: "Jun 10, 2025", author: "Salma B.", views: 0 },
  { id: 4, title: "From 82 to 17.5K Followers: A Firdaws Beauty Case Study", slug: "firdaws-case-study", status: "review", date: "Jun 12, 2025", author: "Admin", views: 0 },
  { id: 5, title: "Meta Ads Strategy for Local Moroccan Businesses", slug: "meta-ads-morocco", status: "draft", date: "Jun 14, 2025", author: "Karim T.", views: 0 },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof CheckCircle }> = {
  published: { label: "PUBLISHED", color: "#16a34a", bg: "#dcfce7", icon: CheckCircle },
  draft: { label: "DRAFT", color: "#7a6060", bg: "#f5ede9", icon: FileEdit },
  review: { label: "IN REVIEW", color: "#ba1e1f", bg: "rgba(186,30,31,0.1)", icon: Clock },
};

export function AdminBlogsPage() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? blogs : blogs.filter((b) => b.status === filter);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">BLOG POSTS</h1>
        </div>
        <button style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }} className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2">
          <Plus size={14} /> NEW POST
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "PUBLISHED", value: blogs.filter((b) => b.status === "published").length, color: "#16a34a" },
          { label: "DRAFTS", value: blogs.filter((b) => b.status === "draft").length, color: "#7a6060" },
          { label: "IN REVIEW", value: blogs.filter((b) => b.status === "review").length, color: "#ba1e1f" },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-border p-4">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: item.color }} className="text-2xl">{item.value}</p>
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-muted-foreground mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-px">
        {["all", "published", "draft", "review"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: filter === f ? "var(--glorvia-red)" : "white", color: filter === f ? "white" : "var(--foreground)" }}
            className="px-4 py-2 text-xs tracking-widest border border-border transition-colors"
          >
            {f === "all" ? "ALL" : f === "review" ? "IN REVIEW" : f.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Blog list */}
      <div className="bg-white border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: "var(--glorvia-blush)" }}>
                {["Title", "Author", "Status", "Views", "Date", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-foreground/70">{h}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((blog) => {
                const sc = statusConfig[blog.status];
                const Icon = sc.icon;
                return (
                  <tr key={blog.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-5 py-4 max-w-xs">
                      <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground truncate">{blog.title}</p>
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">/{blog.slug}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{blog.author}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: sc.bg, color: sc.color }} className="inline-flex items-center gap-1 text-[9px] tracking-widest px-2 py-0.5">
                        <Icon size={9} /> {sc.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Eye size={12} />
                        <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm">{blog.views}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{blog.date}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={14} /></button>
                        <button className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
