
import { User, GameLobby } from '../types';
import { INITIAL_BALANCE } from '../constants';

const DB_KEY = 'telecasino_users';
const LOBBY_KEY = 'telecasino_lobbies';

export const db = {
  getUser: (id: string): User => {
    const users = JSON.parse(localStorage.getItem(DB_KEY) || '{}');
    if (!users[id]) {
      const newUser: User = {
        id,
        username: `Игрок_${id.slice(0, 4)}`,
        balance: INITIAL_BALANCE,
        referrals: 0,
        referred_by: null,
      };
      users[id] = newUser;
      localStorage.setItem(DB_KEY, JSON.stringify(users));
    }
    return users[id];
  },

  updateUser: (user: User) => {
    const users = JSON.parse(localStorage.getItem(DB_KEY) || '{}');
    users[user.id] = user;
    localStorage.setItem(DB_KEY, JSON.stringify(users));
  },

  getTopPlayers: (): User[] => {
    const users = JSON.parse(localStorage.getItem(DB_KEY) || '{}');
    return Object.values(users)
      .sort((a: any, b: any) => b.balance - a.balance)
      .slice(0, 10) as User[];
  },

  getLobbies: (): GameLobby[] => {
    return JSON.parse(localStorage.getItem(LOBBY_KEY) || '[]');
  },

  createLobby: (lobby: GameLobby) => {
    const lobbies = db.getLobbies();
    lobbies.push(lobby);
    localStorage.setItem(LOBBY_KEY, JSON.stringify(lobbies));
  },

  removeLobby: (id: string) => {
    const lobbies = db.getLobbies().filter(l => l.id !== id);
    localStorage.setItem(LOBBY_KEY, JSON.stringify(lobbies));
  }
};
