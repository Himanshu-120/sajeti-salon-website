
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { salon, getWhatsAppLink } from "../data/salon";

const heroImage =
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=90";

export default function Hero3D() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#202321] md:bg-[#FFFFFF]"
    >
      {/* MOBILE BACKGROUND IMAGE */}
      <div className="absolute inset-0 md:hidden">
        <img
          src={heroImage}
          alt="Men's barber salon interior"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#202321]/65 via-[#202321]/65 to-[#202321]/95" />
      </div>

      <div className="noir-container relative z-10 grid items-center gap-10 pt-28 pb-12 sm:pt-32 sm:pb-16 md:min-h-[680px] md:grid-cols-[1fr_0.95fr] md:gap-14 md:pt-[116px] md:pb-20">

        {/* HERO CONTENT */}
        <div className="relative z-10 w-full min-w-0 text-white md:text-[#242624]">

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="noir-serif max-w-[650px] text-[clamp(3.4rem,12vw,5rem)] leading-[0.96] tracking-[-0.055em] sm:text-7xl lg:text-[88px]"
          >
            Feel good.
            <br />
            <span className="text-[#A98555] md:text-[#34483B]">
              Look your
            </span>
            <br />
            best.
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 max-w-[420px] text-sm leading-7 text-white/80 sm:mt-6 sm:text-base md:text-[#707570]"
          >
            A little time for yourself makes all the difference.
            Discover comfortable grooming and beauty care for
            everyone in the family.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 flex flex-col gap-3 min-[380px]:flex-row sm:mt-8 sm:gap-4"
          >
            <a
              href="#services"
              className="noir-btn !rounded-xl inline-flex min-h-14 w-full items-center justify-center gap-3 px-5 text-center transition-all duration-300 min-[380px]:w-auto min-[380px]:px-6"
            >
              Explore Services
              <ArrowUpRight size={16} />
            </a>

            <a
              href={getWhatsAppLink(
                `Hello, I would like to enquire about an appointment at ${salon.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl border border-[#A98555] bg-[#34483B] px-5 text-center text-[10px] font-bold uppercase tracking-[0.13em] !text-white shadow-[0_5px_16px_rgba(52,72,59,0.16)] transition-all duration-300 hover:border-[#202321] hover:bg-[#202321] hover:shadow-[0_7px_20px_rgba(32,35,33,0.2)] min-[380px]:w-auto min-[380px]:px-6"
            >
              Book Appointment
              <ArrowUpRight size={15} />
            </a>
          </motion.div>

          {/* BRAND MESSAGE */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 flex items-center gap-3 sm:mt-12 md:mt-16"
          >
            <div className="h-px w-10 shrink-0 bg-[#52665A] sm:w-12" />

            <span className="text-[9px] font-semibold uppercase leading-5 tracking-[0.15em] text-white/75 md:text-[#707570] sm:text-[10px] sm:tracking-[0.2em]">
              Style for everyone. Care for every family.
            </span>
          </motion.div>
        </div>

        {/* DESKTOP IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mx-auto hidden w-full max-w-[540px] min-w-0 md:block"
        >
          <div className="absolute -right-2 -top-2 h-full w-full border border-[#A98555]/50 sm:-right-3 sm:-top-3 md:-right-5 md:-top-5" />

          <div className="relative aspect-[4/5] max-h-[520px] overflow-hidden rounded-xl bg-[#F5F6F4]">
            <img
              src={heroImage}
              alt="Men's barber salon and grooming interior"
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#202321]/65 via-transparent to-transparent" />

            <div className="absolute left-5 top-5 z-10 rounded-lg border border-white/40 bg-[#202321]/65 px-4 py-3 backdrop-blur-sm">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white">
                MEN'S GROOMING
              </p>

              <p className="noir-serif mt-1 text-base text-white">
                Look sharp. Feel confident.
              </p>
            </div>

            <div className="absolute bottom-8 left-8 z-10 text-white">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em]">
                YOUR TIME. YOUR STYLE.
              </p>

              <p className="noir-serif mt-2 text-3xl">
                Made to feel good.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* DESKTOP SCROLL INDICATOR */}
      <a
        href="#about"
        className="noir-container relative z-10 hidden items-center gap-3 pb-7 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#707570] md:flex"
      >
        Scroll to explore
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
