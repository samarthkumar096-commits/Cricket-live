import { Match, MatchStatus } from '../types';
import { MOCK_MATCHES } from './mockData';

// Simulating a backend database in memory
let activeMatches: Match[] = [...MOCK_MATCHES];
const listeners: ((matches: Match[]) => void)[] = [];

// Events
const eventListeners: ((event: { type: 'SIX' | 'FOUR' | 'WICKET', matchId: string, text: string }) => void)[] = [];

export const CricketService = {
  getMatches: (): Match[] => {
    return activeMatches;
  },

  getMatchById: (id: string): Match | undefined => {
    return activeMatches.find(m => m.id === id);
  },

  subscribe: (callback: (matches: Match[]) => void) => {
    listeners.push(callback);
    return () => {
      const index = listeners.indexOf(callback);
      if (index > -1) listeners.splice(index, 1);
    };
  },

  subscribeToEvents: (callback: (event: { type: 'SIX' | 'FOUR' | 'WICKET', matchId: string, text: string }) => void) => {
    eventListeners.push(callback);
    return () => {
      const index = eventListeners.indexOf(callback);
      if (index > -1) eventListeners.splice(index, 1);
    };
  },

  // Simulate live game loop
  startSimulation: () => {
    setInterval(() => {
      activeMatches = activeMatches.map(match => {
        if (match.status !== MatchStatus.LIVE) return match;

        // Clone to avoid mutation issues
        const newMatch = JSON.parse(JSON.stringify(match));
        const battingTeam = newMatch.teamA.id === newMatch.battingTeamId ? newMatch.teamA : newMatch.teamB;
        
        // Random event logic
        const rand = Math.random();
        let ballResult = '0';
        let runs = 0;
        let isWicket = false;

        if (rand < 0.3) { runs = 0; ballResult = '0'; }
        else if (rand < 0.5) { runs = 1; ballResult = '1'; }
        else if (rand < 0.6) { runs = 2; ballResult = '2'; }
        else if (rand < 0.75) { runs = 4; ballResult = '4'; }
        else if (rand < 0.85) { runs = 6; ballResult = '6'; }
        else if (rand < 0.90) { isWicket = true; ballResult = 'W'; }
        else { runs = 1; ballResult = '1'; } // Fallback

        // Update Score
        if (isWicket) {
          battingTeam.wickets += 1;
          newMatch.lastBallCommentary = "OUT! Clean bowled! The stumps are flying.";
          notifyEvent('WICKET', newMatch.id, 'WICKET! What a delivery!');
        } else {
          battingTeam.score += runs;
          if (runs === 4) {
            newMatch.lastBallCommentary = "FOUR! Beautiful cover drive.";
            notifyEvent('FOUR', newMatch.id, 'FOUR RUNS!');
          } else if (runs === 6) {
            newMatch.lastBallCommentary = "SIX! That's huge! Out of the park.";
            notifyEvent('SIX', newMatch.id, 'MAXIMUM! SIX RUNS!');
          } else {
             newMatch.lastBallCommentary = `${runs} run(s) taken securely.`;
          }
        }

        // Update Overs
        let currentBalls = Math.round((battingTeam.overs % 1) * 10);
        currentBalls++;
        if (currentBalls === 6) {
          battingTeam.overs = Math.floor(battingTeam.overs) + 1;
        } else {
          battingTeam.overs = Math.floor(battingTeam.overs) + (currentBalls / 10);
        }

        // Recent balls (keep last 6)
        newMatch.recentBalls.push(ballResult);
        if (newMatch.recentBalls.length > 6) newMatch.recentBalls.shift();

        // Update Active Batsman (Simple mock logic: just update the first one found)
        if (!isWicket) {
             const striker = battingTeam.players[0]; // Simplified
             striker.runs += runs;
             striker.balls += 1;
             if (runs === 4) striker.fours++;
             if (runs === 6) striker.sixes++;
        }

        return newMatch;
      });

      // Notify listeners
      listeners.forEach(l => l(activeMatches));
    }, 3000); // Update every 3 seconds
  }
};

function notifyEvent(type: 'SIX' | 'FOUR' | 'WICKET', matchId: string, text: string) {
  eventListeners.forEach(l => l({ type, matchId, text }));
}

// Start simulation immediately for demo
CricketService.startSimulation();