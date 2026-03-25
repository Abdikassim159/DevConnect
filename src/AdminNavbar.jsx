import { useNavigate } from "react-router-dom";

export default function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/"); // redirect to user homepage
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-purple-700 to-indigo-800 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">Admin Dashboard</h1>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white text-purple-800 flex items-center justify-center font-bold shadow-md hover:shadow-xl transition">
            AD
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}