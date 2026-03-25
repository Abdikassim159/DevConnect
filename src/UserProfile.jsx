import React from "react";
import { Link } from "react-router-dom";

export default function UserProfile() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-white flex justify-center px-6 py-10">
      <div className="w-full max-w-5xl">

        {/* COVER + PROFILE */}
        <div className="relative">

          {/* COVER IMAGE */}
          <div className="h-48 bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-900 rounded-2xl shadow-lg"></div>

          {/* PROFILE IMAGE - RIGHT SIDE */}
          <div className="absolute bottom-[-60px] left-10">
            <div className="w-40 h-40 rounded-full border-[5px] border-[#0a0f1c] shadow-2xl overflow-hidden bg-gray-800 ring-4 ring-purple-500/30 hover:scale-105 transition duration-300">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400 text-5xl font-bold">
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
              )}
            </div>
          </div>

        </div> {/* ✅ FIXED: closed COVER section */}

        {/* USER INFO */}
        <div className="mt-24 text-left px-6">
          <h2 className="text-4xl font-bold tracking-wide">
            {user.name || "Your Name"}
          </h2>

          <p className="text-gray-400 mt-2">
            {user.email || "you@example.com"}
          </p>

          <div className="flex gap-6 mt-3 text-sm text-gray-400">
            <p>📞 {user.phone || "No phone"}</p>
            <p>🟢 Active Member</p>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 gap-6 mt-10">
          <div className="bg-[#111827] p-6 rounded-2xl shadow-md border border-gray-800 hover:scale-105 transition">
            <p className="text-gray-400 text-sm">Total Sessions</p>
            <h3 className="text-3xl font-bold mt-2 text-purple-400">
              {user.sessions || 0}
            </h3>
          </div>

          <div className="bg-[#111827] p-6 rounded-2xl shadow-md border border-gray-800 hover:scale-105 transition">
            <p className="text-gray-400 text-sm">Member Since</p>
            <h3 className="text-xl font-bold mt-2 text-blue-400">
              March 10, 2026
            </h3>
          </div>
        </div>

        {/* BIO */}
        <div className="mt-8 bg-[#111827] p-6 rounded-2xl shadow-md border border-gray-800">
          <h3 className="text-lg font-semibold mb-3 border-b border-gray-700 pb-2">
            About
          </h3>
          <p className="text-gray-400 leading-relaxed">
            {user.bio || "Tell us about yourself..."}
          </p>
        </div>

        {/* SKILLS */}
        <div className="mt-8 bg-[#111827] p-6 rounded-2xl shadow-md border border-gray-800">
          <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
            Skills
          </h3>

          <div className="flex flex-wrap gap-3">
            {user.skills ? (
              user.skills.split(",").map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm hover:bg-purple-500/30 transition"
                >
                  {skill.trim()}
                </span>
              ))
            ) : (
              <p className="text-gray-500">No skills added yet</p>
            )}
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div className="mt-8 bg-[#111827] p-6 rounded-2xl shadow-md border border-gray-800">
          <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
            Social Links
          </h3>

          <div className="space-y-3 text-gray-400">

            {user.portfolio && (
              <p className="hover:text-blue-400 transition">
                🌐 Website:
                <a href={user.portfolio} className="ml-2 underline" target="_blank">
                  {user.portfolio}
                </a>
              </p>
            )}

            {user.github && (
              <p className="hover:text-blue-400 transition">
                💻 GitHub:
                <a href={user.github} className="ml-2 underline" target="_blank">
                  {user.github}
                </a>
              </p>
            )}

            {user.linkedin && (
              <p className="hover:text-blue-400 transition">
                🔗 LinkedIn:
                <a href={user.linkedin} className="ml-2 underline" target="_blank">
                  {user.linkedin}
                </a>
              </p>
            )}

            {user.twitter && (
              <p className="hover:text-blue-400 transition">
                🐦 Twitter:
                <a href={user.twitter} className="ml-2 underline" target="_blank">
                  {user.twitter}
                </a>
              </p>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}