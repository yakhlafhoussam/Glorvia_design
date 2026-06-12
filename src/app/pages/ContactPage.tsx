import { useState } from "react";
import { Phone, Mail, Instagram, Send, MapPin, Clock, CheckCircle } from "lucide-react";

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const services = ["Content Strategy", "UGC Videos", "Shooting", "Hooks & Scripts", "Content Planning", "Ad Campaigns", "Lead Generation", "Full Package"];

  return (
    <div>
      {/* Hero */}
      <section className="py-28" style={{ backgroundColor: "#0d0d0d" }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)", letterSpacing: "0.2em" }} className="text-xs mb-4">
            LET'S WORK TOGETHER
          </p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif", lineHeight: 1.1 }} className="text-5xl md:text-7xl text-white mb-6">
            CONTACT<span style={{ color: "var(--glorvia-red)" }}> US</span>
          </h1>
          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/60 text-xl max-w-xl mx-auto">
            Ready to grow? Let's talk about your brand.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <div className="lg:col-span-2">
            <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.2em" }} className="text-xs mb-4">REACH OUT</p>
            <h2 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-3xl text-foreground mb-6">
              LET'S BUILD YOUR GROWTH TOGETHER
            </h2>
            <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground leading-relaxed mb-10">
              Whether you're looking for content creation, ad campaigns, or a full growth strategy — we're here to help. Reach out and let's discuss what Glorvia Media can do for your brand.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { icon: Phone, label: "Phone / WhatsApp", value: "+212 718-574655" },
                { icon: Mail, label: "Email", value: "Contactglorvia@gmail.com" },
                { icon: Instagram, label: "Instagram", value: "@glorviamedia" },
                { icon: MapPin, label: "Location", value: "Oujda, Morocco" },
                { icon: Clock, label: "Response Time", value: "Within 24 hours" },
              ].map((contact, i) => {
                const Icon = contact.icon;
                return (
                  <div key={i} className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "var(--glorvia-blush)" }}
                    >
                      <Icon size={16} style={{ color: "var(--glorvia-red)" }} />
                    </div>
                    <div>
                      <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs text-muted-foreground tracking-widest">{contact.label.toUpperCase()}</p>
                      <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-foreground">{contact.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 p-6 border border-border">
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-2">AVERAGE RESULTS</p>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)" }} className="text-3xl">+64%</p>
              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground text-sm mt-1">Qualified lead growth per month</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div
                  className="w-16 h-16 flex items-center justify-center mb-6"
                  style={{ backgroundColor: "var(--glorvia-blush)" }}
                >
                  <CheckCircle size={28} style={{ color: "var(--glorvia-red)" }} />
                </div>
                <h3 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-foreground mb-3">
                  MESSAGE SENT!
                </h3>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-muted-foreground max-w-sm">
                  Thank you for reaching out! We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "var(--glorvia-red)" }}
                  className="mt-8 text-white text-sm tracking-widest px-6 py-3 hover:opacity-90 transition-opacity"
                >
                  SEND ANOTHER
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-foreground/70 block mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm bg-white"
                      style={{ fontFamily: "'Times New Roman', serif" }}
                    />
                  </div>
                  <div>
                    <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-foreground/70 block mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="john@brand.com"
                      className="w-full border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm bg-white"
                      style={{ fontFamily: "'Times New Roman', serif" }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-foreground/70 block mb-2">
                    COMPANY / BRAND
                  </label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Your brand name"
                    className="w-full border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm bg-white"
                    style={{ fontFamily: "'Times New Roman', serif" }}
                  />
                </div>

                <div>
                  <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-foreground/70 block mb-2">
                    SERVICE INTERESTED IN
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm bg-white appearance-none"
                    style={{ fontFamily: "'Times New Roman', serif" }}
                  >
                    <option value="">Select a service...</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-foreground/70 block mb-2">
                    YOUR MESSAGE *
                  </label>
                  <textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your brand and goals..."
                    rows={6}
                    className="w-full border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors text-sm bg-white resize-none"
                    style={{ fontFamily: "'Times New Roman', serif" }}
                  />
                </div>

                <button
                  type="submit"
                  style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
                  className="flex items-center justify-center gap-3 text-white text-sm tracking-widest py-4 hover:opacity-90 transition-opacity"
                >
                  SEND MESSAGE <Send size={16} />
                </button>

                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-xs text-muted-foreground text-center">
                  We respond within 24 hours. Your information is kept confidential.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section style={{ backgroundColor: "#f7eeeb" }} className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Phone, title: "CALL US", desc: "+212 718-574655", action: "tel:+212718574655" },
            { icon: Mail, title: "EMAIL US", desc: "Contactglorvia@gmail.com", action: "mailto:Contactglorvia@gmail.com" },
            { icon: Instagram, title: "DM US", desc: "@glorviamedia on Instagram", action: "https://instagram.com/glorviamedia" },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <a
                key={i}
                href={item.action}
                target={item.action.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-4 p-6 bg-white border border-border hover:border-primary transition-colors group"
              >
                <div
                  className="w-12 h-12 flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "var(--glorvia-red)" }}
                >
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-muted-foreground mb-1">{item.title}</p>
                  <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-foreground group-hover:text-primary transition-colors">{item.desc}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
