import { ArrowRight, Users, TrendingUp, Eye, MousePointer } from "lucide-react";
import { Link } from "react-router";
import client1 from "../../imports/client1.jpg";
import client2 from "../../imports/client2.jpg";
import statclient1 from "../../imports/statclient1.png";
import statclient3 from "../../imports/statclient3.jpg";
import statclient3_part2 from "../../imports/statclient3_part2.jpg";
import video1stat from "../../imports/video1_stat.png";
import video1 from "../../imports/video1.png";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const metrics = [
  { icon: Eye, value: "710K+", label: "Views Generated / Month" },
  { icon: Users, value: "275+", label: "Messaging Leads (1 Campaign)" },
  { icon: MousePointer, value: "$0.002", label: "Cost Per Click" },
  { icon: TrendingUp, value: "164K+", label: "Reach with $49 Spend" },
];

const caseStudies = [
  {
    tag: "ORGANIC CONTENT",
    client: "AichaGym48",
    subtitle: "Salle de Sport — 100% Femmes, Oujda",
    goal: "Increase engagement + Build trust",
    strategy: "Engagement reels + storytelling hooks",
    results: [
      { value: "700K+", label: "Views in 45 days" },
      { value: "+50%", label: "Memberships & client inquiries" },
      { value: "142K+", label: "Accounts reached" },
      { value: "+272%", label: "Reach growth" },
    ],
    images: [
      { src: client1, caption: "Client Instagram Profile — @aichagym48" },
      { src: statclient1, caption: "710,515 views · Sep 24 – Oct 23 · Accounts reached +272.2%" },
    ],
    color: "#8a0b0b",
  },
  {
    tag: "ORGANIC CONTENT",
    client: "Firdaws Beauty Center",
    subtitle: "Beauty & Aesthetic Center, Oujda",
    goal: "Increase engagement + Conversion",
    strategy: "Engagement reels + storytelling hooks",
    results: [
      { value: "200K+", label: "Views after profile rebrand" },
      { value: "+30%", label: "Increase in clients" },
      { value: "+1000", label: "Followers (TikTok & Instagram)" },
      { value: "6,982", label: "Accounts reached" },
    ],
    images: [
      { src: statclient3, caption: "94,966 views · Nov 1 – Dec 2 · Accounts reached +233%" },
      { src: statclient3_part2, caption: "73K post views · 848 likes · 214 shares · Oct 31 – Dec 1" },
    ],
    color: "#ba1e1f",
  },
  {
    tag: "MEDIA BUYING",
    client: "Firdaws Beauty Center",
    subtitle: "New Year Discount Campaign",
    goal: "Generate client inquiries during New Year discount offer",
    strategy: "Messaging campaign using promotional reels highlighting the limited reduction",
    results: [
      { value: "275+", label: "Messaging conversations" },
      { value: "$0.34–$0.53", label: "Cost per message" },
      { value: "✓", label: "Strong booking intent" },
      { value: "✓", label: "Qualified leads generated" },
    ],
    images: [],
    color: "#c95859",
    highlight: "WE DON'T JUST RUN ADS, WE BUILD RESULTS.",
  },
  {
    tag: "MEDIA BUYING",
    client: "Self-Development Coach",
    subtitle: "Nahla — Free Telegram Formation Campaign",
    goal: "Drive targeted traffic to free Telegram formation & build warm audience",
    strategy: "Low-cost traffic campaign + emotional self-growth hooks + engaging creatives",
    results: [
      { value: "6,438", label: "Link clicks" },
      { value: "$0.002", label: "Cost per click" },
      { value: "164K+", label: "Total reach" },
      { value: "$49", label: "Total ad spend" },
    ],
    images: [
      { src: video1stat, caption: "Meta Ads Manager — Jan 25 – Feb 23, 2026 · $49.87 total spend · 164,882 accounts reached" },
      { src: video1, caption: "Creative example — Telegram traffic campaign" },
    ],
    color: "#8a0b0b",
  },
  {
    tag: "INSTAGRAM REBRAND",
    client: "Naturiam.ma",
    subtitle: "Premium Natural Curly Hair Routines, Morocco",
    goal: "Stronger brand identity + community growth",
    strategy: "Instagram refresh with aesthetic feed tailored for curly hair community",
    results: [
      { value: "13.6K", label: "Instagram followers" },
      { value: "314", label: "Posts published" },
      { value: "✓", label: "Clean visual branding" },
      { value: "✓", label: "Stronger community appeal" },
    ],
    images: [
      { src: client2, caption: "Client Instagram Profile — @naturiam.ma · 13.6K followers" },
    ],
    color: "#ba1e1f",
  },
];

