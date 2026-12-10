import React from 'react';
import { 
  Shield, 
  Cpu, 
  Image as ImageIcon, 
  Film, 
  Layers, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  BrainCircuit, 
  Lock, 
  Eye, 
  Activity, 
  Server, 
  Sparkles,
  BarChart3
} from 'lucide-react';
import ScannerGraphic from '../components/ScannerGraphic';

export default function Home({ setActivePage, setInitialDetectionMode }) {
  const handleLaunchDetection = (mode = 'image') => {
    if (setInitialDetectionMode) {
      setInitialDetectionMode(mode);
    }
    setActivePage('detect');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-28">
      
      {/* HERO SECTION */}
      <section className="relative pt-8 sm:pt-14 pb-12 overflow-hidden">
        
        {/* Ambient Gradient Blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headlines & Actions */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-purple-500/30 text-xs font-semibold text-purple-300">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>University Final Year Capstone Project</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="text-cyan-300">MobileNetV2 Transfer Learning</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                AI Deepfake <br />
                <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  Detection System
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed">
                Detect AI-generated and manipulated media using Deep Learning. Powered by MobileNetV2 Transfer Learning with inverted residual bottlenecks for real-time facial authenticity verification.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => handleLaunchDetection('image')}
                  className="px-6 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 shadow-xl shadow-cyan-500/20 hover:shadow-cyan-400/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5"
                >
                  <Cpu className="w-4 h-4 text-cyan-200" />
                  <span>Start Detection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleLaunchDetection('image')}
                  className="px-5 py-3.5 rounded-2xl font-semibold text-sm text-slate-200 bg-slate-900/80 hover:bg-slate-800 hover:text-white border border-slate-700/80 hover:border-cyan-500/40 transition-all flex items-center gap-2"
                >
                  <ImageIcon className="w-4 h-4 text-cyan-400" />
                  <span>Upload Image</span>
                </button>

                <button
                  onClick={() => handleLaunchDetection('video')}
                  className="px-5 py-3.5 rounded-2xl font-semibold text-sm text-slate-200 bg-slate-900/80 hover:bg-slate-800 hover:text-white border border-slate-700/80 hover:border-purple-500/40 transition-all flex items-center gap-2"
                >
                  <Film className="w-4 h-4 text-purple-400" />
                  <span>Upload Video</span>
                </button>
              </div>

              {/* Quick Spec Highlights */}
              <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <div className="text-2xl font-bold font-mono text-cyan-400">93.6%</div>
                  <div className="text-xs text-slate-400">Validation Acc.</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-purple-400">&lt;250ms</div>
                  <div className="text-xs text-slate-400">Inference Speed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold font-mono text-emerald-400">224×224</div>
                  <div className="text-xs text-slate-400">Resolution Input</div>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Neural HUD Graphic */}
            <div className="lg:col-span-5 flex justify-center">
              <ScannerGraphic />
            </div>

          </div>
        </div>
      </section>

      {/* PROJECT INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-12 glass-panel border border-slate-800 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                <BrainCircuit className="w-4 h-4" />
                Project Abstract & Motivation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Countering Synthetic Deception with Lightweight Deep Learning
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                As generative artificial intelligence (GANs, Diffusion Models, and DeepFaceLab) evolves, malicious actors can synthesize indistinguishable hyper-realistic videos and photos. Traditional forensic models are computationally heavy, demanding industrial GPUs.
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                This project implements <span className="text-cyan-300 font-semibold">MobileNetV2 Transfer Learning</span> to build an ultra-efficient, highly accurate detector capable of classifying authentic human faces versus manipulated deepfakes in both static images and temporal video streams in real-time.
              </p>
            </div>

            <div className="lg:col-span-4 bg-slate-900/80 rounded-2xl p-6 border border-slate-800 space-y-3">
              <div className="text-xs font-mono uppercase text-slate-400">Target Manipulation Vectors</div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2.5 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>FaceSwap & DeepFaceLab Splicing</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2.5 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>GAN-Synthesized Faces (StyleGAN 1-3)</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2.5 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Expression Reenactment & Lip Sync</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2.5 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Temporal Frame Inconsistencies</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* KEY FEATURES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400">System Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Engineered for Forensic Rigor</h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Designed with state-of-the-art computer vision algorithms, real-time preprocessing, and comprehensive audit logs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="glass-card rounded-3xl p-7 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">MobileNetV2 Backbone</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Leverages depthwise separable convolutions and inverted residual bottlenecks, drastically lowering parameters to 2.2M while preserving high-frequency feature extraction.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-7 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Film className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Frame-by-Frame Video Analysis</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              OpenCV extracts video keyframes, preprocesses face patches, executes batch inference, and aggregates temporal manipulation probability across time.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-7 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Transfer Learning Head</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              ImageNet pretrained weights initialize the base layers, followed by Global Average Pooling, Dropout regularization, and a calibrated binary classification dense head.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-7 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Live Telemetry & SQLite Log</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every analyzed image and video is automatically recorded with confidence scores, timestamps, and processing latency in an embedded SQLite database.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-7 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Micro-Artifact Sensitivity</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Detects frequency domain irregularities, boundary warping, unnatural pupil reflections, and skin texture blurring characteristic of AI synthesizers.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-7 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Model Metrics & Confusion Matrix</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Transparent admin console displaying true positive, false positive rates, F1-scores, loss curves, and validation benchmarks from actual training.
            </p>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Pipeline Architecture</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">How the Detection Pipeline Works</h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From raw media ingestion to neural classification in five streamlined steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            {
              step: '01',
              title: 'Media Upload',
              desc: 'User uploads JPG, PNG, MP4, or AVI media to the secure REST API endpoint.',
            },
            {
              step: '02',
              title: 'OpenCV Preprocess',
              desc: 'Frames are sampled, faces detected, cropped, and resized to 224 × 224 RGB.',
            },
            {
              step: '03',
              title: 'Normalization',
              desc: 'Pixel arrays are normalized to [-1, 1] matching MobileNetV2 ImageNet input tensors.',
            },
            {
              step: '04',
              title: 'Neural Inference',
              desc: 'Inverted residual layers extract spatial features; classification head outputs probability.',
            },
            {
              step: '05',
              title: 'Audit & Verdict',
              desc: 'Confidence is computed, verdict rendered (REAL / FAKE), and logged to database.',
            },
          ].map((item, index) => (
            <div key={index} className="relative rounded-2xl p-5 bg-slate-900/60 border border-slate-800 space-y-2">
              <div className="font-mono text-2xl font-black text-cyan-400/40">{item.step}</div>
              <h4 className="text-base font-bold text-white">{item.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 bg-slate-900/40 border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white">Full-Stack Technology Stack</h3>
              <p className="text-xs text-slate-400">Integrated enterprise-grade frameworks across frontend, backend, and AI pipeline.</p>
            </div>
            <button
              onClick={() => { setActivePage('model'); window.scrollTo(0,0); }}
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5"
            >
              <span>View Model Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              { label: 'MobileNetV2', sub: 'Inverted Residuals' },
              { label: 'Transfer Learning', sub: 'ImageNet Weights' },
              { label: 'TensorFlow / Keras', sub: 'Deep Learning Engine' },
              { label: 'PyTorch / Vision', sub: 'Torch Hub Pretrained' },
              { label: 'OpenCV', sub: 'Computer Vision & Frames' },
              { label: 'Python 3.13', sub: 'Core Runtime' },
              { label: 'Flask / FastAPI', sub: 'REST API Server' },
              { label: 'SQLite 3', sub: 'Embedded Database' },
              { label: 'React 18', sub: 'Single Page UI' },
              { label: 'Tailwind CSS', sub: 'Cyber HUD Design' },
              { label: 'Scikit-Learn', sub: 'Metrics & Confusion Matrix' },
              { label: 'Matplotlib', sub: 'Loss & Accuracy Plots' },
            ].map((tech, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                <div className="text-xs font-bold text-slate-200">{tech.label}</div>
                <div className="text-[10px] text-slate-500 font-mono mt-0.5">{tech.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative rounded-3xl p-10 sm:p-14 bg-gradient-to-r from-purple-950/40 via-indigo-950/40 to-cyan-950/40 border border-slate-700/80 overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Ready to Inspect Media Authenticity?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Upload any image or video file to run our trained MobileNetV2 neural network and receive an instant forensic verification report.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => handleLaunchDetection('image')}
                className="px-8 py-3.5 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 shadow-xl hover:shadow-cyan-400/40 hover:scale-105 transition-all"
              >
                Launch Deepfake Scanner Now
              </button>
              <button
                onClick={() => { setActivePage('dashboard'); window.scrollTo(0,0); }}
                className="px-6 py-3.5 rounded-2xl font-semibold text-sm text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 transition-all"
              >
                Explore Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
