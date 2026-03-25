import { useEffect, useState } from "react";
import { FaUsers, FaCode, FaCalendarAlt, FaDollarSign } from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function AdminHome() {

  const [users, setUsers] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [sessions, setSessions] = useState([]);

  // ✅ Fetch all data
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => setUsers(data));

    fetch("http://localhost:3000/developers")
      .then(res => res.json())
      .then(data => setDevelopers(data));

    fetch("http://localhost:3000/sessions")
      .then(res => res.json())
      .then(data => setSessions(data));
  }, []);

  // ✅ Calculate revenue
  const totalRevenue = sessions.reduce((sum, s) => sum + (s.price || 0), 0);

  // ✅ Chart Data
  const chartData = sessions.map((s, index) => ({
    name: `Session ${index + 1}`,
    revenue: s.price || 0
  }));

  return (
    <div>

      {/* DASHBOARD CARDS */}
      <div className="grid grid-cols-4 gap-6">

        {/* USERS */}
        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex items-center justify-between hover:scale-105 transition">
          <div>
            <p className="text-gray-400">Total Users</p>
            <h2 className="text-3xl font-bold">{users.length}</h2>
          </div>
          <FaUsers className="text-3xl text-blue-500" />
        </div>

        {/* DEVELOPERS */}
        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex items-center justify-between hover:scale-105 transition">
          <div>
            <p className="text-gray-400">Developers</p>
            <h2 className="text-3xl font-bold">{developers.length}</h2>
          </div>
          <FaCode className="text-3xl text-green-500" />
        </div>

        {/* SESSIONS */}
        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex items-center justify-between hover:scale-105 transition">
          <div>
            <p className="text-gray-400">Sessions</p>
            <h2 className="text-3xl font-bold">{sessions.length}</h2>
          </div>
          <FaCalendarAlt className="text-3xl text-purple-500" />
        </div>

        {/* REVENUE */}
        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex items-center justify-between hover:scale-105 transition">
          <div>
            <p className="text-gray-400">Revenue</p>
            <h2 className="text-3xl font-bold">{totalRevenue}</h2>
          </div>
          <FaDollarSign className="text-3xl text-yellow-500" />
        </div>

      </div>

      {/* 🔥 CHART (ADDED BELOW DASHBOARD) */}
      <div className="mt-10 bg-[#0b0f19] p-6 rounded-2xl border border-gray-800">

        <h2 className="text-xl font-semibold mb-6">
          Revenue Overview
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366f1"
              strokeWidth={3}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}