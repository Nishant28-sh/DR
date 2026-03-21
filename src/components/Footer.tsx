import { useLanguage } from "@/contexts/LanguageContext";
import { Instagram, Youtube, Facebook, Mail, MapPin, PhoneCall } from "lucide-react";

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* CTA Banner */}
      <section className="bg-primary section-padding text-center">
        <div className="container-main">
          <h2 className="text-2xl md:text-4xl font-bold text-primary-foreground mb-4">
            {lang === "hi" ? "अपनी खेती की क्षमता अनलॉक करें। अभी शुरू करें!" : "Unlock your farming potential. Begin your journey now!"}
          </h2>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-lg font-bold text-accent-foreground shadow-cta hover:scale-105 transition-transform mt-4"
          >
            {lang === "hi" ? "कॉलबैक प्राप्त करें" : "Get A Callback"}
          </a>
        </div>
      </section>

      <footer className="bg-foreground text-background py-12 px-4 md:px-8">
        <div className="container-main">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-3 font-poppins">
                Agri<span className="text-accent">Wing</span> Spray
              </h3>
              <p className="text-sm opacity-70">{t("footer.tagline")}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider opacity-80">{t("footer.quickLinks")}</h4>
              <ul className="space-y-2 text-sm opacity-70">
                {["nav.home", "nav.about", "nav.services", "nav.pricing", "nav.contact"].map((key) => (
                  <li key={key}>
                    <a href={`#${key.split(".")[1]}`} className="hover:opacity-100 transition-opacity">
                      {t(key)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider opacity-80">{t("footer.contactInfo")}</h4>
              <ul className="space-y-2 text-sm opacity-70">
                <li className="inline-flex items-center gap-2">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  +91 87086 39550
                </li>
                <li className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  info@agriwingspray.com
                </li>
                <li className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Sohna, Haryana
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider opacity-80">{t("footer.followUs")}</h4>
              <div className="flex gap-3">
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-background/20 transition-colors" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-background/20 transition-colors" aria-label="YouTube">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-background/20 transition-colors" aria-label="Facebook">
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
              <p className="mt-4 text-xs opacity-50">DGCA Reg: UAOP-XXXX-XXXX</p>
            </div>
          </div>
          <div className="border-t border-background/15 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-50">
            <p>© 2024 AgriWing Spray. {t("footer.rights")}</p>
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-100">{t("footer.privacy")}</a>
              <a href="#" className="hover:opacity-100">{t("footer.terms")}</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
