import { useState } from "react";
import { Plus, Edit2, Trash2, Target, Play, Camera, FileText, Calendar, LayoutGrid, Video, Megaphone, BarChart2 } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  Target, Play, Camera, FileText, Calendar, LayoutGrid, Video, Megaphone, BarChart2,
};

const services = [
  { id: 1, icon: "Target", title: "Strong Strategy", category: "Content", price: "2,000 MAD", description: "Custom strategies based on your brand, goals and target audience.", active: true },
  { id: 2, icon: "Play", title: "UGC Videos", category: "Content", price: "1,800 MAD", description: "Authentic user-generated content that builds trust and engagement.", active: true },
  { id: 3, icon: "Camera", title: "Basic Shooting", category: "Content", price: "1,500 MAD", description: "High-quality photos and videos that showcase your brand.", active: true },
  { id: 4, icon: "FileText", title: "Hooks & Scripts", category: "Content", price: "800 MAD", description: "Scroll-stopping hooks and scripts that capture attention instantly.", active: true },
  { id: 5, icon: "Calendar", title: "Content Planning", category: "Content", price: "1,200 MAD", description: "Weekly or monthly content plans aligned with your brand goals.", active: true },
  { id: 6, icon: "LayoutGrid", title: "Carousel Posts", category: "Content", price: "600 MAD / carousel", description: "Informative and aesthetic carousel designs that educate and convert.", active: true },
  { id: 7, icon: "Video", title: "Long & Short Format Videos", category: "Content", price: "2,500 MAD", description: "Engaging videos tailored for every platform and objective.", active: true },
  { id: 8, icon: "Megaphone", title: "Ad Creatives", category: "Ads", price: "1,800 MAD", description: "High-converting visuals and videos designed to capture attention fast.", active: true },
  { id: 9, icon: "Target", title: "Lead Campaigns", category: "Ads", price: "3,000 MAD + ad spend", description: "Campaigns focused on generating quality leads and real inquiries.", active: true },
  { id: 10, icon: "BarChart2", title: "Funnel Strategy", category: "Ads", price: "2,500 MAD", description: "Smart customer journeys that turn clicks into clients.", active: false },
];

export function AdminServicesPage() {
  const [items, setItems] = useState(services);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Content", "Ads"];
  const filtered = filter === "All" ? items : items.filter((s) => s.category === filter);

  const toggleActive = (id: number) => {
    setItems(items.map((s) => s.id === id ? { ...s, active: !s.active } : s));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">SERVICES</h1>
        </div>
        <button style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }} className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2">
          <Plus size={14} /> ADD SERVICE
        </button>
      </div>

      <div className="flex gap-px">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: filter === cat ? "var(--glorvia-red)" : "white", color: filter === cat ? "white" : "var(--foreground)" }}
            className="px-5 py-2 text-xs tracking-widest border border-border transition-colors"
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((service) => {
          const Icon = iconMap[service.icon] || Target;
          return (
            <div key={service.id} className={`bg-white border p-5 ${service.active ? "border-border" : "border-border opacity-60"}`}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--glorvia-blush)" }}>
                    <Icon size={16} style={{ color: "var(--glorvia-red)" }} />
                  </div>
                  <div>
                    <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{service.title}</p>
                    <span style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "var(--glorvia-blush)", color: "var(--glorvia-red)" }} className="text-[9px] tracking-widest px-1.5 py-0.5">
                      {service.category.toUpperCase()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => toggleActive(service.id)}
                  className={`w-8 h-4 rounded-full transition-colors relative shrink-0 ${service.active ? "" : "bg-border"}`}
                  style={{ backgroundColor: service.active ? "var(--glorvia-red)" : undefined }}
                >
                  <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-all ${service.active ? "left-4" : "left-0.5"}`} />
                </button>
              </div>
              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mb-3 leading-relaxed">{service.description}</p>
              <div className="flex items-center justify-between">
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-sm">{service.price}</p>
                <div className="flex gap-2">
                  <button className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={13} /></button>
                  <button className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={13} /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
