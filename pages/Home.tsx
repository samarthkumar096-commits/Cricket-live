import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CricketService } from '../services/cricketService';
import { Match, MatchStatus } from '../types';
import { BottomNav } from '../components/BottomNav';
import { AdBanner } from '../components/AdBanner';
import { AuthService } from '../services/authService';

const Home: React.FC = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const user = AuthService.getUser();
  const navigate = useNavigate();

  useEffect(() => {
    setMatches(CricketService.getMatches());
    const unsub = CricketService.subscribe((data) => setMatches([...data]));
    return () => unsub();
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="bg-gray-800 p-4 sticky top-0 z-30 shadow-lg flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-blue-400 italic">CricLive Pro</h1>
           <p className="text-xs text-gray-400">Welcome, {user?.name}</p>
        </div>
        <div className="flex gap-3">
          {user?.isAdmin && (
             <button onClick={() => navigate('/admin')} className="text-yellow-500">
               <i className="fas fa-shield-alt text-xl"></i>
             </button>
          )}
          <button onClick={() => { AuthService.logout(); navigate('/login'); }} className="text-gray-400">
             <i className="fas fa-sign-out-alt text-xl"></i>
          </button>
        </div>
      </header>

      {/* Featured Live Match */}
      <div className="p-4 space-y-4">
        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Live Matches</h2>
        {matches.filter(m => m.status === MatchStatus.LIVE).map(match => (
          <Link key={match.id} to={`/match/${match.id}`}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 shadow-xl border border-gray-700 relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-bl-lg animate-pulse">
                 LIVE
               </div>
               <div className="flex justify-between items-center mt-2">
                 <div className="flex flex-col items-center w-1/3">
                   <img src={match.teamA.logo} alt={match.teamA.shortName} className="w-12 h-12 rounded-full mb-2 bg-gray-700" />
                   <span className="font-bold">{match.teamA.shortName}</span>
                 </div>
                 <div className="text-center w-1/3">
                    <div className="text-xs text-gray-400 mb-1">VS</div>
                    {match.teamA.id === match.battingTeamId ? (
                        <div className="text-xl font-bold text-white">
                          {match.teamA.score}/{match.teamA.wickets} <span className="text-xs text-gray-400">({match.teamA.overs})</span>
                        </div>
                    ) : (
                        <div className="text-xl font-bold text-white">
                          {match.teamB.score}/{match.teamB.wickets} <span className="text-xs text-gray-400">({match.teamB.overs})</span>
                        </div>
                    )}
                    <div className="text-xs text-red-400 mt-1 truncate">{match.lastBallCommentary}</div>
                 </div>
                 <div className="flex flex-col items-center w-1/3">
                   <img src={match.teamB.logo} alt={match.teamB.shortName} className="w-12 h-12 rounded-full mb-2 bg-gray-700" />
                   <span className="font-bold">{match.teamB.shortName}</span>
                 </div>
               </div>
            </div>
          </Link>
        ))}

        <AdBanner />

        <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mt-6">Upcoming Matches</h2>
        {matches.filter(m => m.status === MatchStatus.UPCOMING).map(match => (
          <div key={match.id} className="bg-gray-800 rounded-xl p-4 shadow border border-gray-700 flex items-center justify-between opacity-80">
            <div className="flex items-center gap-3">
               <img src={match.teamA.logo} className="w-8 h-8 rounded-full" />
               <span className="font-bold text-gray-300">{match.teamA.shortName}</span>
            </div>
            <div className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded">
               TOMORROW
            </div>
            <div className="flex items-center gap-3">
               <span className="font-bold text-gray-300">{match.teamB.shortName}</span>
               <img src={match.teamB.logo} className="w-8 h-8 rounded-full" />
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;