export function ProjectsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="py-28" style={{ backgroundColor: "#0d0d0d" }}>
        <div className="max-w-7xl mx-auto px-6">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)", letterSpacing: "0.2em" }} className="text-xs mb-4">OUR WORK</p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif", lineHeight: 1.05 }} className="text-5xl md:text-7xl text-white mb-6">
            OUR<span style={{ color: "var(--glorvia-red)" }}> PROJECTS</span>
          </h1>
          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/60 text-xl max-w-2xl leading-relaxed">
            Real brands. Real strategies. Real results. A few examples of what we've built for our clients.
          </p>
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-white/20 text-[10px] tracking-widest mt-6">
            EVERY DETAIL MATTERS. EVERY PROFILE TELLS A BRAND STORY.
          </p>
        </div>
      </section>

      {/* Metrics */}
      <section style={{ backgroundColor: "var(--glorvia-red)" }} className="py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center">
                <Icon size={18} className="text-white/50 mb-2" />
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl md:text-3xl text-white">{m.value}</p>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/65 text-xs mt-1">{m.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-24">
            {caseStudies.map((cs, i) => (
              <div key={i}>
                {/* Divider */}
                <div className="flex items-center gap-4 mb-12">
                  <div className="w-8 h-0.5" style={{ backgroundColor: cs.color }} />
                  <span
                    style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: cs.color }}
                    className="text-white text-[10px] tracking-widest px-3 py-1"
                  >
                    {cs.tag}
                  </span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}>
                  {/* Images */}
                  {cs.images.length > 0 && (
                    <div className={`flex flex-col gap-3 ${i % 2 !== 0 ? "lg:col-start-2" : ""}`}>
                      {cs.images.map((img, j) => (
                        <div key={j}>
                          <div className="overflow-hidden border border-border">
                            <ImageWithFallback src={img.src} alt={img.caption} className="w-full object-cover" />
                          </div>
                          <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-muted-foreground mt-2 text-center">{img.caption}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* When no images — show results grid */}
                  {cs.images.length === 0 && (
                    <div className={i % 2 !== 0 ? "lg:col-start-2" : ""}>
                      <div className="p-8" style={{ backgroundColor: "#0d0d0d" }}>
                        <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)" }} className="text-xs tracking-widest mb-4">CAMPAIGN RESULTS</p>
                        <div className="grid grid-cols-2 gap-3">
                          {cs.results.map((r, j) => (
                            <div key={j} className="p-4" style={{ backgroundColor: "#1a1a1a" }}>
                              <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-2xl">{r.value}</p>
                              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/50 text-xs mt-1">{r.label}</p>
                            </div>
                          ))}
                        </div>
                        {cs.highlight && (
                          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)" }} className="text-xs tracking-widest text-center mt-6 opacity-60">{cs.highlight}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Content */}
                  <div className={cs.images.length === 0 ? "" : i % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <h2 style={{ fontFamily: "'Glacial Indifference', sans-serif", lineHeight: 1.15 }} className="text-3xl md:text-4xl text-foreground mb-1">{cs.client}</h2>
                    <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm mb-8">{cs.subtitle}</p>

                    <div className="flex flex-col gap-6 mb-8">
                      {[
                        { label: "GOAL", text: cs.goal },
                        { label: "STRATEGY", text: cs.strategy },
                      ].map((item, j) => (
                        <div key={j} className="border-l-2 pl-4" style={{ borderColor: cs.color }}>
                          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: cs.color }} className="text-[10px] tracking-widest mb-1">{item.label}</p>
                          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-foreground/80 leading-relaxed">{item.text}</p>
                        </div>
                      ))}
                    </div>

                    {/* Results - only show here if images exist */}
                    {cs.images.length > 0 && (
                      <div>
                        <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-[10px] tracking-widest text-muted-foreground mb-4">RESULTS</p>
                        <div className="grid grid-cols-2 gap-3">
                          {cs.results.map((r, j) => (
                            <div key={j} className="p-4" style={{ backgroundColor: "#f7eeeb" }}>
                              <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: cs.color }} className="text-2xl">{r.value}</p>
                              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground mt-1">{r.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#0d0d0d" }} className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-4xl text-white mb-4">YOUR BRAND COULD BE NEXT</h2>
          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/60 mb-8 text-lg">Let's turn your content into clients.</p>
          <Link to="/contact"
            style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
            className="inline-flex items-center gap-2 text-white px-8 py-4 hover:opacity-90 transition-opacity tracking-widest text-sm"
          >
            CONTACT US TODAY <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
