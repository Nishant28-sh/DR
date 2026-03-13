import { useLanguage } from "@/contexts/LanguageContext";
import dronePilot from "@/assets/drone-pilot.jpg";
import droneAction from "@/assets/drone-action1.jpg";

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-main">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex gap-4">
            <div className="rounded-2xl overflow-hidden flex-1 shadow-card">
              <img src={dronePilot} alt="Drone pilot" className="w-full h-72 object-cover" loading="lazy" />
            </div>
            <div className="rounded-2xl overflow-hidden flex-1 shadow-card mt-8">
              <img src={droneAction} alt="Drone in action" className="w-full h-72 object-cover" loading="lazy" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-4xl font-bold mb-6 text-primary">{t("about.title")}</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">{t("about.story")}</p>
            <h3 className="text-lg font-bold mb-4 text-foreground">{t("about.whyUs")}</h3>
            <ul className="space-y-3">
              {["about.experience", "about.technology", "about.coverage"].map((key) => (
                <li key={key} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">✓</span>
                  <span className="text-base font-medium text-foreground">{t(key)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
