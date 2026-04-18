/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu } from 'lucide-react';
import { motion } from 'motion/react'; // Preserve motion import just in case

export default function App() {
  return (
    <div id="app-root" className="flex flex-col h-[100vh] w-full text-[#E0E0FF]">
      {/* Header */}
      <header id="app-header" className="h-[70px] border-b border-neon-cyan/30 bg-black/50 shadow-[0_4px_20px_rgba(0,0,0,0.5)] px-8 flex items-center justify-between shrink-0">
        <div className="text-2xl font-extrabold uppercase tracking-[4px] text-neon-cyan neon-text-glow font-sans">
          SynthSnake
        </div>
        <div className="flex items-center gap-4 text-xs tracking-widest text-text-dim uppercase font-mono">
          <span className="text-[12px] mr-2">STATUS</span>
          <div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_15px_#39FF14] animate-pulse" />
        </div>
      </header>

      {/* Main Grid */}
      <main id="main-layout" className="flex-1 w-full max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-5 p-5 items-stretch min-h-0">
        {/* Left Sidebar (Logs / System) */}
        <aside id="left-sidebar" className="sleek-panel p-5 flex flex-col gap-4 overflow-y-auto hidden lg:flex">
          <div className="text-[11px] uppercase tracking-[2px] text-text-dim mb-2 font-sans">System Logs</div>
          <div className="font-mono text-xs text-neon-cyan/60 flex flex-col gap-2">
            <p>{'>'} INITIALIZING BOOT SEQUENCE...</p>
            <p>{'>'} LOADING AUDIO DRIVERS [OK]</p>
            <p>{'>'} MAPPING NEURAL GRID [OK]</p>
            <p>{'>'} CONNECTING AI RADIO...</p>
            <p className="text-neon-pink mt-4">{'>'} READY FOR INPUT.</p>
          </div>

          <div className="mt-auto flex flex-col gap-3 text-text-dim text-[11px]">
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-neon-cyan" />
              <span>Root_Shell Active</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu size={14} className="text-neon-pink" />
              <span>Core_Load: 12%</span>
            </div>
          </div>
        </aside>

        {/* Game Area */}
        <section id="game-section" className="flex items-center justify-center relative overflow-hidden flex-col gap-2">
          <SnakeGame />
        </section>

        {/* Right Sidebar (Music & Stats placeholder) */}
        <aside id="right-sidebar" className="sleek-panel p-5 flex flex-col gap-4 overflow-y-auto">
          <div className="text-[11px] uppercase tracking-[2px] text-text-dim mb-2 font-sans">AI Radio Preset</div>
          <MusicPlayer />
          
          <div className="mt-8 text-[11px] uppercase tracking-[2px] text-text-dim mb-2 font-sans">Game Stats</div>
          <div className="flex flex-col gap-3 font-mono text-[13px]">
             <div className="flex justify-between">
                <span>Speed</span>
                <span className="text-neon-cyan">1.5x</span>
             </div>
             <div className="flex justify-between">
                <span>Level</span>
                <span className="text-neon-cyan">04</span>
             </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
