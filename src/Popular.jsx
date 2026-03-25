import React from "react";
import { motion } from "framer-motion";

const posts = [
  {
    title: "Building an Expense Tracker",
    desc: "Learn how to build a React Expense Tracker to manage your budget efficiently.",
  },
  {
    title: "React Tips & Tricks",
    desc: "Improve your React skills with these 10 powerful tips from experienced developers.",
  },
  {
    title: "Starting Your Developer Career",
    desc: "A step-by-step guide for beginners to get started in software development.",
  },
];

function Popular() {
  return (
    <section className="bg-black py-24 px-6 md:px-10 text-white min-h-screen">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-16 text-center"
      >
        Popular Posts
      </motion.h2>

      {/* Posts Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {posts.map((post, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 30px rgba(0,0,0,0.5)" }}
            className="bg-[#13293d] p-8 rounded-2xl shadow-lg cursor-pointer transition-transform duration-300"
          >
            <h3 className="text-xl font-bold mb-4">{post.title}</h3>
            <p className="text-gray-300 mb-6">{post.desc}</p>
            <span className="text-blue-500 font-semibold hover:underline">
              Read More →
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Popular;