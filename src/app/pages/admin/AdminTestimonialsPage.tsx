import { useState } from "react";
import { Plus, Edit2, Trash2, Star, Eye, EyeOff } from "lucide-react";

const testimonials = [
  { id: 1, name: "Firdaws Beauty Center", handle: "@firdaws_beauty_center", text: "Glorvia completely transformed our Instagram. From 82 followers to 17.5K! Professional, aesthetic, and strategic.", rating: 5, visible: true, date: "Jun 1, 2025" },
  { id: 2, name: "Naturia.ma", handle: "@naturia.ma", text: "Our curly hair brand finally has the identity it deserved. Glorvia's approach to content is next level.", rating: 5, visible: true, date: "May 20, 2025" },
  { id: 3, name: "Atlas Digital", handle: "@atlasdigital_ma", text: "The ad campaigns generated 64% more leads in just one month. Best investment we've made for our brand.", rating: 5, visible: true, date: "Jun 5, 2025" },
  { id: 4, name: "Medina Style", handle: "@medinastyle_ma", text: "Great content strategy and very professional team. Highly recommend Glorvia Media.", rating: 4, visible: false, date: "Apr 15, 2025" },
];

export function AdminTestimonialsPage() {
  const [items, setItems] = useState(testimonials);

  const toggleVisibility = (id: number) => {
    setItems(items.map((t) => t.id === id ? { ...t, visible: !t.visible } : t));
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.15em" }} className="text-xs mb-1">ADMIN PORTAL</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground">TESTIMONIALS</h1>
        </div>
        <button style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }} className="flex items-center gap-2 text-white text-xs tracking-widest px-4 py-2">
          <Plus size={14} /> ADD TESTIMONIAL
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((t) => (
          <div
            key={t.id}
            className={`bg-white border p-6 ${t.visible ? "border-border" : "border-border opacity-50"}`}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} style={{ color: "var(--glorvia-red)" }} fill={i < t.rating ? "var(--glorvia-red)" : "none"} />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleVisibility(t.id)} className="text-muted-foreground hover:text-primary transition-colors">
                  {t.visible ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                <button className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={14} /></button>
                <button className="text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
            <p style={{ fontFamily: "'Times New Roman', serif', fontStyle: 'italic'" }} className="text-muted-foreground leading-relaxed mb-4 italic">"{t.text}"</p>
            <div className="flex items-center justify-between">
              <div>
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm text-foreground">{t.name}</p>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{t.handle}</p>
              </div>
              <div className="flex items-center gap-2">
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground">{t.date}</p>
                <span
                  style={{
                    fontFamily: "'Glacial Indifference', sans-serif",
                    backgroundColor: t.visible ? "#dcfce7" : "#f5f5f5",
                    color: t.visible ? "#16a34a" : "#7a6060",
                  }}
                  className="text-[9px] tracking-widest px-2 py-0.5"
                >
                  {t.visible ? "VISIBLE" : "HIDDEN"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
