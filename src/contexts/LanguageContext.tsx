import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "hi";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Nav
  "nav.home": { en: "Home", hi: "होम" },
  "nav.about": { en: "About Us", hi: "हमारे बारे में" },
  "nav.services": { en: "Services", hi: "सेवाएं" },
  "nav.howItWorks": { en: "How It Works", hi: "कैसे काम करता है" },
  "nav.gallery": { en: "Gallery", hi: "गैलरी" },
  "nav.testimonials": { en: "Testimonials", hi: "किसानों की राय" },
  "nav.pricing": { en: "Pricing", hi: "मूल्य" },
  "nav.contact": { en: "Contact", hi: "संपर्क" },

  // Hero
  "hero.title": {
    en: "Modern Doctor for Your Fields – Fast, Affordable & Safe Drone Spraying",
    hi: "आपके खेतों का आधुनिक डॉक्टर – ड्रोन से तेज, सस्ता और सुरक्षित छिड़काव",
  },
  "hero.subtitle": {
    en: "90% less water, 70% less pesticide, 5x faster spray – No hard labor!",
    hi: "90% कम पानी, 70% कम दवा, 5 गुना तेज स्प्रे – कोई मेहनत नहीं!",
  },
  "hero.cta": { en: "Get Free Quote", hi: "फ्री कोटेशन पाएं" },
  "hero.callNow": { en: "Call Now", hi: "अभी कॉल करें" },

  // Benefits
  "benefit.water": { en: "90% Less Water", hi: "90% कम पानी" },
  "benefit.pesticide": { en: "70% Less Pesticide Waste", hi: "70% कम दवा की बर्बादी" },
  "benefit.uniform": { en: "Uniform Spraying", hi: "एकसमान छिड़काव" },
  "benefit.safe": { en: "No Chemical Exposure", hi: "केमिकल से सुरक्षा" },
  "benefit.fast": { en: "5x Faster", hi: "5 गुना तेज" },

  // Stats
  "stats.acres": { en: "Acres Sprayed", hi: "एकड़ स्प्रे किए" },
  "stats.farmers": { en: "Happy Farmers", hi: "खुश किसान" },
  "stats.drones": { en: "Drone Fleet", hi: "ड्रोन फ्लीट" },
  "stats.districts": { en: "Districts Covered", hi: "जिले कवर किए" },

  // Trust
  "trust.dgca": { en: "DGCA Certified", hi: "DGCA प्रमाणित" },
  "trust.insured": { en: "Fully Insured", hi: "पूर्ण बीमित" },
  "trust.pilots": { en: "Certified Pilots", hi: "प्रमाणित पायलट" },

  // About
  "about.title": { en: "About AgriWing Spray", hi: "AgriWing Spray के बारे में" },
  "about.story": {
    en: "Founded in 2022, AgriWing Spray started with a simple mission – to bring modern agricultural technology to every farmer in Haryana and beyond. Our team of DGCA-certified drone pilots uses state-of-the-art DJI Agras T40 drones to deliver precise, efficient spraying services.",
    hi: "2022 में स्थापित, AgriWing Spray की शुरुआत एक सरल मिशन से हुई – हरियाणा और आसपास के हर किसान तक आधुनिक कृषि तकनीक पहुंचाना। हमारी DGCA-प्रमाणित ड्रोन पायलटों की टीम DJI Agras T40 ड्रोन से सटीक और कुशल छिड़काव सेवाएं प्रदान करती है।",
  },
  "about.whyUs": { en: "Why Choose Us", hi: "हमें क्यों चुनें" },
  "about.experience": { en: "3+ Years Experience", hi: "3+ साल का अनुभव" },
  "about.technology": { en: "DJI Agras T40 Drones", hi: "DJI Agras T40 ड्रोन" },
  "about.coverage": { en: "Haryana + Nearby States", hi: "हरियाणा + आसपास के राज्य" },

  // Services
  "services.title": { en: "Our Services", hi: "हमारी सेवाएं" },
  "services.pesticide.title": { en: "Pesticide / Fungicide Spraying", hi: "कीटनाशक / फफूंदनाशक छिड़काव" },
  "services.pesticide.desc": {
    en: "Protect your crops from pests and fungal diseases with precision drone spraying. Suitable for wheat, rice, cotton, mustard and more.",
    hi: "ड्रोन से सटीक छिड़काव द्वारा अपनी फसलों को कीटों और फफूंद रोगों से बचाएं। गेहूं, धान, कपास, सरसों आदि के लिए उपयुक्त।",
  },
  "services.fertilizer.title": { en: "Fertilizer & Nutrient Spray", hi: "उर्वरक और पोषक तत्व छिड़काव" },
  "services.fertilizer.desc": {
    en: "Boost crop growth with even distribution of liquid fertilizers and micronutrients directly from the air.",
    hi: "हवा से सीधे तरल उर्वरक और सूक्ष्म पोषक तत्वों के समान वितरण से फसल वृद्धि को बढ़ावा दें।",
  },
  "services.herbicide.title": { en: "Weed Control / Herbicide", hi: "खरपतवार नियंत्रण / शाकनाशी" },
  "services.herbicide.desc": {
    en: "Eliminate weeds efficiently without damaging crops. Targeted spraying reduces herbicide usage by up to 70%.",
    hi: "फसलों को नुकसान पहुंचाए बिना खरपतवार को कुशलता से हटाएं। लक्षित छिड़काव से शाकनाशी उपयोग 70% तक कम।",
  },
  "services.monitoring.title": { en: "Crop Monitoring (NDVI Maps)", hi: "फसल निगरानी (NDVI मैप)" },
  "services.monitoring.desc": {
    en: "Advanced aerial imaging to detect crop health issues early. Get detailed NDVI maps to optimize your farming strategy.",
    hi: "फसल स्वास्थ्य समस्याओं का जल्दी पता लगाने के लिए उन्नत हवाई इमेजिंग। अपनी खेती रणनीति को अनुकूलित करें।",
  },
  "services.price": { en: "₹200-400/acre", hi: "₹200-400/एकड़" },
  "services.crops": { en: "Suitable: Wheat, Rice, Cotton, Mustard, Sugarcane", hi: "उपयुक्त: गेहूं, धान, कपास, सरसों, गन्ना" },

  // How it works
  "how.title": { en: "How It Works", hi: "कैसे काम करता है" },
  "how.step1": { en: "Call or WhatsApp us for a quote", hi: "कॉल या WhatsApp करें कोटेशन के लिए" },
  "how.step2": { en: "Share field details (size, crop, problem)", hi: "खेत की जानकारी दें (साइज, फसल, समस्या)" },
  "how.step3": { en: "Drone visit + spray plan prepared", hi: "ड्रोन विजिट + स्प्रे प्लान तैयार" },
  "how.step4": { en: "Live spraying with tracking", hi: "लाइव स्प्रेइंग ट्रैकिंग के साथ" },
  "how.step5": { en: "Report + photos + payment", hi: "रिपोर्ट + फोटो + भुगतान" },

  // Gallery
  "gallery.title": { en: "Our Work in Action", hi: "हमारा काम एक्शन में" },

  // Testimonials
  "testimonials.title": { en: "What Farmers Say", hi: "किसान क्या कहते हैं" },

  // Pricing
  "pricing.title": { en: "Pricing Plans", hi: "मूल्य योजनाएं" },
  "pricing.small": { en: "Small Farm", hi: "छोटा खेत" },
  "pricing.smallAcres": { en: "1-10 Acres", hi: "1-10 एकड़" },
  "pricing.medium": { en: "Medium Farm", hi: "मध्यम खेत" },
  "pricing.mediumAcres": { en: "10-50 Acres", hi: "10-50 एकड़" },
  "pricing.large": { en: "Large Farm", hi: "बड़ा खेत" },
  "pricing.largeAcres": { en: "50+ Acres", hi: "50+ एकड़" },
  "pricing.perAcre": { en: "/acre", hi: "/एकड़" },
  "pricing.callQuote": { en: "Call for Custom Quote", hi: "कस्टम कोटेशन के लिए कॉल करें" },
  "pricing.popular": { en: "Most Popular", hi: "सबसे लोकप्रिय" },
  "pricing.freeMonitoring": { en: "+ Free Monitoring", hi: "+ मुफ्त निगरानी" },

  // Contact
  "contact.title": { en: "Contact Us", hi: "संपर्क करें" },
  "contact.name": { en: "Your Name", hi: "आपका नाम" },
  "contact.mobile": { en: "Mobile Number", hi: "मोबाइल नंबर" },
  "contact.whatsapp": { en: "WhatsApp Number", hi: "WhatsApp नंबर" },
  "contact.village": { en: "Village / City", hi: "गांव / शहर" },
  "contact.district": { en: "District", hi: "जिला" },
  "contact.crop": { en: "Crop Type", hi: "फसल का प्रकार" },
  "contact.acreage": { en: "Acreage (Acres)", hi: "कितने एकड़" },
  "contact.message": { en: "Message", hi: "संदेश" },
  "contact.submit": { en: "Send Enquiry", hi: "पूछताछ भेजें" },
  "contact.areas": { en: "Service Areas", hi: "सेवा क्षेत्र" },

  // Footer
  "footer.tagline": {
    en: "Making farming smarter, one field at a time.",
    hi: "खेती को स्मार्ट बनाना, एक खेत एक समय।",
  },
  "footer.quickLinks": { en: "Quick Links", hi: "त्वरित लिंक" },
  "footer.contactInfo": { en: "Contact Info", hi: "संपर्क जानकारी" },
  "footer.followUs": { en: "Follow Us", hi: "हमें फॉलो करें" },
  "footer.rights": { en: "All rights reserved.", hi: "सर्वाधिकार सुरक्षित।" },
  "footer.privacy": { en: "Privacy Policy", hi: "गोपनीयता नीति" },
  "footer.terms": { en: "Terms & Conditions", hi: "नियम और शर्तें" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    document.body.setAttribute("data-lang", lang);
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
