import { useEffect, useState } from "react";
import { 
  FaUsers, 
  FaUserCheck, 
  FaUserClock, 
  FaUserSlash, 
  FaTrash,
  FaUserCircle,
  FaEye
} from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminUsers() {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  // ✅ Fetch users
  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // ✅ Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      const res = await fetch(`http://localhost:3000/users/${id}`, {
        method: "DELETE"
      });

      if (res.ok) {
        setUsers(users.filter(user => user.id !== id));
        toast.success("User deleted ✅");
      }

    } catch (error) {
      console.error(error);
      toast.error("Error deleting user");
    }
  };

  // ✅ Block user
  const handleBlock = async (id) => {
    if (!window.confirm("Block this user?")) return;

    try {
      const userToUpdate = users.find(u => u.id === id);

      const updatedUser = {
        ...userToUpdate,
        status: "blocked"
      };

      const res = await fetch(`http://localhost:3000/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedUser)
      });

      if (res.ok) {
        setUsers(users.map(u => u.id === id ? updatedUser : u));
        toast.warning("User blocked 🚫");
      }

    } catch (error) {
      console.error(error);
      toast.error("Error blocking user");
    }
  };

  // ✅ Filter users
  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(search.toLowerCase()) ||
    user.email?.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Stats
  const totalUsers = users.length;
  const activeUsers = users.filter(u => !u.status || u.status === "active").length;
  const pendingUsers = users.filter(u => u.status === "pending").length;
  const blockedUsers = users.filter(u => u.status === "blocked").length;

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">Users Management</h1>

      {/* STATS */}
      <div className="grid grid-cols-4 gap-6">

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex justify-between">
          <div>
            <p className="text-gray-400">Total Users</p>
            <h2 className="text-3xl font-bold">{totalUsers}</h2>
          </div>
          <FaUsers className="text-blue-500 text-3xl" />
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex justify-between">
          <div>
            <p className="text-gray-400">Active</p>
            <h2 className="text-3xl font-bold">{activeUsers}</h2>
          </div>
          <FaUserCheck className="text-green-500 text-3xl" />
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex justify-between">
          <div>
            <p className="text-gray-400">Pending</p>
            <h2 className="text-3xl font-bold">{pendingUsers}</h2>
          </div>
          <FaUserClock className="text-yellow-500 text-3xl" />
        </div>

        <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 flex justify-between">
          <div>
            <p className="text-gray-400">Blocked</p>
            <h2 className="text-3xl font-bold">{blockedUsers}</h2>
          </div>
          <FaUserSlash className="text-red-500 text-3xl" />
        </div>

      </div>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="🔍 Search users..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        className="w-full p-3 rounded-xl bg-[#0b0f19] border border-gray-800 outline-none"
      />

      {/* TABLE */}
      <div className="bg-[#0b0f19] rounded-2xl border border-gray-800 overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-gray-800 text-gray-300">
            <tr>
              <th className="p-4">User</th>
              <th className="p-4">Email</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredUsers.map(user => (

              <tr key={user.id} className="border-t border-gray-800 hover:bg-gray-800">

                <td className="p-4 flex items-center gap-3">

                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <FaUserCircle className="text-4xl text-gray-500" />
                  )}

                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-gray-400 text-sm">{user.role || "User"}</p>
                  </div>
                </td>

                <td className="p-4">{user.email}</td>

                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm 
                    ${user.status === "active" || !user.status ? "bg-green-600" : ""}
                    ${user.status === "pending" ? "bg-yellow-600" : ""}
                    ${user.status === "blocked" ? "bg-red-600" : ""}
                  `}>
                    {user.status || "active"}
                  </span>
                </td>

                {/* ICON ACTIONS */}
                <td className="p-4">
                  <div className="flex justify-center gap-5 text-lg">

                    <FaEye 
                      className="cursor-pointer text-blue-400 hover:text-blue-600"
                      onClick={()=>setSelectedUser(user)}
                    />

                    <FaUserSlash 
                      className="cursor-pointer text-yellow-400 hover:text-yellow-600"
                      onClick={()=>handleBlock(user.id)}
                    />

                    <FaTrash 
                      className="cursor-pointer text-red-400 hover:text-red-600"
                      onClick={()=>handleDelete(user.id)}
                    />

                  </div>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* VIEW MODAL */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

          <div className="bg-[#0b0f19] p-6 rounded-2xl w-[400px] max-h-[90vh] overflow-y-auto">

            <h2 className="text-2xl font-bold mb-4">User Details</h2>

            {selectedUser.avatar && (
              <img 
                src={selectedUser.avatar} 
                className="w-20 h-20 rounded-full mx-auto mb-4"
              />
            )}

            <p><b>Name:</b> {selectedUser.name}</p>
            <p><b>Email:</b> {selectedUser.email}</p>
            <p><b>Phone:</b> {selectedUser.phone}</p>
            <p><b>Location:</b> {selectedUser.location}</p>
            <p><b>Status:</b> {selectedUser.status || "active"}</p>

            <p className="mt-3"><b>Bio:</b> {selectedUser.bio}</p>
            <p className="mt-3"><b>Skills:</b> {selectedUser.skills}</p>

            <div className="mt-3 space-y-1">
              <p><b>GitHub:</b> {selectedUser.github}</p>
              <p><b>LinkedIn:</b> {selectedUser.linkedin}</p>
              <p><b>Twitter:</b> {selectedUser.twitter}</p>
              <p><b>Portfolio:</b> {selectedUser.portfolio}</p>
            </div>

            <p className="mt-3">
              <b>Member Since:</b>{" "}
              {selectedUser.createdAt 
                ? new Date(selectedUser.createdAt).toLocaleDateString() 
                : "N/A"}
            </p>

            <button
              onClick={()=>setSelectedUser(null)}
              className="mt-4 w-full bg-purple-600 py-2 rounded"
            >
              Close
            </button>

          </div>

        </div>
      )}

      {/* ✅ TOAST CONTAINER */}
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />

    </div>
  );
}