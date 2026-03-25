import { useEffect, useState } from "react";
import { 
  FaUserCircle, 
  FaEye, 
  FaBan, 
  FaTrash, 
  FaCode, 
  FaUserCheck, 
  FaUserClock, 
  FaUserSlash 
} from "react-icons/fa";

export default function AdminDevelopers() {
  const [developers, setDevelopers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDev, setSelectedDev] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchDevelopers = async () => {
    const res = await fetch("http://localhost:3000/developers");
    const data = await res.json();
    setDevelopers(data);
  };

  useEffect(() => {
    fetchDevelopers();
  }, []);

  // Delete developer
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this developer?")) return;
    await fetch(`http://localhost:3000/developers/${id}`, { method: "DELETE" });
    setDevelopers(prev => prev.filter(dev => dev.id !== id));
  };

  // Toggle Block/Unblock
  const handleToggleBlock = async (dev) => {
    const newStatus = dev.status === "blocked" ? "active" : "blocked";
    const updatedDev = { ...dev, status: newStatus };

    await fetch(`http://localhost:3000/developers/${dev.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedDev),
    });

    setDevelopers(prev => prev.map(d => d.id === dev.id ? updatedDev : d));
  };

  const filteredDevelopers = developers.filter(dev =>
    dev.name?.toLowerCase().includes(search.toLowerCase()) ||
    dev.email?.toLowerCase().includes(search.toLowerCase())
  );

  const totalDevelopers = developers.length;
  const activeDevelopers = developers.filter(d => !d.status || d.status === "active").length;
  const pendingDevelopers = developers.filter(d => d.status === "pending").length;
  const blockedDevelopers = developers.filter(d => d.status === "blocked").length;

  return (
    <div className="space-y-8">

      {/* TITLE */}
      <h1 className="text-3xl font-bold">Developers Management</h1>

      {/* STATS CARDS */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex justify-between">
          <div>
            <p className="text-gray-400">Total</p>
            <h2 className="text-3xl font-bold">{totalDevelopers}</h2>
          </div>
          <FaCode className="text-green-500 text-3xl" />
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex justify-between">
          <div>
            <p className="text-gray-400">Active</p>
            <h2 className="text-3xl font-bold">{activeDevelopers}</h2>
          </div>
          <FaUserCheck className="text-green-500 text-3xl" />
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex justify-between">
          <div>
            <p className="text-gray-400">Pending</p>
            <h2 className="text-3xl font-bold">{pendingDevelopers}</h2>
          </div>
          <FaUserClock className="text-yellow-500 text-3xl" />
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex justify-between">
          <div>
            <p className="text-gray-400">Blocked</p>
            <h2 className="text-3xl font-bold">{blockedDevelopers}</h2>
          </div>
          <FaUserSlash className="text-red-500 text-3xl" />
        </div>
      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="🔍 Search developers..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="w-full p-3 rounded-xl bg-[#0b0f19] border border-gray-800 outline-none"
      />

      {/* TABLE */}
      <div className="bg-[#0b0f19] rounded-2xl border border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-800 text-gray-300">
            <tr>
              <th className="p-4">Developer</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredDevelopers.map(dev => (
              <tr key={dev.id} className="border-t border-gray-800 hover:bg-gray-800">
                <td className="p-4 flex items-center gap-3">
                  {dev.avatar ? (
                    <img src={dev.avatar} className="w-10 h-10 rounded-full" />
                  ) : (
                    <FaUserCircle className="text-4xl text-gray-500" />
                  )}
                  <div>
                    <p className="font-semibold">{dev.name}</p>
                    <p className="text-gray-400 text-sm">{dev.role || "Developer"}</p>
                  </div>
                </td>
                <td className="p-4">{dev.email}</td>
                <td className="p-4">{dev.role}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm 
                    ${dev.status === "active" || !dev.status ? "bg-green-600" : ""}
                    ${dev.status === "pending" ? "bg-yellow-600" : ""}
                    ${dev.status === "blocked" ? "bg-red-600" : ""}
                  `}>
                    {dev.status || "active"}
                  </span>
                </td>
                <td className="p-4 flex gap-2">
                  {/* ICONS ONLY */}
                  <button
                    onClick={() => { setSelectedDev(dev); setShowModal(true); }}
                    className="bg-blue-600 p-2 rounded-lg hover:bg-blue-700"
                    title="View Developer"
                  >
                    <FaEye className="text-white"/>
                  </button>

                  <button
                    onClick={() => handleToggleBlock(dev)}
                    className={`p-2 rounded-lg hover:opacity-80 ${
                      dev.status === "blocked" ? "bg-green-500" : "bg-yellow-500"
                    }`}
                    title={dev.status === "blocked" ? "Unblock Developer" : "Block Developer"}
                  >
                    <FaBan className="text-white"/>
                  </button>

                  <button
                    onClick={() => handleDelete(dev.id)}
                    className="bg-red-600 p-2 rounded-lg hover:bg-red-700"
                    title="Delete Developer"
                  >
                    <FaTrash className="text-white"/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* VIEW MODAL */}
      {showModal && selectedDev && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">
          <div className="bg-[#0b0f19] p-8 rounded-2xl w-96 relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setShowModal(false)}
            >
              ✖
            </button>
            <div className="flex flex-col items-center gap-4 mb-4">
              {selectedDev.avatar ? (
                <img src={selectedDev.avatar} className="w-20 h-20 rounded-full" />
              ) : (
                <FaUserCircle className="text-6xl text-gray-500" />
              )}
              <h2 className="text-xl font-bold">{selectedDev.name}</h2>
              <p className="text-gray-400">{selectedDev.role}</p>
              <p className="text-gray-400 text-sm">{selectedDev.email}</p>
              <p className={`px-3 py-1 rounded-full text-sm ${
                selectedDev.status === "active" || !selectedDev.status ? "bg-green-600" : ""
              } ${selectedDev.status === "pending" ? "bg-yellow-600" : ""} ${selectedDev.status === "blocked" ? "bg-red-600" : ""}`}>
                {selectedDev.status || "active"}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}