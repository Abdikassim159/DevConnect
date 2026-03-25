import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ Check if user is already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/profile/upcoming"); // redirect logged-in users
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:3000/users?email=${email}&password=${password}`);
      const data = await res.json();

      if (data.length > 0) {
        // SAVE USER
        localStorage.setItem("user", JSON.stringify(data[0]));
        alert("Login successful ✅");
        navigate("/profile/upcoming");
      } else {
        alert("Invalid email or password ❌");
      }
    } catch (error) {
      console.log("Login error:", error);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f1d] to-[#1c1c2f]">

      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-md rounded-3xl p-12 w-full max-w-md text-white shadow-2xl border border-indigo-500"
      >

        <h2 className="text-4xl font-bold mb-8 text-center text-indigo-500">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 mb-5 rounded-xl bg-white/20 placeholder-indigo-300 text-white outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 mb-6 rounded-xl bg-white/20 placeholder-indigo-300 text-white outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />

        <button
          type="submit"
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-bold text-lg shadow-lg transition transform hover:scale-105"
        >
          Login
        </button>

        <p className="mt-6 text-center text-indigo-200 text-sm">
          Don't have an account? <span className="text-white font-semibold cursor-pointer hover:text-indigo-400">Sign Up</span>
        </p>

      </form>

    </div>
  );
}