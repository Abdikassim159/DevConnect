import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfileDropDown() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [openDropdown, setOpenDropdown] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/home");
  };

  return (
    <div className="bg-black text-white flex justify-between items-center p-4">
      <h1 className="text-2xl font-bold">DevConnect</h1>

      <div className="flex items-center gap-4 relative">
        {/* Other links */}
        <button
          className="p-2 rounded-full hover:bg-gray-800"
          onClick={() => setOpenDropdown(!openDropdown)}
        >
          <img
            src={user?.avatar || "https://i.pravatar.cc/40"}
            alt="profile"
            className="w-10 h-10 rounded-full"
          />
        </button>

        {openDropdown && (
          <div className="absolute right-0 mt-12 w-48 bg-[#0b0f19] border border-gray-800 rounded-xl shadow-lg p-4">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={user?.avatar || "https://i.pravatar.cc/40"}
                alt="profile"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-bold">{user?.name || "User"}</p>
                <p className="text-gray-400 text-sm">{user?.email}</p>
              </div>
            </div>

            <ul className="space-y-2">
              <li
                className="cursor-pointer hover:text-indigo-500"
                onClick={() => navigate("/profile")}
              >
                Profile
              </li>
              <li
                className="cursor-pointer hover:text-red-500"
                onClick={handleLogout}
              >
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}