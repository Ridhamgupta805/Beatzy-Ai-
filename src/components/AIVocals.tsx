import React, { useState } from 'react';
import { Mic2, Play, Activity, Sparkles, Volume2, Music4, Settings2, Timer, Waves, Square } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { aiService } from '../services/aiService';
import { useVocalEffects } from '../hooks/useVocalEffects';

export const AIVocals = () => {
  const [text, setText] = useState('');
  const [voice, setVoice] = useState<'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr'>('Kore');
  const [generating, setGenerating] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showEffects, setShowEffects] = useState(false);

  const { effects, setEffects, playVocal, stopVocal } = useVocalEffects();

  const voices = [
    { id: 'Kore', label: 'Cheerful & Bright', desc: 'Soprano' },
    { id: 'Puck', label: 'Warm & Natural', desc: 'Alto' },
    { id: 'Charon', label: 'Dark & Deep', desc: 'Bass' },
    { id: 'Fenrir', label: 'Aggressive & Raucus', desc: 'Baritone' },
    { id: 'Zephyr', label: 'Ethereal & Smooth', desc: 'Flow' },
  ];

  const handleGenerate = async () => {
    if (!text.trim() || generating) return;
    setGenerating(true);
    setResultUrl(null);

    try {
      const url = await aiService.generateVocals(text, voice);
      setResultUrl(url);
    } catch (error) {
      console.error(error);
    } finally {
      setGenerating(false);
    }
  };

  const handlePlay = async () => {
    if (!resultUrl) return;
    if (isPlaying) {
      stopVocal();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      await playVocal(resultUrl);
      setIsPlaying(false);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="hero-text text-5xl md:text-6xl mb-2">Vocal Engineering</h1>
        <p className="text-white/50 text-sm font-medium">Neural Synthesis & Post-Processing Rack v4.0</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1">
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-morphism p-8 rounded-[40px]">
            <div className="card-title">Transcription & Synthesis</div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter the lyrics you want the AI to sing or speak..."
              className="w-full bg-transparent border-none text-2xl font-light focus:ring-0 placeholder:text-white/5 h-64 resize-none leading-relaxed"
            />
            
            <div className="flex items-center justify-between border-t border-white/10 pt-8 mt-4">
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowEffects(!showEffects)}
                  className={`flex items-center gap-2 px-6 py-2 rounded-full border transition-all text-[10px] font-bold uppercase tracking-widest ${
                    showEffects ? 'bg-accent border-accent text-white' : 'bg-white/5 border-white/10 text-white/40 hover:border-accent'
                  }`}
                >
                  <Settings2 size={14} /> FX Rack
                </button>
              </div>
              
              <button 
                onClick={handleGenerate}
                disabled={generating}
                className="px-10 py-4 bg-accent text-white font-black uppercase tracking-[0.2em] text-xs rounded-full hover:shadow-[0_0_30px_rgba(255,95,0,0.5)] transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {generating ? (
                   <motion.div animate={{ scaleX: [1, 1.5, 1] }} transition={{ repeat: Infinity }} className="flex gap-1">
                      <div className="w-4 h-1 bg-white rounded-full" />
                   </motion.div>
                ) : (
                  <>
                    <Mic2 size={18} /> Synthesize
                  </>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showEffects && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="glass-morphism p-8 rounded-[40px] grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="card-title mb-0 flex items-center gap-2">
                        <Waves size={14} className="text-neon-cyan" /> Reverb
                      </span>
                      <span className="font-mono text-[10px] text-neon-cyan">{Math.round(effects.reverb * 100)}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.01" 
                      value={effects.reverb}
                      onChange={(e) => setEffects({...effects, reverb: parseFloat(e.target.value)})}
                      className="w-full accent-accent"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="card-title mb-0 flex items-center gap-2">
                        <Timer size={14} className="text-accent" /> Delay
                      </span>
                      <span className="font-mono text-[10px] text-accent">{Math.round(effects.delay * 100)}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.01" 
                      value={effects.delay}
                      onChange={(e) => setEffects({...effects, delay: parseFloat(e.target.value)})}
                      className="w-full accent-accent"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="card-title mb-0 flex items-center gap-2">
                        <Activity size={14} className="text-white" /> Pitch Correction
                      </span>
                      <span className="font-mono text-[10px] text-white">{effects.pitch > 0 ? '+' : ''}{effects.pitch} st</span>
                    </div>
                    <input 
                      type="range" min="-12" max="12" step="1" 
                      value={effects.pitch}
                      onChange={(e) => setEffects({...effects, pitch: parseInt(e.target.value)})}
                      className="w-full accent-accent"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {resultUrl && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-morphism p-8 rounded-[40px] flex items-center gap-8"
            >
              <button 
                onClick={handlePlay}
                className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                {isPlaying ? <Square size={24} fill="black" /> : <Play size={24} fill="black" className="ml-1" />}
              </button>
              <div className="flex-1">
                <div className="card-title mb-2">Master Output</div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={isPlaying ? { x: ['0%', '100%'] } : { x: '0%' }}
                    transition={isPlaying ? { duration: 30, ease: 'linear' } : {}}
                    className="h-full bg-accent w-full" 
                  />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="space-y-4">
          <div className="card-title">Timbre Modules</div>
          <div className="space-y-3">
            {voices.map((v) => (
              <button
                key={v.id}
                onClick={() => setVoice(v.id as any)}
                className={`w-full text-left p-5 rounded-[25px] border transition-all ${
                  voice === v.id 
                    ? 'bg-accent border-accent text-white shadow-[0_0_20px_rgba(255,95,0,0.2)]' 
                    : 'bg-white/5 border-white/5 text-white/40 hover:border-white/20'
                }`}
              >
                <p className="text-xs font-black uppercase tracking-widest">{v.id}</p>
                <p className="text-[10px] font-bold opacity-60 mt-1">{v.label}</p>
              </button>
            ))}
          </div>
          
          <div className="mt-12 p-8 rounded-[40px] bg-white/5 border border-white/10 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Sparkles size={120} />
            </div>
            <div className="card-title">Cloning Core</div>
            <p className="text-[10px] font-bold text-white/40 leading-relaxed mb-6">
              Neural DNA extraction from source audio. Identity preservation active.
            </p>
            <button className="w-full py-3 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[9px] rounded-full hover:bg-accent transition-all">
              Initialize Uplink
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

