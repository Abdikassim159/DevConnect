import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Who can participate in DevConnect?",
      answer:
        "University students aged 18 and above can join DevConnect as subcontractors to gain real-world experience and collaborate with businesses. DevConnect is open to businesses looking for tech solutions, students offering development services, and developers seeking collaboration opportunities.",
    },
    {
      question: "How do I become a subcontractor for DevConnect?",
      answer:
        "To become a subcontractor, you need to sign up on DevConnect, create a profile highlighting your skills, and apply to projects that interest you. Make sure your portfolio and experience are visible to businesses.",
    },
    {
      question: "What documents are required for businesses?",
      answer:
        "Businesses are required to provide company registration documents, project briefs, and any relevant legal agreements before posting projects on DevConnect.",
    },
    {
      question: "How are payments handled?",
      answer:
        "Payments are handled securely through the DevConnect platform. Funds are released to the developer/subcontractor once project milestones are completed and approved by the business.",
    },
    {
      question: "How is confidential information protected?",
      answer:
        "DevConnect uses NDA agreements and secure file sharing to ensure that confidential information is protected between businesses and subcontractors.",
    },
    {
      question: "Can I make changes to the project scope?",
      answer:
        "Yes, changes can be requested through the platform. Both the business and the subcontractor must agree to scope changes before they are implemented.",
    },
    {
      question: "Who do I contact for support or queries?",
      answer:
        "For any support or queries, you can contact DevConnect support via the Help Center or email support@devconnect.com.",
    },
  ];

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <motion.div
      className="min-h-screen bg-black text-white px-8 py-24"
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* BACK */}
      <Link
        to="/"
        className="text-indigo-400 hover:text-indigo-300 transition"
      >
        &larr; Back to Home
      </Link>

      {/* TITLE */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold my-8 text-indigo-400"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Frequently Asked Questions
      </motion.h1>

      {/* FAQ LIST */}
      <motion.div
        className="space-y-4 max-w-3xl"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
      >
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ scale: 1.01 }}
            className="bg-[#0b0f19] border border-indigo-900/40 rounded-xl overflow-hidden shadow-md hover:shadow-indigo-900/30 transition"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center p-5 text-left"
            >
              <span className="font-semibold text-lg">
                {faq.question}
              </span>

              <span className="text-2xl text-indigo-400">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {activeIndex === index && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.4 }}
                className="px-5 pb-5 text-gray-400 border-t border-indigo-900/30"
              >
                {faq.answer}
              </motion.div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}