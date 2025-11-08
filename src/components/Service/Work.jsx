import { motion } from "framer-motion";
import flowchart from "../../assets/flowchart.png";

export default function Work() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto text-left md:text-left">
        {/* Judul dengan animasi */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-8 leading-snug"
        >
          <span className="text-orange-500">Cara </span>
          <span className="text-black">Lucka Bekerjasama</span>
        </motion.h2>
      </div>

      {/* Gambar Flowchart dengan animasi */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex justify-center mt-15 md:mt-20"
      >
        <img
          src={flowchart}
          alt="Flowchart Cara Lucka Bekerjasama"
          className="w-full sm:w-11/12 md:w-4/5 lg:w-3/4 h-auto object-contain"
        />
      </motion.div>
    </section>
  );
}
