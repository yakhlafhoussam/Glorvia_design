import { useState } from "react";
import { Plus, Download, Edit2, Trash2, FileText, CheckCircle, Clock, AlertCircle } from "lucide-react";

const invoices = [
  { id: "INV-001", client: "Firdaws Beauty Center", project: "Instagram Rebrand", amount: "4,500 MAD", issued: "Jun 1, 2025", due: "Jun 15, 2025", status: "paid" },
  { id: "INV-002", client: "Firdaws Beauty Center", project: "Ad Campaign June", amount: "3,200 MAD", issued: "Jun 10, 2025", due: "Jun 25, 2025", status: "pending" },
  { id: "INV-003", client: "Naturia.ma", project: "Naturia Rebrand", amount: "5,000 MAD", issued: "May 25, 2025", due: "Jun 10, 2025", status: "paid" },
  { id: "INV-004", client: "Atlas Digital", project: "Atlas Lead Campaigns", amount: "3,500 MAD", issued: "Jun 5, 2025", due: "Jun 20, 2025", status: "overdue" },
  { id: "INV-005", client: "Firdaws Beauty Center", project: "Content Plan Q3", amount: "6,000 MAD", issued: "Jul 1, 2025", due: "Jul 15, 2025", status: "draft" },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof CheckCircle }> = {
  paid: { label: "PAID", color: "#16a34a", bg: "#dcfce7", icon: CheckCircle },
  pending: { label: "PENDING", color: "#ba1e1f", bg: "rgba(186,30,31,0.08)", icon: Clock },
  overdue: { label: "OVERDUE", color: "#8a0b0b", bg: "#fef2f2", icon: AlertCircle },
  draft: { label: "DRAFT", color: "#7a6060", bg: "#f5ede9", icon: FileText },
};

export function AdminInvoicesPage() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? invoices : invoices.filter((i) => i.status === filter);
  const totalPaid = invoices.filter((i) => i.status === "paid").reduce((acc, i) => acc + parseFloat(i.amount.replace(/[^0-9]/g, "")), 0);
  const totalPending = invoices.filter((i) => ["pending", "overdue"].includes(i.status)).reduce((acc, i) => acc + parseFloat(i.amount.replace(/[^0-9]/g, "")), 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">INVOICES</h1>
        </div>
        <button style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }} className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2">
          <Plus size={14} /> CREATE INVOICE
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "TOTAL INVOICED", value: "22,200 MAD", color: "var(--glorvia-red)" },
          { label: "COLLECTED", value: `${totalPaid.toLocaleString()} MAD`, color: "#16a34a" },
          { label: "OUTSTANDING", value: `${totalPending.toLocaleString()} MAD`, color: "#ba1e1f" },
          { label: "OVERDUE", value: invoices.filter((i) => i.status === "overdue").length.toString(), color: "#8a0b0b" },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-border p-4">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-2">{item.label}</p>
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: item.color }} className="text-xl">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-px">
        {["all", "paid", "pending", "overdue", "draft"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: filter === f ? "var(--glorvia-red)" : "white", color: filter === f ? "white" : "var(--foreground)" }}
            className="px-4 py-2 text-xs tracking-widest border border-border transition-colors"
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="bg-white border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: "var(--glorvia-blush)" }}>
                {["Invoice", "Client", "Project", "Amount", "Issued", "Due", "Status", ""].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-foreground/70">{h}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => {
                const sc = statusConfig[inv.status];
                const Icon = sc.icon;
                return (
                  <tr key={inv.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <FileText size={13} style={{ color: "var(--glorvia-red)" }} />
                        <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm">{inv.id}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4"><p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{inv.client}</p></td>
                    <td className="px-5 py-4"><p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{inv.project}</p></td>
                    <td className="px-5 py-4"><p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm">{inv.amount}</p></td>
                    <td className="px-5 py-4"><p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{inv.issued}</p></td>
                    <td className="px-5 py-4"><p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{inv.due}</p></td>
                    <td className="px-5 py-4">
                      <span style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: sc.bg, color: sc.color }} className="inline-flex items-center gap-1 text-[9px] tracking-widest px-2 py-0.5">
                        <Icon size={9} /> {sc.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button className="text-muted-foreground hover:text-primary transition-colors"><Download size={13} /></button>
                        <button className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={13} /></button>
                        <button className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={13} /></button>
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
