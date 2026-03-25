import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { FaUserCircle, FaSearch, FaBell, FaComments } from "react-icons/fa";

function Navbar() {

  const navigate = useNavigate()
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem("user"))
  const [open, setOpen] = useState(false)

  const navRef = useRef([])
  const [indicatorStyle, setIndicatorStyle] = useState({})

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/aboutee" },

    { name: "Developers", path: "/developers" },
    { name: "Sessions", path: "/sessions" },
    { name: "FAQ", path: "/about" },
  ]

  // 🔥 MOVE INDICATOR ON CLICK / ROUTE CHANGE
  useEffect(() => {
    const activeIndex = navLinks.findIndex(
      (link) => link.path === location.pathname
    )

    const el = navRef.current[activeIndex]

    if (el) {
      setIndicatorStyle({
        width: el.offsetWidth + "px",
        left: el.offsetLeft + "px",
      })
    }
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem("user")
    navigate("/")
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-16 py-4 bg-[#13293d]/80 backdrop-blur-xl border-b border-white/10 text-white">

      <div className="flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold">
          DevConnect
        </Link>

        {/* NAV LINKS */}
        <div className="relative hidden md:flex items-center gap-10">

          {/* 🔥 MOVING INDICATOR */}
          <span
            className="absolute bottom-0 h-[3px] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-500"
            style={indicatorStyle}
          ></span>

          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              ref={(el) => (navRef.current[index] = el)}
              className={`relative pb-1 transition ${
                location.pathname === link.path
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}

        </div>

        {/* RIGHT SIDE */}
        <div className="hidden md:flex items-center gap-6">

          {user ? (
            <>
              {[].map((Icon, i) => (
                <Icon
                  key={i}
                  className="text-lg cursor-pointer hover:scale-125 hover:text-cyan-400 transition duration-300"
                />
              ))}

              <div className="relative">
                <div
                  onClick={() => setOpen(!open)}
                  className="cursor-pointer"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <FaUserCircle className="text-3xl" />
                  )}
                </div>

                {/* DROPDOWN */}
                <div
                  className={`absolute right-0 mt-4 w-56 bg-[#0b0f19]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 transition-all duration-300 ${
                    open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                  }`}
                >
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-gray-400 mb-3">{user.email}</p>

                  <button
                    onClick={() => navigate("/Profile")}
                    className="block w-full text-left hover:bg-white/10 px-2 py-1 rounded"
                  >
                    Profile
                  </button>

                  <button
                    onClick={handleLogout}
                    className="block w-full text-left text-red-400 hover:bg-red-500/20 px-2 py-1 rounded"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link to="/signup">
                <button className="px-6 py-2 bg-indigo-600 rounded-md">
                  Signup
                </button>
              </Link>

              <Link to="/login">
                <button className="px-6 py-2 border border-slate-400 rounded-md">
                  Login
                </button>
              </Link>
            </>
          )}

        </div>

      </div>
    </nav>
  )
}

export default Navbar