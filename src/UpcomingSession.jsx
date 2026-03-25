import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaChartBar } from "react-icons/fa";

export default function UpcomingSession() {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Fetch sessions
  const fetchSessions = async () => {
    const res = await fetch("http://localhost:3000/sessions");
    const data = await res.json();
    setSessions(data);
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  // Dashboard stats
  const totalSessions = sessions.length;
  const upcomingSessions = sessions.filter(s => s.status === "upcoming").length;
  const pendingSessions = sessions.filter(s => s.status === "pending").length;
  const totalCost = sessions.reduce((sum, s) => sum + (s.price || 0), 0);

  // Filtered sessions by search
  const filteredSessions = sessions.filter(s =>
    s.developerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen p-8 bg-black text-white">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold">Upcoming Sessions</h1>
        <p className="text-gray-400">Manage and track your sessions</p>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Sessions */}
        <div className="bg-black p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg flex flex-col text-center items-center gap-4">
          <span className="text-3xl">📊</span>
          <div>
            <p className="text-gray-400 text-sm">Total Sessions</p>
            <h2 className="text-2xl font-bold">{totalSessions}</h2>
          </div>
        </div>

        {/* Upcoming */}
        <div className="bg-black p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg flex flex-col text-center items-center gap-4">
          <span className="text-3xl">⏰</span>
          <div>
            <p className="text-gray-400 text-sm">Upcoming</p>
            <h2 className="text-2xl font-bold">{upcomingSessions}</h2>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-black p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg flex flex-col text-center items-center gap-4">
          <span className="text-3xl">✅</span>
          <div>
            <p className="text-gray-400 text-sm">Pending</p>
            <h2 className="text-2xl font-bold">{pendingSessions}</h2>
          </div>
        </div>

        {/* Total Cost */}
        <div className="bg-black p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg flex flex-col text-center items-center gap-4">
          <span className="text-3xl">💰</span>
          <div>
            <p className="text-gray-400 text-sm">Total Cost</p>
            <h2 className="text-2xl font-bold">KSh {totalCost}</h2>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by developer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
        />
      </div>

      {/* SESSION TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-black border-b border-gray-700">
            <tr>
              <th className="px-4 py-3 text-gray-400 text-sm">Session ID</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Developer</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Date</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Time</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Duration</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Cost</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Status</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredSessions.map((session, idx) => (
              <tr
                key={session.id}
                className={`${idx % 2 === 0 ? "bg-black" : "bg-gray-700"} hover:bg-gray-600 transition`}
              >
                <td className="px-4 py-3 text-sm text-gray-300">{session.id?.toString().slice(0,8)}</td>
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={session.developerImage}
                    alt={session.developerName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-purple-500"
                  />
                  <div>
                    <p className="font-semibold">{session.developerName}</p>
                    <p className="text-gray-400 text-xs">{session.developerRole}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-300">{session.date}</td>
                <td className="px-4 py-3 text-sm text-gray-300">{session.time}</td>
                <td className="px-4 py-3 text-sm text-gray-300">{session.duration}</td>
                <td className="px-4 py-3 text-sm font-semibold text-green-400">KSh {session.price}</td>
                <td className="px-4 py-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    session.status === "pending" ? "bg-yellow-500/20 text-yellow-400" :
                    session.status === "completed" ? "bg-green-500/20 text-green-400" :
                    "bg-gray-500/20 text-gray-400"
                  }`}>
                    {session.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => navigate(`/profile/session/${session.id}`)}
                    className="px-4 py-1.5 rounded-lg text-sm bg-blue-600 hover:bg-blue-700 transition font-semibold"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}