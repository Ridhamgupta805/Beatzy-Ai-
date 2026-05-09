import React, { useState, useRef } from 'react';
import { Zap, Sparkles, Clock, Play, Pause, Download, Save, Music, Wand2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { aiService } from '../services/aiService';
import { db, auth } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

export const AIComposer = () => {
  const [prompt, setPrompt] = useState('');
  const [bpm, setBpm] = useState(128);
  const [genre, setGenre] = useState('Techno');
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<{ url: string, lyrics: string } | null>(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim() || generating) return;
    setGenerating(true);
    setResult(null);

    try {
      const fullPrompt = `${prompt}. Genre: ${genre}, BPM: ${bpm}`;
      const data = await aiService.generateMusic(fullPrompt);
      setResult(data);
      
      // Save to Firebase Library
      if (auth.currentUser) {
        await addDoc(collection(db, 'library'), {
          userId: auth.currentUser.uid,
          prompt,
          genre,
          bpm,
          url: data.url,
          createdAt: Date.now(),
          type: 'generation'
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setGenerating(false);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div className="p-10 max-w-6xl">
      <div className="mb-20">
        <h1 className="hero-text mb-4">
          BEATZY<br/>
          <span className="text-accent">PHASE 3</span>
        </h1>
        <p className="text-white/50 text-sm max-w-sm font-medium leading-relaxed">
          Universal AI Music Orchestrator. Generate, remix, and master with neural precision.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-10">
          <div className="glass-morphism p-10 rounded-[40px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Zap size={180} className="text-accent" />
            </div>
            
            <div className="card-title">Neural Prompt Pipeline</div>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-transparent border-none text-3xl font-light focus:ring-0 placeholder:text-white/10 h-32 resize-none"
              placeholder='"Cinematic cyberpunk pulse with aggressive modular bass..."'
            />
            
            <div className="flex flex-wrap gap-2 mt-6">
              {['Cinematic', 'Aggressive', 'Modular', 'Neon', 'Techno'].map(tag => (
                <button 
                  key={tag} 
                  onClick={() => setPrompt(prev => prev ? `${prev}, ${tag}` : tag)}
                  className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/40 hover:border-accent hover:text-white transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
            
            <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-8">
              <div className="flex gap-12">
                <div>
                  <div className="card-title">GENRE</div>
                  <select 
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="bg-transparent text-sm font-black uppercase tracking-widest focus:outline-none appearance-none cursor-pointer"
                  >
                    {['Trap', 'Techno', 'Lo-Fi', 'Phonk', 'Drill', 'Pop', 'EDM'].map(g => (
                      <option key={g} value={g} className="bg-dark-bg">{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <div className="card-title">TEMPO</div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="number" 
                      value={bpm} 
                      onChange={(e) => setBpm(parseInt(e.target.value))}
                      className="bg-transparent text-sm font-black uppercase w-12 focus:outline-none text-neon-cyan" 
                    />
                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">BPM</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleGenerate}
                disabled={generating}
                className="px-10 py-5 bg-accent text-white font-black uppercase tracking-[0.2em] text-xs rounded-full hover:shadow-[0_0_30px_rgba(255,95,0,0.5)] transition-all flex items-center gap-3 disabled:opacity-50"
              >
                {generating ? "PROCESSING..." : "GENERATE MASTER"}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-morphism p-8 rounded-3xl border-neon-cyan/20"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-4">
                    <button 
                      onClick={togglePlay}
                      className="w-16 h-16 bg-neon-cyan text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      {playing ? <Pause size={32} fill="black" /> : <Play size={32} fill="black" className="ml-1" />}
                    </button>
                    <div>
                      <h4 className="text-xl font-bold">New Composition</h4>
                      <p className="text-sm text-gray-400 capitalize">{genre} • {bpm} BPM</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"><Save size={20}/></button>
                    <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"><Download size={20}/></button>
                  </div>
                </div>
                
                <div className="h-16 flex items-end gap-[2px] mb-6">
                  {Array.from({ length: 60 }).map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={playing ? { height: [10, Math.random() * 64, 10] } : { height: 10 }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
                      className="flex-1 bg-neon-cyan/40 rounded-full"
                    />
                  ))}
                </div>
                
                {result.lyrics && (
                  <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-2">AI Generated Lyrics</p>
                    <p className="text-sm italic text-gray-300 leading-relaxed max-h-32 overflow-y-auto pr-2">
                      {result.lyrics}
                    </p>
                  </div>
                )}
                
                <audio 
                  ref={audioRef} 
                  src={result.url} 
                  onEnded={() => setPlaying(false)}
                  className="hidden"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="space-y-6">
          <div className="glass-morphism p-6 rounded-3xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
              <Clock size={14} /> Recently Generated
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl hover:bg-white/10 cursor-pointer transition-colors group">
                  <div className="w-10 h-10 bg-dark-bg rounded-lg flex items-center justify-center border border-white/5">
                    <Music size={18} className="text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate">Midnight Drift_{i}</p>
                    <p className="text-[10px] text-gray-500">2 mins ago</p>
                  </div>
                  <Play size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-neon-cyan" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
