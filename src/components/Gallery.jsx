
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200&auto=format&fit=crop&q=85",
    alt: "Professional men's haircut at a barber salon",
    label: "THE CUT",
  },
  {
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&auto=format&fit=crop&q=85",
    alt: "Modern men's barbershop interior",
    label: "THE SPACE",
  },
  {
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=1200&auto=format&fit=crop&q=85",
    alt: "Men's grooming and barber styling",
    label: "THE CRAFT",
  },
  {
    src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1200&auto=format&fit=crop&q=85",
    alt: "Men's hairstyle and grooming",
    label: "THE DETAILS",
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const close = () => setSelectedIndex(null);

  const showNext = () => {
    setSelectedIndex((current) => (current + 1) % galleryImages.length);
  };

  const showPrevious = () => {
    setSelectedIndex(
      (current) => (current - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  return (
    <section id="gallery" className="noir-container py-20 md:py-28">
      <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
        <div>
          <span className="noir-eyebrow text-[#A98555]">
            A GLIMPSE INSIDE
          </span>

          <h2 className="noir-serif mt-4 text-5xl md:text-7xl">
            The salon edit.
          </h2>
        </div>

        <p className="max-w-sm text-sm leading-7 text-[#707570]">
          A look at men's grooming, sharp cuts and the salon experience.
          These are sample images until the salon's own photographs are added.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-5">
        {galleryImages.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`View image: ${item.alt}`}
            className={`group noir-image relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-[#F5F6F4] text-left ${
              index === 0
                ? "md:col-span-7"
                : index === 1
                  ? "md:col-span-5 md:mt-14"
                  : index === 2
                    ? "md:col-span-5"
                    : "md:col-span-7 md:-mt-14"
            }`}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="h-[210px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04] sm:h-[260px] md:h-[390px]"
            />

            <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/50 via-transparent to-transparent p-3 opacity-100 transition-opacity md:p-6 md:opacity-0 md:group-hover:opacity-100">
              <span className="text-[10px] font-bold tracking-[0.18em] text-white">
                {item.label}
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#242624]">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-9 flex justify-end md:mt-10">
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="noir-link inline-flex items-center gap-3 text-xs font-bold tracking-widest"
        >
          FOLLOW OUR JOURNEY
          <ArrowUpRight size={16} />
        </a>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171815]/95 p-4 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image preview"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close image preview"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 text-white transition-colors hover:bg-white hover:text-[#242624]"
            >
              <X size={21} />
            </button>

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-white/30 text-white transition-colors hover:bg-white hover:text-[#242624] md:left-8"
            >
              <ArrowLeft size={19} />
            </button>

            <motion.img
              key={galleryImages[selectedIndex].src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              src={galleryImages[selectedIndex].src}
              alt={galleryImages[selectedIndex].alt}
              className="max-h-[82vh] max-w-[85vw] rounded-lg object-contain"
            />

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg border border-white/30 text-white transition-colors hover:bg-white hover:text-[#242624] md:right-8"
            >
              <ArrowRight size={19} />
            </button>

            <p className="absolute bottom-5 text-center text-xs tracking-widest text-white/75">
              {selectedIndex + 1} / {galleryImages.length} —{" "}
              {galleryImages[selectedIndex].label}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
