import { useLanguage } from "@/contexts/LanguageContext";
import { MessageCircle, Plane, CreditCard } from "lucide-react";

const steps = [
  { num: "1", icon: MessageCircle, en: "Book via WhatsApp or Call", hi: "WhatsApp या कॉल करके बुक करें" },
  { num: "2", icon: Plane, en: "Drone Pilot Sprays Your Crops", hi: "ड्रोन पायलट आपकी फसल स्प्रे करता है" },
  { num: "3", icon: CreditCard, en: "Pay Once Spraying is Done", hi: "स्प्रे होने पर भुगतान करें" },
];

export default function HowItWorksSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="how-it-works" className="section-padding bg-background">
      <div className="container-main text-center">
        <h2 className="text-2xl md:text-4xl font-bold mb-4 text-foreground">{t("how.title")}</h2>
        <p className="text-muted-foreground mb-12 text-base">
          {lang === "hi" ? "तीन आसान स्टेप्स में ड्रोन छिड़काव:" : "Drone spraying in three simple steps:"}
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map(({ num, icon: Icon, en, hi }) => (
            <div key={num} className="relative">
              <div className="flex h-20 w-20 mx-auto items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-5">
                {num}
              </div>
              <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-accent/20 mb-4 -mt-3">
                <Icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-base md:text-lg font-bold text-foreground">{lang === "hi" ? hi : en}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
