import { Outlet, Link, useLocation } from "react-router";
import { useState } from "react";
import logoMark from "../../imports/7.png";
import { Menu, X, Phone, Mail, Instagram } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

export function PublicLayout() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img src={logoMark} alt="Glorvia Media" className="h-9 w-auto" />
            <span style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-red)", letterSpacing: "0.05em" }} className="text-lg hidden sm:block">
              GLORVIA MEDIA
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                className={`text-sm tracking-wider transition-colors hover:text-primary ${
                  location.pathname === link.path ? "text-primary border-b-2 border-primary pb-0.5" : "text-foreground/70"
                }`}
              >
                {link.label.toUpperCase()}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
              className="text-sm tracking-wider text-foreground/70 hover:text-primary transition-colors"
            >
              LOG IN
            </Link>
            <Link
              to="/contact"
              style={{ fontFamily: "'Glacial Indifference', sans-serif", backgroundColor: "var(--glorvia-red)" }}
              className="text-sm tracking-wider text-white px-5 py-2 hover:opacity-90 transition-opacity"
            >
              GET STARTED
            </Link>
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-border px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
                className={`text-sm tracking-wider ${location.pathname === link.path ? "text-primary" : "text-foreground/70"}`}
              >
                {link.label.toUpperCase()}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              style={{ fontFamily: "'Glacial Indifference', sans-serif" }}
              className="text-sm tracking-wider text-foreground/70"
            >
              LOG IN
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1 pt-16">
        <Outlet />
      </main>

      <footer style={{ backgroundColor: "#0d0d0d" }} className="text-white">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <img src={logoMark} alt="Glorvia Media" className="h-10 w-auto brightness-0 invert" />
                <span style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)", letterSpacing: "0.05em" }} className="text-lg">
                  GLORVIA MEDIA
                </span>
              </div>
              <p style={{ fontFamily: "'Times New Roman', serif" }} className="text-white/60 text-sm leading-relaxed max-w-xs">
                A creative marketing agency specialized in organic content creation, high-converting ad creatives, and strategic media buying.
              </p>
              <div className="flex items-center gap-4 mt-5">
                <a href="https://instagram.com/glorviamedia" target="_blank" rel="noreferrer" className="text-white/50 hover:text-primary transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="tel:+212718574655" className="text-white/50 hover:text-primary transition-colors">
                  <Phone size={18} />
                </a>
                <a href="mailto:Contactglorvia@gmail.com" className="text-white/50 hover:text-primary transition-colors">
                  <Mail size={18} />
                </a>
              </div>
            </div>

            <div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)" }} className="text-xs tracking-widest mb-4">NAVIGATION</p>
              <div className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} className="text-white/60 hover:text-white text-sm transition-colors" style={{ fontFamily: "'Times New Roman', serif" }}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p style={{ fontFamily: "'Glacial Indifference', sans-serif", color: "var(--glorvia-blush)" }} className="text-xs tracking-widest mb-4">CONTACT</p>
              <div className="flex flex-col gap-2.5 text-sm text-white/60" style={{ fontFamily: "'Times New Roman', serif" }}>
                <span>+212 718-574655</span>
                <span>Contactglorvia@gmail.com</span>
                <span>@glorviamedia</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs" style={{ fontFamily: "'Glacial Indifference', sans-serif", letterSpacing: "0.05em" }}>
              © 2025 GLORVIA MEDIA. ALL RIGHTS RESERVED.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-white/30 text-xs hover:text-white/60 transition-colors" style={{ fontFamily: "'Glacial Indifference', sans-serif" }}>
                CLIENT PORTAL
              </Link>
              <span className="text-white/20">|</span>
              <Link to="/login" className="text-white/30 text-xs hover:text-white/60 transition-colors" style={{ fontFamily: "'Glacial Indifference', sans-serif" }}>
                TEAM PORTAL
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
