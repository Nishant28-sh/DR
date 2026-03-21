import { useLanguage } from "@/contexts/LanguageContext";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const PHONE_NUMBER = "+918708639550";

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { key: "nav.home", href: "/#home" },
    { key: "nav.about", href: "/#about" },
    { key: "nav.services", href: "/#services" },
    { key: "nav.howItWorks", href: "/#how-it-works" },
    { key: "nav.gallery", href: "/#gallery" },
    { key: "nav.pricing", href: "/#pricing" },
    { key: "nav.contact", href: "/#contact" },
  ];

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground text-center text-xs md:text-sm py-2 font-medium tracking-wide">
        🌱 {lang === "hi" ? "हरित भविष्य के लिए नवाचार" : "Innovating for a Greener Tomorrow"}
      </div>

      <header className="sticky top-0 z-50 bg-card/98 backdrop-blur-md border-b border-border">
        <div className="container-main flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-bold font-poppins text-primary">
              Agri<span className="text-accent">Wing</span> Spray
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="rounded-full border border-primary/30 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {lang === "en" ? "हिंदी" : "English"}
            </button>

            <Link
              to="/booking"
              className="hidden md:inline-flex items-center rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-foreground shadow-cta hover:opacity-90 transition-opacity"
            >
              {lang === "hi" ? "बुक करें" : "Book Now"}
            </Link>

            {/* Contact Us button */}
            <a
              href="/#contact"
              className="hidden md:flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              {t("nav.contact")}
            </a>

            {/* Phone button */}
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="hidden md:flex items-center gap-1.5 rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-foreground hover:bg-primary/5 transition-colors"
            >
              <Phone className="h-4 w-4 text-primary" />
              +91 87086 39550
            </a>

            {/* Mobile menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile nav dropdown */}
        {menuOpen && (
          <nav className="lg:hidden bg-card border-t border-border px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block text-base font-medium text-foreground/70 hover:text-primary py-2"
              >
                {t(item.key)}
              </a>
            ))}
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-base font-semibold text-primary-foreground"
            >
              <Phone className="h-5 w-5" />
              {t("hero.callNow")}
            </a>
            <Link
              to="/booking"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-base font-semibold text-accent-foreground hover:bg-accent/20"
            >
              {lang === "hi" ? "बुक करें" : "Book Now"}
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
