import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_NUMBER = "918708639550";
const PHONE_NUMBER = "+918708639550";

export default function FloatingButtons() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("नमस्ते! मुझे ड्रोन स्प्रे सर्विस की जानकारी चाहिए।")}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-110 transition-transform animate-pulse-glow"
        aria-label="Call us"
      >
        <Phone className="h-6 w-6" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-agri-green-light text-primary-foreground shadow-lg hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
