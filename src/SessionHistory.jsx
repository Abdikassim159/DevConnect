import { useEffect, useState } from "react";

export default function SessionHistory() {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Fetch sessions
  const fetchSessions = async () => {
    const res = await fetch("http://localhost:3000/sessions");
    const data = await res.json();
    setSessions(data);
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  // Filter ONLY past sessions (history)
  const historySessions = sessions.filter(
    (s) => s.status === "completed" || s.status === "cancelled"
  );

  // Dashboard stats
  const totalSessions = historySessions.length;
  const completedSessions = historySessions.filter(
    (s) => s.status === "completed"
  ).length;

  const cancelledSessions = historySessions.filter(
    (s) => s.status === "cancelled"
  ).length;

  const totalSpent = historySessions.reduce(
    (sum, s) => (s.status === "completed" ? sum + (s.price || 0) : sum),
    0
  );

  // Filter + Search
  const filteredSessions = historySessions.filter((s) => {
    const matchesSearch =
      s.developerName.toLowerCase().includes(search.toLowerCase()) ||
      s.id.toString().includes(search);

    const matchesStatus =
      statusFilter === "all" ? true : s.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen p-8 bg-black text-white">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold">Session History</h1>
        <p className="text-gray-400">
          Review your mentoring history
        </p>
      </div>

      {/* DASHBOARD */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* Total */}
        <div className="bg-black p-6 rounded-2xl border border-gray-700 shadow hover:shadow-lg flex flex-col items-center text-center gap-3">
  
  <span className="text-4xl">📊</span>

  <p className="text-gray-400 text-sm">Total Sessions</p>

  <h2 className="text-3xl font-bold">{totalSessions}</h2>

</div>

        {/* Completed */}
        <div className="bg-black p-6 rounded-2xl border border-gray-700 flex flex-col text-center gap-4 items-center">
          <span className="text-3xl">✅</span>
          <div>
            <p className="text-gray-400 text-sm">Completed</p>
            <h2 className="text-2xl font-bold text-green-400">
              {completedSessions}
            </h2>
          </div>
        </div>

        {/* Cancelled */}
        <div className="bg-black p-6 rounded-2xl border border-gray-700 flex flex-col text-center gap-4 items-center">
          <span className="text-3xl">❌</span>
          <div>
            <p className="text-gray-400 text-sm">Cancelled</p>
            <h2 className="text-2xl font-bold text-red-400">
              {cancelledSessions}
            </h2>
          </div>
        </div>

        {/* Total Spent */}
        <div className="bg-black p-6 rounded-2xl border border-gray-700 flex flex-col text-center gap-4 items-center">
          <span className="text-3xl">💰</span>
          <div>
            <p className="text-gray-400 text-sm">Total Spent</p>
            <h2 className="text-2xl font-bold text-green-400">
              ${totalSpent}
            </h2>
          </div>
        </div>
      </div>

      {/* SEARCH + FILTER */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        
        <input
          type="text"
          placeholder="Search by developer, ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white focus:outline-none focus:border-purple-500"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="p-3 rounded-lg bg-black border border-gray-700 text-white"
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="border-b border-gray-700">
            <tr>
              <th className="px-4 py-3 text-gray-400 text-sm">Session ID</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Developer</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Date</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Time</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Duration</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Amount</th>
              <th className="px-4 py-3 text-gray-400 text-sm">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredSessions.length > 0 ? (
              filteredSessions.map((session, idx) => (
                <tr
                  key={session.id}
                  className={`${
                    idx % 2 === 0 ? "bg-black" : "bg-gray-800"
                  } hover:bg-gray-700`}
                >
                  <td className="px-4 py-3">
                    {session.id?.toString().slice(0, 8)}
                  </td>

                  <td className="px-4 py-3 flex items-center gap-3">
                    <img
                      src={session.developerImage}
                      alt={session.developerName}
                      className="w-10 h-10 rounded-full border-2 border-purple-500"
                    />
                    <div>
                      <p>{session.developerName}</p>
                      <p className="text-xs text-gray-400">
                        {session.developerRole}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-3">{session.date}</td>
                  <td className="px-4 py-3">{session.time}</td>
                  <td className="px-4 py-3">{session.duration}</td>

                  <td className="px-4 py-3 text-green-400 font-semibold">
                    ${session.price}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        session.status === "completed"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {session.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-10 text-gray-400">
                  No session history found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}