import heroImage from "../../assets/hero.jpg";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  // Efek parallax sederhana pada background
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 80]); // gambar bergeser saat scroll

  return (
    <section className="relative h-screen overflow-hidden flex items-center justify-center text-white">
      {/* Background hero dengan efek parallax */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
          y,
        }}
      />

      {/* Overlay gelap agar teks jelas */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Isi hero */}
      <div className="relative text-center z-10 px-6">
        <motion.h1
          className="md:text-8xl text-5xl font-extrabold mb-6"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Your Partner in Digital Success
        </motion.h1>

        <motion.p
          className="text-lg max-w-xl mx-auto text-gray-200"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Bukan sekadar agency, tapi tim kreatif yang siap mengangkat brand Anda ke level berikutnya.
        </motion.p>

      </div>
    </section>
  );
}
