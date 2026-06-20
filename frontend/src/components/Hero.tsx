import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="bg-linear-to-r from-orange-500 to-yellow-400 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 text-white">
        <div className="inline-block bg-white/20 px-4 py-2 rounded-full mb-6 text-sm">
          Online • 4 Weeks • Ages 8–14
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          AI & Robotics
          <br />
          Summer Workshop
        </motion.h1>

        <p className="max-w-2xl text-lg md:text-xl mb-8">
          Learn Artificial Intelligence and Robotics through exciting hands-on
          projects designed especially for young innovators.
        </p>

        <div className="flex flex-wrap gap-4 mb-8">
          <div className="bg-white/20 px-4 py-2 rounded-full">₹2,999</div>

          <div className="bg-white/20 px-4 py-2 rounded-full">
            Starts 15 July 2026
          </div>
        </div>

        <a
          href="#register"
          className="bg-white text-orange-500 px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition"
        >
          Enroll Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
