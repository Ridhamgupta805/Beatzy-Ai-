import React, { useState } from 'react';
import { Sliders, Zap, CheckCircle2, ShieldCheck, Headphones, Layers, Volume2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const AIMaster = () => {
  const [selectedMode, setSelectedMode] = useState('Streaming');

  const modes = [
    { id: 'Streaming', label: 'Streaming Ready', desc: 'Optimized for Spotify & Apple', icon: Headphones },
    { id: 'Club', label: 'Club Master', desc: 'Heavy bass & wide stereo', icon: Volume2 },
    { id: 'Radio', label: 'Radio Airplay', desc: 'Aggressive compression', icon: Zap },
    { id: 'Clean', label: 'Transparent', desc: 'Minimal coloration', icon: ShieldCheck },
  ];

  return (
    <div className="p-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Precision Mastering</h1>
        <p className="text-gray-400">Give your tracks the professional polish they deserve.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <div className="glass-morphism p-12 rounded-[40px] flex flex-col items-center justify-center border-neon-cyan/10 min-h-[400px]">
            <div className="w-24 h-24 bg-neon-cyan/10 rounded-full flex items-center justify-center mb-8 border border-neon-cyan/20">
              <Sliders size={40} className="text-neon-cyan" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-center">Ready to Master</h2>
            <p className="text-gray-400 text-center max-w-md mb-8">
              Upload your final mix. Our AI neural network will analyze peaks, LUFS, and spectral balance.
            </p>
            <button className="px-12 py-4 bg-white text-black font-bold rounded-2xl hover:bg-neon-cyan transition-all flex items-center gap-3">
              Upload Mix <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {modes.map((m) => {
              const Icon = m.icon;
              const isActive = selectedMode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMode(m.id)}
                  className={`p-6 rounded-3xl border text-left transition-all ${
                    isActive 
                      ? 'bg-neon-cyan/10 border-neon-cyan text-white' 
                      : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/10'
                  }`}
                >
                  <Icon size={24} className={`mb-4 ${isActive ? 'text-neon-cyan' : 'text-gray-600'}`} />
                  <p className="text-sm font-bold mb-1">{m.label}</p>
                  <p className="text-[10px] opacity-60 leading-tight">{m.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-morphism p-8 rounded-[40px] h-full space-y-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">AI Enhancement Stack</h3>
            
            <div className="space-y-6">
              {[
                { label: 'Spectral Balance', status: 'Optimal' },
                { label: 'Dynamic Range', status: 'Checking...' },
                { label: 'Stereo Imaging', status: 'Ready' },
                { label: 'Noise Reduction', status: 'Ready' },
                { label: 'Transient Shaper', status: 'Ready' },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-white/5">
                  <span className="text-xs font-medium text-gray-300">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-500">{item.status}</span>
                    <div className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-pulse shadow-[0_0_8px_rgba(0,243,255,1)]" />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-3xl bg-white/5 border border-white/5 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-neon-lime" />
                <span className="text-xs font-bold">LUFS Target: -14.0</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-neon-lime" />
                <span className="text-xs font-bold">True Peak: -1.0 dB</span>
              </div>
            </div>

            <div className="mt-auto pt-8">
              <p className="text-[10px] text-gray-500 mb-4 italic text-center">
                Mastering usually takes 30-60 seconds depending on track length.
              </p>
              <button className="w-full py-4 bg-neon-cyan text-black font-bold rounded-2xl hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all">
                Start AI Mastering
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
