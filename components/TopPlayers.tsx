
import React from 'react';
import { db } from '../services/db';
import { ICONS } from '../constants';

interface TopPlayersProps {
  onBack: () => void;
}

const TopPlayers: React.FC<TopPlayersProps> = ({ onBack }) => {
  const top = db.getTopPlayers();

  return (
    <div className="animate-fadeIn">
      <button onClick={onBack} className="flex items-center text-slate-400 hover:text-white mb-6">
        {ICONS.BACK} Назад
      </button>

      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-500/20 text-yellow-500 rounded-full text-4xl mb-4 border-2 border-yellow-500/30">
          🏆
        </div>
        <h2 className="text-2xl font-black">Зал Славы</h2>
        <p className="text-slate-500 text-sm">Самые богатые игроки казино</p>
      </div>

      <div className="space-y-2">
        {top.map((player, index) => (
          <div key={player.id} className={`p-4 rounded-2xl flex items-center justify-between ${index === 0 ? 'bg-yellow-500/10 border border-yellow-500/30' : 'glass'}`}>
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${index === 0 ? 'bg-yellow-500 text-slate-950' : index === 1 ? 'bg-slate-300 text-slate-950' : index === 2 ? 'bg-amber-600 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                {index + 1}
              </div>
              <div className="font-bold text-sm">{player.username}</div>
            </div>
            <div className="text-cyan-400 font-bold flex items-center gap-1">
              {player.balance.toLocaleString()} {ICONS.COIN}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPlayers;
