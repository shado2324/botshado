
import React, { useState } from 'react';
import { User } from '../types';
import { ICONS } from '../constants';

interface ReferralSystemProps {
  user: User;
  onBack: () => void;
}

const ReferralSystem: React.FC<ReferralSystemProps> = ({ user, onBack }) => {
  const [copied, setCopied] = useState(false);
  const refLink = `https://t.me/TeleCasinoBot?start=${user.id}`;

  const copyLink = () => {
    navigator.clipboard.writeText(refLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-fadeIn">
      <button onClick={onBack} className="flex items-center text-slate-400 hover:text-white mb-6">
        {ICONS.BACK} Назад
      </button>

      <div className="p-8 glass rounded-3xl text-center mb-6">
        <div className="text-5xl mb-4">🎁</div>
        <h2 className="text-2xl font-bold mb-2">Приглашай друзей</h2>
        <p className="text-slate-400 text-sm mb-6">Получай <span className="text-yellow-400 font-bold">1,000 монет</span> за каждого активного игрока!</p>
        
        <div className="grid grid-cols-2 gap-4 border-y border-white/5 py-6">
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Твои друзья</p>
            <p className="text-2xl font-bold">{user.referrals}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold mb-1">Заработано</p>
            <p className="text-2xl font-bold text-yellow-400">{(user.referrals * 1000).toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="p-6 glass rounded-2xl">
        <label className="text-xs font-bold text-slate-500 block mb-2 uppercase">Твоя реферальная ссылка</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            readOnly 
            value={refLink}
            className="flex-1 bg-slate-800 border border-white/10 rounded-lg p-3 text-xs text-cyan-400 focus:outline-none"
          />
          <button 
            onClick={copyLink}
            className={`px-4 rounded-lg font-bold transition-all ${copied ? 'bg-green-600' : 'bg-cyan-600 hover:bg-cyan-500'}`}
          >
            {copied ? '✅' : '🔗'}
          </button>
        </div>
        <p className="text-[10px] text-slate-500 mt-3 italic text-center">
          * Бонус начисляется после того, как приглашенный пользователь сделает первую ставку.
        </p>
      </div>
    </div>
  );
};

export default ReferralSystem;
