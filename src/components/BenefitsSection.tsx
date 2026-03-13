import { useLanguage } from "@/contexts/LanguageContext";
import { Droplets, Leaf, Target, ShieldCheck, Zap } from "lucide-react";

export default function BenefitsSection() {
  const { lang } = useLanguage();

  const savingsStats = [
    { value: "90%", label: lang === "hi" ? "पानी की बचत" : "Water Saving", icon: Droplets },
    { value: "70%", label: lang === "hi" ? "दवा की बचत" : "Input Saving", icon: Leaf },
    { value: "20%", label: lang === "hi" ? "लागत बचत" : "Cost Saving", icon: Target },
  ];

  const features = [
    { title: lang === "hi" ? "50 एकड़/दिन स्प्रे" : "Sprays 50 Acres/Day", sub: lang === "hi" ? "8 गुना उत्पादकता" : "8x Productivity", icon: Zap },
    { title: lang === "hi" ? "5 मिनट" : "5 Minutes", sub: lang === "hi" ? "प्रति एकड़" : "For an acre only", icon: Target },
    { title: lang === "hi" ? "कोई केमिकल एक्सपोज़र नहीं" : "No Human Exposure", sub: lang === "hi" ? "सबसे सुरक्षित तरीका" : "Safest Spraying Mechanism", icon: ShieldCheck },
  ];

  return (
    <section className="section-padding bg-card">
      <div className="container-main">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-4 text-foreground">
          {lang === "hi" ? "ड्रोन छिड़काव: किसानों के लिए आधुनिक समाधान" : "Drone Spraying: A Modern Solution for Farmers"}
        </h2>

        {/* Savings stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-10 mb-14">
          {savingsStats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="text-center">
              <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-primary/10 mb-3">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-primary">{value}</div>
              <div className="text-sm text-muted-foreground font-medium mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ title, sub, icon: Icon }) => (
            <div key={title} className="rounded-2xl bg-background p-6 text-center shadow-card hover:shadow-lg transition-shadow">
              <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-full bg-primary/10 mb-4">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
