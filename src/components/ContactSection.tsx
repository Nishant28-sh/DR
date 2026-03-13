import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const districts = [
  "Gurugram", "Sohna", "Faridabad", "Sonipat", "Panipat", "Karnal", "Kurukshetra",
  "Ambala", "Hisar", "Rohtak", "Jind", "Bhiwani", "Rewari", "Jhajjar",
  "Punjab (nearby)", "UP (nearby)", "Rajasthan (nearby)"
];

export default function ContactSection() {
  const { lang, t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const mobile = String(formData.get("mobile") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();
    const village = String(formData.get("village") || "").trim();
    const district = String(formData.get("district") || "").trim();
    const crop = String(formData.get("crop") || "").trim();
    const acreage = String(formData.get("acreage") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const waText = `नमस्ते! मुझे ड्रोन स्प्रे सर्विस चाहिए।\nनाम: ${name}\nमोबाइल: ${mobile}\nWhatsApp: ${whatsapp}\nगांव/शहर: ${village}\nजिला: ${district}\nफसल: ${crop}\nएकड़: ${acreage}\n${message ? `संदेश: ${message}` : ""}`;
    
    window.open(`https://wa.me/918708639550?text=${encodeURIComponent(waText)}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses = "rounded-xl border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <section id="contact" className="section-padding bg-card">
      <div className="container-main">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-4 text-foreground">{t("contact.title")}</h2>
        <p className="text-center text-muted-foreground mb-10 text-sm">
          {lang === "hi" ? "हमसे संपर्क करें, हम मदद के लिए यहां हैं!" : "Feel free to reach out, we're here to help!"}
        </p>
        <div className="grid md:grid-cols-2 gap-10">
          <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-background p-6 md:p-8 shadow-card border border-border/50">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input name="name" required placeholder={t("contact.name")} className={inputClasses} maxLength={100} />
              <input name="mobile" required type="tel" placeholder={t("contact.mobile")} className={inputClasses} maxLength={15} />
              <input name="whatsapp" type="tel" placeholder={t("contact.whatsapp")} className={inputClasses} maxLength={15} />
              <input name="village" required placeholder={t("contact.village")} className={inputClasses} maxLength={100} />
              <input name="district" placeholder={t("contact.district")} className={inputClasses} maxLength={100} />
              <input name="crop" placeholder={t("contact.crop")} className={inputClasses} maxLength={100} />
            </div>
            <input name="acreage" type="number" min="1" placeholder={t("contact.acreage")} className={`w-full ${inputClasses}`} />
            <textarea name="message" rows={3} placeholder={t("contact.message")} className={`w-full ${inputClasses} resize-none`} maxLength={1000} />
            <button
              type="submit"
              className="w-full rounded-full bg-primary py-4 text-lg font-bold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              {submitted ? "✅ Sent!" : t("contact.submit")}
            </button>
          </form>

          <div>
            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden mb-6 shadow-card">
              <iframe
                title="AgriWing Spray Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d76.84!3d28.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d56e7f!2sSohna%2C%20Haryana!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 text-foreground flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                {t("contact.areas")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {districts.map((d) => (
                  <span key={d} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 87086 39550</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@agriwingspray.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Sohna, Gurugram, Haryana - 122103</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
