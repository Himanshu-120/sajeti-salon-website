
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Search,
  Scissors,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { services, serviceCategories } from "../data/services";
import { getWhatsAppLink } from "../data/salon";

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return services.filter((service) => {
      const matchesCategory =
        activeCategory === "all" ||
        service.category === activeCategory;

      const matchesSearch =
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("all");
  };

  return (
    <section
      id="services"
      className="bg-[#F5F6F4] py-16 sm:py-20 md:py-28"
    >
      <div className="noir-container">

        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <span className="noir-eyebrow text-[#A98555]">
              FIND YOUR SERVICE
            </span>

            <h2 className="noir-serif mt-4 max-w-2xl text-4xl leading-[1.08] sm:text-5xl md:text-7xl">
              A little care goes a long way.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#707570]">
              Explore grooming and beauty services for every member
              of your family.
            </p>
          </div>

          {/* Search */}
          <div className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-[#E7E9E6] bg-white px-4 transition-colors focus-within:border-[#A98555] md:max-w-[280px]">
            <Search
              size={18}
              className="shrink-0 text-[#707570]"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search services..."
              aria-label="Search services"
              className="w-full min-w-0 bg-transparent py-3 text-sm text-[#242624] outline-none placeholder:text-[#8C918C]"
            />

            {search.length > 0 && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                title="Clear search"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#707570] transition-colors hover:bg-[#F5F6F4] hover:text-[#242624]"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="-mx-1 mt-9 flex gap-2 overflow-x-auto px-1 pb-3 md:mt-12 md:flex-wrap md:overflow-visible">
          {serviceCategories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={`min-h-11 shrink-0 rounded-xl border px-5 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-[0.97] ${
                  isActive
                    ? "border-[#34483B] bg-[#34483B] text-white shadow-sm"
                    : "border-[#E0E3DF] bg-white text-[#514F49] hover:border-[#A98555] hover:bg-[#FAFAF8]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="mt-5 flex items-center justify-between border-b border-[#242624]/15 pb-3">
          <p className="text-xs text-[#707570]">
            {filteredServices.length}{" "}
            {filteredServices.length === 1 ? "service" : "services"} found
          </p>

          {(search || activeCategory !== "all") && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-lg px-2 py-1 text-xs font-semibold text-[#34483B] underline underline-offset-4 transition-colors hover:text-[#A98555]"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Services List */}
        <div className="mt-3 grid gap-x-10 md:grid-cols-2">
          <AnimatePresence initial={false}>
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    opacity: { duration: 0.2 },
                    y: { duration: 0.25 },
                    layout: { duration: 0.25 },
                  }}
                  className="border-b border-[#242624]/15 py-6 sm:py-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="noir-serif text-2xl text-[#242624] sm:text-3xl">
                          {service.name}
                        </h3>

                        {service.tag && (
                          <span className="rounded-md bg-[#A98555]/15 px-2 py-1 text-[9px] font-bold tracking-widest text-[#8A6940]">
                            {service.tag}
                          </span>
                        )}
                      </div>

                      <p className="mt-3 max-w-md text-sm leading-6 text-[#707570]">
                        {service.description}
                      </p>

                      <p className="mt-4 text-xs font-semibold text-[#8A725D]">
                        {service.price}
                      </p>
                    </div>

                    {/* Service Enquiry Button */}
                    <a
                      href={getWhatsAppLink(
                        `Hello! I am interested in ${service.name}. Please share the price and appointment details.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire about ${service.name}`}
                      className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#A98555]/50 bg-white text-[#34483B] shadow-sm transition-colors duration-300 hover:border-[#34483B] hover:bg-[#34483B] hover:text-white active:scale-95"
                    >
                      <ArrowUpRight
                        size={19}
                        strokeWidth={2}
                        className="!block !visible !opacity-100 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                </motion.article>
              ))
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="col-span-full py-16 text-center"
              >
                <Scissors
                  className="mx-auto text-[#A98555]"
                  size={30}
                />

                <h3 className="noir-serif mt-4 text-2xl text-[#242624]">
                  No services found
                </h3>

                <p className="mt-2 text-sm text-[#707570]">
                  Try another search or select a different category.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl border border-[#34483B] bg-[#34483B] px-5 py-3 text-xs font-bold tracking-widest text-white transition-colors duration-200 hover:bg-[#202321] active:scale-95"
                >
                  VIEW ALL SERVICES
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Help CTA */}
        <div className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-[#E7E9E6] bg-white p-5 shadow-sm sm:p-7 md:flex-row md:items-center">

          <div className="max-w-xl">
            <p className="text-base font-semibold text-[#242624]">
              Need help choosing?
            </p>

            <p className="mt-2 text-sm leading-6 text-[#707570]">
              Not sure which service is right for you? Contact us and
              we'll help you choose.
            </p>
          </div>

          {/* ASK US Button */}
          <a
            href={getWhatsAppLink(
              "Hello! Please help me choose a suitable salon service."
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ask us about salon services on WhatsApp"
            className="group !inline-flex min-h-12 !items-center !justify-center gap-3 self-start !rounded-xl !border-2 !border-[#34483B] !bg-white px-7 py-3 !text-[#34483B] shadow-sm transition-colors duration-300 hover:!border-[#34483B] hover:!bg-[#34483B] hover:!text-white active:scale-[0.97] sm:self-auto"
          >
            <span className="!visible !opacity-100 text-xs font-bold tracking-widest">
              ASK US
            </span>

            <ArrowUpRight
              size={18}
              strokeWidth={2}
              className="!block !visible !opacity-100 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

      </div>
    </section>
  );
}
