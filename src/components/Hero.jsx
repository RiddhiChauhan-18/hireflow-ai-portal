import { motion } from "framer-motion";

function Hero({ startApp }) {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight"
      >
        Smart Hiring <br />
        Starts Here 🚀
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-600 mt-6 max-w-2xl text-lg"
      >
        HireFlow is a modern AI-inspired hiring portal built with React,
        designed for seamless candidate applications and smooth user experience.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={startApp}
        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl shadow-xl text-lg"
      >
        Apply Now →
      </motion.button>

    </section>
  );
}

export default Hero;