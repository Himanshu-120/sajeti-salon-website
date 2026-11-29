
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { salon } from "../data/salon";

export default function Location() {
  return (
    <section className="noir-container py-16 sm:py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">

        {/* Location Information */}
        <div>
          <span className="noir-eyebrow text-[#A98555]">
            COME SAY HELLO
          </span>

          <h2 className="noir-serif mt-5 text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
            Your neighbourhood salon.
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#707570]">
            Find us, check our timings and get in touch before your visit.
            We'd love to welcome you.
          </p>

          {/* Details */}
          <div className="mt-9 space-y-7">

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A98555]/10">
                <MapPin className="text-[#A98555]" size={20} />
              </div>

              <div className="min-w-0 pt-1">
                <p className="text-xs font-bold tracking-widest text-[#242624]">
                  ADDRESS
                </p>

                <p className="mt-2 text-sm leading-6 text-[#707570]">
                  {salon.address}
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A98555]/10">
                <Clock className="text-[#A98555]" size={20} />
              </div>

              <div className="min-w-0 pt-1">
                <p className="text-xs font-bold tracking-widest text-[#242624]">
                  OPENING HOURS
                </p>

                <p className="mt-2 text-sm text-[#707570]">
                  {salon.openingHours}
                </p>

                <p className="mt-1 text-xs text-[#8A918B]">
                  Please call to confirm availability.
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A98555]/10">
                <Phone className="text-[#A98555]" size={20} />
              </div>

              <div className="min-w-0 pt-1">
                <p className="text-xs font-bold tracking-widest text-[#242624]">
                  CALL US
                </p>

                <a
                  href={`tel:+${salon.phone}`}
                  className="mt-2 inline-block text-sm text-[#707570] transition-colors hover:text-[#A98555]"
                >
                  +{salon.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Directions Button */}
          <a
            href={salon.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#34483B] bg-[#34483B] px-6 py-3 !text-white text-xs font-bold tracking-widest shadow-sm transition-all duration-300 hover:border-[#283A30] hover:bg-[#283A30] hover:!text-white hover:shadow-md active:scale-[0.97]"
          >
            <Navigation size={16} />

            GET DIRECTIONS

            <span className="flex items-center justify-center">
              <span className="sr-only">Open Google Maps</span>
              <Navigation
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </a>
        </div>

        {/* Location Visual */}
        <a
          href={salon.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[#E7E9E6] bg-[#F5F6F4] shadow-sm transition-shadow duration-300 hover:shadow-lg md:min-h-[480px]"
          aria-label="Open salon location in Google Maps"
        >
          {/* Decorative Map Lines */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute left-1/2 top-0 h-full w-px rotate-[35deg] bg-[#D0D6D0]" />

            <div className="absolute left-1/4 top-0 h-full w-px rotate-[-28deg] bg-[#D0D6D0]" />

            <div className="absolute left-0 top-1/3 h-px w-full rotate-[12deg] bg-[#D0D6D0]" />

            <div className="absolute left-0 top-2/3 h-px w-full rotate-[-9deg] bg-[#D0D6D0]" />
          </div>

          {/* Location Marker */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#A98555]/40 bg-[#34483B] text-white shadow-xl transition-transform duration-300 group-hover:-translate-y-2">
              <MapPin size={26} />
            </span>

            <span className="mt-5 rounded-lg border border-[#E7E9E6] bg-white px-6 py-3 text-xs font-bold tracking-widest text-[#242624] shadow-sm">
              FIND NOIR
            </span>

            <span className="mt-3 text-[10px] font-semibold tracking-widest text-[#707570]">
              OPEN DIRECTIONS
            </span>
          </div>

          {/* Bottom Location Label */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/70 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-sm">
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-widest text-[#242624]">
                NOIR · THE SALON STUDIO
              </p>

              <p className="mt-1 truncate text-xs text-[#707570]">
                {salon.address}
              </p>
            </div>

            <Navigation
              size={18}
              className="ml-3 shrink-0 text-[#A98555]"
            />
          </div>
        </a>

      </div>
    </section>
  );
}
