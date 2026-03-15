import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CalendarClock, LocateFixed, MapPin, Phone, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { useLanguage } from "@/contexts/LanguageContext";

const WHATSAPP_NUMBER = "918708639550";

export default function Booking() {
  const { lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [liveLocation, setLiveLocation] = useState("");
  const [liveLocationUrl, setLiveLocationUrl] = useState("");
  const [locationStatus, setLocationStatus] = useState("");
  const [manualLocation, setManualLocation] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("");
  const [customCrop, setCustomCrop] = useState("");

  const handleGetLiveLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus(lang === "hi" ? "आपके ब्राउज़र में लोकेशन सपोर्ट नहीं है।" : "Geolocation is not supported in this browser.");
      return;
    }

    setLocationStatus(lang === "hi" ? "लोकेशन ली जा रही है..." : "Fetching live location...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const mapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;
        setLiveLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)} | ${mapsLink}`);
        setLiveLocationUrl(mapsLink);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
          );

          if (!response.ok) {
            throw new Error("Reverse geocoding failed");
          }

          const data = (await response.json()) as { display_name?: string };
          const readableAddress = data.display_name?.trim();

          if (readableAddress) {
            setManualLocation(readableAddress);
          } else {
            setManualLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          }

          setLocationStatus(lang === "hi" ? "लाइव लोकेशन बॉक्स में जुड़ गई।" : "Live location added to the address box.");
        } catch {
          setManualLocation(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          setLocationStatus(
            lang === "hi"
              ? "लाइव लोकेशन मिली, लेकिन पूरा पता नहीं मिला। कोऑर्डिनेट्स बॉक्स में भर दिए गए हैं।"
              : "Live location captured, but full address could not be resolved. Coordinates have been filled in the box.",
          );
        }
      },
      () => {
        setLocationStatus(lang === "hi" ? "लोकेशन नहीं मिल सकी। कृपया अनुमति दें या मैन्युअल पता लिखें।" : "Unable to fetch location. Please allow permission or enter manual location.");
      },
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const mobile = String(formData.get("mobile") || "").trim();
    const district = String(formData.get("district") || "").trim();
    const village = String(formData.get("village") || "").trim();
    const cropSelection = String(formData.get("crop") || "").trim();
    const typedCustomCrop = String(formData.get("customCrop") || "").trim();
    const crop = cropSelection === "Other" ? typedCustomCrop : cropSelection;
    const acreage = String(formData.get("acreage") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const date = String(formData.get("date") || "").trim();
    const typedLocation = String(formData.get("manualLocation") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    const finalLocation = typedLocation || manualLocation;
    const locationLine = finalLocation || liveLocation || (lang === "hi" ? "उपलब्ध नहीं" : "Not provided");

    const waText = [
      "नमस्ते! मुझे ड्रोन स्प्रे सर्विस बुक करनी है।",
      `नाम: ${name}`,
      `मोबाइल: ${mobile}`,
      `जिला: ${district}`,
      `गांव/शहर: ${village}`,
      `फसल: ${crop}`,
      `एकड़: ${acreage}`,
      `सेवा प्रकार: ${service}`,
      `तारीख: ${date}`,
      `लोकेशन: ${locationLine}`,
      notes ? `अतिरिक्त जानकारी: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`, "_blank");
    setSubmitted(true);
    event.currentTarget.reset();
    setSelectedCrop("");
    setCustomCrop("");
    setManualLocation("");
    setLiveLocation("");
    setLiveLocationUrl("");
    setLocationStatus("");
    window.setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses =
    "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <>
      <Header />
      <main className="bg-gradient-sky">
        <section className="section-padding pb-8">
          <div className="container-main">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-4 py-2 text-sm font-medium text-primary hover:bg-primary/5"
            >
              <ArrowLeft className="h-4 w-4" />
              {lang === "hi" ? "होम पर वापस जाएं" : "Back to Home"}
            </Link>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-main grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl border border-border/60 bg-background p-6 shadow-card md:p-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                  {lang === "hi" ? "ड्रोन स्प्रे बुक करें" : "Book Your Drone Spray"}
                </h1>
                <p className="mt-3 text-muted-foreground">
                  {lang === "hi"
                    ? "अपनी फील्ड डिटेल्स भरें। हमारी टीम जल्द कॉल करके स्लॉट कन्फर्म करेगी।"
                    : "Share your field details and preferred schedule. Our team will call you to confirm your slot."}
                </p>
              </div>

              <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
                <input className={inputClasses} name="name" required placeholder={lang === "hi" ? "आपका नाम" : "Your Name"} maxLength={100} />
                <input className={inputClasses} name="mobile" type="tel" required placeholder={lang === "hi" ? "मोबाइल नंबर" : "Mobile Number"} maxLength={15} />
                <input className={inputClasses} name="district" required placeholder={lang === "hi" ? "जिला" : "District"} maxLength={100} />
                <input className={inputClasses} name="village" required placeholder={lang === "hi" ? "गांव / शहर" : "Village / City"} maxLength={100} />
                <select
                  className={inputClasses}
                  name="crop"
                  required
                  value={selectedCrop}
                  onChange={(event) => setSelectedCrop(event.target.value)}
                >
                  <option value="" disabled>
                    {lang === "hi" ? "फसल चुनें" : "Select Crop Type"}
                  </option>
                  <option value="Wheat">{lang === "hi" ? "गेहूं" : "Wheat"}</option>
                  <option value="Paddy (Rice)">{lang === "hi" ? "धान (चावल)" : "Paddy (Rice)"}</option>
                  <option value="Cotton">{lang === "hi" ? "कपास" : "Cotton"}</option>
                  <option value="Mustard">{lang === "hi" ? "सरसों" : "Mustard"}</option>
                  <option value="Sugarcane">{lang === "hi" ? "गन्ना" : "Sugarcane"}</option>
                  <option value="Maize">{lang === "hi" ? "मक्का" : "Maize"}</option>
                  <option value="Vegetables">{lang === "hi" ? "सब्जियां" : "Vegetables"}</option>
                  <option value="Other">{lang === "hi" ? "अन्य" : "Other"}</option>
                </select>
                {selectedCrop === "Other" ? (
                  <input
                    className={inputClasses}
                    name="customCrop"
                    required
                    value={customCrop}
                    onChange={(event) => setCustomCrop(event.target.value)}
                    placeholder={lang === "hi" ? "फसल का नाम लिखें" : "Type Crop Name"}
                    maxLength={100}
                  />
                ) : null}
                <input className={inputClasses} name="acreage" type="number" min="1" required placeholder={lang === "hi" ? "कितने एकड़" : "Acreage (Acres)"} />

                <select className={inputClasses} name="service" required defaultValue="">
                  <option value="" disabled>
                    {lang === "hi" ? "सेवा चुनें" : "Select Service"}
                  </option>
                  <option value="Pesticide / Fungicide">Pesticide / Fungicide</option>
                  <option value="Fertilizer & Nutrient">Fertilizer & Nutrient</option>
                  <option value="Herbicide / Weed Control">Herbicide / Weed Control</option>
                </select>

                <input className={inputClasses} name="date" type="date" required />

                <div className="md:col-span-2 rounded-xl border border-border/60 bg-card p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-medium text-foreground">
                      {lang === "hi" ? "लाइव लोकेशन भेजें" : "Share Live Location"}
                    </p>
                    <button
                      type="button"
                      onClick={handleGetLiveLocation}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5"
                    >
                      <LocateFixed className="h-4 w-4" />
                      {lang === "hi" ? "लोकेशन जोड़ें" : "Use Live Location"}
                    </button>
                  </div>
                  <input
                    className={`${inputClasses} mt-3`}
                    name="manualLocation"
                    value={manualLocation}
                    onChange={(event) => setManualLocation(event.target.value)}
                    placeholder={lang === "hi" ? "मैन्युअल पता (वैकल्पिक)" : "Manual location/address (optional)"}
                    maxLength={200}
                  />
                  {liveLocation && liveLocationUrl ? (
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={liveLocationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-xs text-primary underline-offset-2 hover:underline"
                      >
                        {liveLocation}
                      </a>
                      <a
                        href={liveLocationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10"
                      >
                        <MapPin className="h-3 w-3" />
                        {lang === "hi" ? "मैप पर देखें" : "View on Map"}
                      </a>
                    </div>
                  ) : null}
                  {locationStatus ? (
                    <p className="mt-1 text-xs text-muted-foreground">{locationStatus}</p>
                  ) : null}
                </div>

                <textarea
                  className={`${inputClasses} min-h-28 resize-none md:col-span-2`}
                  name="notes"
                  placeholder={lang === "hi" ? "कोई अतिरिक्त जानकारी" : "Any additional details"}
                  maxLength={1000}
                />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90 md:col-span-2"
                >
                  <CalendarClock className="h-5 w-5" />
                  {submitted
                    ? lang === "hi"
                      ? "रिक्वेस्ट भेज दी गई"
                      : "Request Sent"
                    : lang === "hi"
                      ? "बुकिंग रिक्वेस्ट भेजें"
                      : "Submit Booking Request"}
                </button>
              </form>
            </div>

            <aside className="space-y-4">
              <div className="rounded-3xl border border-border/60 bg-background p-6 shadow-card md:p-8">
                <h2 className="text-xl font-bold text-foreground">
                  {lang === "hi" ? "क्या होगा आगे?" : "What Happens Next?"}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-foreground/80">
                  <li className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 text-primary" />
                    <span>{lang === "hi" ? "30 मिनट के अंदर कॉल बैक" : "Callback within 30 minutes"}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CalendarClock className="mt-0.5 h-4 w-4 text-primary" />
                    <span>{lang === "hi" ? "फील्ड के अनुसार स्लॉट फाइनल" : "Slot finalized as per field readiness"}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                    <span>{lang === "hi" ? "ऑन-साइट टीम और लाइव ट्रैकिंग" : "On-site team support and live tracking"}</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-border/60 bg-background p-6 shadow-card md:p-8">
                <h2 className="text-xl font-bold text-foreground">
                  {lang === "hi" ? "तुरंत मदद चाहिए?" : "Need Immediate Help?"}
                </h2>
                <a
                  href="tel:+918708639550"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/30 px-5 py-3 text-sm font-semibold text-primary hover:bg-primary/5"
                >
                  <Phone className="h-4 w-4" />
                  +91 87086 39550
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
