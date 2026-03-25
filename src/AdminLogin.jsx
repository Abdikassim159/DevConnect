import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // ✅ Query the admin collection only
      const res = await fetch(
        `http://localhost:3000/admin?email=${email}&password=${password}`
      );
      const data = await res.json();

      if (data.length > 0) {
        // Login successful
        const admin = data[0];
        localStorage.setItem("admin", JSON.stringify(admin));
        navigate("/admin/welcome");
      } else {
        setMessage("❌ Invalid email or password");
      }
    } catch (error) {
      console.log("Login error:", error);
      setMessage("❌ Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-700">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-md rounded-3xl p-10 w-full max-w-md text-white shadow-lg"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Admin Login</h2>

        {message && <p className="text-red-400 mb-4 text-center">{message}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />

        <button
          type="submit"
          className="w-full py-3 mt-2 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}