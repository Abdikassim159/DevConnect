import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminWelcome() {
  const navigate = useNavigate();

  useEffect(() => {
    const admin = JSON.parse(localStorage.getItem("admin"));
    if (!admin) {
      navigate("/admin/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 to-indigo-900 text-white">
      <h1 className="text-5xl font-bold mb-6">👋 Welcome Admin</h1>
      <p className="text-xl text-gray-200 mb-8">You can now manage the DevConnect platform.</p>
      <button
        onClick={() => navigate("/admin/dashboard")}
        className="px-8 py-3 bg-white text-purple-700 font-bold rounded-xl hover:bg-gray-100 transition"
      >
        Go to Dashboard
      </button>
    </div>
  );
}