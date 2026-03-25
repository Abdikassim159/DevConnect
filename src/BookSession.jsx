import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

export default function BookSession({ onBooked }) {
  const { developerId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const developer = location.state;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    topic: "",
    date: "",
    time: "",
    image: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newSession = {
      ...formData,
      developerId,
      developerName: developer?.name,
      developerRole: developer?.role,
      developerImage: developer?.image,
      duration: "30min",
      price: 500, // ✅ Fixed price in KSh
      status: "pending"
    };

    await fetch("http://localhost:3000/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSession)
    });

    // Update user's session count (optional)
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const updatedUser = {
      ...storedUser,
      sessions: (storedUser.sessions || 0) + 1
    };

    await fetch(`http://localhost:3000/users/${storedUser.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedUser)
    });

    localStorage.setItem("user", JSON.stringify(updatedUser));

    // Refresh dashboard if needed
    if (onBooked) onBooked();

    navigate("/profile/upcoming");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center p-10">
      <div className="w-full max-w-2xl bg-gray-800 p-8 rounded-xl border border-gray-700 shadow-lg">
        <h1 className="text-3xl font-bold mb-6">Book a Session</h1>
        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="text-gray-400">Session Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-gray-900 border border-gray-700 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="text-gray-400">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-gray-900 border border-gray-700 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="text-gray-400">Topic</label>
            <select
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-gray-900 border border-gray-700 rounded-lg"
              required
            >
              <option value="">Select Topic</option>
              <option>React</option>
              <option>Node.js</option>
              <option>JavaScript</option>
              <option>UI/UX</option>
              <option>Career Advice</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full mt-2 p-3 bg-gray-900 border border-gray-700 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="text-gray-400">Time</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full mt-2 p-3 bg-gray-900 border border-gray-700 rounded-lg"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition"
          >
            Book Session - KSh 500
          </button>
        </form>
      </div>
    </div>
  );
}