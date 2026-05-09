import React, { useState } from 'react';
import { Upload, RefreshCw, Layers, Zap, Info, ChevronRight, Wand2 } from 'lucide-react';
import { motion } from 'motion/react';

export const AIRemixer = () => {
  const [file, setFile] = useState<File | null>(null);
  const [style, setStyle] = useState('EDM Festival');
  const [processing, setProcessing] = useState(false);

  const styles = [
    { id: 'EDM', label: 'EDM Festival', desc: 'Huge drops & energy' },
    { id: 'Phonk', label: 'Dark Phonk', desc: 'Aggressive cowbells' },
    { id: 'LoFi', label: 'Lo-Fi Chill', desc: 'Vintage & jazzy' },
    { id: 'Trap', label: 'Drill/Trap', desc: 'Hard hitting beats' },
  ];

  return (
    <div className="p-10 max-w-6xl">
      <div className="mb-20">
        <h1 className="hero-text mb-4">
          REMIX<br/>
          <span className="text-accent">LABORATORY</span>
        </h1>
        <p className="text-white/50 text-sm max-w-sm font-medium leading-relaxed">
          Source: Neural Style Transfer Audio Engine v3.1
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-10">
          <div 
            className="h-96 border-2 border-dashed border-white/5 rounded-[40px] flex flex-col items-center justify-center text-center p-12 hover:border-accent hover:bg-accent/5 transition-all cursor-pointer group"
          >
            <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
              <Upload size={32} className="text-white/20 group-hover:text-accent" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-2">Drop Mix Source</h3>
            <p className="text-xs text-white/30 max-w-xs uppercase tracking-widest font-bold">WAV / MP3 / AIFF (MAX 20MB)</p>
            <input type="file" className="hidden" />
          </div>

          <div className="glass-morphism p-10 rounded-[40px]">
            <div className="card-title">Neural Stem Decomposition</div>
            <div className="space-y-6">
              {['Vocals', 'Drums', 'Bass', 'Ambience'].map(stem => (
                <div key={stem} className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/50">{stem}</span>
                  <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-neon-cyan w-1/3 opacity-30" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <div className="card-title">Target Architecture</div>
            <div className="grid grid-cols-1 gap-4">
              {styles.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setStyle(s.label)}
                  className={`flex items-center justify-between p-6 rounded-[30px] border transition-all ${
                    style === s.label 
                      ? 'bg-accent border-accent text-white shadow-[0_0_20px_rgba(255,95,0,0.2)]' 
                      : 'bg-white/5 border-white/5 text-white/40 hover:border-white/20'
                  }`}
                >
                  <div className="text-left">
                    <p className="text-sm font-black uppercase tracking-widest">{s.label}</p>
                    <p className="text-[10px] uppercase font-bold opacity-60">{s.desc}</p>
                  </div>
                  <ChevronRight size={20} className={style === s.label ? 'text-white' : 'text-white/10'} />
                </button>
              ))}
            </div>
          </div>

          <div className="glass-morphism p-10 rounded-[40px] space-y-8">
            <div className="card-title">Processing Core</div>
            
            <div className="space-y-6">
              {[
                { label: 'Neural Complexity', value: 88, color: 'bg-accent' },
                { label: 'Style Preservation', value: 42, color: 'bg-neon-cyan' },
                { label: 'Temporal Variance', value: 75, color: 'bg-accent' },
              ].map(param => (
                <div key={param.label} className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/30">
                    <span>{param.label}</span>
                    <span className="text-neon-cyan font-mono">{param.value}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${param.value}%` }}
                      className={`h-full ${param.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button 
              disabled={processing}
              className="w-full mt-4 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-xs rounded-full flex items-center justify-center gap-3 hover:bg-accent hover:text-white transition-all disabled:opacity-50"
            >
              {processing ? (
                <RefreshCw size={20} className="animate-spin" />
              ) : (
                <>
                  <RefreshCw size={20} />
                  Execute Remix Sequence
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Settings2 = ({ className, size }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20 7h-9" /><path d="M14 17H5" /><circle cx="17" cy="17" r="3" /><circle cx="7" cy="7" r="3" />
  </svg>
);
