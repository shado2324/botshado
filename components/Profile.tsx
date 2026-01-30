
import React, { useState } from 'react';
import { User } from '../types';
import { ICONS } from '../constants';
import { db } from '../services/db';

interface ProfileProps {
  user: User;
  onBack: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onBack }) => {
  const [transferAmount, setTransferAmount] = useState('');
  const [transferId, setTransferId] = useState('');
  const [msg, setMsg] = useState('');

  const handleTransfer = () => {
    const amount = parseInt(transferAmount);
    if (isNaN(amount) || amount <= 0 || amount > user.balance) {
      setMsg('❌ Неверная сумма');
      return;
    }
    if (!transferId) {
      setMsg('❌ Укажите ID');
      return;
    }

    // Process simulated transfer
    user.balance -= amount;
    db.updateUser(user);
    setMsg('✅ Перевод успешно выполнен!');
    setTransferAmount('');
    setTransferId('');
  };

  return (
    <div className="animate-slideUp flex flex-col gap-6">
      <button onClick={onBack} className="flex items-center text-slate-400 hover:text-white mb-2">
        {ICONS.BACK} Назад
      </button>

      <div className="p-8 glass rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl -z-10"></div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-slate-700 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-inner">
            {user.username.charAt(0)}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user.username}</h2>
            <p className="text-slate-400 text-sm">ID: <span className="text-cyan-400 font-mono">{user.id}</span></p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6">
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Баланс</p>
            <p className="text-xl font-bold flex items-center">{user.balance.toLocaleString()} {ICONS.COIN}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Рефералы</p>
            <p className="text-xl font-bold">{user.referrals} 👥</p>
          </div>
        </div>
      </div>

      <div className="p-6 glass rounded-2xl">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <i className="fas fa-paper-plane text-cyan-400"></i> Перевод средств
        </h3>
        <div className="space-y-3">
          <input 
            type="number" 
            placeholder="Сумма" 
            value={transferAmount}
            onChange={(e) => setTransferAmount(e.target.value)}
            className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
          />
          <input 
            type="text" 
            placeholder="ID Получателя" 
            value={transferId}
            onChange={(e) => setTransferId(e.target.value)}
            className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
          />
          <button 
            onClick={handleTransfer}
            className="w-full bg-cyan-600 hover:bg-cyan-500 py-3 rounded-lg font-bold transition-all shadow-lg active:scale-95"
          >
            Отправить
          </button>
          {msg && <p className="text-center text-sm mt-2 font-medium animate-pulse">{msg}</p>}
        </div>
      </div>
    </div>
  );
};

export default Profile;
