import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6">

        <h1 className="text-2xl font-bold">
          DevConnect
        </h1>

        <div className="flex space-x-8 text-lg">

          <Link
            to="/"
            className="hover:text-gray-200 transition"
          >
            Home
          </Link >

          <Link
            to="/posts"
            className="hover:text-gray-200 transition"
          >
            Posts
          </Link>

          <Link
            to="/profile"
            className="hover:text-gray-200 transition"
          >
            Profile
          </Link>

        </div>

        <div className="space-x-4">

          <button className="px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-200 transition">
            Login
          </button>

          <button className="px-4 py-2 border border-white rounded-lg hover:bg-white hover:text-blue-600 transition">
            Sign Up
          </button>

        </div>

      </nav>




    </div>
  );
}