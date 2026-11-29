import { motion } from "framer-motion";
import {
  HeartHandshake,
  ShieldCheck,
  Wallet,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: HeartHandshake,
    number: "01",
    title: "Personal Care",
    description:
      "We take time to understand the look and service you're comfortable with.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Clean & Comfortable",
    description:
      "A welcoming salon environment with attention to cleanliness and care.",
  },
  {
    icon: Wallet,
    number: "03",
    title: "Everyday Value",
    description:
      "Salon services designed to make regular grooming more accessible.",
  },
  {
    icon: Users,
    number: "04",
    title: "For The Whole Family",
    description:
      "A friendly place for men, women and children to feel at ease.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#242624] py-24 text-[#FFFFFF] md:py-32">
      <div className="noir-container">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="noir-eyebrow text-[#D4A58F]">
              THE NOIR DIFFERENCE
            </span>

            <h2 className="noir-serif mt-5 text-5xl leading-[1.08] md:text-6xl">
              Good care.
              <br />
              No fuss.
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#C9BBA8]">
              We believe a salon visit should feel simple, comfortable and
              welcoming — every single time.
            </p>
          </div>

          <div className="grid gap-x-8 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  key={benefit.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="border-t border-white/20 py-7"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={23} className="text-[#D4A58F]" />
                    <span className="text-[10px] tracking-widest text-[#BDB8AE]">
                      {benefit.number}
                    </span>
                  </div>

                  <h3 className="noir-serif mt-7 text-2xl">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#C9BBA8]">
                    {benefit.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}