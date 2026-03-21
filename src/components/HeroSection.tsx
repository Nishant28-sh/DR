import { useLanguage } from "@/contexts/LanguageContext";
import heroDrone from "@/assets/hero-drone.jpg";
import { MessageCircle, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";

const PHONE_NUMBER = "+918708639550";

export default function HeroSection() {
  const { t } = useLanguage();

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
            <Link
              to="/booking"
              className="group inline-flex min-w-[230px] items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-lg font-bold text-accent-foreground shadow-cta transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/10">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span>{t("hero.cta")}</span>
            </Link>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="group inline-flex min-w-[230px] items-center justify-center gap-3 rounded-full border-2 border-primary-foreground/50 bg-primary-foreground/5 px-8 py-4 text-lg font-semibold text-primary-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-foreground/15"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary-foreground/10">
                <PhoneCall className="h-4 w-4" />
              </span>
              <span>{t("hero.callNow")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
