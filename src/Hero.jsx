import React, { useEffect, useState } from "react";

function Hero() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 200);
  }, []);

  return (
    <section className="relative min-h-screen bg-black text-white flex items-center overflow-hidden px-6 md:px-16">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute w-[600px] h-[600px] bg-cyan-500 opacity-20 rounded-full blur-3xl animate-pulse top-[-150px] left-[-150px]"></div>
      <div className="absolute w-[500px] h-[500px] bg-blue-500 opacity-20 rounded-full blur-3xl animate-pulse bottom-[-150px] right-[-150px]"></div>

      {/* GRID EFFECT */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,white_1px,transparent_1px)] [background-size:40px_40px] opacity-10"></div>

      {/* LEFT SIDE */}
      <div
        className={`flex-1 z-10 transform transition-all duration-1000 ${
          show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent leading-tight mb-6">
          Connect With <br /> Developers 🚀
        </h1>

        <p className="text-gray-300 text-lg md:text-xl max-w-xl leading-relaxed">
          DevConnect is a platform where developers share knowledge,
          connect with other programmers and build amazing projects together.
        </p>

        <p className="mt-8 text-sm text-gray-500 animate-pulse">
          Build • Connect • Grow
        </p>
      </div>

      {/* RIGHT SIDE (ANIMATED UI) */}
      <div
        className={`flex-1 hidden md:flex justify-center relative transform transition-all duration-1000 delay-300 ${
          show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
        }`}
      >

        {/* MAIN CARD */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 w-80 shadow-2xl">

          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-cyan-400 animate-pulse"></div>
            <div>
              <p className="font-semibold">Frontend Developer</p>
              <p className="text-sm text-gray-400">React • Tailwind</p>
            </div>
          </div>

          <p className="text-gray-300 text-sm mb-4">
            “Looking for backend dev to build something amazing together 🚀”
          </p>

          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-cyan-400 animate-pulse"></div>
          </div>
        </div>

        {/* FLOATING ELEMENT 1 */}
        <div className="absolute -top-10 -left-10 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm backdrop-blur-md animate-bounce">
          💬 Live Chat
        </div>

        {/* FLOATING ELEMENT 2 */}
        <div className="absolute bottom-0 -right-10 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm backdrop-blur-md animate-pulse">
          🚀 Projects
        </div>

      </div>

    </section>
  );
}

export default Hero;