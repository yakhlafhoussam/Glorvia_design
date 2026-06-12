import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  TrendingUp,
  Users,
  Eye,
  Play,
  CheckCircle,
  BarChart2,
  Target,
  Zap,
  MousePointer,
  DollarSign,
  Volume2,
  VolumeX,
} from "lucide-react";
import founder1 from "../../imports/founder1.png";
import founder2 from "../../imports/founder2.png";
import client1 from "../../imports/client1.jpg";
import client2 from "../../imports/client2.jpg";
import statclient1 from "../../imports/statclient1.png";
import statclient3 from "../../imports/statclient3.jpg";
import statclient3_part2 from "../../imports/statclient3_part2.jpg";
import video1 from "../../imports/video1.png";
import video1stat from "../../imports/video1_stat.png";
import logo3 from "../../imports/3.jpg";
import heroVideo from "../../imports/0a303d18ced1d48fe9678936c077d38e.mp4";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const stats = [
  { value: "710K+", label: "Views Generated / Month", icon: Eye },
  { value: "275+", label: "Messaging Leads (1 Campaign)", icon: Users },
  { value: "$0.002", label: "Cost Per Click Achieved", icon: MousePointer },
  { value: "164K+", label: "Reach with $49 Ad Spend", icon: TrendingUp },
];

const organicServices = [
  "Strong Strategy",
  "UGC Videos",
  "Basic Shooting",
  "Content Planning",
  "Long & Short Format Videos",
  "Carousel Posts",
  "Hooks & Scripts",
  "Results (Views · Engagement · Saves · Sales)",
];

const mediaServices = [
  "Ad Creatives",
  "Funnel Strategy",
  "Testing & Optimization",
  "Lead Generation Campaigns",
];

const values = [
  { label: "PROFESSIONAL", desc: "Reliable, organized and detail-oriented." },
  { label: "CREATIVE", desc: "Original ideas that make brands stand out." },
  { label: "INSPIRING", desc: "We motivate through content and mindset." },
  { label: "CONFIDENT", desc: "Bold ideas and strong execution." },
  { label: "DYNAMIC", desc: "We adapt, evolve and move fast." },
];

/* ─── Case Studies ─── */
const organicCaseStudies = [
  {
    title: "Case Study : Salle de Sport",
    client: "AichaGym48",
    goal: "Increase engagement + Build a trust",
    strategy: "Engagement reels + storytelling hooks",
    results: [
      { value: "700K+", label: "Views in 45 days" },
      { value: "+50%", label: "Memberships & inquiries" },
    ],
    profileImg: client1,
    statImg: statclient1,
    statLabel: "710,515 views · Sep 24 – Oct 23 · Accounts reached +272%",
    accentColor: "#8a0b0b",
  },
  {
    title: "Case Study : Beauty Center",
    client: "Firdaws Beauty Center",
    goal: "Increase engagement + Conversion",
    strategy: "Engagement reels + storytelling hooks",
    results: [
      { value: "200K+", label: "Views after profile rebrand" },
      { value: "+30%", label: "New clients" },
      { value: "+1000", label: "Followers TikTok & Instagram" },
    ],
    profileImg: null,
    statImg: statclient3,
    statImg2: statclient3_part2,
    statLabel: "94,966 views · Nov 1 – Dec 2 · Accounts reached +233%",
    accentColor: "#ba1e1f",
  },
];

const mediaCaseStudies = [
  {
    title: "Case Study : Beauty Center",
    client: "Firdaws Beauty Center",
    goal: "Generate client inquiries during New Year discount offer",
    strategy:
      "Messaging campaign using promotional reels highlighting the limited reduction",
    results: [
      { value: "275+", label: "Messaging conversations" },
      { value: "$0.34–$0.53", label: "Cost per message" },
      { value: "✓", label: "Strong booking intent & qualified leads" },
    ],
    statImg: null,
    accentColor: "#ba1e1f",
    isMessaging: true,
  },
  {
    title: "Case Study : Self-Development Coach",
    client: "Self-Development Coach (Nahla)",
    goal: "Drive targeted traffic to free Telegram formation & build warm audience",
    strategy:
      "Low-cost traffic campaign + emotional self-growth hooks + engaging creatives",
    results: [
      { value: "6,438", label: "Link clicks" },
      { value: "$0.002", label: "CPC" },
      { value: "164K+", label: "Reach" },
      { value: "$49", label: "Total ad spend" },
    ],
    statImg: video1stat,
    creativeImg: video1,
    accentColor: "#8a0b0b",
    isMessaging: false,
  },
];

