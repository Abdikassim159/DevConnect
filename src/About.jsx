import { motion } from "framer-motion";
import { FaTwitter, FaLinkedin, FaFacebook, FaGlobe } from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 }
  })
};

export default function About() {
  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-20 py-24">

      {/* 🔥 HERO WITH BEAUTIFUL BACKGROUND CARD */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="relative max-w-5xl mx-auto mb-28"
      >
        {/* Glow Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/30 to-purple-600/30 blur-3xl rounded-3xl"></div>

        {/* Card */}
        <div className="relative bg-gray-900/70 backdrop-blur-xl border border-gray-800 rounded-3xl p-12 text-center shadow-2xl">
          
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            We are building the future of{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Developer Collaboration
            </span>
          </h1>

          <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
            DevConnect connects developers with real opportunities,
            mentorship, and collaboration in a modern ecosystem.
          </p>

        </div>
      </motion.div>

      {/* 🔥 PROBLEM → SOLUTION */}
      <div className="grid md:grid-cols-2 gap-12 mb-28">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="bg-gray-900/60 border border-gray-800 p-10 rounded-3xl"
        >
          <h2 className="text-2xl font-bold mb-4 text-red-400">
            🚫 The Problem
          </h2>
          <p className="text-gray-300">
            Developers struggle to gain real-world experience and connect
            with mentors or real opportunities.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate="show"
          className="bg-gray-900/60 border border-gray-800 p-10 rounded-3xl"
        >
          <h2 className="text-2xl font-bold mb-4 text-green-400">
            ✅ Our Solution
          </h2>
          <p className="text-gray-300">
            DevConnect provides a platform to chat, book sessions,
            and collaborate with experienced developers.
          </p>
        </motion.div>

      </div>

      {/* 🔥 NEW PROFESSIONAL SECTION (REPLACES TEAM) */}
      <div className="mb-28">
        <h2 className="text-4xl font-bold text-center mb-14">
          Why DevConnect Stands Out
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {[
            {
              title: "⚡ Fast Connections",
              desc: "Instantly connect with developers without delays."
            },
            {
              title: "🎯 Real Opportunities",
              desc: "Work on real-world projects and gain experience."
            },
            {
              title: "🔒 Trusted Platform",
              desc: "Verified developers and secure interactions."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              animate="show"
              className="bg-gray-900/50 border border-gray-800 p-10 rounded-3xl hover:border-indigo-500 transition"
            >
              <h3 className="text-xl font-bold mb-3 text-indigo-400">
                {item.title}
              </h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}

        </div>
      </div>

      {/* 🔥 CORE VALUES */}
      <div className="mb-28">
        <h2 className="text-4xl font-bold text-center mb-14">
          Our Core Values
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {[
            {
              title: "💡 Innovation",
              desc: "We build modern and scalable solutions."
            },
            {
              title: "🤝 Collaboration",
              desc: "Growth happens through teamwork."
            },
            {
              title: "🚀 Growth",
              desc: "We empower developers to succeed."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              animate="show"
              className="bg-gray-900/50 border border-gray-800 p-10 rounded-3xl"
            >
              <h3 className="text-xl font-bold mb-3 text-indigo-400">
                {item.title}
              </h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}

        </div>
      </div>

      {/* 🔥 IMPACT */}
      <div className="grid md:grid-cols-3 gap-10 text-center mb-28">

        {[
          { number: "1000+", label: "Developers" },
          { number: "500+", label: "Sessions" },
          { number: "300+", label: "Projects" }
        ].map((item, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            custom={i}
            initial="hidden"
            animate="show"
            className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-gray-800 p-10 rounded-3xl"
          >
            <h2 className="text-4xl font-bold">{item.number}</h2>
            <p className="text-gray-400 mt-2">{item.label}</p>
          </motion.div>
        ))}

      </div>

      {/* 🔥 CTA */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="bg-gradient-to-r from-indigo-600 to-purple-600 p-12 rounded-3xl text-center"
      >
        <h2 className="text-3xl font-bold mb-4">
          Join DevConnect 🚀
        </h2>

        <p className="text-gray-200 mb-6">
          Start building, connecting, and growing today.
        </p>

        <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
          Get Started
        </button>
      </motion.div>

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

    </div>

    
  );

  
}

