import React, { useState } from "react";

export default function PasswordSecurity() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  // 🔹 Show/hide toggle
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return setMessage("❌ No user found");

    if (!currentPassword || !newPassword || !confirmPassword) {
      return setMessage("❌ All fields are required");
    }

    if (currentPassword !== user.password) {
      return setMessage("❌ Current password is incorrect");
    }

    if (newPassword.trim().length < 6) {
      return setMessage("❌ New password must be at least 6 characters");
    }

    if (newPassword !== confirmPassword) {
      return setMessage("❌ Passwords do not match");
    }

    try {
      const response = await fetch(`http://localhost:3000/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: newPassword }),
      });

      const updatedUser = await response.json();
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setMessage("✅ Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

    } catch (error) {
      console.log(error);
      setMessage("❌ Error updating password");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] flex justify-center items-center px-6">
      <div className="w-full max-w-md bg-[#111827] p-8 rounded-2xl border border-gray-800 shadow-lg">

        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          🔐 Password & Security
        </h2>

        <form onSubmit={handleChangePassword} className="space-y-5">

          {/* Current Password */}
          <div className="relative">
            <label className="block text-sm text-gray-400 mb-1">Current Password</label>
            <input
              type={showCurrent ? "text" : "password"}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full p-3 rounded-lg bg-[#0a0f1c] border border-gray-700 focus:outline-none focus:border-purple-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 top-[38px] text-gray-400"
            >
              {showCurrent ? "👁️‍🗨️" : "👁️"}
            </button>
          </div>

          {/* New Password */}
          <div className="relative">
            <label className="block text-sm text-gray-400 mb-1">New Password</label>
            <input
              type={showNew ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full p-3 rounded-lg bg-[#0a0f1c] border border-gray-700 focus:outline-none focus:border-purple-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-3 top-[38px] text-gray-400"
            >
              {showNew ? "👁️‍🗨️" : "👁️"}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="block text-sm text-gray-400 mb-1">Confirm Password</label>
            <input
              type={showConfirm ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="w-full p-3 rounded-lg bg-[#0a0f1c] border border-gray-700 focus:outline-none focus:border-purple-500"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-[38px] text-gray-400"
            >
              {showConfirm ? "👁️‍🗨️" : "👁️"}
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 transition p-3 rounded-lg font-semibold text-white"
          >
            Update Password
          </button>

          {/* Message */}
          {message && (
            <p className="text-center text-sm mt-2 text-gray-300">{message}</p>
          )}

        </form>
      </div>
    </div>
  );
}