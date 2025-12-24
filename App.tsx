import React, { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import { CricketService } from './services/cricketService';
import { EventOverlay } from './components/EventOverlay';
import Home from './pages/Home';
import MatchDetail from './pages/MatchDetail';
import Wallet from './pages/Wallet';
import Login from './pages/Login';
import Admin from './pages/Admin';
import { AuthService } from './services/authService';
import { User } from './types';

const App: React.FC = () => {
  const [event, setEvent] = useState<{ type: 'SIX' | 'FOUR' | 'WICKET', text: string } | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check auth
    setUser(AuthService.getUser());

    // Listen for global game events (notifications)
    const unsubscribe = CricketService.subscribeToEvents((evt) => {
      setEvent({ type: evt.type, text: evt.text });
      // Simulate Push Notification
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(evt.text);
      }
    });

    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    return () => unsubscribe();
  }, []);

  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-900 text-white font-sans pb-16">
        <EventOverlay type={event?.type || null} onComplete={() => setEvent(null)} />
        
        <Routes>
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
          <Route path="/match/:id" element={user ? <MatchDetail /> : <Navigate to="/login" />} />
          <Route path="/wallet" element={user ? <Wallet user={user} /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user?.isAdmin ? <Admin /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;