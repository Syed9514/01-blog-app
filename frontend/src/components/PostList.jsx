import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchPosts } from '../services/api';

const PostList = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const { data } = await fetchPosts();
        setPosts(data);
      } catch (error) {
        console.error(error);
      }
    };
    getPosts();
  }, []);

  return (
    <main className="flex-1 flex flex-col p-6 lg:p-8 overflow-y-auto">
      <div className="flex-1 flex flex-col justify-start">
        <div>
          <div className="inline-block px-6 py-2 mb-8 glassmorphism rounded-full">
            <h1 className="text-2xl font-bold text-white">Home</h1>
          </div>
          <div className="grid gap-6">
            {posts.map((post) => (
              <div key={post._id} className="p-6 glassmorphism rounded-lg border-gray-700">
                <h2 className="text-xl font-bold text-white mb-2">{post.title}</h2>
                <p className="text-gray-400">{post.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default PostList;
