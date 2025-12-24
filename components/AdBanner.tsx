import React from 'react';

export const AdBanner: React.FC = () => {
  return (
    <div className="w-full h-14 bg-gray-800 border-y border-gray-700 flex items-center justify-center overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-pulse"></div>
      <span className="relative z-10 text-xs text-gray-400 font-mono border border-gray-500 px-2 py-0.5 rounded">ADVERTISEMENT</span>
    </div>
  );
};