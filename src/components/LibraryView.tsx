import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { MusicTrack } from '../types';
import { Music, Play, Download, Trash2, MoreHorizontal, Clock, Hash } from 'lucide-react';
import { motion } from 'motion/react';

export const LibraryView = () => {
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, 'library'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MusicTrack));
      setTracks(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="p-8">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">My Library</h1>
          <p className="text-gray-400">All your AI-generated and processed tracks in one place.</p>
        </div>
        <div className="flex gap-4">
          <div className="glass-morphism px-6 py-3 rounded-2xl flex flex-col items-center">
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Total Tracks</span>
            <span className="text-2xl font-bold">{tracks.length}</span>
          </div>
        </div>
      </div>

      <div className="glass-morphism rounded-[40px] overflow-hidden border-white/5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-gray-500 uppercase text-[10px] font-bold tracking-widest">
              <th className="px-8 py-6">Track</th>
              <th className="px-6 py-6">Prompt / Metadata</th>
              <th className="px-6 py-6">Genre</th>
              <th className="px-6 py-6 text-center"><Clock size={14} className="mx-auto" /></th>
              <th className="px-6 py-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {tracks.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-24 text-center">
                  <div className="flex flex-col items-center gap-4 opacity-20">
                    <Music size={64} />
                    <p className="text-lg font-medium">Your library is currently empty.</p>
                  </div>
                </td>
              </tr>
            ) : (
              tracks.map((track) => (
                <tr key={track.id} className="group hover:bg-white/5 transition-colors">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-neon-cyan transition-colors">
                        <Music size={20} className="text-gray-600 group-hover:text-neon-cyan" />
                      </div>
                      <div>
                        <p className="text-sm font-bold truncate max-w-[200px]">{track.title || `Track_${track.id.slice(0, 4)}`}</p>
                        <p className="text-[10px] text-neon-cyan uppercase font-bold tracking-tighter">{track.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs text-gray-400 line-clamp-1 max-w-sm italic">"{track.prompt}"</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold py-1 px-3 bg-white/5 rounded-full border border-white/5 text-gray-300">
                      {track.genre || 'Unknown'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-[10px] text-gray-500 font-mono">
                      {new Date(track.createdAt).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 bg-white text-black rounded-lg hover:scale-110 transition-transform"><Play size={14} fill="black"/></button>
                      <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"><Download size={14}/></button>
                      <button className="p-2 bg-white/5 rounded-lg hover:bg-neon-magenta/20 hover:text-neon-magenta transition-colors"><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
