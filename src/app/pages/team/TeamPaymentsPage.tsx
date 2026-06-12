import { CreditCard, TrendingUp, CheckCircle, Clock } from "lucide-react";

const payments = [
  { id: "PAY-001", description: "Content Creation — May 2025", amount: "3,500 MAD", date: "Jun 1, 2025", status: "paid", project: "Instagram Rebrand" },
  { id: "PAY-002", description: "UGC Video Production", amount: "1,800 MAD", date: "Jun 10, 2025", status: "paid", project: "Instagram Rebrand" },
  { id: "PAY-003", description: "Ad Creatives — June", amount: "2,200 MAD", date: "Jun 20, 2025", status: "pending", project: "Ad Campaign June" },
  { id: "PAY-004", description: "Brand Design — Naturia", amount: "2,500 MAD", date: "Jul 1, 2025", status: "pending", project: "Naturia Rebrand" },
];

const summary = {
  totalEarned: "9,000 MAD",
  thisMonth: "5,300 MAD",
  pending: "4,700 MAD",
};

export function TeamPaymentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">TEAM PORTAL</p>
        <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">MY PAYMENTS</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: TrendingUp, label: "TOTAL EARNED", value: summary.totalEarned, color: "var(--glorvia-red)" },
          { icon: CreditCard, label: "THIS MONTH", value: summary.thisMonth, color: "#16a34a" },
          { icon: Clock, label: "PENDING", value: summary.pending, color: "#c95859" },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="bg-white border border-border p-5">
              <div className="flex items-center gap-2 mb-3">
                <Icon size={16} style={{ color: item.color }} />
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground">{item.label}</p>
              </div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: item.color }} className="text-2xl">{item.value}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-border overflow-hidden">
        <div className="p-5 border-b border-border">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground tracking-wide">PAYMENT HISTORY</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: "var(--glorvia-blush)" }}>
                {["ID", "Description", "Project", "Amount", "Date", "Status"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-foreground/70">{h}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payments.map((pay, i) => (
                <tr key={i} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="px-5 py-4">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{pay.id}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-foreground">{pay.description}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{pay.project}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{pay.amount}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-sm text-muted-foreground">{pay.date}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      style={{
                        fontFamily: "'Glacial Indifference', sans-serif",
                        backgroundColor: pay.status === "paid" ? "#dcfce7" : "#fff0f0",
                        color: pay.status === "paid" ? "#16a34a" : "#ba1e1f",
                      }}
                      className="inline-flex items-center gap-1 text-[9px] tracking-widest px-2 py-0.5"
                    >
                      {pay.status === "paid" ? <CheckCircle size={9} /> : <Clock size={9} />}
                      {pay.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
