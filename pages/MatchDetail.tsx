import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CricketService } from '../services/cricketService';
import { Match } from '../types';
import { AdBanner } from '../components/AdBanner';

const MatchDetail: React.FC = () => {
  const { id } = useParams();
  const [match, setMatch] = useState<Match | undefined>(undefined);

  useEffect(() => {
    if (id) {
      setMatch(CricketService.getMatchById(id));
      const unsub = CricketService.subscribe((matches) => {
        const updated = matches.find(m => m.id === id);
        if (updated) setMatch(updated);
      });
      return () => unsub();
    }
  }, [id]);

  if (!match) return <div className="text-center p-10">Loading Match Data...</div>;

  const battingTeam = match.teamA.id === match.battingTeamId ? match.teamA : match.teamB;
  const bowlingTeam = match.teamA.id === match.battingTeamId ? match.teamB : match.teamA;

  // Calculate CRR
  const totalBalls = Math.floor(battingTeam.overs) * 6 + Math.round((battingTeam.overs % 1) * 10);
  const crr = totalBalls > 0 ? ((battingTeam.score / totalBalls) * 6).toFixed(2) : '0.00';

  return (
    <div className="flex flex-col h-screen bg-gray-900 overflow-y-auto pb-safe">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-gray-800 shadow-md">
        <div className="p-4 flex items-center gap-4">
           <Link to="/" className="text-gray-400 hover:text-white"><i className="fas fa-arrow-left"></i></Link>
           <div>
             <h2 className="font-bold text-white">{match.teamA.shortName} vs {match.teamB.shortName}</h2>
             <p className="text-xs text-gray-400">{match.venue}</p>
           </div>
        </div>
        
        {/* Scorecard Hero */}
        <div className="px-6 py-6 bg-gradient-to-r from-blue-900 to-gray-900 flex justify-between items-center relative overflow-hidden">
           <div className="relative z-10">
              <div className="text-5xl font-black text-white leading-none">
                {battingTeam.score}/{battingTeam.wickets}
              </div>
              <div className="text-lg text-blue-300 mt-1 font-mono">
                Overs: {battingTeam.overs} <span className="text-xs text-gray-400 ml-2">CRR: {crr}</span>
              </div>
              <div className="text-sm text-yellow-400 mt-2 font-semibold animate-pulse">
                {match.lastBallCommentary || "Match starting..."}
              </div>
           </div>
           <div className="text-right z-10">
              <img src={battingTeam.logo} className="w-16 h-16 rounded-full border-2 border-blue-500 mb-2" />
              <div className="font-bold text-sm">{battingTeam.name}</div>
           </div>
           {/* Background Element */}
           <div className="absolute -right-10 -bottom-10 opacity-10 text-9xl">
             <i className="fas fa-baseball-ball"></i>
           </div>
        </div>

        {/* Recent Balls */}
        <div className="flex items-center gap-2 p-3 bg-gray-800 border-b border-gray-700 overflow-x-auto no-scrollbar">
          <span className="text-xs font-bold text-gray-500 uppercase whitespace-nowrap">Last 6:</span>
          {match.recentBalls.map((ball, idx) => (
             <div key={idx} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
               ball === '6' ? 'bg-purple-600 text-white' :
               ball === '4' ? 'bg-green-600 text-white' :
               ball === 'W' ? 'bg-red-600 text-white' :
               'bg-gray-700 text-gray-300'
             }`}>
               {ball}
             </div>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Batsmen Table */}
        <div className="bg-gray-800 rounded-xl overflow-hidden shadow-sm">
           <div className="bg-gray-700 px-4 py-2 flex justify-between text-xs font-bold text-gray-400 uppercase">
             <span>Batter</span>
             <div className="flex gap-4">
               <span className="w-6 text-center">R</span>
               <span className="w-6 text-center">B</span>
               <span className="w-6 text-center">4s</span>
               <span className="w-6 text-center">6s</span>
               <span className="w-8 text-center">SR</span>
             </div>
           </div>
           {battingTeam.players.slice(0, 2).map((player, i) => (
             <div key={player.id} className={`px-4 py-3 flex justify-between items-center border-b border-gray-700 ${i === 0 ? 'bg-gray-700/30' : ''}`}>
               <div className="flex items-center gap-2">
                 <div className="font-semibold text-white">{player.name} {i===0 && '*'}</div>
               </div>
               <div className="flex gap-4 font-mono text-sm">
                 <span className="w-6 text-center font-bold text-white">{player.runs}</span>
                 <span className="w-6 text-center text-gray-400">{player.balls}</span>
                 <span className="w-6 text-center text-green-500">{player.fours}</span>
                 <span className="w-6 text-center text-purple-500">{player.sixes}</span>
                 <span className="w-8 text-center text-gray-400">
                    {player.balls > 0 ? ((player.runs / player.balls) * 100).toFixed(0) : '0'}
                 </span>
               </div>
             </div>
           ))}
        </div>

        <AdBanner />

        {/* Bowler Stats */}
        <div className="bg-gray-800 rounded-xl overflow-hidden shadow-sm">
           <div className="bg-gray-700 px-4 py-2 flex justify-between text-xs font-bold text-gray-400 uppercase">
             <span>Bowler</span>
             <div className="flex gap-4">
               <span className="w-6 text-center">O</span>
               <span className="w-6 text-center">M</span>
               <span className="w-6 text-center">R</span>
               <span className="w-6 text-center">W</span>
               <span className="w-8 text-center">ECO</span>
             </div>
           </div>
           <div className="px-4 py-3 flex justify-between items-center border-b border-gray-700">
             <div className="font-semibold text-white">{bowlingTeam.players[4].name}</div>
             <div className="flex gap-4 font-mono text-sm">
               <span className="w-6 text-center text-white">3.2</span>
               <span className="w-6 text-center text-gray-400">0</span>
               <span className="w-6 text-center text-gray-400">24</span>
               <span className="w-6 text-center text-red-500 font-bold">1</span>
               <span className="w-8 text-center text-gray-400">7.2</span>
             </div>
           </div>
        </div>

        {/* Info */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-gray-800 p-3 rounded-lg text-center">
             <div className="text-gray-500 text-xs uppercase mb-1">Partnership</div>
             <div className="font-bold text-xl text-white">42 <span className="text-sm font-normal text-gray-400">(24)</span></div>
           </div>
           <div className="bg-gray-800 p-3 rounded-lg text-center">
             <div className="text-gray-500 text-xs uppercase mb-1">Last Wicket</div>
             <div className="font-bold text-sm text-white">V. Kohli <span className="text-red-400">45(32)</span></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MatchDetail;