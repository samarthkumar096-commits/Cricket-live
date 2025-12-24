import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 pb-safe pt-2 px-4 flex justify-between items-center z-40 h-16">
      <Link to="/" className={`flex flex-col items-center ${isActive('/') ? 'text-blue-500' : 'text-gray-400'}`}>
        <i className="fas fa-home text-xl mb-1"></i>
        <span className="text-xs">Matches</span>
      </Link>
      <Link to="/wallet" className={`flex flex-col items-center ${isActive('/wallet') ? 'text-blue-500' : 'text-gray-400'}`}>
        <i className="fas fa-wallet text-xl mb-1"></i>
        <span className="text-xs">Wallet</span>
      </Link>
      <Link to="/profile" className={`flex flex-col items-center ${isActive('/profile') ? 'text-blue-500' : 'text-gray-400'}`}>
        <i className="fas fa-user text-xl mb-1"></i>
        <span className="text-xs">Profile</span>
      </Link>
    </div>
  );
};