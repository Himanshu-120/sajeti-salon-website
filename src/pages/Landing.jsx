
import {
  MapPin,
  MessageCircle,
  Star,
  Phone,
  ArrowUpRight,
  Globe,
  Scissors,
} from "lucide-react";

import { Link } from "react-router-dom";
import { salon } from "../data/salon";

const links = [
  {
    label: "Visit Our Website",
    description: "Explore our services and salon experience",
    icon: Globe,
    href: "/website",
    primary: true,
  },
  {
    label: "WhatsApp Us",
    description: "Connect with us directly",
    icon: MessageCircle,
    href: `https://wa.me/${salon.whatsapp.replace(/\D/g, "")}`,
  },
  {
    label: "Call Us",
    description: "Speak with our salon team",
    icon: Phone,
    href: `tel:+${salon.phone.replace(/\D/g, "")}`,
  },
  {
    label: "Instagram",
    description: "Discover our latest styles and updates",
    icon: Globe,
    href: salon.instagram,
  },
  {
    label: "Find Our Salon",
    description: "Get directions to our location",
    icon: MapPin,
    href: salon.maps,
  },
  {
    label: "Google Reviews",
    description: "Read our customer feedback",
    icon: Star,
    href: salon.reviews,
  },
];

export default function Landing() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FFFFFF] px-4 py-9 text-[#242624] sm:px-8 sm:py-12">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full border border-[#A98555]/15 sm:h-80 sm:w-80" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full border border-[#34483B]/10 sm:h-96 sm:w-96" />

      <div className="relative z-10 mx-auto w-full max-w-[440px]">

        {/* Brand Header */}
        <header className="mb-8 text-center sm:mb-10">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#34483B]/15 bg-[#F5F6F4] text-[#34483B] shadow-[0_4px_14px_rgba(32,35,33,0.05)]">
            <Scissors size={23} strokeWidth={1.5} />
          </div>

          <p className="noir-eyebrow mb-3 text-[#A98555]">
            WELCOME TO
          </p>

          <h1 className="noir-serif text-[58px] leading-none tracking-[-0.06em] text-[#242624] sm:text-7xl">
            {salon.name}
          </h1>

          <p className="mt-3 text-[10px] font-semibold tracking-[0.3em] text-[#707570]">
            {salon.subtitle}
          </p>

          <div className="mx-auto my-6 h-px w-14 bg-[#A98555] sm:my-7" />

          <h2 className="noir-serif text-[23px] leading-snug text-[#34483B] sm:text-[28px]">
            {salon.tagline}
          </h2>

          <p className="mx-auto mt-3 max-w-[330px] text-[13px] leading-6 text-[#707570] sm:text-sm sm:leading-7">
            {salon.description}
          </p>
        </header>

        {/* Action Buttons */}
        <section aria-label="Salon links" className="space-y-3">

          {links.map(({ label, description, icon: Icon, href, primary }) => {
            const content = (
              <>
                {/* Icon */}
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 sm:h-12 sm:w-12 ${
                    primary
                      ? "bg-white/10 text-white group-hover:bg-white/15"
                      : "bg-[#F5F6F4] text-[#34483B] group-hover:bg-[#34483B] group-hover:text-white"
                  }`}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </span>

                {/* Button Text */}
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[13px] font-semibold tracking-wide sm:text-sm ${
                      primary ? "text-white" : "text-[#242624]"
                    }`}
                  >
                    {label}
                  </span>

                  <span
                    className={`mt-1 block text-[11px] leading-5 sm:text-xs ${
                      primary ? "text-white/75" : "text-[#707570]"
                    }`}
                  >
                    {description}
                  </span>
                </span>

                {/* Arrow */}
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 ${
                    primary
                      ? "text-white/90"
                      : "text-[#A98555] group-hover:text-[#34483B]"
                  }`}
                >
                  <ArrowUpRight size={19} strokeWidth={1.8} />
                </span>
              </>
            );

            const className = `group flex min-h-[76px] w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-300 active:scale-[0.98] sm:min-h-[80px] sm:gap-4 sm:px-5 ${
              primary
                ? "border-[#34483B] bg-[#34483B] text-white shadow-[0_6px_18px_rgba(52,72,59,0.16)] hover:border-[#202321] hover:bg-[#202321] hover:shadow-[0_8px_22px_rgba(32,35,33,0.18)]"
                : "border-[#E7E9E6] bg-white text-[#242624] shadow-[0_3px_12px_rgba(32,35,33,0.035)] hover:-translate-y-0.5 hover:border-[#A98555]/50 hover:shadow-[0_7px_20px_rgba(32,35,33,0.07)]"
            }`;

            return primary ? (
              <Link
                key={label}
                to="/website"
                className={className}
              >
                {content}
              </Link>
            ) : (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={
                  href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className={className}
              >
                {content}
              </a>
            );
          })}

        </section>

        {/* Location */}
        <div className="mt-8 flex items-center justify-center gap-2 px-2 text-center sm:mt-9">
          <MapPin size={14} className="shrink-0 text-[#A98555]" />

          <p className="text-[11px] leading-5 tracking-wide text-[#707570] sm:text-xs">
            {salon.address}
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-7 border-t border-[#E7E9E6] pt-5 text-center sm:mt-8">
          <p className="text-[9px] font-semibold tracking-[0.2em] text-[#8A918B]">
            © 2026 {salon.name} · {salon.subtitle}
          </p>
        </footer>

      </div>
    </main>
  );
}
