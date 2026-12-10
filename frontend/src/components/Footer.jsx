import React from 'react';
import { Shield, Sparkles, GraduationCap, Github, Terminal, Cpu, Database, CheckCircle2 } from 'lucide-react';

export default function Footer({ setActivePage }) {
  return (
    <footer className="mt-24 border-t border-slate-800/80 bg-[#04060f]/90 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Project Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1.5px]">
                <div className="w-full h-full bg-[#070b1a] rounded-[9px] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                DeepGuard<span className="text-cyan-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              An advanced AI forensic platform utilizing MobileNetV2 Transfer Learning to identify manipulated facial features, synthetic GAN artifacts, and temporal inconsistencies in digital media.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/30">
                <GraduationCap className="w-3.5 h-3.5" />
                University Capstone Project
              </span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Project Modules</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => { setActivePage('home'); window.scrollTo(0,0); }} className="hover:text-cyan-400 transition-colors">
                  Overview & Architecture
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('detect'); window.scrollTo(0,0); }} className="hover:text-cyan-400 transition-colors">
                  Image & Video Detection
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('dashboard'); window.scrollTo(0,0); }} className="hover:text-cyan-400 transition-colors">
                  Telemetry & Analytics
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('history'); window.scrollTo(0,0); }} className="hover:text-cyan-400 transition-colors">
                  Forensic History Log
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('model'); window.scrollTo(0,0); }} className="hover:text-cyan-400 transition-colors">
                  MobileNetV2 Benchmarks & Confusion Matrix
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage('about'); window.scrollTo(0,0); }} className="hover:text-cyan-400 transition-colors">
                  Theoretical Methodology & Citations
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Core Technology Stack</h4>
            <div className="flex flex-wrap gap-2">
              {[
                'MobileNetV2',
                'Transfer Learning',
                'TensorFlow / Keras',
                'PyTorch 2.13',
                'OpenCV',
                'React 18',
                'Tailwind CSS',
                'Python 3.13',
                'Flask REST API',
                'SQLite 3',
                'Scikit-learn',
                'FaceForensics++'
              ].map((tech) => (
                <span 
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 border border-slate-800 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Col 4: Capstone Details */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Capstone Specifications</h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1.5">
                <div className="text-slate-200 font-semibold">Title</div>
                <div>AI-Based Deepfake Detection Using MobileNetV2 Transfer Learning</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-1.5">
                <div className="text-slate-200 font-semibold">Inference Model</div>
                <div className="font-mono text-cyan-400">mobilenetv2_deepfake.keras / .pt</div>
              </div>
              <p className="text-[11px] text-slate-500 italic">
                * Developed for university graduation capstone demonstration. Evaluated on binary classification benchmarks.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 DeepGuard AI Research. University Capstone Project. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Verified MobileNetV2 Transfer Learning Pipeline
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
