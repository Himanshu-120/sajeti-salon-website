
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";

import { salon, getWhatsAppLink } from "../data/salon";

export default function BookingCTA() {
  return (
    <section className="bg-[#F5F6F4] py-20 md:py-24">
      <div className="noir-container grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <span className="noir-eyebrow text-[#A98555]">
            YOUR NEXT VISIT STARTS HERE
          </span>

          <h2 className="noir-serif mt-5 text-5xl leading-[1.05] md:text-7xl">
            Ready for a fresh start?
          </h2>

          <p className="mt-6 max-w-md text-sm leading-7 text-[#707570]">
            Get in touch with us to ask about services, check availability
            or plan your next salon visit.
          </p>
        </div>

        <div className="flex w-full flex-col items-start gap-3 md:pl-16">
          {/* WhatsApp Booking */}
          <a
            href={getWhatsAppLink(
              "Hello! I would like to enquire about a salon appointment at NOIR."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="noir-button !flex !min-h-[56px] w-full !items-center !justify-between !rounded-xl px-5 md:max-w-[300px]"
          >
            <span className="flex items-center gap-3">
              <MessageCircle size={17} />
              WHATSAPP BOOKING
            </span>

            <ArrowUpRight size={17} className="shrink-0" />
          </a>

          {/* Call the Salon */}
          <a
            href={`tel:+${salon.phone}`}
            className="noir-button-light !flex !min-h-[56px] w-full !items-center !justify-between !rounded-xl px-5 md:max-w-[300px]"
          >
            <span className="flex items-center gap-3">
              <Phone size={17} />
              CALL THE SALON
            </span>

            <ArrowUpRight size={17} className="shrink-0" />
          </a>

          <p className="mt-2 text-xs leading-6 text-[#707570]">
            Booking requests are handled directly by the salon.
          </p>
        </div>
      </div>
    </section>
  );
}
