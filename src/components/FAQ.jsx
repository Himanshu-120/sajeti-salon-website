
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";

import { faqs } from "../data/faqs";
import { getWhatsAppLink } from "../data/salon";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-[#F5F6F4] py-20 md:py-28">
      <div className="noir-container grid gap-12 md:grid-cols-[0.75fr_1.25fr]">
        <div>
          <span className="noir-eyebrow text-[#A98555]">
            GOOD TO KNOW
          </span>

          <h2 className="noir-serif mt-5 text-5xl leading-tight md:text-6xl">
            A few things you might wonder.
          </h2>

          <p className="mt-5 max-w-sm text-sm leading-7 text-[#77736C]">
            Have another question? Just reach out. We're happy to help.
          </p>

          <a
            href={getWhatsAppLink("Hello! I have a question about NOIR salon.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#34483B] bg-[#34483B] px-6 py-3 text-xs font-bold tracking-widest !text-white shadow-sm transition-all duration-300 hover:border-[#283A30] hover:bg-[#283A30] hover:!text-white active:scale-[0.97]"
          >
            <span className="!text-white">ASK A QUESTION</span>
            <ArrowUpRight size={16} className="shrink-0 !text-white" />
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#242624]/15 bg-white">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-[#242624]/10 last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-6 text-left transition-colors duration-200 hover:bg-[#F5F6F4] sm:px-7"
                >
                  <span className="noir-serif text-lg text-[#242624] sm:text-xl md:text-2xl">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#34483B] bg-[#34483B] text-white"
                        : "border-[#242624]/20 bg-white text-[#34483B]"
                    }`}
                  >
                    <Plus size={18} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-5 pb-6 pr-12 text-sm leading-7 text-[#77736C] sm:px-7">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
