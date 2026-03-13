import { useLanguage } from "@/contexts/LanguageContext";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Ram Singh", village: "Sonipat", hi: "बहुत अच्छा स्प्रे हुआ, फसल हरी-भरी हो गई। ड्रोन से स्प्रे बहुत सस्ता पड़ा।", en: "Amazing spray, my crops became lush green. Drone spraying was very affordable." },
  { name: "Sukhbir Yadav", village: "Karnal", hi: "पहले हाथ से दवा लगाते थे, अब ड्रोन से 5 मिनट में हो जाता है। बहुत खुश हूँ।", en: "Used to spray by hand, now drone does it in 5 minutes. Very happy." },
  { name: "Rajpal Malik", village: "Panipat", hi: "AgriWing की टीम बहुत प्रोफेशनल है। समय पर आए और पूरा काम किया।", en: "AgriWing team is very professional. They came on time and completed the job." },
  { name: "Naresh Kumar", village: "Rohtak", hi: "कपास की फसल में कीट लग रहे थे, ड्रोन से दवा डाली तो सब ठीक हो गया।", en: "Pests were attacking cotton crop, drone spraying fixed everything." },
  { name: "Bhagwan Das", village: "Jind", hi: "बहुत किफायती सर्विस है। हर सीजन में बुलाते हैं अब।", en: "Very affordable service. We call them every season now." },
  { name: "Amarjeet Singh", village: "Hisar", hi: "गेहूं में रतुआ आ रहा था, ड्रोन से स्प्रे किया तो फसल बच गई।", en: "Wheat had rust disease, drone spraying saved the crop." },
];

export default function TestimonialsSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="testimonials" className="section-padding bg-card">
      <div className="container-main">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-4 text-foreground">{t("testimonials.title")}</h2>
        <p className="text-center text-muted-foreground mb-10 text-sm">
          {lang === "hi" ? "हमारे किसानों की अपनी ज़ुबानी" : "In Their Own Words"}
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <div key={i} className="rounded-2xl bg-background border border-border/50 p-6 shadow-card hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-trust-gold text-trust-gold" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm md:text-base mb-5 leading-relaxed">
                "{lang === "hi" ? item.hi : item.en}"
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm text-card-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.village}, Haryana</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
