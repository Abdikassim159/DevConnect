import React from "react";
import { motion } from "framer-motion";

function Connect() {
  return (
    <section className="py-28 px-6 md:px-10 bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white text-center rounded-t-3xl relative overflow-hidden">

      {/* Animated Floating Circles */}
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute w-40 h-40 bg-cyan-500 rounded-full opacity-20 top-10 left-10 blur-3xl"
      />
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute w-60 h-60 bg-pink-500 rounded-full opacity-20 bottom-10 right-10 blur-3xl"
      />

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-bold mb-6"
      >
        Join DevConnect Today
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-xl md:text-2xl max-w-2xl mx-auto mb-12"
      >
        Connect with developers, share your projects, and grow your skills. Become part of the community!
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="flex flex-col md:flex-row justify-center gap-6"
      >
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 hover:scale-105 transition-transform duration-300">
          Sign Up
        </button>
        <button className="border border-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 hover:scale-105 transition-transform duration-300">
          Learn More
        </button>
      </motion.div>

    </section>
  );
}

export default Connect;