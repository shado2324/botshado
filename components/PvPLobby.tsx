
import React, { useState, useEffect } from 'react';
import { User, GameLobby } from '../types';
import { db } from '../services/db';
import { ICONS } from '../constants';

interface PvPLobbyProps {
  user: User;
  onUpdateUser: () => void;
  onBack: () => void;
}

const PvPLobby: React.FC<PvPLobbyProps> = ({ user, onUpdateUser, onBack }) => {
  const [lobbies, setLobbies] = useState<GameLobby[]>([]);
  const [selectedLobby, setSelectedLobby] = useState<GameLobby | null>(null);
  const [playingRoulette, setPlayingRoulette] = useState(false);
  const [rouletteStep, setRouletteStep] = useState(0);
  const [rouletteLog, setRouletteLog] = useState<string[]>([]);

  useEffect(() => {
    setLobbies(db.getLobbies());
    const interval = setInterval(() => setLobbies(db.getLobbies()), 3000);
    return () => clearInterval(interval);
  }, []);

  const createGame = (type: GameLobby['type']) => {
    const bet = 1000;
    if (user.balance < bet) return;

    const newLobby: GameLobby = {
      id: Math.random().toString(36).substring(7),
      type,
      creatorId: user.id,
      creatorName: user.username,
      bet,
      players: [user.id],
      status: 'waiting'
    };
    
    user.balance -= bet;
    db.updateUser(user);
    db.createLobby(newLobby);
    setLobbies(db.getLobbies());
    onUpdateUser();
  };

  const joinGame = (lobby: GameLobby) => {
    if (lobby.creatorId === user.id) return;
    if (user.balance < lobby.bet) return;

    user.balance -= lobby.bet;
    db.updateUser(user);
    onUpdateUser();

    if (lobby.type === 'Roulette') {
      startRoulette(lobby);
    } else {
      // Simulate other games logic here...
      const win = Math.random() > 0.5;
      if (win) {
        user.balance += lobby.bet * 1.9;
        alert(`Победа в ${lobby.type}! Вы выиграли ${lobby.bet * 1.9}`);
      } else {
        alert(`Поражение в ${lobby.type}.`);
      }
      db.removeLobby(lobby.id);
      db.updateUser(user);
      onUpdateUser();
    }
  };

  const startRoulette = (lobby: GameLobby) => {
    setSelectedLobby(lobby);
    setPlayingRoulette(true);
    setRouletteStep(0);
    setRouletteLog([`Игра началась! Вы против ${lobby.creatorName}`, 'Ставка в банке: ' + (lobby.bet * 2)]);
    
    let bulletPos = Math.floor(Math.random() * 6);
    let currentStep = 0;
    
    const interval = setInterval(() => {
      const shooter = currentStep % 2 === 0 ? user.username : lobby.creatorName;
      setRouletteLog(prev => [...prev, `🤠 ${shooter} нажимает на курок...`]);
      
      setTimeout(() => {
        if (currentStep === bulletPos) {
          setRouletteLog(prev => [...prev, `💥 БА-БАХ! ${shooter} выбывает из игры.`]);
          clearInterval(interval);
          
          if (currentStep % 2 !== 0) { // User won (Bot died)
            const win = lobby.bet * 2;
            user.balance += win;
            db.updateUser(user);
            setRouletteLog(prev => [...prev, `🏆 ПОЗДРАВЛЯЕМ! Вы выжили и забираете ${win}`]);
          } else {
            setRouletteLog(prev => [...prev, `💀 Вы погибли. Банк уходит оппоненту.`]);
          }
          
          db.removeLobby(lobby.id);
          onUpdateUser();
        } else {
          setRouletteLog(prev => [...prev, `💨 Щелчок... пустая камера.`]);
          currentStep++;
          setRouletteStep(currentStep);
        }
      }, 1000);

      if (currentStep > 6) clearInterval(interval);
    }, 2500);
  };

  if (playingRoulette) {
    return (
      <div className="flex flex-col gap-4 animate-fadeIn">
        <div className="p-8 glass rounded-3xl text-center bg-slate-950 border-red-500/30">
          <div className="text-6xl mb-4">🔫</div>
          <h2 className="text-2xl font-black text-red-500 mb-2">Русская рулетка</h2>
          <div className="flex justify-center gap-1 mb-6">
            {[0,1,2,3,4,5].map(i => (
              <div key={i} className={`w-4 h-4 rounded-full border border-white/20 ${i < rouletteStep ? 'bg-slate-700' : 'bg-red-500 animate-pulse'}`}></div>
            ))}
          </div>
          <div className="text-left space-y-2 max-h-48 overflow-y-auto bg-black/40 p-4 rounded-xl text-sm font-mono text-slate-300">
            {rouletteLog.map((log, i) => <div key={i} className="animate-slideIn">{log}</div>)}
          </div>
        </div>
        <button 
          onClick={() => setPlayingRoulette(false)}
          className="w-full py-4 glass rounded-xl font-bold hover:bg-slate-700/50"
        >
          {ICONS.BACK} Выйти в лобби
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center text-slate-400 hover:text-white">
          {ICONS.BACK} Назад
        </button>
        <span className="text-xs font-bold text-slate-500 uppercase">Онлайн: {Math.floor(Math.random()*50)+10}</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button onClick={() => createGame('Durak')} className="p-3 glass rounded-xl text-center hover:border-cyan-400/50 transition-colors">
          <div className="text-2xl mb-1">🃏</div>
          <div className="text-[10px] font-bold">ДУРАК</div>
        </button>
        <button onClick={() => createGame('Blackjack')} className="p-3 glass rounded-xl text-center hover:border-cyan-400/50 transition-colors">
          <div className="text-2xl mb-1">♠️</div>
          <div className="text-[10px] font-bold">21 ОЧКО</div>
        </button>
        <button onClick={() => createGame('Roulette')} className="p-3 glass rounded-xl text-center hover:border-cyan-400/50 transition-colors">
          <div className="text-2xl mb-1">🔫</div>
          <div className="text-[10px] font-bold">РУЛЕТКА</div>
        </button>
      </div>

      <div className="space-y-3">
        <h3 className="font-bold text-slate-400 text-sm uppercase px-1">Открытые лобби</h3>
        {lobbies.length === 0 ? (
          <div className="p-8 text-center glass rounded-2xl text-slate-500 text-sm italic">
            Нет активных игр. Создайте свою!
          </div>
        ) : (
          lobbies.map(lobby => (
            <div key={lobby.id} className="p-4 glass rounded-2xl flex items-center justify-between animate-slideUp">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center text-xl">
                  {lobby.type === 'Durak' ? '🃏' : lobby.type === 'Blackjack' ? '♠️' : '🔫'}
                </div>
                <div>
                  <div className="text-sm font-bold">{lobby.creatorName}</div>
                  <div className="text-xs text-cyan-400">{lobby.bet} {ICONS.COIN}</div>
                </div>
              </div>
              <button 
                onClick={() => joinGame(lobby)}
                disabled={lobby.creatorId === user.id}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-xs font-bold disabled:opacity-30 transition-all"
              >
                {lobby.creatorId === user.id ? 'ВАША ИГРА' : 'ИГРАТЬ'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PvPLobby;
