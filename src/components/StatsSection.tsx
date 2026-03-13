import { useLanguage } from "@/contexts/LanguageContext";
import { Tractor, Users, Plane, MapPin } from "lucide-react";

const stats = [
  { key: "stats.acres", value: "10,000+", icon: Tractor },
  { key: "stats.farmers", value: "500+", icon: Users },
  { key: "stats.drones", value: "8", icon: Plane },
  { key: "stats.districts", value: "25+", icon: MapPin },
];

export default function StatsSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-card py-8 md:py-12 border-b border-border">
      <div className="container-main px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map(({ key, value, icon: Icon }) => (
            <div key={key} className="flex items-center gap-4 justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-extrabold text-primary">{value}</div>
                <div className="text-xs md:text-sm font-medium text-muted-foreground">{t(key)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
