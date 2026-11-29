
import { ArrowUpRight, MessageCircle, Star } from "lucide-react";
import { salon, getWhatsAppLink } from "../data/salon";

export default function Reviews() {
  return (
    <section className="noir-container py-24 md:py-28">
      <div className="grid gap-10 border-y border-[#242624]/15 py-12 md:grid-cols-[1fr_1fr] md:items-center md:py-16">
        <div>
          <span className="noir-eyebrow text-[#A98555]">
            YOUR WORDS MATTER
          </span>

          <h2 className="noir-serif mt-5 text-5xl leading-tight md:text-6xl">
            Have you visited us?
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#707570]">
            Your feedback helps us improve and helps other families discover
            our salon. Share your experience with us.
          </p>
        </div>

        <div className="rounded-2xl border border-[#242624]/15 bg-[#F5F6F4] p-7 md:p-10">
          <div className="flex items-center gap-2 text-[#A98555]">
            <Star size={19} />
            <span className="noir-eyebrow text-[#8A725D]">
              CUSTOMER FEEDBACK
            </span>
          </div>

          <h3 className="noir-serif mt-5 text-3xl">
            Every experience counts.
          </h3>

          <p className="mt-3 text-sm leading-6 text-[#77736C]">
            Visited NOIR? Let us know how we did by sharing an honest
            review on Google.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={salon.reviews}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#34483B] bg-[#34483B] px-5 py-3 text-xs font-bold tracking-widest !text-white shadow-sm transition-all duration-300 hover:border-[#283A30] hover:bg-[#283A30] hover:!text-white active:scale-[0.97]"
            >
              <Star size={15} className="shrink-0 !text-white" />
              <span className="!text-white">WRITE A REVIEW</span>
              <ArrowUpRight size={15} className="shrink-0 !text-white" />
            </a>

            <a
              href={getWhatsAppLink(
                "Hello! I would like to share feedback about my salon visit."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-[#34483B] bg-white px-5 py-3 text-xs font-bold tracking-widest !text-[#34483B] shadow-sm transition-all duration-300 hover:border-[#34483B] hover:bg-[#34483B] hover:!text-white active:scale-[0.97]"
            >
              <MessageCircle size={15} className="shrink-0" />
              <span>SEND FEEDBACK</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
