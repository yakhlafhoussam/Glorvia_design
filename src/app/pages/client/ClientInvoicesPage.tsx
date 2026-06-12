import { Download, FileText, CheckCircle, Clock, AlertCircle } from "lucide-react";

const invoices = [
  { id: "INV-001", project: "Instagram Rebrand", amount: "4,500 MAD", issued: "Jun 1, 2025", due: "Jun 15, 2025", status: "paid" },
  { id: "INV-002", project: "Ad Campaign — June", amount: "3,200 MAD", issued: "Jun 10, 2025", due: "Jun 25, 2025", status: "pending" },
  { id: "INV-003", project: "Content Plan Q3", amount: "6,000 MAD", issued: "Jul 1, 2025", due: "Jul 15, 2025", status: "draft" },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: typeof CheckCircle }> = {
  paid: { label: "PAID", color: "#16a34a", bg: "#dcfce7", icon: CheckCircle },
  pending: { label: "PENDING", color: "#ba1e1f", bg: "#fef2f2", icon: Clock },
  draft: { label: "DRAFT", color: "#7a6060", bg: "#f5ede9", icon: AlertCircle },
};

const totals = {
  total: "13,700 MAD",
  paid: "4,500 MAD",
  pending: "3,200 MAD",
};

export function ClientInvoicesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">CLIENT PORTAL</p>
        <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">MY INVOICES</h1>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "TOTAL INVOICED", value: totals.total, color: "var(--glorvia-red)" },
          { label: "PAID", value: totals.paid, color: "#16a34a" },
          { label: "PENDING", value: totals.pending, color: "#ba1e1f" },
        ].map((item, i) => (
          <div key={i} className="bg-white border border-border p-5">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-2">{item.label}</p>
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: item.color }} className="text-2xl">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Invoices table */}
      <div className="bg-white border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide">ALL INVOICES</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: "var(--glorvia-blush)" }}>
                {["Invoice", "Project", "Amount", "Issued", "Due", "Status", ""].map((h, i) => (
                  <th key={i} className="px-5 py-3 text-left">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-foreground/70">{h}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, i) => {
                const sc = statusConfig[inv.status];
                const Icon = sc.icon;
                return (
                  <tr key={i} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <FileText size={14} style={{ color: "var(--glorvia-red)" }} />
                        <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{inv.id}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-foreground">{inv.project}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{inv.amount}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{inv.issued}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{inv.due}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] tracking-widest"
                        style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: sc.bg, color: sc.color }}
                      >
                        <Icon size={9} /> {sc.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button className="text-muted-foreground hover:text-primary transition-colors">
                        <Download size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground text-center">
        For questions about invoices, contact us at Contactglorvia@gmail.com
      </p>
    </div>
  );
}
