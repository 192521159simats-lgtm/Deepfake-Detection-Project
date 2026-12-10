import React, { useState, useEffect } from 'react';
import { ShieldCheck, AlertCircle, Cpu, Zap, Eye, CheckCircle2 } from 'lucide-react';

export default function ScannerGraphic() {
  const [activeMode, setActiveMode] = useState('fake'); // 'fake' or 'real'
  const [scanProgress, setScanProgress] = useState(78);

  useEffect(() => {
    const timer = setInterval(() => {
      setScanProgress((prev) => (prev >= 100 ? 15 : prev + 5));
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Outer ambient glow */}
      <div className={`absolute -inset-1 rounded-3xl blur-2xl opacity-40 transition-all duration-700 ${
        activeMode === 'fake' ? 'bg-gradient-to-r from-red-600 via-purple-600 to-pink-600' : 'bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600'
      }`} />

      {/* Main Glass HUD Container */}
      <div className="relative rounded-3xl p-6 bg-[#0a0f24]/90 border border-slate-700/60 backdrop-blur-2xl shadow-2xl overflow-hidden">
        
        {/* HUD Top Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              MobileNetV2 Neural HUD
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveMode('real')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                activeMode === 'real'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Real Target
            </button>
            <button
              onClick={() => setActiveMode('fake')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
                activeMode === 'fake'
                  ? 'bg-red-500/20 text-red-300 border border-red-500/40 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Manipulated
            </button>
          </div>
        </div>

        {/* Target Facial Visualizer */}
        <div className="relative mt-4 aspect-square w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
          
          {/* Cyber grid background */}
          <div className="absolute inset-0 cyber-grid opacity-30" />

          {/* SVG Synthetic Face Wireframe / Silhouette */}
          <div className="relative w-4/5 h-4/5 flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="w-full h-full text-slate-700">
              {/* Head contour */}
              <path
                d="M 50 80 C 50 30, 150 30, 150 80 C 150 140, 125 180, 100 185 C 75 180, 50 140, 50 80 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-40"
              />
              {/* Facial Mesh Lines */}
              <circle cx="75" cy="80" r="12" fill="none" stroke={activeMode === 'fake' ? '#ef4444' : '#10b981'} strokeWidth="1.5" />
              <circle cx="125" cy="80" r="12" fill="none" stroke={activeMode === 'fake' ? '#ef4444' : '#10b981'} strokeWidth="1.5" />
              <circle cx="75" cy="80" r="4" fill={activeMode === 'fake' ? '#ef4444' : '#10b981'} />
              <circle cx="125" cy="80" r="4" fill={activeMode === 'fake' ? '#ef4444' : '#10b981'} />
              {/* Nose */}
              <path d="M 100 80 L 100 115 L 92 120" fill="none" stroke="currentColor" strokeWidth="1.5" />
              {/* Mouth */}
              <path
                d="M 75 145 Q 100 155 125 145"
                fill="none"
                stroke={activeMode === 'fake' ? '#ef4444' : '#10b981'}
                strokeWidth="2"
              />
              {/* Heatmap artifact markers if fake */}
              {activeMode === 'fake' && (
                <>
                  <circle cx="65" cy="70" r="16" fill="rgba(239, 68, 68, 0.25)" className="animate-pulse" />
                  <circle cx="135" cy="140" r="20" fill="rgba(239, 68, 68, 0.2)" className="animate-pulse" />
                  <text x="50" y="50" fill="#f87171" fontSize="9" fontFamily="monospace">ARTIFACT: WARPING</text>
                  <text x="95" y="170" fill="#f87171" fontSize="9" fontFamily="monospace">BLENDING BOUNDARY</text>
                </>
              )}
            </svg>

            {/* Target Reticle Brackets */}
            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-cyan-400" />
            <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-cyan-400" />
            <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-cyan-400" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-cyan-400" />

            {/* Center Crosshair */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-12 h-12 rounded-full border border-dashed border-cyan-400/40 animate-[spin_10s_linear_infinite]" />
              <div className="absolute w-2 h-2 bg-cyan-400 rounded-full" />
            </div>

            {/* Scanning Laser Line */}
            <div className="scanner-laser" />
          </div>

          {/* Floating Metric Chips */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono bg-slate-900/80 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-700/60">
            <span className="text-slate-400">Layer: InvertedBottleneck_16</span>
            <span className="text-cyan-300">Feature Maps: 1280</span>
            <span className="text-purple-300">224x224 RGB</span>
          </div>
        </div>

        {/* Verdict & Confidence Footer */}
        <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${
              activeMode === 'fake' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
            }`}>
              {activeMode === 'fake' ? <AlertCircle className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
            </div>
            <div>
              <div className="text-xs uppercase font-mono tracking-wider text-slate-400">Classification Verdict</div>
              <div className={`text-lg font-black tracking-wide ${
                activeMode === 'fake' ? 'text-red-400' : 'text-emerald-400'
              }`}>
                {activeMode === 'fake' ? 'DEEPFAKE DETECTED' : 'AUTHENTIC MEDIA'}
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs uppercase font-mono tracking-wider text-slate-400">Confidence</div>
            <div className={`text-xl font-mono font-bold ${
              activeMode === 'fake' ? 'text-red-400' : 'text-emerald-400'
            }`}>
              {activeMode === 'fake' ? '98.84%' : '97.65%'}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
