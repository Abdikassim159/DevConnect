import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function SessionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const refreshDashboard = location.state?.refreshDashboard; // ✅ dashboard refresh

  const [session, setSession] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetch(`http://localhost:3000/sessions/${id}`)
      .then(res => res.json())
      .then(data => {
        data.price = 500; // ✅ force price to 500
        setSession(data);
        setFormData(data); // for editing
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this session?")) return;
    await fetch(`http://localhost:3000/sessions/${id}`, { method: "DELETE" });

    // ✅ Refresh dashboard after delete
    if (refreshDashboard) refreshDashboard();

    navigate("/profile/upcoming");
  };

  const handleSave = async () => {
    const updateData = { ...formData, price: 500 }; // ✅ ensure price stays 500
    await fetch(`http://localhost:3000/sessions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateData)
    });
    setSession({ ...session, ...updateData });
    setIsEditing(false);

    // ✅ Refresh dashboard after edit
    if (refreshDashboard) refreshDashboard();
  };

  if (!session) return <p className="text-white p-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-black text-white px-8 py-24 flex justify-center">
      <div className="w-full max-w-3xl bg-[#0b0f19] border border-gray-800 rounded-2xl p-8 shadow-xl">

        {/* DEVELOPER INFO */}
        <div className="flex items-center gap-5 mb-8">
          <img
            src={session.developerImage}
            alt={session.developerName}
            className="w-20 h-20 rounded-full object-cover border border-gray-700"
          />
          <div>
            <h2 className="text-2xl font-bold">{session.developerName}</h2>
            <p className="text-gray-400">{session.developerRole}</p>
          </div>
        </div>

        {/* BOOKING DETAILS */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {["date","time","duration"].map(field => (
            <div key={field} className="bg-black p-4 rounded-lg border border-gray-800">
              <p className="text-gray-400 text-sm">{field.charAt(0).toUpperCase() + field.slice(1)}</p>
              {isEditing ? (
                <input
                  className="bg-gray-800 text-white rounded px-2 py-1 w-full"
                  value={formData[field]}
                  onChange={e => setFormData({ ...formData, [field]: e.target.value })}
                />
              ) : (
                <h3 className="text-lg font-semibold">{session[field]}</h3>
              )}
            </div>
          ))}

          {/* PRICE - always 500 */}
          <div className="bg-black p-4 rounded-lg border border-gray-800">
            <p className="text-gray-400 text-sm">Price</p>
            <h3 className="text-lg font-semibold">KSh 500</h3>
          </div>

          {/* STATUS */}
          <div className="bg-black p-4 rounded-lg border border-gray-800 col-span-2">
            <p className="text-gray-400 text-sm">Status</p>
            {isEditing ? (
              <select
                className="bg-gray-800 text-white rounded px-2 py-1"
                value={formData.status}
                onChange={e => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="upcoming">Upcoming</option>
                <option value="completed">Completed</option>
              </select>
            ) : (
              <span className={`px-3 py-1 rounded-full text-sm ${
                session.status === "pending" ? "bg-yellow-500/20 text-yellow-400" :
                session.status === "completed" ? "bg-green-500/20 text-green-400" :
                "bg-gray-500/20 text-gray-400"
              }`}>
                {session.status}
              </span>
            )}
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="bg-black p-4 rounded-lg border border-gray-800 mb-8">
          <p className="text-gray-400 text-sm mb-2">Description</p>
          {isEditing ? (
            <textarea
              className="bg-gray-800 text-white rounded px-2 py-1 w-full"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          ) : (
            <p>{session.description || "No description provided"}</p>
          )}
        </div>

        {/* BUTTONS */}
        <div className="flex justify-between">
          <button
            onClick={() => navigate(-1)}
            className="border border-gray-700 px-6 py-2 rounded-lg hover:bg-gray-800"
          >
            Back
          </button>

          <div className="flex gap-2">
            {isEditing ? (
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="bg-yellow-500 hover:bg-yellow-600 px-6 py-2 rounded-lg font-semibold text-black"
              >
                Edit
              </button>
            )}

            <button
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-semibold"
            >
              Delete
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}