import { useState, useRef, useEffect } from 'react';
import { Track } from '../types';
import { Play, Pause, SkipForward, SkipBack, Music2, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'SYNTH_NEURON_V1',
    artist: 'AI_SYNTH_01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '06:12'
  },
  {
    id: '2',
    title: 'CYBER_DRIFT_X',
    artist: 'GEN_MUSIC_PRO',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '07:05'
  },
  {
    id: '3',
    title: 'ECHO_GLITCH_CORE',
    artist: 'VOID_ENGINE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '05:48'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex(prev => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
    setProgress(0);
  };

  const skipBack = () => {
    setCurrentTrackIndex(prev => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
    setProgress(0);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play();
    }
  }, [currentTrackIndex]);

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div id="music-player-container" className="w-full flex-1 flex flex-col gap-6 relative">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={onTimeUpdate}
        onEnded={skipForward}
      />

      <div id="track-list" className="flex flex-col gap-2">
        {DUMMY_TRACKS.map((track, idx) => (
          <div 
            key={track.id} 
            id={`track-item-${track.id}`}
            className={`p-[10px] rounded-[8px] border cursor-pointer transition-all ${currentTrackIndex === idx ? 'bg-neon-cyan/10 border-neon-cyan' : 'border-transparent hover:bg-white/5'}`}
            onClick={() => {
              setCurrentTrackIndex(idx);
              setIsPlaying(true);
            }}
          >
            <div className="text-[14px] font-semibold text-white font-sans">{track.title}</div>
            <div className="text-[12px] text-text-dim font-sans">{track.artist} &bull; {track.duration}</div>
          </div>
        ))}
      </div>

      {/* Visualizer */}
      <div className="flex-1 min-h-[60px] flex items-end justify-center gap-1">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-gradient-to-t from-neon-cyan to-transparent rounded-t-[2px]"
            animate={isPlaying ? {
              height: [`${30 + Math.random() * 20}%`, `${60 + Math.random() * 40}%`, `${30 + Math.random() * 20}%`],
            } : { height: '10%' }}
            transition={{
              duration: 0.5 + Math.random() * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-2 mt-auto">
        <div className="w-full text-center">
            <h3 className="text-[14px] font-semibold text-white font-sans">
              {currentTrack.title}
            </h3>
          <span className="text-[12px] text-text-dim font-sans">{currentTrack.artist}</span>
        </div>

        <div id="playback-progress-bar" className="w-full h-1 bg-[#333] rounded-[2px] relative overflow-hidden mt-2">
          <motion.div 
            className="absolute left-0 top-0 h-full bg-neon-cyan shadow-[0_0_10px_var(--color-neon-cyan)] rounded-[2px]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between w-full max-w-[200px] mt-4">
          <button id="skip-back-btn" onClick={skipBack} className="p-2 text-text-main hover:text-neon-cyan transition-colors">
            <SkipBack fill="currentColor" size={20} />
          </button>
          <button 
            id="play-pause-btn"
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-neon-cyan flex items-center justify-center text-black shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} className="ml-1" />}
          </button>
          <button id="skip-forward-btn" onClick={skipForward} className="p-2 text-text-main hover:text-neon-cyan transition-colors">
            <SkipForward fill="currentColor" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
