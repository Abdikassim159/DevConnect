import React from "react";

export default function UserProfile() {
  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* SIDEBAR */}
      <div className="w-64 border-r bg-black border-gray-800 p-6">
        <h2 className="text-xl font-bold mb-8">Profile Settings</h2>

        <ul className="space-y-4 text-gray-400">
          <li className="bg-gradient-to-r from-purple-600 to-indigo-600 p-2 rounded-lg text-white">Profile</li>
          <li className="hover:text-white cursor-pointer">Edit Profile</li>
          <li className="hover:text-white cursor-pointer">Session History</li>
          <li className="hover:text-white cursor-pointer">Upcoming Sessions</li>
          <li className="hover:text-white cursor-pointer">Chats</li>
          <li className="hover:text-white cursor-pointer">Password & Security</li>
          <li className="hover:text-white cursor-pointer">Wallet</li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-10">

        {/* PROFILE CARD */}
        <div className="bg-gradient-to-r from-purple-900 to-indigo-900 p-8 rounded-2xl flex items-center gap-6">

          <div className="w-28 h-28 border-2 border-purple-500 rounded-xl flex items-center justify-center text-3xl">
            A
          </div>

          <div>
            <h2 className="text-3xl font-bold">abdi</h2>
            <p className="text-gray-300">updikazzimarale@gmail.com</p>

            <div className="flex gap-6 mt-3 text-gray-300 text-sm">
              <p>📞 +254748520876</p>
              <p>🟢 Member since March 10, 2026</p>
            </div>
          </div>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 gap-6 mt-8">

          <div className="bg-[#0b0f19] p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400">Total Sessions</p>
            <h3 className="text-3xl font-bold mt-2 text-purple-400">0</h3>
          </div>

          <div className="bg-[#0b0f19] p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400">Member Since</p>
            <h3 className="text-2xl font-bold mt-2 text-blue-400">
              March 10, 2026
            </h3>
          </div>

        </div>

        {/* BIO */}
        <div className="mt-8 bg-[#0b0f19] p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-semibold mb-3">Bio</h3>
          <p className="text-gray-400">
            Passionate developer building DevConnect and learning modern
            technologies like React, Node.js, and Tailwind CSS.
          </p>
        </div>

        {/* SKILLS */}
        <div className="mt-8 bg-[#0b0f19] p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-semibold mb-4">Skills</h3>

          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">React</span>
            <span className="px-4 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm">JavaScript</span>
            <span className="px-4 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">Node.js</span>
            <span className="px-4 py-1 bg-pink-600/20 text-pink-400 rounded-full text-sm">Tailwind</span>
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div className="mt-8 bg-[#0b0f19] p-6 rounded-xl border border-gray-800">
          <h3 className="text-lg font-semibold mb-4">Social Links</h3>

          <div className="space-y-3 text-gray-400">
            <p>
              🌐 Website:
              <a href="#" className="text-blue-400 ml-2 hover:underline">
                devconnect.site
              </a>
            </p>

            <p>
              💻 GitHub:
              <a href="#" className="text-blue-400 ml-2 hover:underline">
                github.com/abdi
              </a>
            </p>

            <p>
              🔗 LinkedIn:
              <a href="#" className="text-blue-400 ml-2 hover:underline">
                linkedin.com/in/abdi
              </a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}