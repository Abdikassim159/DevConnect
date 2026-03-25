import React from "react";
import { FaTwitter, FaLinkedin, FaFacebook, FaGlobe } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#0d1117] text-gray-400 relative overflow-hidden">

      {/* Floating gradient circles for subtle animation */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute w-40 h-40 bg-blue-600 rounded-full opacity-10 top-0 left-10 blur-3xl"
      />
      <motion.div 
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="absolute w-60 h-60 bg-purple-500 rounded-full opacity-10 bottom-0 right-10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">

        {/* LOGO / ABOUT */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">DevConnect</h2>
          <p className="text-sm">
            Connecting developers with clients for mentorship, collaboration, and real-world coding sessions.
          </p>
        </motion.div>

        {/* PLATFORM */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h3 className="text-white font-semibold mb-4">Platform</h3>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer transition-colors duration-300">Find Developers</li>
            <li className="hover:text-white cursor-pointer transition-colors duration-300">Book Sessions</li>
            <li className="hover:text-white cursor-pointer transition-colors duration-300">How It Works</li>
            <li className="hover:text-white cursor-pointer transition-colors duration-300">Pricing</li>
          </ul>
        </motion.div>

        {/* SUPPORT */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.4 }}
        >
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer transition-colors duration-300">Help Center</li>
            <li className="hover:text-white cursor-pointer transition-colors duration-300">FAQ</li>
            <li className="hover:text-white cursor-pointer transition-colors duration-300">Contact Us</li>
          </ul>
        </motion.div>

        {/* SOCIAL */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, delay: 0.6 }}
        >
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4 text-lg">
            <a href="#" className="hover:text-white transition-colors duration-300"><FaGlobe /></a>
            <a href="#" className="hover:text-white transition-colors duration-300"><FaTwitter /></a>
            <a href="#" className="hover:text-white transition-colors duration-300"><FaLinkedin /></a>
            <a href="#" className="hover:text-white transition-colors duration-300"><FaFacebook /></a>
          </div>
        </motion.div>

      </div>

      {/* BOTTOM */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="border-t border-gray-800 py-6 text-center text-sm relative z-10"
      >
        © {new Date().getFullYear()} DevConnect. All rights reserved.
      </motion.div>

    </footer>
  );
}