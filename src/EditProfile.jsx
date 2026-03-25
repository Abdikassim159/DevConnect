import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  const navigate = useNavigate();

  // Load existing user data from localStorage
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    avatar: storedUser.avatar || "",
    name: storedUser.name || "",
    email: storedUser.email || "",
    phone: storedUser.phone || "",
    location: storedUser.location || "",
    bio: storedUser.bio || "",
    skills: storedUser.skills || "",
    github: storedUser.github || "",
    linkedin: storedUser.linkedin || "",
    twitter: storedUser.twitter || "",
    portfolio: storedUser.portfolio || "",
    createdAt: storedUser.createdAt || "" // ✅ ADDED
  });

  // Handle text input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () =>
      setFormData({ ...formData, avatar: reader.result });
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedUser = {
      ...storedUser,
      ...formData
    };

    try {
      await fetch(`http://localhost:3000/users/${storedUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedUser)
      });

      localStorage.setItem("user", JSON.stringify(updatedUser));

      alert("Profile updated successfully ✅");
      navigate("/profile");

    } catch (error) {
      console.log("Update error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <h1 className="text-3xl font-bold mb-8">Edit Profile</h1>

      <form onSubmit={handleSubmit} className="max-w-4xl space-y-8">

        {/* Profile Photo */}
        <div className="bg-[#0b0f19] border border-gray-800 p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-4">Profile Photo</h2>

          <div className="flex items-center gap-6">
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-purple-500">
              {formData.avatar ? (
                <img
                  src={formData.avatar}
                  alt="profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No Photo
                </div>
              )}
            </div>

            <label className="cursor-pointer bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700">
              Upload Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-[#0b0f19] border border-gray-800 p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-4">Basic Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="bg-black border border-gray-700 p-3 rounded"
            />
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="bg-black border border-gray-700 p-3 rounded"
            />
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="bg-black border border-gray-700 p-3 rounded"
            />
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Location"
              className="bg-black border border-gray-700 p-3 rounded"
            />

            {/* ✅ ADDED MEMBER SINCE */}
            <input
              type="date"
              name="createdAt"
              value={formData.createdAt ? formData.createdAt.split("T")[0] : ""}
              onChange={handleChange}
              className="bg-black border border-gray-700 p-3 rounded"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="bg-[#0b0f19] border border-gray-800 p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-4">Bio</h2>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="4"
            placeholder="Tell us about yourself..."
            className="w-full bg-black border border-gray-700 p-3 rounded"
          />
        </div>

        {/* Skills */}
        <div className="bg-[#0b0f19] border border-gray-800 p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-4">Skills</h2>
          <input
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="React, JavaScript, Node..."
            className="w-full bg-black border border-gray-700 p-3 rounded"
          />
        </div>

        {/* Social Links */}
        <div className="bg-[#0b0f19] border border-gray-800 p-6 rounded-xl">
          <h2 className="text-lg font-semibold mb-4">Social Links</h2>
          <div className="space-y-4">
            <input name="github" value={formData.github} onChange={handleChange} className="w-full bg-black border border-gray-700 p-3 rounded"/>
            <input name="linkedin" value={formData.linkedin} onChange={handleChange} className="w-full bg-black border border-gray-700 p-3 rounded"/>
            <input name="twitter" value={formData.twitter} onChange={handleChange} className="w-full bg-black border border-gray-700 p-3 rounded"/>
            <input name="portfolio" value={formData.portfolio} onChange={handleChange} className="w-full bg-black border border-gray-700 p-3 rounded"/>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button type="button" onClick={() => navigate("/profile")} className="px-6 py-2 border border-gray-600 rounded hover:bg-gray-800">
            Cancel
          </button>
          <button type="submit" className="px-6 py-2 bg-indigo-600 rounded hover:bg-indigo-700">
            Save Changes
          </button>
        </div>

      </form>
    </div>
  );
}