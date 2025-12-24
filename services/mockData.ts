import { Match, MatchStatus, Team, Player } from '../types';

const createPlayer = (name: string, role: Player['role']): Player => ({
  id: Math.random().toString(36).substr(2, 9),
  name,
  role,
  runs: 0,
  balls: 0,
  fours: 0,
  sixes: 0,
  wickets: 0,
  oversBowled: 0,
  runsConceded: 0,
});

export const INITIAL_TEAMS: Team[] = [
  {
    id: 'ind',
    name: 'India',
    shortName: 'IND',
    logo: 'https://picsum.photos/id/10/200/200',
    score: 182,
    wickets: 3,
    overs: 18.2,
    players: [
      createPlayer('R. Sharma', 'Batsman'),
      createPlayer('V. Kohli', 'Batsman'),
      createPlayer('S. Yadav', 'Batsman'),
      createPlayer('H. Pandya', 'All-Rounder'),
      createPlayer('J. Bumrah', 'Bowler'),
    ],
  },
  {
    id: 'aus',
    name: 'Australia',
    shortName: 'AUS',
    logo: 'https://picsum.photos/id/20/200/200',
    score: 0,
    wickets: 0,
    overs: 0,
    players: [
      createPlayer('D. Warner', 'Batsman'),
      createPlayer('T. Head', 'Batsman'),
      createPlayer('S. Smith', 'Batsman'),
      createPlayer('G. Maxwell', 'All-Rounder'),
      createPlayer('P. Cummins', 'Bowler'),
    ],
  },
];

export const MOCK_MATCHES: Match[] = [
  {
    id: 'm1',
    teamA: { ...INITIAL_TEAMS[0], players: [...INITIAL_TEAMS[0].players] },
    teamB: { ...INITIAL_TEAMS[1], players: [...INITIAL_TEAMS[1].players] },
    battingTeamId: 'ind',
    bowlingTeamId: 'aus',
    status: MatchStatus.LIVE,
    venue: 'Wankhede Stadium, Mumbai',
    startTime: new Date().toISOString(),
    lastBallCommentary: 'Starts the over with a quick single.',
    recentBalls: [],
  },
  {
    id: 'm2',
    teamA: { ...INITIAL_TEAMS[1], id: 'eng', name: 'England', shortName: 'ENG' },
    teamB: { ...INITIAL_TEAMS[0], id: 'sa', name: 'South Africa', shortName: 'RSA' },
    battingTeamId: 'eng',
    bowlingTeamId: 'sa',
    status: MatchStatus.UPCOMING,
    venue: 'Lord\'s, London',
    startTime: new Date(Date.now() + 86400000).toISOString(),
    lastBallCommentary: '',
    recentBalls: [],
  }
];