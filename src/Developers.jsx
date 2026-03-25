import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

export default function Developers() {
  const [developers, setDevelopers] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true) 

  const API_URL = "http://localhost:3000"

  useEffect(() => {
    const fetchDevelopers = () => {
      fetch(`${API_URL}/developers`)
        .then(res => res.json())
        .then(data => {
          setDevelopers(data)
          setLoading(false)
        })
        .catch(() => setLoading(false))
    }

    fetchDevelopers()
    const interval = setInterval(fetchDevelopers, 1000) // faster live update
    return () => clearInterval(interval)
  }, [])

  const filteredDevelopers = developers.filter(dev =>
    (dev.name + dev.role).toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <div className="w-24 h-24 border-4 border-t-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <motion.div className="bg-black min-h-screen text-white px-8 py-24" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      <h1 className="text-4xl md:text-5xl font-bold mb-10 text-center text-white">Find Developers</h1>

      <div className="max-w-xl mx-auto mb-10">
        <input
          type="text"
          placeholder="Search developers or skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-gray-800 border border-indigo-600 rounded-full px-6 py-3 outline-none text-white placeholder-white focus:ring-2 focus:ring-indigo-600 transition"
        />
      </div>

      <p className="text-white mb-6 text-center">
        Found {filteredDevelopers.length} developer{filteredDevelopers.length !== 1 && 's'}
      </p>

      <motion.div className="grid md:grid-cols-3 gap-8" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.15 } } }}>
        {filteredDevelopers.map(dev => (
          <motion.div key={dev.id} className="bg-gray-800 p-8 rounded-2xl border border-indigo-700/40 hover:border-indigo-500 transition shadow-lg hover:shadow-indigo-900/40" variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}>
            <div className="flex justify-center mb-6">
              <img src={dev.avatar || "https://via.placeholder.com/150"} alt={dev.name} className="w-28 h-28 rounded-full border-2 border-indigo-600 shadow-md" />
            </div>

            <h2 className="text-xl font-semibold text-center text-white">{dev.name}</h2>
            <p className="text-indigo-300 text-center mt-2">{dev.role}</p>

            <div className="flex justify-center mt-3">
              <span className="bg-indigo-600 px-4 py-1 rounded-full text-sm font-medium">${dev.rate}/hr</span>
            </div>

            <Link to={`/developers/${dev.id}`}>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-6 w-full bg-gradient-to-r from-indigo-600 to-indigo-500 py-3 rounded-full font-semibold hover:opacity-90 transition cursor-pointer shadow-lg">
                View Profile
              </motion.button>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {filteredDevelopers.length === 0 && (
        <motion.p className="text-indigo-300 text-center mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          No developers found
        </motion.p>
      )}
    </motion.div>
  )
}