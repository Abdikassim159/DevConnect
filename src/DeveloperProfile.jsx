import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function DeveloperProfile() {
  const { id } = useParams();
  const [developer, setDeveloper] = useState(null);
  const navigate = useNavigate();

  const handleBook = () => {
    navigate(`/book-session/${developer.id}`, {
      state: {
        name: developer.name,
        role: developer.role,
        image: developer.avatar
      }
    });
  };

  useEffect(() => {
    fetch(`http://localhost:3000/developers/${id}`)
      .then(res => res.json())
      .then(data => setDeveloper(data));
  }, [id]);

  if (!developer) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black">
        <div className="w-20 h-20 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const skills = Array.isArray(developer.skills)
    ? developer.skills
    : typeof developer.skills === "string"
    ? developer.skills.split(",").map(s => s.trim())
    : [];

  const languages = Array.isArray(developer.languages)
    ? developer.languages
    : typeof developer.languages === "string"
    ? developer.languages.split(",").map(l => l.trim())
    : [];

  return (
    <div className="bg-black text-white min-h-screen md:px-20 px-8 py-24">

      {/* HERO */}
      <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
        <img
          src={developer.avatar}
          alt={developer.name}
          className="w-40 h-40 rounded-2xl object-cover border border-indigo-500 shadow-xl"
        />

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-bold">{developer.name}</h1>
          <p className="text-gray-400 mt-2">{developer.location}</p>
          <p className="text-gray-400 mt-1">📞 {developer.contactNumber || "N/A"}</p>
          <p className="text-gray-400 mt-1">{developer.email}</p>

          <div className="flex gap-4 mt-6 justify-center md:justify-start">
            <Link to={`/chat/${id}`}>
              <button className="bg-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700">
                💬 Chat
              </button>
            </Link>

            <button
              onClick={handleBook}
              className="bg-gradient-to-r from-purple-500 to-indigo-500 px-6 py-3 rounded-lg font-semibold"
            >
              📅 Book Session
            </button>
          </div>
        </div>
      </div>

      {/* DASHBOARD */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gray-900 p-6 rounded-2xl">
          <p className="text-gray-400">Rating</p>
          <h2 className="text-3xl font-bold">{developer.rating || 0}/5</h2>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl">
          <p className="text-gray-400">Sessions</p>
          <h2 className="text-3xl font-bold">{developer.sessions || 0}</h2>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl">
          <p className="text-gray-400">Rate</p>
          <h2 className="text-3xl font-bold">${developer.rate}/hr</h2>
        </div>
      </div>

      {/* EXPERIENCE */}
      <div className="bg-gray-900 p-8 rounded-2xl mb-12">
        <h2 className="text-xl font-bold mb-6">💼 Work Experience</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-gray-400">Company</p>
            <h3>{developer.company}</h3>
          </div>
          <div>
            <p className="text-gray-400">Job</p>
            <h3>{developer.job}</h3>
          </div>
          <div>
            <p className="text-gray-400">Experience</p>
            <h3>{developer.experience}</h3>
          </div>
        </div>
      </div>

      {/* EDUCATION */}
      <div className="bg-gray-900 p-8 rounded-2xl mb-12">
        <h2 className="text-xl font-bold mb-6">🎓 Education</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <p className="text-gray-400">Degree</p>
            <h3>{developer.degree}</h3>
          </div>
          <div>
            <p className="text-gray-400">School</p>
            <h3>{developer.school}</h3>
          </div>
          <div>
            <p className="text-gray-400">Year</p>
            <h3>{developer.year}</h3>
          </div>
        </div>
      </div>

      {/* SKILLS */}
      <div className="bg-gray-900 p-8 rounded-2xl mb-12">
        <h2 className="text-xl font-bold mb-6">🧠 Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <span key={i} className="bg-purple-600/20 px-3 py-1 rounded">{s}</span>
          ))}
        </div>
      </div>

      {/* PROJECTS */}
      <div className="bg-gray-900 p-8 rounded-2xl mb-12">
        <h2 className="text-xl font-bold mb-6">🚀 Projects</h2>
        {developer.projects?.map((p, i) => (
          <div key={i} className="mb-4">
            <h3 className="font-semibold">{p.title}</h3>
            <a href={p.link} target="_blank" className="text-blue-400 underline">
              View Project
            </a>
            <p className="text-gray-400">{p.description}</p>
          </div>
        ))}
      </div>

      {/* ABOUT */}
      <div className="bg-gray-900 p-8 rounded-2xl">
        <h2 className="text-xl font-bold mb-4">About</h2>
        <p className="text-gray-300">{developer.about}</p>
      </div>

    </div>
  );
}