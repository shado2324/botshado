
import React from 'react';
import { View } from '../types';
import { ICONS } from '../constants';

interface SoloGamesProps {
  onBack: () => void;
  onNavigate: (view: View) => void;
}

const SoloGames: React.FC<SoloGamesProps> = ({ onBack, onNavigate }) => {
  return (
    <div className="animate-fadeIn">
      <button onClick={onBack} className="flex items-center text-slate-400 hover:text-white mb-6">
        {ICONS.BACK} Назад
      </button>

      <h2 className="text-2xl font-bold mb-6">🕹 Одиночные игры</h2>

      <div className="grid grid-cols-1 gap-4">
        <button 
          onClick={() => onNavigate(View.GAME_CRASH)}
          className="p-6 glass hover:bg-slate-700/50 rounded-2xl flex items-center gap-6 group transition-all text-left relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
            <i className="fas fa-rocket text-6xl"></i>
          </div>
          <div className="w-16 h-16 bg-red-500/20 text-red-400 rounded-xl flex items-center justify-center text-3xl">
            🚀
          </div>
          <div>
            <h3 className="text-xl font-bold">Краш (Crash)</h3>
            <p className="text-sm text-slate-400">Успей забрать ставку, пока график не рухнул!</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate(View.GAME_DICE)}
          className="p-6 glass hover:bg-slate-700/50 rounded-2xl flex items-center gap-6 group transition-all text-left relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
            <i className="fas fa-dice text-6xl"></i>
          </div>
          <div className="w-16 h-16 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center text-3xl">
            🎲
          </div>
          <div>
            <h3 className="text-xl font-bold">Кости (Dice)</h3>
            <p className="text-sm text-slate-400">Брось кубик и одолей дилера в честном бою.</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default SoloGames;
