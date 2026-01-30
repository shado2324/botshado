
import React, { useState, useEffect, useRef } from 'react';
import { User } from '../types';
import { db } from '../services/db';
import { ICONS } from '../constants';

interface GameCrashProps {
  user: User;
  onUpdateUser: () => void;
  onBack: () => void;
}

const GameCrash: React.FC<GameCrashProps> = ({ user, onUpdateUser, onBack }) => {
  const [bet, setBet] = useState(100);
  const [multiplier, setMultiplier] = useState(1.0);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'crashed' | 'cashed_out'>('idle');
  const [resultMsg, setResultMsg] = useState('');
  const [history, setHistory] = useState<number[]>([]);

  const timerRef = useRef<number | null>(null);
  const multiplierRef = useRef(1.0);

  const startGame = () => {
    if (bet <= 0 || bet > user.balance) return;
    
    // Deduct bet
    user.balance -= bet;
    db.updateUser(user);
    onUpdateUser();

    setGameState('playing');
    setMultiplier(1.0);
    multiplierRef.current = 1.0;
    setResultMsg('');

    // Determine crash point (exponentially distributed)
    const crashAt = 1.0 + (Math.random() < 0.1 ? Math.random() * 0.5 : Math.random() * 5.0);

    const tick = () => {
      multiplierRef.current += 0.05 * (multiplierRef.current * 0.3 + 0.1);
      setMultiplier(multiplierRef.current);

      if (multiplierRef.current >= crashAt) {
        endGame('crashed');
      } else {
        timerRef.current = window.setTimeout(tick, 100);
      }
    };

    timerRef.current = window.setTimeout(tick, 100);
  };

  const cashOut = () => {
    if (gameState !== 'playing') return;
    const finalMult = multiplierRef.current;
    const winAmount = Math.floor(bet * finalMult);
    
    if (timerRef.current) clearTimeout(timerRef.current);
    
    user.balance += winAmount;
    db.updateUser(user);
    onUpdateUser();
    
    setGameState('cashed_out');
    setResultMsg(`🎉 Выигрыш: ${winAmount} (${finalMult.toFixed(2)}x)`);
    addToHistory(finalMult);
  };

  const endGame = (reason: 'crashed') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setGameState('crashed');
    setResultMsg(`💥 БУМ! Крах на ${multiplierRef.current.toFixed(2)}x`);
    addToHistory(multiplierRef.current);
  };

  const addToHistory = (val: number) => {
    setHistory(prev => [val, ...prev].slice(0, 5));
  };

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <button onClick={onBack} disabled={gameState === 'playing'} className="flex items-center text-slate-400 hover:text-white disabled:opacity-50">
        {ICONS.BACK} Назад
      </button>

      <div className="p-8 glass rounded-3xl text-center relative overflow-hidden bg-slate-950">
        <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/20">
          <div 
            className="h-full bg-cyan-500 transition-all duration-100" 
            style={{ width: `${Math.min((multiplier - 1) * 20, 100)}%` }}
          ></div>
        </div>
        
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Множитель</h3>
        <div className={`text-6xl font-black transition-all ${gameState === 'crashed' ? 'text-red-500' : gameState === 'cashed_out' ? 'text-green-500' : 'text-cyan-400'}`}>
          {multiplier.toFixed(2)}x
        </div>
        
        <div className="mt-8 text-lg font-bold min-h-[1.75rem]">
          {resultMsg}
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto py-2">
        {history.map((h, i) => (
          <span key={i} className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${h > 2 ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
            {h.toFixed(2)}x
          </span>
        ))}
      </div>

      <div className="p-6 glass rounded-2xl flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <input 
            type="number" 
            value={bet}
            onChange={(e) => setBet(Math.max(0, parseInt(e.target.value) || 0))}
            disabled={gameState === 'playing'}
            className="flex-1 bg-slate-800 border border-white/10 rounded-xl p-4 text-xl font-bold focus:outline-none focus:border-cyan-400 transition-colors disabled:opacity-50"
          />
          <div className="grid grid-cols-2 gap-1">
            <button onClick={() => setBet(Math.floor(bet/2))} className="bg-slate-700 px-3 py-1 rounded-md text-xs font-bold">1/2</button>
            <button onClick={() => setBet(bet*2)} className="bg-slate-700 px-3 py-1 rounded-md text-xs font-bold">x2</button>
          </div>
        </div>

        {gameState === 'playing' ? (
          <button 
            onClick={cashOut}
            className="w-full py-5 bg-yellow-500 hover:bg-yellow-400 text-slate-900 rounded-xl font-black text-xl shadow-[0_0_20px_rgba(234,179,8,0.3)] active:scale-95 transition-all"
          >
            ЗАБРАТЬ ({(bet * multiplier).toFixed(0)})
          </button>
        ) : (
          <button 
            onClick={startGame}
            disabled={bet > user.balance || bet === 0}
            className="w-full py-5 bg-cyan-600 hover:bg-cyan-500 rounded-xl font-black text-xl shadow-[0_0_20px_rgba(8,145,178,0.3)] disabled:opacity-50 disabled:grayscale transition-all active:scale-95"
          >
            СТАВКА
          </button>
        )}
      </div>

      <div className="text-center text-xs text-slate-500 p-2">
        Честная игра: множитель генерируется на стороне сервера (симуляция)
      </div>
    </div>
  );
};

export default GameCrash;
