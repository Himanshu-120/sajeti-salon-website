
import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Phone,
  Globe,
  MessageCircle,
} from "lucide-react";

import { salon, getWhatsAppLink } from "../data/salon";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#202321] text-white">
      <div className="noir-container py-14 md:py-20">

        {/* Top Area */}
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.3fr_0.7fr_1fr] md:pb-14">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-block text-5xl font-semibold tracking-[-0.1em] text-white"
            >
              NOIR<span className="text-[#A98555]">.</span>
            </a>

            <p className="noir-eyebrow mt-3 text-[#A98555]">
              {salon.subtitle}
            </p>

            <p className="mt-7 max-w-xs text-sm leading-7 text-[#C4CAC5]">
              {salon.tagline} A welcoming salon experience for everyone
              in your family.
            </p>

            <a
              href={getWhatsAppLink(
                "Hello! I would like to know more about NOIR."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-3 text-xs font-bold tracking-widest text-white transition-colors duration-300 hover:text-[#A98555]"
            >
              LET'S TALK
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <span className="noir-eyebrow text-[#A98555]">
              EXPLORE
            </span>

            <div className="mt-6 flex flex-col items-start gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-[#C4CAC5] transition-colors duration-300 hover:text-[#A98555]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <span className="noir-eyebrow text-[#A98555]">
              FIND US
            </span>

            <a
              href={salon.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-start gap-3 text-sm leading-6 text-[#C4CAC5] transition-colors duration-300 hover:text-white"
            >
              <MapPin
                size={18}
                className="mt-1 shrink-0 text-[#A98555]"
              />
              <span>{salon.address}</span>
            </a>

            <p className="mt-5 flex items-center gap-3 text-sm text-[#C4CAC5]">
              <Phone size={17} className="shrink-0 text-[#A98555]" />
              <a
                href={`tel:+${salon.phone}`}
                className="transition-colors hover:text-white"
              >
                +{salon.phone}
              </a>
            </p>

            <div className="mt-5 text-sm text-[#C4CAC5]">
              Opening hours
              <span className="mt-1 block text-[#A98555]">
                {salon.openingHours}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Area */}
        <div className="flex flex-col justify-between gap-7 pt-8 md:flex-row md:items-center">

          <p className="text-xs text-[#8A918B]">
            © {currentYear} {salon.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5 sm:gap-6">

            <a
              href={salon.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#C4CAC5] transition-colors duration-300 hover:text-[#A98555]"
            >
              <Globe size={18} />
            </a>

            <a
              href={salon.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold tracking-wider text-[#C4CAC5] transition-colors duration-300 hover:text-[#A98555]"
            >
              GOOGLE REVIEWS
            </a>

            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-[#C4CAC5] transition-colors duration-300 hover:text-[#A98555]"
            >
              <MessageCircle size={18} />
            </a>

            <button
              type="button"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white transition-all duration-300 hover:border-[#A98555] hover:bg-[#A98555] hover:text-white active:scale-95"
              aria-label="Back to top"
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
