import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';

export interface VocalEffectsState {
  reverb: number; // 0 to 1
  delay: number; // 0 to 1
  pitch: number; // -12 to 12
  volume: number; // -60 to 0
}

export const useVocalEffects = () => {
  const [effects, setEffects] = useState<VocalEffectsState>({
    reverb: 0.3,
    delay: 0,
    pitch: 0,
    volume: 0,
  });

  const playerRef = useRef<Tone.Player | null>(null);
  const reverbRef = useRef<Tone.Reverb | null>(null);
  const delayRef = useRef<Tone.FeedbackDelay | null>(null);
  const pitchShiftRef = useRef<Tone.PitchShift | null>(null);
  const volumeRef = useRef<Tone.Volume | null>(null);

  useEffect(() => {
    // Initialize effects
    reverbRef.current = new Tone.Reverb({
      decay: 2.5,
      wet: effects.reverb
    }).toDestination();

    delayRef.current = new Tone.FeedbackDelay({
      delayTime: '8n',
      feedback: 0.3,
      wet: effects.delay
    }).connect(reverbRef.current);

    pitchShiftRef.current = new Tone.PitchShift({
      pitch: effects.pitch
    }).connect(delayRef.current);

    volumeRef.current = new Tone.Volume(effects.volume).connect(pitchShiftRef.current);

    return () => {
      reverbRef.current?.dispose();
      delayRef.current?.dispose();
      pitchShiftRef.current?.dispose();
      volumeRef.current?.dispose();
      playerRef.current?.dispose();
    };
  }, []);

  // Update effects when state changes
  useEffect(() => {
    if (reverbRef.current) reverbRef.current.wet.value = effects.reverb;
    if (delayRef.current) delayRef.current.wet.value = effects.delay;
    if (pitchShiftRef.current) pitchShiftRef.current.pitch = effects.pitch;
    if (volumeRef.current) volumeRef.current.volume.value = effects.volume;
  }, [effects]);

  const playVocal = async (url: string) => {
    await Tone.start();
    
    if (playerRef.current) {
      playerRef.current.stop();
      playerRef.current.dispose();
    }

    playerRef.current = new Tone.Player(url).connect(volumeRef.current!);
    await Tone.loaded();
    playerRef.current.start();
  };

  const stopVocal = () => {
    playerRef.current?.stop();
  };

  return {
    effects,
    setEffects,
    playVocal,
    stopVocal,
  };
};
