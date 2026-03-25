import { useEffect, useState } from "react";
import { FaTrash, FaEye, FaRegChartBar, FaClock, FaCheck, FaHourglass, FaMoneyBillWave } from "react-icons/fa";

export default function AdminSessions() {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState("");
  const [modalSession, setModalSession] = useState(null);

  // Fetch sessions
  useEffect(() => {
    fetch("http://localhost:3000/sessions")
      .then((res) => res.json())
      .then((data) => setSessions(data));
  }, []);

  // Delete session
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this session?")) return;
    await fetch(`http://localhost:3000/sessions/${id}`, { method: "DELETE" });
    setSessions(sessions.filter((s) => s.id !== id));
  };

  // Filter sessions
  const filteredSessions = sessions.filter((s) =>
    s.developerName.toLowerCase().includes(search.toLowerCase())
  );

  // Dashboard stats
  const totalSessions = sessions.length;
  const upcomingSessions = sessions.filter((s) => s.status === "upcoming").length;
  const pendingSessions = sessions.filter((s) => s.status === "pending").length;
  const completedSessions = sessions.filter((s) => s.status === "completed").length;
  const totalRevenue = sessions.reduce((sum, s) => sum + (s.price || 0), 0);

  return (
    <div className="min-h-screen p-8 bg-gray-900 text-white">

      {/* Dashboard Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex flex-col items-center gap-4">
          <FaRegChartBar className="text-indigo-500 text-3xl" />
          <p className="text-gray-400 text-sm">Total Sessions</p>
          <h2 className="text-2xl font-bold">{totalSessions}</h2>
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex flex-col items-center gap-4">
          <FaClock className="text-yellow-400 text-3xl" />
          <p className="text-gray-400 text-sm">Upcoming</p>
          <h2 className="text-2xl font-bold">{upcomingSessions}</h2>
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex flex-col items-center gap-4">
          <FaHourglass className="text-orange-400 text-3xl" />
          <p className="text-gray-400 text-sm">Pending</p>
          <h2 className="text-2xl font-bold">{pendingSessions}</h2>
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex flex-col items-center gap-4">
          <FaCheck className="text-green-400 text-3xl" />
          <p className="text-gray-400 text-sm">Completed</p>
          <h2 className="text-2xl font-bold">{completedSessions}</h2>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by developer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 rounded-xl bg-[#0b0f19] border border-gray-800 outline-none text-white placeholder-gray-400 mb-6"
      />

      {/* Sessions Table */}
      <div className="bg-[#0b0f19] rounded-2xl border border-gray-800 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-800 text-gray-300">
            <tr>
              <th className="p-4">Session ID</th>
              <th className="p-4">Developer</th>
              <th className="p-4">User Name</th>
              <th className="p-4">Date</th>
              <th className="p-4">Time</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Cost</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSessions.map((s) => (
              <tr key={s.id} className="border-t border-gray-800 hover:bg-gray-700">
                <td className="p-4">{s.id?.toString().slice(0, 8)}</td>

                {/* Developer Photo + Name */}
                <td className="p-4 flex items-center gap-2">
                  <img
                    src={s.developerImage || "https://via.placeholder.com/40"}
                    alt={s.developerName}
                    className="w-10 h-10 rounded-full object-cover border border-gray-600"
                  />
                  <span>{s.developerName}</span>
                </td>

                <td className="p-4">{s.userName}</td>
                <td className="p-4">{s.date}</td>
                <td className="p-4">{s.time}</td>
                <td className="p-4">{s.duration}</td>
                <td className="p-4">KSh {s.price}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      s.status === "pending"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : s.status === "completed"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-gray-500/20 text-gray-400"
                    }`}
                  >
                    {s.status}
                  </span>
                </td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => setModalSession(s)}
                    className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700"
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="p-2 rounded-lg bg-red-600 hover:bg-red-700"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total Revenue */}
      <div className="mt-6 text-right text-gray-400">
        Total Revenue: <span className="font-bold text-green-400">KSh {totalRevenue}</span>
      </div>

      {/* Modal */}
      {modalSession && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-8 rounded-2xl w-96 relative">
            <button
              onClick={() => setModalSession(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white font-bold text-xl"
            >
              &times;
            </button>

            {/* Developer Photo */}
            <div className="flex items-center gap-4 mb-4">
              <img
                src={modalSession.developerImage || "https://via.placeholder.com/60"}
                alt={modalSession.developerName}
                className="w-16 h-16 rounded-full object-cover border border-gray-600"
              />
              <h2 className="text-2xl font-bold">{modalSession.developerName}</h2>
            </div>

            <p><strong>User:</strong> {modalSession.userName}</p>
            <p><strong>Date:</strong> {modalSession.date}</p>
            <p><strong>Time:</strong> {modalSession.time}</p>
            <p><strong>Duration:</strong> {modalSession.duration}</p>
            <p><strong>Cost:</strong> KSh {modalSession.price}</p>
            <p><strong>Status:</strong> {modalSession.status}</p>
            <p className="mt-2 text-gray-400">{modalSession.description || "No description"}</p>
          </div>
        </div>
      )}
    </div>
  );
}