import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Signup() {

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const [number, setNumber] = useState("")
const [loading, setLoading] = useState(false);

const navigate = useNavigate()

const handleSignup = async (e) => {
  e.preventDefault();

  // ✅ VALIDATION
  if (!name.trim() || !email.trim() || !password.trim() || !number.trim()) {
    toast.error("Please fill all fields ❗");
    return;
  }

  setLoading(true);

  try {
    // GET USERS
    const resUsers = await fetch("http://localhost:3000/users");
    const users = await resUsers.json();

    // CHECK EXIST
    const existingUser = users.find(u => u.email === email);

    if (existingUser) {
      toast.error("Account already exists ❌");
      setLoading(false);
      return;
    }

    // CREATE USER
    const newUser = {
      name,
      email,
      number,
      password,
      image: ""
    };

    await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    });

    // ✅ SHOW TOAST
    toast.success("Account created successfully 🎉");

    // 🔥 GUARANTEED REDIRECT
    setTimeout(() => {
      window.location.replace("/login");
    }, 1200);

  } catch (error) {
    console.log(error); // 🔥 SHOW ERROR IN CONSOLE
    toast.error("Signup failed ❌");
  } finally {
    setLoading(false);
  }
};

return(

<div className="min-h-screen flex bg-black text-white px-8 py-24">

  {/* LEFT SIDE (NO CHANGE) */}
  <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-black p-12 flex-col justify-between rounded-xl">
    
    <div>
      <h1 className="text-4xl font-bold mb-4">DevConnect 🚀</h1>
      <p className="text-gray-200 text-lg leading-relaxed">
        Connect with professional developers, book sessions, 
        and grow your skills faster than ever.
      </p>
    </div>

    <div className="space-y-4">
      <div className="bg-white/10 p-4 rounded-xl backdrop-blur">
        <p className="font-semibold">💡 Learn Faster</p>
        <p className="text-sm text-gray-300">
          Get mentorship from real developers
        </p>
      </div>

      <div className="bg-white/10 p-4 rounded-xl backdrop-blur">
        <p className="font-semibold">🤝 Real Connections</p>
        <p className="text-sm text-gray-300">
          Chat and collaborate with experts
        </p>
      </div>

      <div className="bg-white/10 p-4 rounded-xl backdrop-blur">
        <p className="font-semibold">🚀 Grow Your Career</p>
        <p className="text-sm text-gray-300">
          Build real-world experience
        </p>
      </div>
    </div>

    <p className="text-sm text-gray-300">
      © 2026 DevConnect. All rights reserved.
    </p>

  </div>

  {/* RIGHT SIDE (NO CHANGE) */}
  <div className="flex w-full md:w-1/2 items-center justify-center p-8">
    
    <form 
      onSubmit={handleSignup} 
      className="w-full max-w-md bg-gray-900 p-10 rounded-3xl shadow-2xl border border-gray-800"
    >

      <h2 className="text-3xl font-bold mb-2 text-center">
        Create Account
      </h2>

      <p className="text-gray-400 text-center mb-8">
        Join DevConnect and start your journey
      </p>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        className="w-full p-3 mb-4 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className="w-full p-3 mb-4 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        className="w-full p-3 mb-4 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <input
        type="number"
        placeholder="Phone Number"
        value={number}
        onChange={(e)=>setNumber(e.target.value)}
        className="w-full p-3 mb-6 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <button 
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:scale-105 transition disabled:opacity-50"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Creating...
          </>
        ) : (
          "Create Account"
        )}
      </button>

      <p className="text-gray-400 text-sm text-center mt-6">
        Already have an account? 
        <span 
          onClick={()=>navigate("/login")}
          className="text-indigo-400 cursor-pointer hover:underline ml-1"
        >
          Login
        </span>
      </p>

    </form>

    <ToastContainer position="top-right" autoClose={2000} theme="dark" style={{zIndex:9999}} />

  </div>

</div>

)

}