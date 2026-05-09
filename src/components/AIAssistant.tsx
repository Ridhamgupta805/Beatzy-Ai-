import React, { useState } from 'react';
import { Send, Music, Sparkles, Wand2, Instagram, Hash } from 'lucide-react';
import { motion } from 'motion/react';
import { AssistantMessage } from '../types';
import { aiService } from '../services/aiService';

export const AIAssistant = () => {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    { id: '1', role: 'assistant', content: "Welcome to Beatzy Studio! 🚀 I'm your AI production partner. Need lyrics for a drill beat or a viral TikTok caption?", timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: AssistantMessage = { id: Date.now().toString(), role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await aiService.chat(input, []);
      const assistantMsg: AssistantMessage = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: response || "I'm having trouble processing that right now. Let's try again! 🎵", 
        timestamp: Date.now() 
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Beatzy AI Assistant</h1>
        <p className="text-gray-400">Your co-pilot for songwriting, marketing, and career growth.</p>
      </div>

      <div className="flex-1 glass-morphism rounded-3xl mb-6 flex flex-col relative overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((msg) => (
            <motion.div
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-neon-cyan text-black font-medium' 
                  : 'bg-white/5 border border-white/10 text-gray-200'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex gap-2">
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-2 h-2 bg-neon-cyan rounded-full" />
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-2 h-2 bg-neon-cyan rounded-full" />
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-2 h-2 bg-neon-cyan rounded-full" />
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-white/10 flex gap-4 items-center bg-dark-bg/30">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything... 'Write a hook about neon lights'"
            className="flex-1 bg-transparent border-none text-lg focus:ring-0 placeholder:text-gray-600"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-neon-cyan transition-colors disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Music, label: 'Suggest Melody', color: 'text-neon-cyan' },
          { icon: Sparkles, label: 'Write Lyrics', color: 'text-neon-magenta' },
          { icon: Instagram, label: 'Social Captions', color: 'text-neon-lime' },
          { icon: Hash, label: 'Trend Tags', color: 'text-white' },
        ].map((tool) => (
          <button key={tool.label} className="glass-morphism py-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-white/10 transition-colors group">
            <tool.icon size={24} className={`${tool.color} group-hover:scale-110 transition-transform`} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{tool.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
