import React, { useEffect, useState } from 'react';

interface EventOverlayProps {
  type: 'SIX' | 'FOUR' | 'WICKET' | null;
  onComplete: () => void;
}

export const EventOverlay: React.FC<EventOverlayProps> = ({ type, onComplete }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (type) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 3000); // Show for 3 seconds
      return () => clearTimeout(timer);
    }
  }, [type, onComplete]);

  if (!visible || !type) return null;

  let bgClass = 'bg-blue-600';
  let text = '';
  let subText = '';

  if (type === 'SIX') {
    bgClass = 'bg-purple-600';
    text = '6';
    subText = 'HUGE SIX!';
  } else if (type === 'FOUR') {
    bgClass = 'bg-green-600';
    text = '4';
    subText = 'BOUNDARY!';
  } else if (type === 'WICKET') {
    bgClass = 'bg-red-600';
    text = 'W';
    subText = 'WICKET DOWN!';
  }

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${bgClass} bg-opacity-95 animate-flash`}>
      <div className="relative">
        <div className="absolute inset-0 bg-white rounded-full opacity-20 animate-ping"></div>
        <img 
            src={`https://picsum.photos/300/300?random=${Math.random()}`} 
            alt="Player" 
            className="w-48 h-48 rounded-full border-4 border-white shadow-2xl z-10 relative object-cover"
        />
      </div>
      <h1 className="text-9xl font-black text-white drop-shadow-lg mt-8">{text}</h1>
      <h2 className="text-3xl font-bold text-white tracking-widest uppercase mt-4">{subText}</h2>
    </div>
  );
};