import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaPlus, FaTrash } from "react-icons/fa";

export default function AdminAddDeveloper() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    avatar: "",
    name: "",
    email: "",
    role: "",
    location: "",
    contactNumber: "",
    rating: 0,
    sessions: 0,
    rate: 0,
    company: "",
    job: "",
    experience: "",
    degree: "",
    school: "",
    year: "",
    skills: "",
    languages: "",
    about: "",
    projects: [],
  });

  const [projects, setProjects] = useState([]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle avatar upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setFormData({ ...formData, avatar: reader.result });
    reader.readAsDataURL(file);
  };

  // Add a new project field
  const addProject = () => {
    setProjects([...projects, { title: "", description: "", link: "" }]);
  };

  // Handle project input change
  const handleProjectChange = (index, e) => {
    const newProjects = [...projects];
    newProjects[index][e.target.name] = e.target.value;
    setProjects(newProjects);
  };

  // Remove project
  const removeProject = (index) => {
    const newProjects = [...projects];
    newProjects.splice(index, 1);
    setProjects(newProjects);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      skills: formData.skills.split(",").map((s) => s.trim()),
      languages: formData.languages.split(",").map((l) => l.trim()),
      projects,
      status: "active",
    };

    await fetch("http://localhost:3000/developers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    alert("✅ Developer added successfully!");
    navigate("/admin/developers");
  };

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center items-start py-12 px-4 md:px-10">
      <div className="w-full max-w-5xl bg-[#0b0f19] p-10 rounded-3xl border border-gray-800 shadow-xl">
        <h1 className="text-3xl font-bold mb-8 text-center text-purple-400">
          Add New Developer
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* AVATAR */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-purple-500">
              {formData.avatar ? (
                <img src={formData.avatar} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <FaUserCircle className="text-6xl" />
                </div>
              )}
            </div>
            <label className="cursor-pointer bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700 text-white font-semibold">
              Upload Photo
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          {/* BASIC INFO */}
          <div className="grid md:grid-cols-2 gap-4">
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
              required
            />
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
              required
            />
            <input
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Role (Frontend, Backend, Fullstack)"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Location (City, Country)"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Contact Number"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
          </div>

          {/* DASHBOARD STATS */}
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              placeholder="Rating (0-5)"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              type="number"
              name="sessions"
              value={formData.sessions}
              onChange={handleChange}
              placeholder="Total Sessions"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              type="number"
              name="rate"
              value={formData.rate}
              onChange={handleChange}
              placeholder="Rate ($/hr)"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
          </div>

          {/* EXPERIENCE */}
          <div className="grid md:grid-cols-3 gap-4">
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              name="job"
              value={formData.job}
              onChange={handleChange}
              placeholder="Job Title"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="Experience (e.g., 3 yrs)"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
          </div>

          {/* EDUCATION */}
          <div className="grid md:grid-cols-3 gap-4">
            <input
              name="degree"
              value={formData.degree}
              onChange={handleChange}
              placeholder="Degree"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              name="school"
              value={formData.school}
              onChange={handleChange}
              placeholder="School/University"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="Graduation Year"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
          </div>

          {/* SKILLS & LANGUAGES */}
          <div className="grid md:grid-cols-2 gap-4">
            <input
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Skills (React, Node, etc.)"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
            <input
              name="languages"
              value={formData.languages}
              onChange={handleChange}
              placeholder="Languages (JS, Python, etc.)"
              className="w-full p-3 bg-black border border-gray-700 rounded-lg"
            />
          </div>

          {/* ABOUT */}
          <textarea
            name="about"
            value={formData.about}
            onChange={handleChange}
            placeholder="Short Bio/About Developer..."
            rows="4"
            className="w-full p-3 bg-black border border-gray-700 rounded-lg"
          />

          {/* PROJECTS */}
          <div className="space-y-4">
            <h2 className="text-purple-400 font-bold">Projects</h2>
            {projects.map((p, i) => (
              <div key={i} className="grid md:grid-cols-3 gap-4 items-end">
                <input
                  name="title"
                  value={p.title}
                  onChange={(e) => handleProjectChange(i, e)}
                  placeholder="Project Title"
                  className="w-full p-3 bg-black border border-gray-700 rounded-lg"
                />
                <input
                  name="link"
                  value={p.link}
                  onChange={(e) => handleProjectChange(i, e)}
                  placeholder="Project Link"
                  className="w-full p-3 bg-black border border-gray-700 rounded-lg"
                />
                <input
                  name="description"
                  value={p.description}
                  onChange={(e) => handleProjectChange(i, e)}
                  placeholder="Project Description"
                  className="w-full p-3 bg-black border border-gray-700 rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeProject(i)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg mt-2"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addProject}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
            >
              <FaPlus /> Add Project
            </button>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="w-full py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold text-lg"
          >
            Add Developer
          </button>
        </form>
      </div>
    </div>
  );
}