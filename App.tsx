import React, { useState } from 'react';
import { Auth } from './views/Auth';
import { Dashboard } from './views/Dashboard';
import { User, ViewState } from './types';
import { GoogleGenAI } from "@google/genai";

// Ensure API key is available for debugging/setup context in development (optional check)
if (!process.env.API_KEY) {
  console.warn("API_KEY is not defined in process.env. The AI features will fail gracefully.");
}

function App() {
  const [view, setView] = useState<ViewState>('login');
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('login');
  };

  return (
    <>
      {view === 'dashboard' && user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <Auth 
          mode={view === 'register' ? 'register' : 'login'} 
          onLogin={handleLogin}
          onSwitchMode={(mode) => setView(mode)}
        />
      )}
    </>
  );
}

export default App;