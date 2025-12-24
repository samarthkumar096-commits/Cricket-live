export enum MatchStatus {
  UPCOMING = 'UPCOMING',
  LIVE = 'LIVE',
  FINISHED = 'FINISHED'
}

export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicketkeeper';
  isStriker?: boolean;
  isNonStriker?: boolean;
  isBowling?: boolean;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  wickets: number;
  oversBowled: number;
  runsConceded: number;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  players: Player[];
  score: number;
  wickets: number;
  overs: number;
}

export interface Match {
  id: string;
  teamA: Team;
  teamB: Team;
  battingTeamId: string;
  bowlingTeamId: string;
  status: MatchStatus;
  venue: string;
  startTime: string;
  lastBallCommentary: string;
  recentBalls: string[]; // e.g., ['1', '4', 'W', '0', '6', '2']
  requiredRuns?: number;
  ballsRemaining?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  walletBalance: number;
  referralCode: string;
  referredBy?: string;
  isAdmin: boolean;
}

export interface WithdrawalRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  upiId: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  date: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'WICKET' | 'SIX' | 'RESULT' | 'INFO';
  timestamp: number;
}