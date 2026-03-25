import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function SessionPage() {
  const [sessions, setSessions] = useState([]);
  const [filter, setFilter] = useState("upcoming");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedSessions = JSON.parse(localStorage.getItem("sessions")) || [];
    setSessions(storedSessions);
  }, []);

  const filteredSessions = sessions.filter(s => {
    const matchFilter = filter === "all" ? true : s.status === filter;
    const matchSearch = s.developer.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const total = sessions.length;
  const upcoming = sessions.filter(s => s.status === "upcoming").length;
  const pending = sessions.filter(s => s.status === "pending").length;
  const totalCost = sessions.reduce((acc, s) => acc + s.cost, 0);

  return (
    <motion.div
      className="min-h-screen flex bg-black text-white p-10 py-24 px-10"
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >

      {/* SIDEBAR */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-64 border-r border-indigo-900/40 p-6 space-y-4"
      >
        <h2 className="text-xl font-bold mb-4 text-indigo-400">Profile Settings</h2>
        <Link to="#" className="block hover:text-indigo-400 transition">Profile</Link>
        <Link to="#" className="block hover:text-indigo-400 transition">Edit Profile</Link>
        <Link to="#" className="block hover:text-indigo-400 transition">Session History</Link>
        <Link to="#" className="block text-indigo-400 font-semibold">Upcoming Sessions</Link>
        <Link to="#" className="block hover:text-indigo-400 transition">Chats</Link>
        <Link to="#" className="block hover:text-indigo-400 transition">Wallet</Link>
      </motion.div>

      {/* MAIN */}
      <div className="flex-1 p-6 space-y-8">

        <h1 className="text-4xl font-bold mb-2 text-indigo-400">
          Upcoming Sessions
        </h1>

        <p className="text-gray-400 mb-6">
          Manage and track your scheduled mentoring sessions
        </p>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-6 mb-6">

          {[ 
            { label: "Total Sessions", value: total },
            { label: "Upcoming", value: upcoming },
            { label: "Pending", value: pending },
            { label: "Total Cost", value: `$${totalCost}` }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#0b0f19] p-6 rounded-xl border border-indigo-900/40 shadow-md hover:shadow-indigo-900/30 transition"
            >
              <p className="text-gray-400">{item.label}</p>
              <h3 className="text-2xl font-bold text-indigo-400">{item.value}</h3>
            </motion.div>
          ))}

        </div>

        {/* SEARCH */}
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by developer..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 p-3 rounded bg-[#0b0f19] border border-indigo-900/40 text-white outline-none focus:ring-2 focus:ring-indigo-600 transition"
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="p-3 rounded bg-[#0b0f19] border border-indigo-900/40 text-white"
          >
            <option value="all">All Status</option>
            <option value="upcoming">Upcoming</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* SESSION LIST */}
        <motion.div
          className="space-y-4"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {filteredSessions.length > 0 ? (
            filteredSessions.map(s => (
              <motion.div
                key={s.id}
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.02 }}
                className="bg-[#0b0f19] p-5 rounded-xl border border-indigo-900/40 flex justify-between items-center hover:shadow-indigo-900/30 transition"
              >
                <div>
                  <h3 className="font-bold text-lg text-indigo-400">
                    {s.developer}
                  </h3>
                  <p className="text-gray-400">{s.date} at {s.time}</p>
                  <p className="text-gray-500 text-sm capitalize">
                    Status: {s.status}
                  </p>
                </div>

                <div className="font-bold text-indigo-400 text-lg">
                  ${s.cost}
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-gray-400">No sessions found.</p>
          )}
        </motion.div>

      </div>
    </motion.div>
  );
}