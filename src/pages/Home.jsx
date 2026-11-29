
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import AnnouncementBar from "../components/AnnouncementBar";
import Navbar from "../components/Navbar";
import Hero3D from "../components/Hero3D";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import FAQ from "../components/FAQ";
import Location from "../components/Location";
import BookingCTA from "../components/BookingCTA";
import FloatingActions from "../components/FloatingActions";
import Footer from "../components/Footer";

import { salon } from "../data/salon";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#FFFFFF] text-[#242624]">
      <AnnouncementBar />

      <Navbar />

      {/* HOME */}
      <div id="home">
        <Hero3D />
      </div>

      {/* ABOUT */}
      <section
        id="about"
        className="noir-container py-24 md:py-32"
      >
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <span className="noir-eyebrow text-[#A98555]">
              A LITTLE ABOUT US
            </span>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="noir-serif mt-6 text-5xl leading-[1.05] md:text-7xl"
            >
              More than a haircut.
              <span className="text-[#A98555]">
                {" "}A little self-care.
              </span>
            </motion.h2>
          </div>

          <div className="max-w-lg pb-2">
            <p className="text-base leading-8 text-[#77736C]">
              At {salon.name}, we believe everyone deserves to feel
              confident and comfortable. From everyday grooming to a
              fresh new look, we're here to make salon care welcoming
              for the whole family.
            </p>

            <a
              href="#services"
              className="noir-link mt-7 inline-flex items-center gap-3 text-xs font-semibold tracking-widest"
            >
              DISCOVER OUR SERVICES
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* BRAND MARQUEE */}
      <section className="overflow-hidden border-y border-[#242624]/15 py-5">
        <div className="noir-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-10"
              aria-hidden={index === 1}
            >
              {[
                "STYLE",
                "CARE",
                "CONFIDENCE",
                "EVERYONE",
                "EVERY FAMILY",
              ].map((item) => (
                <span
                  key={item}
                  className="noir-serif flex items-center gap-10 text-3xl text-[#8A725D] md:text-4xl"
                >
                  {item}
                  <span className="h-2 w-2 rounded-full bg-[#A98555]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <Services />

      {/* WHY CHOOSE US */}
      <WhyChooseUs />

      {/* GALLERY */}
      <Gallery />

      {/* REVIEWS */}
      <section id="reviews">
        <Reviews />
      </section>

      {/* FAQ */}
      <FAQ />

      {/* CONTACT / LOCATION */}
      <section id="contact">
        <Location />
      </section>

      {/* BOOKING */}
      <BookingCTA />

      {/* FOOTER */}
      <Footer />

      {/* FLOATING ACTIONS */}
      <FloatingActions />
    </main>
  );
}
