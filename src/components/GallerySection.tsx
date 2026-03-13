import { useLanguage } from "@/contexts/LanguageContext";
import droneAction from "@/assets/drone-action1.jpg";
import beforeAfter from "@/assets/before-after.jpg";
import happyFarmer from "@/assets/happy-farmer.jpg";

export default function GallerySection() {
  const { t } = useLanguage();

  const images = [
    { src: droneAction, alt: "Drone spraying crops in action" },
    { src: beforeAfter, alt: "Before and after drone spraying results" },
    { src: happyFarmer, alt: "Happy farmer after drone service" },
  ];

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container-main">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-10 text-foreground">{t("gallery.title")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-card hover:scale-[1.02] transition-transform">
              <img src={img.src} alt={img.alt} className="w-full h-64 object-cover" loading="lazy" />
            </div>
          ))}
        </div>
        {/* YouTube embed placeholder */}
        <div className="mt-10 flex justify-center">
          <div className="w-full max-w-2xl aspect-video rounded-2xl overflow-hidden bg-card flex items-center justify-center border border-border">
            <p className="text-muted-foreground text-center px-4">
              🎥 {t("gallery.title")} - YouTube Shorts / Reels
              <br />
              <span className="text-xs">(Embed your YouTube video URL here)</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