export function HomePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [showResults, setShowResults] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setMuted(!muted);
    }
  };

  // Scroll observer to show results when scrolling past hero
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShowResults(true);
        }
      },
      { threshold: 0.3 },
    );

    if (resultsRef.current) {
      observer.observe(resultsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ─── HERO - Founders Side by Side ─── */}
      <section
        className="min-h-screen flex items-center relative overflow-hidden"
        style={{ backgroundColor: "#0d0d0d" }}
      >
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ba1e1f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C%2Fsvg%3E\")",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Left content */}
          <div>
            <p
              style={{
                fontFamily: "'Glacial Indifference', sans-serif",
                color: "var(--glorvia-blush)",
                letterSpacing: "0.2em",
              }}
              className="text-xs mb-5 tracking-widest"
            >
              CREATIVE MARKETING AGENCY
            </p>
            <h1
              style={{
                fontFamily: "'Glacial Indifference', sans-serif",
                lineHeight: 1.05,
              }}
              className="text-5xl md:text-[5.5rem] text-white mb-6"
            >
              DESIGNED
              <br />
              FOR<span style={{ color: "var(--glorvia-red)" }}> GROWTH</span>
            </h1>
            <p
              style={{ fontFamily: "'Times New Roman', serif" }}
              className="text-white/60 text-lg leading-relaxed mb-10 max-w-md"
            >
              Organic content creation, high-converting ad creatives, and
              strategic media buying — focused on growth, storytelling, and
              performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                style={{
                  backgroundColor: "var(--glorvia-red)",
                  fontFamily: "'Glacial Indifference', sans-serif",
                }}
                className="inline-flex items-center gap-2 text-white px-8 py-4 hover:opacity-90 transition-opacity tracking-widest text-sm"
              >
                START YOUR GROWTH <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                style={{
                  fontFamily: "'Glacial Indifference', sans-serif",
                  borderColor: "rgba(228,196,189,0.25)",
                  color: "var(--glorvia-blush)",
                }}
                className="inline-flex items-center gap-2 px-8 py-4 border hover:border-primary transition-colors tracking-widest text-sm"
              >
                OUR SERVICES
              </Link>
            </div>
          </div>

          {/* Right side - Two Founders side by side */}
          <div className="relative hidden lg:flex gap-6 justify-end">
            {/* Founder 1 (Left) - Samia */}
            <div
              className="relative group z-20 overflow-hidden rounded-sm w-64"
              style={{ boxShadow: "0 20px 40px -20px rgba(0,0,0,0.5)" }}
            >
              <ImageWithFallback
                src={founder1}
                alt="Founder Samia EL ABOUB"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{
                  height: 500,
                  width: "100%",
                  objectPosition: "center 30%",
                }}
              />
              {/* Hover Info Panel */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                    }}
                    className="text-white/60 text-[10px] tracking-widest mb-1"
                  >
                    CO-FOUNDER & CREATIVE DIRECTOR
                  </p>
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                    }}
                    className="text-white text-2xl mb-2"
                  >
                    Samia EL ABOUB
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {[
                      "Content Marketing Expert",
                      "Sales Strategist",
                      "UGC Creator",
                      "Videographer",
                    ].map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] tracking-wider text-white/60 border border-white/20 px-2 py-0.5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p
                    style={{ fontFamily: "'Times New Roman', serif" }}
                    className="text-white/50 text-xs leading-relaxed max-w-md"
                  >
                    Creative Director with expertise in content marketing,
                    sales strategy, and video production. Passionate about
                    transforming brands through authentic storytelling.
                  </p>
                </div>
              </div>
            </div>

            {/* Founder 2 (Right) - Hasnae */}
            <div
              className="relative group z-10 overflow-hidden rounded-sm w-64"
              style={{ boxShadow: "0 20px 40px -20px rgba(0,0,0,0.5)" }}
            >
              <ImageWithFallback
                src={founder2}
                alt="Founder Hasnae GENNOUR"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{
                  height: 500,
                  width: "100%",
                  objectPosition: "center 30%",
                }}
              />
              {/* Hover Info Panel */}
              <div className="absolute inset-0 z-30 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                    }}
                    className="text-white/60 text-[10px] tracking-widest mb-1"
                  >
                    CO-FOUNDER & STRATEGIST
                  </p>
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                    }}
                    className="text-white text-2xl mb-2"
                  >
                    Hasnae GENNOUR
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {[
                      "Content Marketing",
                      "Business Management",
                      "UGC Creator",
                      "Content Coach",
                    ].map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] tracking-wider text-white/60 border border-white/20 px-2 py-0.5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p
                    style={{ fontFamily: "'Times New Roman', serif" }}
                    className="text-white/50 text-xs leading-relaxed"
                  >
                    Business strategist and content coach helping brands build
                    sustainable growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-white/20" />
          <p
            style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
            className="text-white/30 text-[8px] tracking-widest"
          >
            SCROLL
          </p>
        </div>
      </section>

      {/* ─── RESULTS SECTION - Appears when scrolling ─── */}
      <div ref={resultsRef}>
        {showResults && (
          <>
            {/* STATS BAR */}
            <section
              style={{ backgroundColor: "var(--glorvia-red)" }}
              className="py-10 animate-fadeInUp"
            >
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={i}
                      className="flex flex-col items-center text-center"
                    >
                      <Icon size={18} className="text-white/50 mb-2" />
                      <p
                        style={{
                          fontFamily: "'Glacial Indifference', sans-serif",
                        }}
                        className="text-2xl md:text-3xl text-white"
                      >
                        {stat.value}
                      </p>
                      <p
                        style={{ fontFamily: "'Times New Roman', serif" }}
                        className="text-white/65 text-xs mt-1 leading-tight"
                      >
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Hero Video Section - Fixed size 600px height */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      color: "var(--glorvia-red)",
                      letterSpacing: "0.2em",
                    }}
                    className="text-xs mb-3"
                  >
                    BRAND STORY
                  </p>
                  <h2
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      lineHeight: 1.15,
                    }}
                    className="text-4xl md:text-5xl text-foreground"
                  >
                    WATCH OUR BRAND IN ACTION
                  </h2>
                </div>
                <div
                  className="max-w-5xl mx-auto relative overflow-hidden rounded-sm"
                  style={{ boxShadow: "0 20px 40px -20px rgba(0,0,0,0.3)" }}
                >
                  <video
                    ref={videoRef}
                    src={heroVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full object-cover"
                    style={{
                      width: "100%",
                      height: "600px",
                      objectFit: "cover",
                    }}
                  />
                  <button
                    onClick={toggleMute}
                    className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center text-white/80 hover:text-white transition-colors"
                    style={{
                      backgroundColor: "rgba(0,0,0,0.6)",
                      borderRadius: 2,
                    }}
                  >
                    {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>
                  <div className="absolute top-4 left-4">
                    <span
                      style={{
                        fontFamily: "'Glacial Indifference', sans-serif",
                        backgroundColor: "var(--glorvia-red)",
                      }}
                      className="text-white text-[10px] tracking-widest px-3 py-1.5"
                    >
                      GLORVIAMEDIA SHOWREEL
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* ABOUT */}
            <section className="py-24" style={{ backgroundColor: "#f7eeeb" }}>
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative">
                  <div
                    className="absolute -top-6 -left-6 w-24 h-24 opacity-10 rounded-full"
                    style={{ backgroundColor: "var(--glorvia-red)" }}
                  />
                  <ImageWithFallback
                    src={logo3}
                    alt="Glorvia Media"
                    className="w-full max-w-sm mx-auto"
                  />
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      color: "var(--glorvia-red)",
                      letterSpacing: "0.2em",
                    }}
                    className="text-xs mb-4"
                  >
                    ABOUT GLORVIAMEDIA
                  </p>
                  <h2
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      lineHeight: 1.15,
                    }}
                    className="text-4xl md:text-5xl text-foreground mb-6"
                  >
                    ORGANIC CONTENT THAT BUILDS AUTHORITY & TRUST
                  </h2>
                  <p
                    style={{ fontFamily: "'Times New Roman', serif" }}
                    className="text-muted-foreground text-lg leading-relaxed mb-5"
                  >
                    GlorviaMedia is a creative marketing agency specialized in
                    organic content creation, high-converting ad creatives, and
                    strategic media buying.
                  </p>
                  <p
                    style={{ fontFamily: "'Times New Roman', serif" }}
                    className="text-muted-foreground leading-relaxed mb-8"
                  >
                    We help brands grow their visibility, attract their ideal
                    audience, and convert attention into measurable results
                    through storytelling, performance marketing, and impactful
                    design.
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      {
                        title: "Our Mission",
                        desc: "Help brands grow through content and ads.",
                      },
                      {
                        title: "Our Vision",
                        desc: "Become a leading growth agency.",
                      },
                      {
                        title: "Our Values",
                        desc: "Creativity, Real Results, Trust, Innovation.",
                      },
                    ].map((item, i) => (
                      <div key={i} className="border-t-2 border-primary pt-4">
                        <p
                          style={{
                            fontFamily: "'Glacial Indifference', sans-serif",
                            color: "var(--glorvia-red)",
                          }}
                          className="text-[10px] tracking-wider mb-1"
                        >
                          {item.title.toUpperCase()}
                        </p>
                        <p
                          style={{ fontFamily: "'Times New Roman', serif" }}
                          className="text-xs text-muted-foreground"
                        >
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ORGANIC CONTENT SERVICES */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                  <div>
                    <p
                      style={{
                        fontFamily: "'Glacial Indifference', sans-serif",
                        color: "var(--glorvia-red)",
                        letterSpacing: "0.2em",
                      }}
                      className="text-xs mb-3"
                    >
                      ORGANIC CONTENT
                    </p>
                    <h2
                      style={{
                        fontFamily: "'Glacial Indifference', sans-serif",
                        lineHeight: 1.15,
                      }}
                      className="text-4xl text-foreground mb-6"
                    >
                      CONTENT THAT CAPTURES ATTENTION & BUILDS TRUST
                    </h2>
                    <p
                      style={{ fontFamily: "'Times New Roman', serif" }}
                      className="text-muted-foreground leading-relaxed mb-8"
                    >
                      We craft content strategies that turn viewers into
                      followers, followers into clients — built on authenticity,
                      storytelling, and consistency.
                    </p>
                    <div className="flex flex-col gap-3">
                      {organicServices.map((svc, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle
                            size={14}
                            style={{ color: "var(--glorvia-red)" }}
                            className="shrink-0"
                          />
                          <p
                            style={{
                              fontFamily: "'Glacial Indifference', sans-serif",
                            }}
                            className="text-sm text-foreground tracking-wide"
                          >
                            {svc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Brand personality grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {values.map((val, i) => (
                      <div
                        key={i}
                        className={`p-6 ${i === 4 ? "col-span-2" : ""}`}
                        style={{
                          backgroundColor:
                            i % 2 === 0 ? "#0d0d0d" : "var(--glorvia-red)",
                        }}
                      >
                        <p
                          style={{
                            fontFamily: "'Glacial Indifference', sans-serif",
                            color: "var(--glorvia-blush)",
                          }}
                          className="text-xs tracking-widest mb-2"
                        >
                          {val.label}
                        </p>
                        <p
                          style={{ fontFamily: "'Times New Roman', serif" }}
                          className="text-white/65 text-sm leading-relaxed"
                        >
                          {val.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ORGANIC CASE STUDIES - Fixed image size 600px height */}
            <section className="py-24" style={{ backgroundColor: "#f7eeeb" }}>
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-14">
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      color: "var(--glorvia-red)",
                      letterSpacing: "0.2em",
                    }}
                    className="text-xs mb-3"
                  >
                    REAL RESULTS
                  </p>
                  <h2
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      lineHeight: 1.1,
                    }}
                    className="text-4xl md:text-5xl text-foreground"
                  >
                    ORGANIC CONTENT
                    <br />
                    CASE STUDIES
                  </h2>
                </div>

                <div className="flex flex-col gap-20">
                  {organicCaseStudies.map((cs, i) => (
                    <div
                      key={i}
                      className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}
                    >
                      {/* Visual evidence - fixed size 600px height */}
                      <div
                        className={`flex flex-col gap-4 ${i % 2 !== 0 ? "lg:col-start-2" : ""}`}
                      >
                        {cs.profileImg && (
                          <div className="overflow-hidden border border-border rounded-sm">
                            <ImageWithFallback
                              src={cs.profileImg}
                              alt={cs.client}
                              style={{
                                width: "100%",
                                height: "600px",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        )}
                        <div className="overflow-hidden border border-border rounded-sm">
                          <ImageWithFallback
                            src={cs.statImg}
                            alt={`${cs.client} stats`}
                            style={{
                              width: "100%",
                              height: "600px",
                              objectFit: "cover",
                            }}
                          />
                        </div>
                        {cs.statImg2 && (
                          <div className="overflow-hidden border border-border rounded-sm">
                            <ImageWithFallback
                              src={cs.statImg2}
                              alt={`${cs.client} analytics`}
                              style={{
                                width: "100%",
                                height: "600px",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        )}
                        <p
                          style={{
                            fontFamily: "'Glacial Indifference', sans-serif",
                          }}
                          className="text-[10px] tracking-widest text-muted-foreground text-center"
                        >
                          {cs.statLabel}
                        </p>
                      </div>

                      {/* Content */}
                      <div
                        className={
                          i % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""
                        }
                      >
                        <div
                          className="inline-block mb-4 px-3 py-1"
                          style={{ backgroundColor: cs.accentColor }}
                        >
                          <p
                            style={{
                              fontFamily: "'Glacial Indifference', sans-serif",
                            }}
                            className="text-white text-[10px] tracking-widest"
                          >
                            CASE STUDY
                          </p>
                        </div>
                        <h3
                          style={{
                            fontFamily: "'Glacial Indifference', sans-serif",
                            lineHeight: 1.2,
                          }}
                          className="text-3xl text-foreground mb-2"
                        >
                          {cs.client}
                        </h3>

                        <div className="flex flex-col gap-5 mt-6">
                          {[
                            { label: "GOAL", text: cs.goal },
                            { label: "STRATEGY", text: cs.strategy },
                          ].map((item, j) => (
                            <div
                              key={j}
                              className="border-l-2 pl-4"
                              style={{ borderColor: cs.accentColor }}
                            >
                              <p
                                style={{
                                  fontFamily:
                                    "'Glacial Indifference', sans-serif",
                                  color: cs.accentColor,
                                }}
                                className="text-[10px] tracking-widest mb-1"
                              >
                                {item.label}
                              </p>
                              <p
                                style={{
                                  fontFamily: "'Times New Roman', serif",
                                }}
                                className="text-foreground/80 leading-relaxed"
                              >
                                {item.text}
                              </p>
                            </div>
                          ))}

                          <div>
                            <p
                              style={{
                                fontFamily:
                                  "'Glacial Indifference', sans-serif",
                              }}
                              className="text-[10px] tracking-widest text-muted-foreground mb-4"
                            >
                              RESULTS
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                              {cs.results.map((r, j) => (
                                <div
                                  key={j}
                                  className="p-4 bg-white rounded-sm"
                                >
                                  <p
                                    style={{
                                      fontFamily:
                                        "'Glacial Indifference', sans-serif",
                                      color: cs.accentColor,
                                    }}
                                    className="text-2xl"
                                  >
                                    {r.value}
                                  </p>
                                  <p
                                    style={{
                                      fontFamily: "'Times New Roman', serif",
                                    }}
                                    className="text-xs text-muted-foreground mt-1"
                                  >
                                    {r.label}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CLIENT PROFILES SHOWCASE - Fixed size 600px height */}
            <section className="py-20" style={{ backgroundColor: "#0d0d0d" }}>
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      color: "var(--glorvia-blush)",
                      letterSpacing: "0.2em",
                    }}
                    className="text-xs mb-3"
                  >
                    OUR PROJECTS
                  </p>
                  <h2
                    style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                    className="text-4xl text-white"
                  >
                    TRANSFORMED PROFILES.
                    <br />
                    STRONGER BRANDS.
                  </h2>
                  <p
                    style={{ fontFamily: "'Times New Roman', serif" }}
                    className="text-white/50 mt-4 max-w-xl mx-auto"
                  >
                    A few examples of Instagram profiles we helped transform to
                    create a more professional, cohesive, and impactful online
                    presence.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  {[
                    {
                      img: client1,
                      name: "AichaGym48",
                      handle: "@aichagym48",
                      desc: "Salle de Sport — 100% Femmes, Oujda",
                      followers: "4,968",
                      posts: "132",
                    },
                    {
                      img: client2,
                      name: "Naturiam.ma",
                      handle: "@naturiam.ma",
                      desc: "Premium Natural Curly Hair Routines",
                      followers: "13.6K",
                      posts: "314",
                    },
                  ].map((client, i) => (
                    <div
                      key={i}
                      className="overflow-hidden border"
                      style={{ borderColor: "rgba(228,196,189,0.15)" }}
                    >
                      <ImageWithFallback
                        src={client.img}
                        alt={client.name}
                        style={{
                          width: "100%",
                          height: "600px",
                          objectFit: "cover",
                        }}
                      />
                      <div
                        className="p-4"
                        style={{ backgroundColor: "#1a1a1a" }}
                      >
                        <p
                          style={{
                            fontFamily: "'Glacial Indifference', sans-serif",
                          }}
                          className="text-white"
                        >
                          {client.name}
                        </p>
                        <p
                          style={{ fontFamily: "'Times New Roman', serif" }}
                          className="text-white/50 text-xs"
                        >
                          {client.handle} · {client.desc}
                        </p>
                        <div className="flex gap-6 mt-3">
                          <div>
                            <p
                              style={{
                                fontFamily:
                                  "'Glacial Indifference', sans-serif",
                                color: "var(--glorvia-red)",
                              }}
                              className="text-lg"
                            >
                              {client.followers}
                            </p>
                            <p
                              style={{
                                fontFamily:
                                  "'Glacial Indifference', sans-serif",
                              }}
                              className="text-[9px] tracking-widest text-white/30"
                            >
                              FOLLOWERS
                            </p>
                          </div>
                          <div>
                            <p
                              style={{
                                fontFamily:
                                  "'Glacial Indifference', sans-serif",
                              }}
                              className="text-lg text-white"
                            >
                              {client.posts}
                            </p>
                            <p
                              style={{
                                fontFamily:
                                  "'Glacial Indifference', sans-serif",
                              }}
                              className="text-[9px] tracking-widest text-white/30"
                            >
                              POSTS
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* MEDIA BUYING SERVICES */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                  <div>
                    <p
                      style={{
                        fontFamily: "'Glacial Indifference', sans-serif",
                        color: "var(--glorvia-red)",
                        letterSpacing: "0.2em",
                      }}
                      className="text-xs mb-3"
                    >
                      ADS PERFORMANCE
                    </p>
                    <h2
                      style={{
                        fontFamily: "'Glacial Indifference', sans-serif",
                        lineHeight: 1.15,
                      }}
                      className="text-4xl text-foreground mb-6"
                    >
                      MEDIA BUYING
                      <br />
                      SERVICE
                    </h2>
                    <p
                      style={{ fontFamily: "'Times New Roman', serif" }}
                      className="text-muted-foreground leading-relaxed mb-8"
                    >
                      We create data-driven campaigns designed to attract
                      qualified leads, increase conversions, and scale your
                      brand profitably.
                    </p>
                    <div className="flex flex-col gap-3 mb-8">
                      {mediaServices.map((svc, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle
                            size={14}
                            style={{ color: "var(--glorvia-red)" }}
                            className="shrink-0"
                          />
                          <p
                            style={{
                              fontFamily: "'Glacial Indifference', sans-serif",
                            }}
                            className="text-sm text-foreground tracking-wide"
                          >
                            {svc}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div
                      className="p-5 border border-border"
                      style={{ backgroundColor: "#f7eeeb" }}
                    >
                      <p
                        style={{
                          fontFamily: "'Glacial Indifference', sans-serif",
                        }}
                        className="text-xs tracking-widest text-muted-foreground mb-2"
                      >
                        OUR COMMITMENT
                      </p>
                      <p
                        style={{
                          fontFamily: "'Glacial Indifference', sans-serif",
                          color: "var(--glorvia-red)",
                        }}
                        className="text-lg"
                      >
                        WE DON'T JUST RUN ADS,
                        <br />
                        WE BUILD RESULTS.
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      {
                        icon: Target,
                        title: "LEAD CAMPAIGNS",
                        desc: "High-converting campaigns focused on generating quality leads and real inquiries.",
                      },
                      {
                        icon: BarChart2,
                        title: "FUNNEL STRATEGY",
                        desc: "Smart customer journeys that turn clicks into clients.",
                      },
                      {
                        icon: Zap,
                        title: "AD CREATIVES",
                        desc: "High-converting visuals and videos designed to capture attention fast.",
                      },
                      {
                        icon: TrendingUp,
                        title: "TESTING & OPTIMIZATION",
                        desc: "Continuous A/B testing and performance improvements for better ROI.",
                      },
                    ].map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={i}
                          className="bg-white border border-border p-5"
                          style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}
                        >
                          <div
                            className="w-9 h-9 flex items-center justify-center mb-3"
                            style={{ backgroundColor: "var(--glorvia-blush)" }}
                          >
                            <Icon
                              size={16}
                              style={{ color: "var(--glorvia-red)" }}
                            />
                          </div>
                          <p
                            style={{
                              fontFamily: "'Glacial Indifference', sans-serif",
                            }}
                            className="text-xs tracking-widest text-foreground mb-2"
                          >
                            {item.title}
                          </p>
                          <p
                            style={{ fontFamily: "'Times New Roman', serif" }}
                            className="text-xs text-muted-foreground leading-relaxed"
                          >
                            {item.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* MEDIA BUYING CASE STUDIES - Fixed size 600px height */}
            <section className="py-24" style={{ backgroundColor: "#f7eeeb" }}>
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-14">
                  <p
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      color: "var(--glorvia-red)",
                      letterSpacing: "0.2em",
                    }}
                    className="text-xs mb-3"
                  >
                    ADS PERFORMANCE
                  </p>
                  <h2
                    style={{
                      fontFamily: "'Glacial Indifference', sans-serif",
                      lineHeight: 1.1,
                    }}
                    className="text-4xl md:text-5xl text-foreground"
                  >
                    MEDIA BUYING
                    <br />
                    CASE STUDIES
                  </h2>
                </div>

                <div className="flex flex-col gap-16">
                  {mediaCaseStudies.map((cs, i) => (
                    <div
                      key={i}
                      className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}
                    >
                      {/* Visual - fixed size 600px height */}
                      <div className={i % 2 !== 0 ? "lg:col-start-2" : ""}>
                        {cs.statImg ? (
                          <div className="overflow-hidden border border-border rounded-sm">
                            <ImageWithFallback
                              src={cs.statImg}
                              alt={`${cs.client} ad stats`}
                              style={{
                                width: "100%",
                                height: "600px",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        ) : (
                          <div
                            className="p-8 flex flex-col gap-4"
                            style={{
                              backgroundColor: "#0d0d0d",
                              minHeight: "400px",
                            }}
                          >
                            <p
                              style={{
                                fontFamily:
                                  "'Glacial Indifference', sans-serif",
                                color: "var(--glorvia-blush)",
                              }}
                              className="text-xs tracking-widest"
                            >
                              CAMPAIGN RESULTS
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                              {cs.results.map((r, j) => (
                                <div
                                  key={j}
                                  className="p-4"
                                  style={{ backgroundColor: "#1a1a1a" }}
                                >
                                  <p
                                    style={{
                                      fontFamily:
                                        "'Glacial Indifference', sans-serif",
                                      color: "var(--glorvia-red)",
                                    }}
                                    className="text-2xl"
                                  >
                                    {r.value}
                                  </p>
                                  <p
                                    style={{
                                      fontFamily: "'Times New Roman', serif",
                                    }}
                                    className="text-white/50 text-xs mt-1"
                                  >
                                    {r.label}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        {cs.creativeImg && (
                          <div className="mt-4 overflow-hidden border border-border rounded-sm">
                            <ImageWithFallback
                              src={cs.creativeImg}
                              alt="Creative example"
                              style={{
                                width: "100%",
                                height: "600px",
                                objectFit: "cover",
                              }}
                            />
                            <div
                              className="px-4 py-2"
                              style={{ backgroundColor: "#e8e0dd" }}
                            >
                              <p
                                style={{
                                  fontFamily:
                                    "'Glacial Indifference', sans-serif",
                                }}
                                className="text-[10px] tracking-widest text-muted-foreground"
                              >
                                CREATIVE EXAMPLE — TELEGRAM TRAFFIC CAMPAIGN
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div
                        className={
                          i % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""
                        }
                      >
                        <div
                          className="inline-block mb-4 px-3 py-1"
                          style={{ backgroundColor: cs.accentColor }}
                        >
                          <p
                            style={{
                              fontFamily: "'Glacial Indifference', sans-serif",
                            }}
                            className="text-white text-[10px] tracking-widest"
                          >
                            CASE STUDY
                          </p>
                        </div>
                        <h3
                          style={{
                            fontFamily: "'Glacial Indifference', sans-serif",
                            lineHeight: 1.2,
                          }}
                          className="text-3xl text-foreground mb-6"
                        >
                          {cs.client}
                        </h3>

                        <div className="flex flex-col gap-5">
                          {[
                            { label: "GOAL", text: cs.goal },
                            { label: "STRATEGY", text: cs.strategy },
                          ].map((item, j) => (
                            <div
                              key={j}
                              className="border-l-2 pl-4"
                              style={{ borderColor: cs.accentColor }}
                            >
                              <p
                                style={{
                                  fontFamily:
                                    "'Glacial Indifference', sans-serif",
                                  color: cs.accentColor,
                                }}
                                className="text-[10px] tracking-widest mb-1"
                              >
                                {item.label}
                              </p>
                              <p
                                style={{
                                  fontFamily: "'Times New Roman', serif",
                                }}
                                className="text-foreground/80 leading-relaxed"
                              >
                                {item.text}
                              </p>
                            </div>
                          ))}

                          {cs.statImg && (
                            <div>
                              <p
                                style={{
                                  fontFamily:
                                    "'Glacial Indifference', sans-serif",
                                }}
                                className="text-[10px] tracking-widest text-muted-foreground mb-4"
                              >
                                RESULTS
                              </p>
                              <div className="grid grid-cols-2 gap-3">
                                {cs.results.map((r, j) => (
                                  <div
                                    key={j}
                                    className="p-4 bg-white rounded-sm"
                                  >
                                    <p
                                      style={{
                                        fontFamily:
                                          "'Glacial Indifference', sans-serif",
                                        color: cs.accentColor,
                                      }}
                                      className="text-2xl"
                                    >
                                      {r.value}
                                    </p>
                                    <p
                                      style={{
                                        fontFamily: "'Times New Roman', serif",
                                      }}
                                      className="text-xs text-muted-foreground mt-1"
                                    >
                                      {r.label}
                                    </p>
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
            <section
              style={{ backgroundColor: "var(--glorvia-red)" }}
              className="py-20"
            >
              <div className="max-w-4xl mx-auto px-6 text-center">
                <p
                  style={{
                    fontFamily: "'Glacial Indifference', sans-serif",
                    color: "rgba(255,255,255,0.55)",
                    letterSpacing: "0.2em",
                  }}
                  className="text-xs mb-4"
                >
                  READY TO GROW?
                </p>
                <h2
                  style={{
                    fontFamily: "'Glacial Indifference', sans-serif",
                    lineHeight: 1.15,
                  }}
                  className="text-4xl md:text-5xl text-white mb-6"
                >
                  LET'S TURN YOUR CONTENT INTO CLIENTS
                </h2>
                <p
                  style={{ fontFamily: "'Times New Roman', serif" }}
                  className="text-white/70 text-lg mb-4"
                >
                  Contact GlorviaMedia today.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center mb-10 text-white/80">
                  <span style={{ fontFamily: "'Times New Roman', serif" }}>
                    📞 WhatsApp: +212 718-574655
                  </span>
                  <span className="hidden sm:block text-white/30">·</span>
                  <span style={{ fontFamily: "'Times New Roman', serif" }}>
                    ✉️ Contactglorvia@gmail.com
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    style={{
                      backgroundColor: "white",
                      color: "var(--glorvia-red)",
                      fontFamily: "'Glacial Indifference', sans-serif",
                    }}
                    className="inline-flex items-center gap-2 px-8 py-4 hover:opacity-90 transition-opacity tracking-widest text-sm"
                  >
                    CONTACT US <ArrowRight size={16} />
                  </Link>
                  <a
                    href="https://instagram.com/glorviamedia"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      borderColor: "rgba(255,255,255,0.35)",
                      fontFamily: "'Glacial Indifference', sans-serif",
                    }}
                    className="inline-flex items-center gap-2 text-white px-8 py-4 border hover:bg-white/10 transition-colors tracking-widest text-sm"
                  >
                    @GLORVIAMEDIA
                  </a>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }
      `}</style>
    </div>
  );
}