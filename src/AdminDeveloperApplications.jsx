import { useState, useEffect } from "react";
import { FaUserCheck, FaTrash, FaUserCircle } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminDeveloperApplications() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/developerApplications")
      .then(res => res.json())
      .then(data => setApplications(data));
  }, []);

  // ✅ APPROVE
  const handleApprove = async (app) => {
    try {
      // 1️⃣ Add to developers
      await fetch("http://localhost:3000/developers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...app, status: "active" })
      });

      // 2️⃣ Update user
      await fetch(`http://localhost:3000/users/${app.userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isDeveloper: true })
      });

      // 3️⃣ Delete application
      await fetch(`http://localhost:3000/developerApplications/${app.id}`, {
        method: "DELETE"
      });

      // 4️⃣ Update UI
      setApplications(prev => prev.filter(a => a.id !== app.id));
      toast.success(`✅ ${app.name} approved as developer!`);

    } catch (error) {
      console.log("Approve error:", error);
      toast.error("Error approving developer.");
    }
  };

  // ❌ DELETE
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3000/developerApplications/${id}`, {
        method: "DELETE"
      });
      setApplications(prev => prev.filter(a => a.id !== id));
      toast.success("Application deleted!");
    } catch (error) {
      console.log("Delete error:", error);
      toast.error("Error deleting application.");
    }
  };

  const filtered = applications.filter(app =>
    app.name?.toLowerCase().includes(search.toLowerCase()) ||
    app.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <ToastContainer position="top-right" autoClose={2000} />

      <h1 className="text-3xl font-bold">Developer Applications</h1>

      <input
        type="text"
        placeholder="🔍 Search applications..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="w-full p-3 rounded-xl bg-[#0b0f19] border border-gray-800 outline-none"
      />

      <div className="bg-[#0b0f19] rounded-2xl border border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-800 text-gray-300">
            <tr>
              <th className="p-4">Developer</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Skills</th>
              <th className="p-4">Projects</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(app => (
              <tr key={app.id} className="border-t border-gray-800 hover:bg-gray-800">
                <td className="p-4 flex items-center gap-3">
                  {app.avatar ? (
                    <img src={app.avatar} className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <FaUserCircle className="text-4xl text-gray-500" />
                  )}
                  <div>
                    <p className="font-semibold">{app.name}</p>
                    <p className="text-gray-400 text-sm">Pending</p>
                  </div>
                </td>
                <td className="p-4">{app.email}</td>
                <td className="p-4">{app.role}</td>
                <td className="p-4">
                  {Array.isArray(app.skills) ? app.skills.join(", ") : app.skills}
                </td>
                <td className="p-4">
                  {app.projects?.length > 0 ? (
                    <div className="space-y-2">
                      {app.projects.map((p, i) => (
                        <div key={i} className="text-sm">
                          <p className="font-semibold">{p.title}</p>
                          <a href={p.link} target="_blank" rel="noreferrer" className="text-blue-400 underline">
                            View Project
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No projects</p>
                  )}
                </td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => handleApprove(app)}
                    className="bg-green-600 p-2 rounded-lg flex items-center justify-center hover:bg-green-700"
                    title="Approve"
                  >
                    <FaUserCheck className="text-white" />
                  </button>

                  <button
                    onClick={() => handleDelete(app.id)}
                    className="bg-red-600 p-2 rounded-lg flex items-center justify-center hover:bg-red-700"
                    title="Delete"
                  >
                    <FaTrash className="text-white" />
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