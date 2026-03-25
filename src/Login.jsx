import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // ✅ Check if user is already logged in
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      navigate("/profile/upcoming");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:3000/users?email=${email}&password=${password}`);
      const data = await res.json();

      if (data.length > 0) {
        const user = data[0];

        // ✅ Check if blocked
        if (user.status === "blocked") {
          toast.error("Your account has been blocked by admin 🚫");
          setLoading(false);
          return;
        }

        localStorage.setItem("user", JSON.stringify(user));
        toast.success("Login successful ✅");
        setLoading(false);
        navigate("/");

      } else {
        toast.error("Invalid email or password ❌");
        setLoading(false);
      }

    } catch (error) {
      console.log("Login error:", error);
      toast.error("Login failed. Try again ❌");
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f1d] to-[#1c1c2f]">

      <form
        onSubmit={handleLogin}
        className="bg-white/5 backdrop-blur-md rounded-3xl p-10 w-full max-w-sm text-white shadow-2xl border border-gray-700"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-indigo-400 tracking-wide">
          Welcome Back
        </h2>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded-xl bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
          required
        />

        <button
          type="submit"
          className={`w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition font-semibold text-white ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-4 text-center text-gray-400 text-sm">
          Don’t have an account? <span className="text-indigo-400 cursor-pointer" onClick={()=>navigate("/signup")}>Sign up</span>
        </p>

      </form>

      {/* ✅ Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </div>
  );
}