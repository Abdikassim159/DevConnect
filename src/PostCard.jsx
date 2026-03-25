// src/components/PostCard.jsx
import React from "react";

export default function PostCard({ post }) {
  if (!post) return null;

  return (
    <div className="bg-white shadow-xl rounded-xl p-6 mb-8 max-w-xl mx-auto hover:shadow-2xl transition-shadow duration-300">
      {/* Header: Avatar + Name + Time */}
      <div className="flex items-center mb-4">
        <div className="bg-gradient- to-r from-purple-500 via-pink-500 to-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg shadow-md">
          {post.author[0]}
        </div>
        <div className="ml-4">
          <h3 className="font-bold text-lg">{post.author}</h3>
          <p className="text-gray-400 text-sm">{post.time}</p>
        </div>
      </div>

      {/* Post Content */}
      <p className="text-gray-700 text-md mb-4 leading-relaxed">{post.content}</p>

      {/* Optional Image (uncomment if you want image posts) */}
      {/* <img src={post.image} alt="Post" className="rounded-lg mb-4 w-full object-cover"/> */}

      {/* Action Buttons */}
      <div className="flex justify-between items-center text-gray-600 mt-4 border-t pt-4">
        <button className="flex items-center space-x-2 hover:text-blue-500 transition">
          <span>👍 Like</span>
        </button>
        <button className="flex items-center space-x-2 hover:text-green-500 transition">
          <span>💬 Comment</span>
        </button>
        <button className="flex items-center space-x-2 hover:text-purple-500 transition">
          <span>🔗 Share</span>

          
        </button>
      </div>

      



    </div>
  );
}