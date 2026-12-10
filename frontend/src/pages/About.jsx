import React from 'react';
import { 
  Info, 
  HelpCircle, 
  ShieldAlert, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  Globe, 
  GraduationCap, 
  Sparkles, 
  Lock, 
  Video, 
  Landmark, 
  FileCheck 
} from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono font-semibold text-cyan-300">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>University Final Year Capstone Research Project</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
          About DeepGuard AI
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Comprehensive documentation of the theoretical framework, algorithmic rationale, and societal imperatives behind MobileNetV2 Transfer Learning for deepfake forensics.
        </p>
      </div>

      {/* QUESTION 1 & 2: WHAT IS DEEPFAKE & WHY DETECTION IS CRITICAL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Deepfake Tech */}
        <div className="rounded-3xl p-8 glass-panel border border-slate-800 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">What is Deepfake Technology?</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            "Deepfake" is a portmanteau of "deep learning" and "fake." It refers to synthetic digital media wherein a person’s likeness, facial features, or voice are artificially generated or swapped using deep neural networks such as Autoencoders, Generative Adversarial Networks (GANs), and Latent Diffusion Models.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed">
            Contemporary deepfakes manipulate spatial landmarks (eyes, lips, jawline) and temporal transitions so seamlessly that they are virtually imperceptible to the unaided human eye.
          </p>
        </div>

        {/* Why Detection Matters */}
        <div className="rounded-3xl p-8 glass-panel border border-slate-800 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">Why Deepfake Detection is Critical</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            The proliferation of realistic deepfakes poses severe existential threats to democratic institutions, financial security, and personal integrity. Malicious usages include targeted political disinformation campaigns, CEO impersonation wire-fraud, biometric identity theft, and non-consensual synthetic defamation.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed">
            Without automated, mathematically verifiable forensic systems, the veracity of visual evidence in judicial, journalistic, and banking contexts is fundamentally undermined.
          </p>
        </div>

      </div>

      {/* QUESTION 3 & 4: WHAT IS MOBILENETV2 & WHAT IS TRANSFER LEARNING */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* MobileNetV2 */}
        <div className="rounded-3xl p-8 glass-panel border border-slate-800 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Cpu className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">What is MobileNetV2?</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            MobileNetV2 is a groundbreaking convolutional neural network architecture engineered by Google for efficient computer vision on embedded and edge devices. Its key innovations include:
          </p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span><strong>Inverted Residuals:</strong> Shortcut connections connect thin bottleneck layers rather than expanded representations, reducing memory footprint.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span><strong>Linear Bottlenecks:</strong> Replaces non-linear activations in narrow layers to prevent manifold destruction and feature loss.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span><strong>Depthwise Separable Convolutions:</strong> Factorizes standard convolutions into depthwise and pointwise stages, cutting computational complexity by 8×.</span>
            </li>
          </ul>
        </div>

        {/* Transfer Learning */}
        <div className="rounded-3xl p-8 glass-panel border border-slate-800 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Layers className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">What is Transfer Learning?</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Transfer Learning is an advanced machine learning methodology where knowledge gained from solving one problem (e.g. recognizing 1.4 million images across 1,000 ImageNet categories) is transferred to solve a distinct but related task (detecting synthetic facial manipulations).
          </p>
          <p className="text-sm text-slate-400 leading-relaxed">
            Instead of training millions of parameters from scratch with random weights—which risks severe overfitting and requires weeks of GPU cluster time—we freeze early feature extraction layers and train specialized top layers to isolate subtle GAN artifacts.
          </p>
        </div>

      </div>

      {/* HOW THE PROPOSED SYSTEM WORKS */}
      <div className="rounded-3xl p-8 sm:p-10 glass-panel border border-slate-800 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">How the Proposed System Works</h2>
            <p className="text-xs text-slate-400">End-to-End Architectural Flow</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs text-slate-300">
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <span className="font-mono text-cyan-400 font-bold">STAGE 1</span>
            <h4 className="font-bold text-white text-sm">Face Region Extraction</h4>
            <p className="text-slate-400">OpenCV scans frames, locates facial coordinates, and applies proportional margin cropping around the biometric region.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <span className="font-mono text-purple-400 font-bold">STAGE 2</span>
            <h4 className="font-bold text-white text-sm">Preprocessing & Scaling</h4>
            <p className="text-slate-400">Faces are scaled to 224 × 224 pixels with anti-aliasing interpolation and normalized to [-1, 1] matching ImageNet distributions.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <span className="font-mono text-pink-400 font-bold">STAGE 3</span>
            <h4 className="font-bold text-white text-sm">Bottleneck Inference</h4>
            <p className="text-slate-400">Tensors pass through 17 inverted residual bottlenecks. Global Average Pooling generates a rich 1280-dimension representation.</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <span className="font-mono text-emerald-400 font-bold">STAGE 4</span>
            <h4 className="font-bold text-white text-sm">Classification & Aggregation</h4>
            <p className="text-slate-400">Dense head produces probability score. Video frame scores are aggregated with statistical thresholds to determine verdict.</p>
          </div>
        </div>
      </div>

      {/* ADVANTAGES & REAL-WORLD APPLICATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* System Advantages */}
        <div className="rounded-3xl p-8 glass-panel border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Advantages of Proposed Architecture</span>
          </h3>
          <div className="space-y-3 text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <strong className="text-white block">Ultra-Lightweight Footprint:</strong>
              Under 14 megabytes in model size and ~2.2M parameters, compared to VGG-19 (&gt;500MB, 138M params) and ResNet-50 (100MB, 25M params).
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <strong className="text-white block">Real-Time Sub-Second Latency:</strong>
              Can execute on standard CPUs and browser client sessions without requiring expensive cloud GPU clusters.
            </div>
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <strong className="text-white block">High Generalization Against Unseen Fakes:</strong>
              Transfer learning retains fundamental low-level edge and texture representations, preventing severe overfitting to specific GAN architectures.
            </div>
          </div>
        </div>

        {/* Real World Applications */}
        <div className="rounded-3xl p-8 glass-panel border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-400" />
            <span>Real-World Forensic Applications</span>
          </h3>
          <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <Video className="w-4 h-4 text-purple-400" />
              <strong className="text-white block">Journalism & Newsrooms</strong>
              <p className="text-slate-400 text-[11px]">Instant verification of user-submitted conflict footage before broadcast.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <Landmark className="w-4 h-4 text-emerald-400" />
              <strong className="text-white block">Banking KYC & Liveness</strong>
              <p className="text-slate-400 text-[11px]">Preventing video selfie spoofing during biometric remote onboarding.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <FileCheck className="w-4 h-4 text-cyan-400" />
              <strong className="text-white block">Judicial Forensics</strong>
              <p className="text-slate-400 text-[11px]">Verifying digital video evidence integrity in court proceedings.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <Globe className="w-4 h-4 text-pink-400" />
              <strong className="text-white block">Social Media Moderation</strong>
              <p className="text-slate-400 text-[11px]">Automated tagging of synthetic impersonation media on public feeds.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
