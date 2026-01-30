
import React, { useState } from 'react';
import { User } from '../types';
import { db } from '../services/db';
import { ICONS } from '../constants';

interface GameDiceProps {
  user: User;
  onUpdateUser: () => void;
  onBack: () => void;
}

const GameDice: React.FC<GameDiceProps> = ({ user, onUpdateUser, onBack }) => {
  const [bet, setBet] = useState(500);
  const [rolling, setRolling] = useState(false);
  const [results, setResults] = useState<{player: number, bot: number} | null>(null);
  const [message, setMessage] = useState('');

  const rollDice = () => {
    if (bet <= 0 || bet > user.balance) return;
    
    setRolling(true);
    setResults(null);
    setMessage('');

    // Deduct bet
    user.balance -= bet;
    db.updateUser(user);
    onUpdateUser();

    setTimeout(() => {
      const playerRoll = Math.floor(Math.random() * 6) + 1;
      const botRoll = Math.floor(Math.random() * 6) + 1;
      
      setResults({ player: playerRoll, bot: botRoll });
      setRolling(false);

      if (playerRoll > botRoll) {
        const win = bet * 2;
        user.balance += win;
        db.updateUser(user);
        onUpdateUser();
        setMessage(`🏆 Победа! Вы выиграли ${win}`);
      } else if (playerRoll < botRoll) {
        setMessage(`💀 Поражение! Бот оказался сильнее.`);
      } else {
        user.balance += bet; // Draw returns bet
        db.updateUser(user);
        onUpdateUser();
        setMessage(`🤝 Ничья! Ставка возвращена.`);
      }
    }, 1500);
  };

  const diceFaces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      <button onClick={onBack} disabled={rolling} className="flex items-center text-slate-400 hover:text-white disabled:opacity-50">
        {ICONS.BACK} Назад
      </button>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 glass rounded-3xl text-center">
          <p className="text-xs uppercase font-bold text-slate-500 mb-4 tracking-tighter">Ваш бросок</p>
          <div className={`text-7xl mb-2 ${rolling ? 'animate-bounce' : ''}`}>
            {rolling ? '🎲' : results ? diceFaces[results.player-1] : '❓'}
          </div>
          <p className="font-bold text-xl">{results ? results.player : '-'}</p>
        </div>

        <div className="p-6 glass rounded-3xl text-center">
          <p className="text-xs uppercase font-bold text-slate-500 mb-4 tracking-tighter">Бот дилер</p>
          <div className={`text-7xl mb-2 ${rolling ? 'animate-bounce' : ''}`}>
            {rolling ? '🎲' : results ? diceFaces[results.bot-1] : '❓'}
          </div>
          <p className="font-bold text-xl">{results ? results.bot : '-'}</p>
        </div>
      </div>

      <div className="h-12 flex items-center justify-center">
        {message && <p className="text-lg font-bold animate-slideUp">{message}</p>}
      </div>

      <div className="p-6 glass rounded-2xl flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-500 ml-1">СТАВКА</label>
          <input 
            type="number" 
            value={bet}
            onChange={(e) => setBet(Math.max(0, parseInt(e.target.value) || 0))}
            disabled={rolling}
            className="bg-slate-800 border border-white/10 rounded-xl p-4 text-xl font-bold focus:outline-none focus:border-cyan-400 transition-colors disabled:opacity-50"
          />
        </div>

        <button 
          onClick={rollDice}
          disabled={rolling || bet > user.balance || bet === 0}
          className="w-full py-5 bg-purple-600 hover:bg-purple-500 rounded-xl font-black text-xl shadow-[0_0_20px_rgba(147,51,234,0.3)] disabled:opacity-50 disabled:grayscale transition-all active:scale-95"
        >
          {rolling ? 'КРУТИМ...' : 'БРОСИТЬ КОСТИ'}
        </button>
      </div>
    </div>
  );
};

export default GameDice;
