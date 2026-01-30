
export interface User {
  id: string;
  username: string;
  balance: number;
  referrals: number;
  referred_by: string | null;
}

export interface GameLobby {
  id: string;
  type: 'Durak' | 'Blackjack' | 'Roulette';
  creatorId: string;
  creatorName: string;
  bet: number;
  players: string[];
  status: 'waiting' | 'playing' | 'finished';
}

export enum View {
  MAIN = 'MAIN',
  SOLO = 'SOLO',
  PVP = 'PVP',
  PROFILE = 'PROFILE',
  TOP = 'TOP',
  REFERRALS = 'REFERRALS',
  GAME_CRASH = 'GAME_CRASH',
  GAME_DICE = 'GAME_DICE',
  GAME_LOBBY = 'GAME_LOBBY'
}
