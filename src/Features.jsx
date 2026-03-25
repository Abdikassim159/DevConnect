import { Users, Code, Lightbulb, Trophy, Rocket, Star } from "lucide-react"
import { useEffect, useState } from "react"

export default function Features() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    setTimeout(() => setShow(true), 200)
  }, [])

  const features = [
    {
      icon: <Users size={40} className="text-blue-400" />,
      title: "Collaborate Seamlessly",
      desc: "Connect with developers worldwide and bring your ideas to life together."
    },
    {
      icon: <Code size={40} className="text-purple-400" />,
      title: "Share Your Code",
      desc: "Showcase your best snippets and get real feedback."
    },
    {
      icon: <Lightbulb size={40} className="text-cyan-400" />,
      title: "Share Knowledge",
      desc: "Express your thoughts through posts, images, videos, or embedded code."
    },
    {
      icon: <Trophy size={40} className="text-yellow-400" />,
      title: "Climb the Ranks",
      desc: "Earn achievements and gain recognition for your contributions."
    },
    {
      icon: <Rocket size={40} className="text-pink-400" />,
      title: "Showcase Projects",
      desc: "Present your work beautifully with live and visual previews."
    },
    {
      icon: <Star size={40} className="text-green-400" />,
      title: "Stay Inspired",
      desc: "Follow top devs and explore trending technologies."
    }
  ]

  return (
    <section className="relative bg-black py-24 px-6 text-white overflow-hidden">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute w-[500px] h-[500px] bg-blue-500 opacity-10 blur-3xl rounded-full top-[-100px] left-[-100px]"></div>
      <div className="absolute w-[400px] h-[400px] bg-cyan-500 opacity-10 blur-3xl rounded-full bottom-[-100px] right-[-100px]"></div>

      {/* ✨ TITLE */}
      <div
        className={`text-center mb-20 transition-all duration-1000 ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6">
          Empowering Developers Worldwide
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Everything you need to connect, collaborate, and grow as a developer.
        </p>
      </div>

      {/* 💎 CARDS */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {features.map((item, index) => (
          <div
            key={index}
            className={`group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-3 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/20 ${
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >

            {/* ICON */}
            <div className="mb-6 transform transition duration-300 group-hover:scale-110">
              {item.icon}
            </div>

            {/* TITLE */}
            <h3 className="text-xl font-semibold mb-3">
              {item.title}
            </h3>

            {/* DESC */}
            <p className="text-gray-400 text-sm leading-relaxed">
              {item.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}