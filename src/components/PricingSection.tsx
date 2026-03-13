import { useLanguage } from "@/contexts/LanguageContext";
import { Check } from "lucide-react";

const WHATSAPP_NUMBER = "918708639550";

const plans = [
  {
    nameKey: "pricing.small",
    acresKey: "pricing.smallAcres",
    price: "₹400",
    features: ["Pesticide/Fertilizer spray", "Certified pilot", "Spray report"],
    popular: false,
  },
  {
    nameKey: "pricing.medium",
    acresKey: "pricing.mediumAcres",
    price: "₹300",
    features: ["All Small features", "Volume discount", "Priority scheduling", "NDVI basic report"],
    popular: true,
  },
  {
    nameKey: "pricing.large",
    acresKey: "pricing.largeAcres",
    price: "₹200",
    features: ["All Medium features", "Free crop monitoring", "Dedicated pilot", "Custom schedule"],
    popular: false,
    extra: "pricing.freeMonitoring",
  },
];

export default function PricingSection() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="section-padding bg-background">
      <div className="container-main">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-10 text-foreground">{t("pricing.title")}</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.nameKey}
              className={`relative rounded-2xl bg-card p-6 md:p-8 shadow-card border-2 transition-transform hover:scale-[1.02] ${
                plan.popular ? "border-primary md:scale-105" : "border-border/50"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                  {t("pricing.popular")}
                </span>
              )}
              <h3 className="text-lg font-bold text-card-foreground mb-1">{t(plan.nameKey)}</h3>
              <p className="text-sm text-muted-foreground mb-4">{t(plan.acresKey)}</p>
              <div className="mb-6">
                <span className="text-3xl md:text-4xl font-extrabold text-primary">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{t("pricing.perAcre")}</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-card-foreground">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    {f}
                  </li>
                ))}
                {plan.extra && (
                  <li className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Check className="h-4 w-4 shrink-0" />
                    {t(plan.extra)}
                  </li>
                )}
              </ul>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi! I'm interested in the ${t(plan.nameKey)} plan.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center rounded-full py-3 font-semibold transition-colors ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "bg-primary/10 text-primary hover:bg-primary/20"
                }`}
              >
                {t("hero.cta")}
              </a>
            </div>
          ))}
        </div>
        <p className="text-center text-muted-foreground mt-8 text-sm">{t("pricing.callQuote")}</p>
      </div>
    </section>
  );
}
