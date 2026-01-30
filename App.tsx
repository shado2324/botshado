
import React, { useState, useEffect, useCallback } from 'react';
import { View, User, GameLobby } from './types';
import { db } from './services/db';
import { ICONS } from './constants';
import MainMenu from './components/MainMenu';
import Profile from './components/Profile';
import SoloGames from './components/SoloGames';
import GameCrash from './components/GameCrash';
import GameDice from './components/GameDice';
import PvPLobby from './components/PvPLobby';
import TopPlayers from './components/TopPlayers';
import ReferralSystem from './components/ReferralSystem';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.MAIN);
  const [user, setUser] = useState<User | null>(null);
  const [activeLobby, setActiveLobby] = useState<GameLobby | null>(null);

  // Initialize simulated user
  useEffect(() => {
    // Generate a persistent ID for the demo session
    let userId = localStorage.getItem('session_user_id');
    if (!userId) {
      userId = Math.random().toString(36).substring(2, 9);
      localStorage.setItem('session_user_id', userId);
    }
    const userData = db.getUser(userId);
    setUser(userData);
  }, []);

  const refreshUser = useCallback(() => {
    if (user) {
      const updated = db.getUser(user.id);
      setUser(updated);
    }
  }, [user]);

  const navigateTo = (view: View) => setCurrentView(view);

  if (!user) return <div className="h-screen flex items-center justify-center">Загрузка...</div>;

  const renderView = () => {
    switch (currentView) {
      case View.MAIN:
        return <MainMenu user={user} onNavigate={navigateTo} />;
      case View.PROFILE:
        return <Profile user={user} onBack={() => navigateTo(View.MAIN)} />;
      case View.SOLO:
        return <SoloGames onBack={() => navigateTo(View.MAIN)} onNavigate={navigateTo} />;
      case View.GAME_CRASH:
        return <GameCrash user={user} onUpdateUser={refreshUser} onBack={() => navigateTo(View.SOLO)} />;
      case View.GAME_DICE:
        return <GameDice user={user} onUpdateUser={refreshUser} onBack={() => navigateTo(View.SOLO)} />;
      case View.PVP:
        return <PvPLobby user={user} onUpdateUser={refreshUser} onBack={() => navigateTo(View.MAIN)} />;
      case View.TOP:
        return <TopPlayers onBack={() => navigateTo(View.MAIN)} />;
      case View.REFERRALS:
        return <ReferralSystem user={user} onBack={() => navigateTo(View.MAIN)} />;
      default:
        return <MainMenu user={user} onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen relative bg-slate-900 shadow-2xl overflow-hidden flex flex-col">
      {/* App Header */}
      <header className="p-4 bg-slate-800 border-b border-white/10 flex justify-between items-center shrink-0">
        <h1 className="text-xl font-bold tracking-tight tg-gradient bg-clip-text text-transparent">TeleCasino</h1>
        <div className="flex items-center glass px-3 py-1 rounded-full text-sm font-medium">
          {user.balance.toLocaleString()} {ICONS.COIN}
        </div>
      </header>

      {/* View Container */}
      <main className="flex-1 overflow-y-auto relative scroll-smooth p-4">
        {renderView()}
      </main>

      {/* Footer / Context Info */}
      <footer className="p-2 text-center text-[10px] text-slate-500 bg-slate-900 border-t border-white/5 uppercase tracking-widest">
        Powered by High-End React Logic
      </footer>
    </div>
  );
};

export default App;
