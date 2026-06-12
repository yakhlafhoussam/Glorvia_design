import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import logoMark from "../../imports/7.png";

interface AuthPageProps {
  mode: "login" | "register";
}

export function AuthPage({ mode }: AuthPageProps) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"client" | "team" | "admin">("client");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "client") navigate("/client/dashboard");
    else if (role === "team") navigate("/team/dashboard");
    else navigate("/admin/dashboard");
  };

  const roleOptions = [
    { value: "client", label: "Client" },
    { value: "team", label: "Team Member" },
    { value: "admin", label: "Administrator" },
  ] as const;

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "#0d0d0d" }}>
      {/* Left side — brand */}
      <div className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12 relative overflow-hidden" style={{ backgroundColor: "var(--glorvia-red)" }}>
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 30% 70%, #8a0b0b 0%, transparent 60%)" }}
        />
        <div className="relative z-10 text-center max-w-sm">
          <img src={logoMark} alt="Glorvia Media" className="h-20 w-auto mx-auto mb-8 brightness-0 invert" style={{ filter: "brightness(0) invert(1) opacity(0.6)" }} />
          <h2 style={{ fontFamily: "'Glacial Indifference', sans-serif", lineHeight: 1.15, color: "rgba(255,255,255,0.9)" }} className="text-4xl mb-4">
            GLORVIA MEDIA
          </h2>
          <p style={{ fontFamily: "'Times New Roman', serif", fontStyle: "italic" }} className="text-white/60 text-lg leading-relaxed">
            "We don't just run ads, we build results."
          </p>
          <div className="mt-12 grid grid-cols-3 gap-4">
            {[
              { v: "+64%", l: "Lead Growth" },
              { v: "82+", l: "Profiles" },
              { v: "17.5K", l: "Followers" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-2xl text-white">{s.v}</p>
                <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/50 text-xs">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side — form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <img src={logoMark} alt="Glorvia Media" className="h-8 w-auto brightness-0 invert" />
            <span style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)", letterSpacing: "0.05em" }} className="text-sm">
              GLORVIA MEDIA
            </span>
          </div>

          <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)", letterSpacing: "0.2em" }} className="text-xs mb-3">
            {mode === "login" ? "WELCOME BACK" : "CREATE ACCOUNT"}
          </p>
          <h1 style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-3xl text-white mb-8">
            {mode === "login" ? "SIGN IN" : "GET STARTED"}
          </h1>

          {/* Role selector */}
          <div className="flex gap-px mb-8">
            {roleOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setRole(opt.value)}
                style={{
                  fontFamily: "'Glacial Indifference', sans-serif",
                  backgroundColor: role === opt.value ? "var(--glorvia-red)" : "#1a1a1a",
                }}
                className="flex-1 py-2 text-xs text-white tracking-widest transition-colors"
              >
                {opt.label.toUpperCase()}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === "register" && (
              <div>
                <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-white/50 block mb-2">
                  FULL NAME
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 text-sm text-white focus:outline-none"
                  style={{ backgroundColor: "#1a1a1a", fontFamily: "'Times New Roman', serif", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>
            )}

            <div>
              <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-white/50 block mb-2">
                EMAIL ADDRESS
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full px-4 py-3 text-sm text-white focus:outline-none"
                style={{ backgroundColor: "#1a1a1a", fontFamily: "'Times New Roman', serif", border: "1px solid rgba(255,255,255,0.1)" }}
              />
            </div>

            <div>
              <label style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs tracking-widest text-white/50 block mb-2">
                PASSWORD
              </label>
              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-12 text-sm text-white focus:outline-none"
                  style={{ backgroundColor: "#1a1a1a", fontFamily: "'Times New Roman', serif", border: "1px solid rgba(255,255,255,0.1)" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {mode === "login" && (
              <div className="flex justify-end">
                <button type="button" style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)" }} className="text-xs tracking-wider hover:text-white transition-colors">
                  FORGOT PASSWORD?
                </button>
              </div>
            )}

            <button
              type="submit"
              style={{ backgroundColor: "var(--glorvia-red)", fontFamily: "'Glacial Indifference', sans-serif" }}
              className="flex items-center justify-center gap-3 text-white text-sm tracking-widest py-4 hover:opacity-90 transition-opacity mt-2"
            >
              {mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"} <ArrowRight size={16} />
            </button>
          </form>

          <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/40 text-sm text-center mt-8">
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <Link
              to={mode === "login" ? "/register" : "/login"}
              style={{ color: "var(--glorvia-blush)" }}
              className="hover:text-white transition-colors"
            >
              {mode === "login" ? "Sign up" : "Sign in"}
            </Link>
          </p>

          <div className="mt-8 pt-8 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <Link to="/" style={{ fontFamily: "'Glacial Indifference', sans-serif" }} className="text-xs text-white/20 hover:text-white/50 transition-colors tracking-widest">
              ← BACK TO WEBSITE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
