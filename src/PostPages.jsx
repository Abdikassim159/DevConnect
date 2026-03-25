// src/pages/Home.jsx
import { useState, useEffect } from "react";
import PostCard from "./PostCard";
import Navbar from "./Navbar";

export default function PostPages() {

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/posts") // JSON Server endpoint
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <main className="p-10">
        <p className="text-center text-gray-500">Loading posts...</p>
      </main>
    );
  }

  return (
    <main className="p-10 bg-gray-100 min-h-screen">
      <Navbar />
      <h2 className="text-3xl font-bold text-center mb-8">
        Welcome to DevConnect 
      </h2>

      {posts.length === 0 ? (
        <p className="text-center text-gray-500">No posts yet!</p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </main>
  );
}