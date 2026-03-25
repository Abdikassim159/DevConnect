import React from 'react'
import { motion } from "framer-motion";

function Community() {

  const developers = [
    {
      name: "Abdi Kassim",
      role: "Frontend Developer",
      skills: "React | JavaScript | Tailwind",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQctGtAO1r-ePTC4KZL66OZDNnkotnhUctFwQ&s"
    },
    {
      name: "Sarah Hassan",
      role: "Full Stack Developer",
      skills: "React | Node | MongoDB",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSwKH4HClhE6BepeVINr_gqWovqlzjTWR0PA&s"
    },
    {
      name: "Mohamed Noor",
      role: "Backend Developer",
      skills: "Python | Django | APIs",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD..."
    }
  ];

  return (
    <section className="bg-black py-28 px-6 text-white">

      {/* Title */}
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl font-extrabold text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-12"
      >
        Meet Developers In The Community
      </motion.h2>

      {/* Developer Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {developers.map((dev, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
            className="bg-[#13293d] p-8 rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500 cursor-pointer relative overflow-hidden"
          >
            {/* Glow Circle Animation */}
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-30 blur-3xl animate-pulse-slow"></div>

            {/* Developer Image */}
            <img
              src={dev.image}
              alt={dev.name}
              className="w-28 h-28 rounded-full mx-auto mb-5 border-4 border-cyan-400"
            />

            {/* Developer Info */}
            <h3 className="text-xl font-bold mb-1 text-center">{dev.name}</h3>
            <p className="text-gray-400 text-center mb-2">{dev.role}</p>
            <p className="text-sm text-gray-500 text-center">{dev.skills}</p>
          </motion.div>
        ))}

      </div>

    </section>
  )
}

export default Community;