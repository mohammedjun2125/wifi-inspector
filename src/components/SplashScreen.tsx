import React, { useState, useEffect } from 'react';
import { Wifi, ShieldAlert, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onDismiss: () => void;
}

export default function SplashScreen({ onDismiss }: SplashScreenProps) {
  const [progress, setProgress] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>('Booting core analyzer...');

  useEffect(() => {
    // Elegant incremental progress loading
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onDismiss();
          }, 350);
          return 100;
        }

        // Change tech messages at various stages
        if (prev === 25) {
          setStatusText('Interpreting internal telemetry and standard gates...');
        } else if (prev === 55) {
          setStatusText('Securing memory locks and initializing DB...');
        } else if (prev === 85) {
          setStatusText('Establishing baseline local noise index...');
        }

        return prev + Math.floor(Math.random() * 12) + 2;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onDismiss]);

  return (
    <div className="flex-1 flex flex-col items-center justify-between p-8 bg-slate-950 text-white select-none h-full relative overflow-hidden">
      {/* Background cyber grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Glow balls */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-48 h-48 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top logo header */}
      <div className="pt-2 flex flex-col items-center">
        <span className="p-1 px-3 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 font-mono text-[9px] uppercase tracking-widest font-bold">
          SECURITY PROTOCOL VERIFIED
        </span>
      </div>

      {/* Centered pulsing animated logo */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <div className="relative flex items-center justify-center w-36 h-36">
          {/* Pulsing visual circles */}
          <div className="absolute w-full h-full rounded-full border border-cyan-500/20 animate-ping opacity-40" />
          <div className="absolute w-[80%] h-[80%] rounded-full border border-purple-500/25 animate-ping opacity-30 [animation-delay:0.8s]" />
          
          {/* Elegant Hexagonal frame */}
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/15 to-purple-500/15 rounded-[32px] transform rotate-45 border border-white/5 shadow-[0_0_40px_rgba(6,182,212,0.15)] flex items-center justify-center">
            <div className="transform -rotate-45 flex flex-col items-center">
              <Wifi className="w-16 h-16 text-cyan-400 floating-logo drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
            </div>
          </div>
        </div>

        {/* Brand details */}
        <h1 className="text-3xl font-extrabold text-white font-sans mt-8 tracking-tight text-center">
          WiFi <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Inspector Pro</span>
        </h1>
        <p className="text-slate-400 text-xs font-medium tracking-wide mt-2 text-center max-w-xs font-sans">
          Aesthetic Diagnostic Telemetry & Active Security Analyzer
        </p>
      </div>

      {/* Lower loader info */}
      <div className="w-full flex flex-col items-center max-w-sm pb-6 relative z-10">
        <div className="flex items-center justify-between w-full text-slate-500 text-[10px] uppercase font-mono font-bold px-1 mb-1.5">
          <span className="flex items-center">
            <Cpu className="w-3.5 h-3.5 text-cyan-500 mr-1 animate-spin" />
            {progress < 100 ? 'System Scanning' : 'Ready'}
          </span>
          <span className="text-cyan-400 font-bold">{Math.min(100, progress)}%</span>
        </div>

        {/* Professional progress bar */}
        <div className="w-full h-[6px] bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div 
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400 rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Diagnostic log line */}
        <p className="text-[10px] text-slate-500 font-mono mt-3 h-4 text-center truncate w-full px-4">
          &gt; {statusText}
        </p>

        {/* Footer brand verification */}
        <div className="mt-8 flex items-center space-x-1 text-slate-600 text-[9px] font-semibold tracking-wider uppercase">
          <ShieldAlert className="w-3 h-3 text-cyan-500" />
          <span>No root privileges required • Secure client API</span>
        </div>
      </div>
    </div>
  );
}
