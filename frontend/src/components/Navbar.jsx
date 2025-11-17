import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <aside className="w-24 bg-gray-900/50 border-l border-gray-800 flex flex-col items-center p-4">
      <div className="flex flex-col items-center space-y-6">
        <img alt="User profile image" className="w-12 h-12 rounded-full border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWb7bJ5qdwIarW4OONBRXpgDfLlPMrMMcsuNYx0r8GCgMKikT1Dhk6b6AfuAywIly8eg9Q2pROdWhwF3ZG29-K1WeowKWmYFMbjt7pCu8Y8II2NVbmGN_VCSYS1uSrz0vmNTIgYEd8BSv7mu537lTAz87cEHbFxFTuvsa3HDYsjRDpjvWEV0kVLwhJJ9FN0X0kQVnHRel9GxjJUtzxR16G8ZNo601RLFE_tq8yjEOpct8cO_aa8G5lFNf-iRDhtsk9ad7zmJV2v60u" />
      </div>
      <nav className="flex-1 flex flex-col-reverse justify-start items-center space-y-2 space-y-reverse w-full">
        <Link to="/settings" className="flex items-center justify-center w-16 h-16 rounded-lg text-gray-400 hover:bg-gray-800/50 hover:text-primary transition-colors" title="Settings">
          <span className="material-icons-outlined">settings</span>
        </Link>
        <Link to="/friends" className="flex items-center justify-center w-16 h-16 rounded-lg text-gray-400 hover:bg-gray-800/50 hover:text-primary transition-colors" title="Friends">
          <span className="material-icons-outlined">people</span>
        </Link>
        <Link to="/blog" className="flex items-center justify-center w-16 h-16 rounded-lg text-gray-400 hover:bg-gray-800/50 hover:text-primary transition-colors" title="Blog">
          <span className="material-icons-outlined">article</span>
        </Link>
        <Link to="/create" className="flex items-center justify-center w-16 h-16 rounded-lg text-primary bg-blue-500/20 transition-colors" title="Post">
          <span className="material-icons-outlined">add_circle</span>
        </Link>
        <Link to="/" className="flex items-center justify-center w-16 h-16 rounded-lg text-gray-400 hover:bg-gray-800/50 hover:text-primary transition-colors" title="Home">
          <span className="material-icons-outlined">home</span>
        </Link>
      </nav>
    </aside>
  );
};

export default Navbar;
