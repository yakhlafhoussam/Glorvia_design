import { Link } from "react-router";
import { ArrowRight, Target, Play, Camera, FileText, Calendar, LayoutGrid, TrendingUp, Video, Megaphone, BarChart2, CheckCircle } from "lucide-react";

const services = [
  {
    category: "CONTENT CREATION",
    color: "#ba1e1f",
    items: [
      { icon: Target, title: "Strong Strategy", desc: "Custom strategies based on your brand, goals and target audience. We analyze your market and create a tailored roadmap for growth." },
      { icon: Play, title: "UGC Videos", desc: "Authentic user-generated content that builds trust and engagement. Real people, real stories, real results." },
      { icon: Camera, title: "Basic Shooting", desc: "High-quality photos and videos that showcase your brand at its best. Professional visuals that convert." },
      { icon: FileText, title: "Hooks & Scripts", desc: "Scroll-stopping hooks and scripts that capture attention instantly. We craft every word to drive action." },
      { icon: Calendar, title: "Content Planning", desc: "Weekly or monthly content plans aligned with your brand goals. Never run out of ideas again." },
      { icon: LayoutGrid, title: "Carousel Posts", desc: "Informative and aesthetic carousel designs that educate and convert your audience." },
      { icon: Video, title: "Long & Short Format Videos", desc: "Engaging videos tailored for every platform and objective — from TikTok to LinkedIn." },
    ],
  },
  {
    category: "ADS PERFORMANCE",
    color: "#8a0b0b",
    items: [
      { icon: Megaphone, title: "Ad Creatives", desc: "High-converting visuals and videos designed to capture attention fast and drive immediate action." },
      { icon: Target, title: "Lead Campaigns", desc: "Campaigns focused on generating quality leads and real inquiries. We target your ideal customer with precision." },
      { icon: BarChart2, title: "Funnel Strategy", desc: "Smart customer journeys that turn clicks into clients. We build complete funnels that nurture and convert." },
      { icon: TrendingUp, title: "Testing & Optimization", desc: "Continuous A/B testing and performance improvements for better ROI. We never stop optimizing." },
    ],
  },
];

const process = [
  { step: "01", title: "Discovery", desc: "We learn your brand, goals, and target audience." },
  { step: "02", title: "Strategy", desc: "We build a custom roadmap for your growth." },
  { step: "03", title: "Creation", desc: "Our team produces high-quality content and campaigns." },
  { step: "04", title: "Launch", desc: "We deploy and monitor your campaigns in real time." },
  { step: "05", title: "Optimize", desc: "Continuous testing and improvement for max ROI." },
  { step: "06", title: "Scale", desc: "We amplify what works and grow your reach." },
];

export function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-28" style={{ backgroundColor: "#0d0d0d" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)", letterSpacing: "0.2em" }} className="text-xs mb-4">
            WHAT WE OFFER
          </p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif", lineHeight: 1.1 }} className="text-5xl md:text-7xl text-white mb-6">
            OUR<span style={{ color: "var(--glorvia-red)" }}> SERVICES</span>
          </h1>
          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed">
            Everything your brand needs to grow — content, ads, strategy, and results. We don't just run ads, we build results.
          </p>
        </div>
      </section>

      {/* Services */}
      {services.map((category, ci) => (
        <section key={ci} className="py-20" style={{ backgroundColor: ci % 2 === 0 ? "#ffffff" : "#f7eeeb" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-8 h-0.5" style={{ backgroundColor: category.color }} />
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: category.color, letterSpacing: "0.2em" }} className="text-xs">
                {category.category}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="group border border-border p-7 hover:border-primary transition-all hover:shadow-sm">
                    <div
                      className="w-11 h-11 flex items-center justify-center mb-5"
                      style={{ backgroundColor: "var(--glorvia-blush)" }}
                    >
                      <Icon size={20} style={{ color: category.color }} />
                    </div>
                    <h3 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-foreground mb-3 tracking-wide">{item.title}</h3>
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="py-24" style={{ backgroundColor: "#0d0d0d" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)", letterSpacing: "0.2em" }} className="text-xs mb-3">HOW IT WORKS</p>
            <h2 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-4xl text-white">OUR PROCESS</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/5">
            {process.map((step, i) => (
              <div key={i} className="p-6 text-center" style={{ backgroundColor: "#0d0d0d" }}>
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-3xl mb-3">{step.step}</p>
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-white text-sm tracking-wide mb-2">{step.title.toUpperCase()}</p>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/50 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section style={{ backgroundColor: "var(--glorvia-red)" }} className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-3xl md:text-4xl text-white mb-4">
            WE DON'T JUST RUN ADS, WE BUILD RESULTS
          </h2>
          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/80 text-lg mb-8">
            Every service we offer is designed to deliver measurable, real-world results for your brand.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {["Data-Driven Approach", "Qualified Leads", "Real ROI", "Brand Growth", "Transparent Reporting"].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-white/90">
                <CheckCircle size={14} />
                <span style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-sm">{item.toUpperCase()}</span>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            style={{ backgroundColor: "white", color: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
            className="inline-flex items-center gap-2 px-8 py-4 hover:opacity-90 transition-opacity tracking-widest text-sm"
          >
            GET STARTED TODAY <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
