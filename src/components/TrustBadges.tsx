import { useLanguage } from "@/contexts/LanguageContext";
import { Award, Shield, UserCheck } from "lucide-react";

const badges = [
  { key: "trust.dgca", icon: Award },
  { key: "trust.insured", icon: Shield },
  { key: "trust.pilots", icon: UserCheck },
];

export default function TrustBadges() {
  const { t } = useLanguage();

  return (
    <section className="py-8 bg-background">
      <div className="container-main px-4 flex flex-wrap justify-center gap-6 md:gap-10">
        {badges.map(({ key, icon: Icon }) => (
          <div key={key} className="flex items-center gap-3 rounded-full border border-primary/20 bg-card px-6 py-3 shadow-sm">
            <Icon className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-card-foreground">{t(key)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
