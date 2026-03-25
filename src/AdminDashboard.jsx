import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const admin = JSON.parse(localStorage.getItem("admin"));
    if (!admin) {
      navigate("/admin/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  // Styles for active and normal links
  const activeLink = "bg-indigo-600 text-white px-3 py-2 rounded-lg flex items-center gap-2";
  const normalLink = "hover:bg-gray-800 px-3 py-2 rounded-lg flex items-center gap-2 text-gray-300";

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">

      {/* SIDEBAR */}
      <div className="w-64 bg-[#0b0f19] border-r border-gray-800 p-6 flex flex-col fixed h-full">

        <h2 className="text-2xl font-bold mb-10 text-purple-400">
          Admin Panel
        </h2>

        <nav className="flex flex-col gap-4 overflow-y-auto">
          <NavLink
            to="/admin/dashboard"
            end
            className={({ isActive }) => isActive ? activeLink : normalLink}
          >
            📊 Dashboard
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) => isActive ? activeLink : normalLink}
          >
            👤 Users
          </NavLink>

          <NavLink
            to="/admin/developers"
            end
            className={({ isActive }) => isActive ? activeLink : normalLink}
          >
            💻 Developers
          </NavLink>

          <NavLink
            to="/admin/developers/add"
            className={({ isActive }) => isActive ? activeLink : normalLink}
          >
            ➕ Add Developer
          </NavLink>

    

          <NavLink
            to="/admin/sessions"
            className={({ isActive }) => isActive ? activeLink : normalLink}
          >
            📅 Sessions
          </NavLink>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto bg-red-600 py-2 rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 ml-64 p-8 overflow-y-auto">
        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        </div>

        {/* CONTENT */}
        <div className="bg-[#0b0f19] rounded-2xl p-6 shadow-md min-h-[500px]">
          <Outlet />
        </div>
      </div>

    </div>
  );
}