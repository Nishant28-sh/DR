import { useLanguage } from "@/contexts/LanguageContext";
import { Bug, Sprout, Wheat, ScanEye } from "lucide-react";

const services = [
  { titleKey: "services.pesticide.title", descKey: "services.pesticide.desc", icon: Bug },
  { titleKey: "services.fertilizer.title", descKey: "services.fertilizer.desc", icon: Sprout },
  { titleKey: "services.herbicide.title", descKey: "services.herbicide.desc", icon: Wheat },
  { titleKey: "services.monitoring.title", descKey: "services.monitoring.desc", icon: ScanEye },
];

export default function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section-padding bg-card">
      <div className="container-main">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-3 text-foreground">{t("services.title")}</h2>
        <p className="text-center text-muted-foreground mb-12 text-sm md:text-base">{t("services.crops")}</p>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map(({ titleKey, descKey, icon: Icon }) => (
            <div key={titleKey} className="rounded-2xl bg-background p-6 md:p-8 shadow-card hover:shadow-lg transition-shadow border border-border/50">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-card-foreground">{t(titleKey)}</h3>
              </div>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-4">{t(descKey)}</p>
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                {t("services.price")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
