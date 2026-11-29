
import { Phone, MessageCircle } from "lucide-react";
import { salon } from "../data/salon";

export default function BookingButtons() {
  const message = encodeURIComponent(
    "Hello NOIR! I would like to enquire about an appointment."
  );

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <a
        href={`https://wa.me/${salon.whatsapp}?text=${message}`}
        target="_blank"
        rel="noreferrer"
        className="flex justify-center items-center gap-3 bg-[#c9a45c] text-black px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#e0bd78] transition"
      >
        <MessageCircle size={18} /> WhatsApp Booking
      </a>

      <a
        href={`tel:+${salon.phone}`}
        className="flex justify-center items-center gap-3 border border-white/30 px-8 py-4 text-xs tracking-widest uppercase hover:border-[#c9a45c] hover:text-[#c9a45c] transition"
      >
        <Phone size={18} /> Call Salon
      </a>
    </div>
  );
}
