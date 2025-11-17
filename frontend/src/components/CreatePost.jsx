import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../services/api';

const CreatePost = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPost({ title, content });
      navigate('/');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="flex-1 flex flex-col p-6 lg:p-8 overflow-y-auto">
      <div className="flex-1 flex flex-col justify-start">
        <div>
          <div className="inline-block px-6 py-2 mb-8 glassmorphism rounded-full">
            <h1 className="text-2xl font-bold text-white">Thoughts</h1>
          </div>
          <div className="p-6 glassmorphism rounded-lg border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img alt="User avatar" className="w-12 h-12 rounded-full border-2 border-gray-600" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyKVY3qZhFUPFp2u5LuxvpGwkqkbgdpStKL4d781tUarybhQx72E_a0qiCw_c7MAz6LBzRACwcCkIPsmSIDbU_ySEjeIU9nUpJNEYS8LtzmkX4dNwIeGwYB_3cNSqaruwM0NLkcMHtzo6ydRoPqidYswtl6PF0dgOI0j-oohVLFauR7fGPk4dHxul4IsT4Y16W10b_jiNtzQdW_9pS-kcRyJpTU5W07plSf8O2MV3zyJLwmoF7uhasdahcEGhGfsbJDwkcDTOuOzx4" />
                <div>
                  <p className="font-semibold text-white">Jane Doe</p>
                  <p className="text-sm text-gray-400">Posting publicly</p>
                </div>
              </div>
            </div>
            <div className="w-full">
              <textarea
                className="w-full h-48 bg-transparent border-none focus:ring-0 resize-none placeholder:text-gray-500 text-lg p-0"
                placeholder="Write you thoughts..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              ></textarea>
            </div>
            <div className="flex justify-between items-center mt-4">
              <input
                className="w-full bg-gray-900/50 border border-gray-700 rounded-full px-4 py-3 text-sm focus:ring-primary focus:border-primary"
                placeholder="Add a title or tags..."
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <button
                onClick={handleSubmit}
                className="ml-4 px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30 whitespace-nowrap"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CreatePost;
