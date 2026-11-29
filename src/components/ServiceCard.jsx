
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ServiceCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group border border-white/10 bg-[#111] p-8 hover:border-[#c9a45c]/60 transition duration-500"
    >
      <div className="flex justify-between items-start">
        <span className="text-[#c9a45c] text-xs tracking-widest">
          0{index + 1}
        </span>
        <ArrowUpRight
          size={20}
          className="text-gray-600 group-hover:text-[#c9a45c] transition"
        />
      </div>

      <p className="text-gray-500 text-xs uppercase tracking-widest mt-10">
        {service.category}
      </p>

      <h3 className="font-serif text-2xl mt-3 group-hover:text-[#c9a45c] transition">
        {service.name}
      </h3>

      <p className="text-gray-500 text-sm leading-7 mt-4 min-h-14">
        {service.description}
      </p>

      <div className="border-t border-white/10 mt-7 pt-5 flex justify-between items-center">
        <span className="text-[#c9a45c] text-sm">{service.price}</span>
        <a href="#booking" className="text-xs uppercase tracking-widest text-gray-400 hover:text-white">
          Enquire
        </a>
      </div>
    </motion.div>
  );
}
