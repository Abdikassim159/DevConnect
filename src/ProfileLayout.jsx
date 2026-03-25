import { NavLink, Outlet } from "react-router-dom";

export default function ProfileLayout() {

  const linkStyle = ({ isActive }) =>
    `block p-2 rounded-lg transition ${
      isActive
        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
        : "text-gray-400 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-black text-white flex px-8 py-24">

      {/* SIDEBAR */}
      <div className="fixed left-8 top-24 w-64 border-r border-gray-800 p-6 h-[80vh]">

        <h2 className="text-xl font-bold mb-8">Profile Settings</h2>

        <ul className="space-y-3">

          <NavLink to="" end className={linkStyle}>
            Profile
          </NavLink>

          <NavLink to="edit" className={linkStyle}>
            Edit Profile
          </NavLink>



          <NavLink to="upcoming" className={linkStyle}>
            Upcoming Sessions
          </NavLink>



          <NavLink to="chats" className={linkStyle}>
            Chats
          </NavLink>

          

          <NavLink to="security" className={linkStyle}>
            Password & Security
          </NavLink>

        </ul>

      </div>

      {/* CENTER CONTENT */}
      <div className="flex-1 ml-80">
        <Outlet />
      </div>

    </div>
  );
}