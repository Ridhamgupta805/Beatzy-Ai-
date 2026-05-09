import React, { useState, useEffect } from 'react';
import { 
  Music, 
  RefreshCw, 
  Sliders, 
  Mic2, 
  MessageSquare, 
  Library,
  Settings,
  Plus,
  Play,
  Pause,
  Download,
  Share2,
  ChevronRight,
  User,
  Zap,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, User as FirebaseUser } from 'firebase/auth';
import { ViewType, MusicTrack } from './types';

import { AIComposer } from './components/AIComposer';
import { AIRemixer } from './components/AIRemixer';
import { AIMaster } from './components/AIMaster';
import { AIVocals } from './components/AIVocals';
import { AIAssistant } from './components/AIAssistant';
import { LibraryView } from './components/LibraryView';

// Components (will be created in separate files later or imported)
const Sidebar = ({ currentView, setView }: { currentView: ViewType, setView: (v: ViewType) => void }) => {
  const menuItems = [
    { id: 'generate', icon: Music, label: 'AI Generate' },
    { id: 'remix', icon: RefreshCw, label: 'AI Remix' },
    { id: 'master', icon: Sliders, label: 'AI Master' },
    { id: 'vocals', icon: Mic2, label: 'AI Vocals' },
    { id: 'assistant', icon: MessageSquare, label: 'AI Assistant' },
    { id: 'library', icon: Library, label: 'My Library' },
  ];

  return (
    <div className="w-20 h-full bg-white/2 border-r border-white/5 flex flex-col items-center py-8 fixed left-0 top-0 z-50">
      <div className="mb-12">
        <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,95,0,0.4)]">
          <Zap className="text-white fill-white" size={24} />
        </div>
      </div>

      <nav className="flex-1 space-y-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewType)}
              title={item.label}
              className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 border ${
                isActive 
                  ? 'bg-accent border-accent text-white shadow-[0_0_20px_rgba(255,95,0,0.4)]' 
                  : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={20} />
            </button>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white transition-colors">
          <Settings size={20} />
        </button>
        <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white transition-colors">
          <User size={20} />
        </button>
      </div>
    </div>
  );
};

const TopBar = ({ user }: { user: FirebaseUser | null }) => {
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <header className="h-20 flex items-center justify-between px-10 bg-transparent sticky top-0 z-40">
      <div className="flex items-center gap-4 flex-1">
        {/* Search could go here if needed, keeping it minimal as per reference */}
      </div>
      
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="text-right">
              <p className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Producer</p>
              <p className="text-sm font-black uppercase tracking-tighter">{user.displayName}</p>
            </div>
            <img src={user.photoURL || ''} className="w-10 h-10 rounded-full border-2 border-accent transition-transform group-hover:scale-110" alt="Avatar" />
          </div>
        ) : (
          <button 
            onClick={handleLogin}
            className="px-6 py-2 bg-accent text-white text-[10px] font-black uppercase tracking-widest rounded-full hover:shadow-[0_0_15px_rgba(255,95,0,0.4)] transition-all"
          >
            Connect Account
          </button>
        )}
      </div>
    </header>
  );
};

// Placeholder Views removed

export default function App() {
  const [currentView, setView] = useState<ViewType>('generate');
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-accent selection:text-white">
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="pl-20 min-h-screen flex flex-col">
        <TopBar user={user} />
        
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              {currentView === 'generate' && <AIComposer />}
              {currentView === 'remix' && <AIRemixer />}
              {currentView === 'master' && <AIMaster />}
              {currentView === 'vocals' && <AIVocals />}
              {currentView === 'assistant' && <AIAssistant />}
              {currentView === 'library' && <LibraryView />}
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Global Player (Fixed at bottom) */}
        <footer className="h-20 bg-dark-bg/80 backdrop-blur-xl border-t border-dark-border px-8 flex items-center justify-between sticky bottom-0 z-50">
          <div className="flex items-center gap-4 w-1/4">
            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <Music className="text-gray-400" size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold">Not Playing</p>
              <p className="text-[10px] text-gray-500">Select a track</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2 flex-1 max-w-md">
            <div className="flex items-center gap-6">
              <button className="text-gray-400 hover:text-white transition-colors"><RefreshCw size={18} /></button>
              <button className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"><Play size={20} fill="black" /></button>
              <button className="text-gray-400 hover:text-white transition-colors"><ChevronRight size={18} /></button>
            </div>
            <div className="w-full flex items-center gap-3">
              <span className="text-[10px] text-gray-500 font-mono">0:00</span>
              <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-neon-cyan w-0" />
              </div>
              <span className="text-[10px] text-gray-500 font-mono">0:00</span>
            </div>
          </div>
          
          <div className="flex items-center justify-end gap-6 w-1/4">
            <Download size={18} className="text-gray-400 hover:text-white cursor-pointer" />
            <Share2 size={18} className="text-gray-400 hover:text-white cursor-pointer" />
            <div className="flex items-center gap-2">
              <Sliders size={18} className="text-gray-400" />
              <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-white w-2/3" />
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
