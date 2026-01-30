
import React from 'react';
import { View, User } from '../types';
import { ICONS } from '../constants';

interface MainMenuProps {
  user: User;
  onNavigate: (view: View) => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ user, onNavigate }) => {
  return (
    <div className="flex flex-col gap-4 animate-fadeIn">
      <div className="p-6 glass rounded-2xl text-center mb-4">
        <div className="w-20 h-20 bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl shadow-lg border-2 border-cyan-400">
          👤
        </div>
        <h2 className="text-xl font-bold">{user.username}</h2>
        <p className="text-slate-400 text-sm mt-1">Добро пожаловать в элитный клуб!</p>
      </div>

      <button 
        onClick={() => onNavigate(View.SOLO)}
        className="w-full p-4 glass hover:bg-slate-700/50 rounded-xl flex items-center justify-between group transition-all"
      >
        <span className="flex items-center text-lg font-semibold">{ICONS.SOLO} Одиночные игры</span>
        <i className="fas fa-chevron-right text-slate-500 group-hover:translate-x-1 transition-transform"></i>
      </button>

      <button 
        onClick={() => onNavigate(View.PVP)}
        className="w-full p-4 glass hover:bg-slate-700/50 rounded-xl flex items-center justify-between group transition-all"
      >
        <span className="flex items-center text-lg font-semibold">{ICONS.PVP} Игры с друзьями (PvP)</span>
        <i className="fas fa-chevron-right text-slate-500 group-hover:translate-x-1 transition-transform"></i>
      </button>

      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => onNavigate(View.PROFILE)}
          className="p-4 glass hover:bg-slate-700/50 rounded-xl flex flex-col items-center gap-2 transition-all"
        >
          <span className="text-2xl">{ICONS.PROFILE}</span>
          <span className="text-sm font-medium">Профиль</span>
        </button>
        <button 
          onClick={() => onNavigate(View.TOP)}
          className="p-4 glass hover:bg-slate-700/50 rounded-xl flex flex-col items-center gap-2 transition-all"
        >
          <span className="text-2xl">{ICONS.TOP}</span>
          <span className="text-sm font-medium">Топ игроков</span>
        </button>
      </div>

      <button 
        onClick={() => onNavigate(View.REFERRALS)}
        className="w-full p-4 glass hover:bg-slate-700/50 rounded-xl flex items-center justify-center gap-2 font-semibold text-cyan-400 border border-cyan-400/20"
      >
        {ICONS.GIFT} Реферальная система
      </button>
    </div>
  );
};

export default MainMenu;
