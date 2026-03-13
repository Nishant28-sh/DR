import { useLanguage } from "@/contexts/LanguageContext";
import heroDrone from "@/assets/hero-drone.jpg";

const WHATSAPP_NUMBER = "918708639550";

export default function HeroSection() {
  const { t } = useLanguage();
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("नमस्ते! मुझे फ्री कोटेशन चाहिए।")}`;

  return (
    <section id="home" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={heroDrone}
          className="w-full h-full object-cover"
        >
          <source src="/hero-drone-video.mp4" type="video/mp4" />
          <img src={heroDrone} alt="Agricultural drone spraying crops in Haryana field" className="w-full h-full object-cover" />
        </video>
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>
      <div className="relative z-10 container-main section-padding text-primary-foreground text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            {t("hero.title")}
          </h1>
          <p className="text-lg md:text-xl font-medium mb-4 opacity-90">
            {t("hero.subtitle")}
          </p>
          <p className="text-base md:text-lg font-semibold mb-8 opacity-80 tracking-wider">
            Book | Spray | Pay
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-lg font-bold text-accent-foreground shadow-cta hover:scale-105 transition-transform"
            >
              {t("hero.cta")} 🚀
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/50 px-8 py-4 text-lg font-semibold text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              {t("hero.callNow")} 📞
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
