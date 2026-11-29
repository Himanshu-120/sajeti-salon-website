
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../data/salon";

export default function FloatingActions() {
  const whatsappLink = getWhatsAppLink(
    "Hello, I would like to enquire about your salon services."
  );

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:scale-110 hover:bg-[#1EBE5D] sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
    >
      <MessageCircle size={29} strokeWidth={2.3} />

      <span className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-20" />
    </a>
  );
}
