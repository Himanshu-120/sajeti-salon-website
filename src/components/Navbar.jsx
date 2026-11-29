
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Scissors,
  Phone,
} from "lucide-react";
import { salon, getWhatsAppLink } from "../data/salon";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, href) => {
    e.preventDefault();

    const targetId = href.substring(1);
    const target = document.getElementById(targetId);

    if (!target) return;

    setActiveSection(targetId);
    setMenuOpen(false);

    const header = document.querySelector(".noir-navbar");
    const headerHeight = header?.getBoundingClientRect().height || 76;

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    window.history.replaceState(null, "", href);

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "smooth",
    });
  };

  // Active navigation detection
  useEffect(() => {
    let animationFrame = null;

    const updateActiveSection = () => {
      setScrolled(window.scrollY > 20);

      const header = document.querySelector(".noir-navbar");
      const headerHeight = header?.getBoundingClientRect().height || 76;
      const offset = headerHeight + 8;

      let currentSection = "home";

      navLinks.forEach((link) => {
        const section = document.getElementById(link.href.substring(1));

        if (!section) return;

        if (section.getBoundingClientRect().top <= offset) {
          currentSection = link.href.substring(1);
        }
      });

      setActiveSection(currentSection);
      animationFrame = null;
    };

    const handleScroll = () => {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  // Mobile menu handling
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    const handleEscape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const appointmentLink = getWhatsAppLink(
    "Hello! I would like to book an appointment."
  );

  return (
    <>
      <header
          className={`noir-navbar fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
            scrolled
              ? "border-[#A98555]/20 bg-white/90 shadow-[0_6px_24px_rgba(52,72,59,0.10)] backdrop-blur-xl"
              : "border-[#E7E9E6]/80 bg-white/95 shadow-[0_2px_12px_rgba(52,72,59,0.04)] backdrop-blur-md"
          }`}
        >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">

          {/* BRAND */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#34483B] text-white">
              <Scissors size={19} strokeWidth={1.5} />
            </span>

            <span className="flex flex-col">
              <span className="font-serif text-[25px] leading-none tracking-[0.12em] text-[#242624]">
                {salon.name}
              </span>

              <span className="mt-1 text-[8px] tracking-[0.28em] text-[#707570]">
                THE SALON STUDIO
              </span>
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.href.substring(1);

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.13em] transition-colors duration-200 ${
                    isActive
                      ? "text-[#34483B]"
                      : "text-[#707570] hover:text-[#34483B]"
                  }`}
                >
                  {link.label}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#A98555] transition-all duration-200 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* DESKTOP APPOINTMENT BUTTON */}
          <div className="hidden lg:flex">
            <a
              href={appointmentLink}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[46px] items-center justify-center gap-3 rounded-full border border-[#A98555] bg-[#34483B] px-6 text-[10px] font-bold uppercase tracking-[0.12em] !text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#202321] hover:bg-[#202321] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A98555]"
            >
              <span className="whitespace-nowrap !text-white">
                Book Appointment
              </span>

              <ArrowUpRight
                size={16}
                strokeWidth={2}
                className="shrink-0 !text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#34483B]/20 text-[#34483B] transition-colors hover:bg-[#34483B] hover:text-white lg:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-[#202321]/45 lg:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 top-[76px] z-50 max-h-[calc(100vh-76px)] overflow-y-auto border-t border-[#34483B]/10 bg-white px-6 pb-8 pt-5 shadow-xl lg:hidden"
            >
              <nav className="flex flex-col">
                {navLinks.map((link, index) => {
                  const isActive =
                    activeSection === link.href.substring(1);

                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.035 }}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`flex items-center justify-between border-b border-[#34483B]/10 py-4 text-sm uppercase tracking-[0.12em] ${
                        isActive
                          ? "font-semibold text-[#34483B]"
                          : "text-[#707570]"
                      }`}
                    >
                      {link.label}

                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A98555]" />
                      )}
                    </motion.a>
                  );
                })}
              </nav>

              {/* MOBILE APPOINTMENT BUTTON */}
              <a
                href={appointmentLink}
                target="_blank"
                rel="noreferrer"
                className="group mt-7 flex min-h-[50px] w-full items-center justify-center gap-3 rounded-full border border-[#A98555] bg-[#34483B] px-5 text-xs font-bold uppercase tracking-[0.12em] !text-white shadow-sm transition-all duration-300 hover:border-[#202321] hover:bg-[#202321] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A98555]"
              >
                <Phone size={16} className="shrink-0 !text-white" />

                <span className="!text-white">
                  Book Appointment
                </span>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 !text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <p className="mt-5 text-center text-[10px] tracking-[0.18em] text-[#707570]/65">
                STYLE FOR EVERYONE. CARE FOR EVERY FAMILY.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
