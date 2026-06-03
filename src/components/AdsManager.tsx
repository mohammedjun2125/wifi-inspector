import React, { useState, useEffect } from 'react';
import { X, Play, Award, Zap, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BannerAdProps {
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export function BannerAd({ isPremium, onUpgradeClick }: BannerAdProps) {
  const [closed, setClosed] = useState(false);
  const [adContent, setAdContent] = useState({
    title: 'AWS & Google Cloud Suite Certification',
    description: 'Learn Cloud Architecture, Kubernetes, & Firestore in 14 days. Click to Enroll!',
    sponsor: 'Google Cloud Training',
  });

  const adsList = [
    {
      title: 'AWS & Google Cloud Suite Certification',
      description: 'Learn Cloud Architecture, Kubernetes, & Firestore in 14 days. Click to Enroll!',
      sponsor: 'Google Cloud Training',
    },
    {
      title: 'Cybersecurity Guard VPN 2026',
      description: 'Encrypt your packets, protect your DNS leaks, & mask your public IP. Get 80% Off!',
      sponsor: 'CyberGuard VPN',
    },
    {
      title: 'Nordic Space Coffee subscription',
      description: 'Unlock peak coder performance with ultra-premium light roasted single-origin beans.',
      sponsor: 'Nordic Roast LLC',
    }
  ];

  useEffect(() => {
    // Cycle ads every 10 seconds for ultra-realism!
    const interval = setInterval(() => {
      const randomAd = adsList[Math.floor(Math.random() * adsList.length)];
      setAdContent(randomAd);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  if (isPremium || closed) return null;

  return (
    <div className="mx-4 mt-2 mb-1 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start justify-between shadow-lg relative overflow-hidden shrink-0">
      <div className="absolute top-0 left-0 w-1 h-full bg-cyan-400" />
      <div className="flex-1 pl-2">
        <div className="flex items-center space-x-1.5">
          <span className="text-[8px] uppercase tracking-wider font-extrabold px-1 rounded-sm bg-slate-800 text-slate-400 font-mono">
            Sponsor
          </span>
          <span className="text-[10px] font-bold text-slate-300 font-mono">{adContent.sponsor}</span>
        </div>
        <p className="text-[11px] font-medium text-slate-200 mt-0.5 leading-snug">{adContent.title}</p>
        <p className="text-[9px] text-slate-400 leading-tight mt-0.5">{adContent.description}</p>
        <button 
          onClick={onUpgradeClick}
          className="text-[9px] text-cyan-400 hover:underline font-bold mt-1 inline-flex items-center space-x-0.5"
        >
          <span>✨ Remove ads with PRO Upgrade</span>
        </button>
      </div>
      <button 
        onClick={() => setClosed(true)}
        className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-slate-300 transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

interface RewardedAdProps {
  isOpen: boolean;
  onClose: () => void;
  onAdCompleted: () => void;
}

export function RewardedAdModal({ isOpen, onClose, onAdCompleted }: RewardedAdProps) {
  const [secondsLeft, setSecondsLeft] = useState(5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [adPhase, setAdPhase] = useState<'intro' | 'playing' | 'completed'>('intro');

  useEffect(() => {
    if (!isOpen) {
      setSecondsLeft(5);
      setIsPlaying(false);
      setAdPhase('intro');
      return;
    }
  }, [isOpen]);

  useEffect(() => {
    let timer: any;
    if (isPlaying && secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (isPlaying && secondsLeft === 0) {
      setIsPlaying(false);
      setAdPhase('completed');
    }
    return () => clearInterval(timer);
  }, [isPlaying, secondsLeft]);

  const handleStartAd = () => {
    setAdPhase('playing');
    setIsPlaying(true);
  };

  const handleClaimReward = () => {
    onAdCompleted();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-xl flex items-center justify-center p-4 z-50">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="w-full max-w-sm rounded-[24px] bg-slate-900 border border-slate-800 p-6 flex flex-col text-slate-100 overflow-hidden relative shadow-2xl"
        >
          {/* Neon side bars */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-purple-400 flex items-center space-x-1 bg-purple-500/10 px-2 py-0.5 rounded-full">
              <Award className="w-3 h-3 text-purple-400 mr-1 animate-spin" />
              AdMob Rewarded Video
            </span>
            {adPhase !== 'playing' && (
              <button 
                onClick={onClose}
                className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {adPhase === 'intro' && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
              <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-400 mb-4 animate-bounce">
                <Play className="w-8 h-8 translate-x-0.5" />
              </div>
              <h3 className="text-lg font-bold text-white">Unlock Expert Analysis</h3>
              <p className="text-xs text-slate-400 mt-2 px-2">
                Watch a short 5-second simulated video advertisement to instantly unlock complete channel suggestions and signal isolation algorithms.
              </p>
              <div className="mt-5 w-full flex flex-col space-y-2">
                <button
                  onClick={handleStartAd}
                  className="w-full py-2.5 rounded-xl bg-purple-500 hover:bg-purple-600 transition-colors font-bold text-xs font-sans text-white shadow-lg flex items-center justify-center space-x-2"
                >
                  <Zap className="w-4 h-4" />
                  <span>Watch Sponsored Video</span>
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
                >
                  No thanks, later
                </button>
              </div>
            </div>
          )}

          {adPhase === 'playing' && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
              {/* Fake animated video viewport card */}
              <div className="w-full aspect-video rounded-xl border border-slate-700 bg-slate-950 flex flex-col items-center justify-center p-3 relative overflow-hidden shadow-inner">
                {/* Glowing neon backgrounds */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-purple-500/30 rounded-full blur-2xl animate-pulse" />
                <div className="relative z-10 flex flex-col items-center">
                  <ShieldAlert className="w-10 h-10 text-cyan-400 animate-bounce" />
                  <span className="text-[10px] font-mono font-bold text-slate-300 mt-2">CYBER DEFENDER VPN 2026</span>
                  <p className="text-[8px] text-slate-500 uppercase tracking-widest mt-0.5 font-mono">Securing Your Digital Tracks</p>
                </div>
                
                {/* Static indicator bar */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-1000"
                    style={{ width: `${(5 - secondsLeft) * 20}%` }}
                  />
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs text-slate-400 font-semibold font-mono">
                  Ad concludes in <span className="text-xl font-bold text-purple-400 font-mono">{secondsLeft}</span> seconds
                </p>
                <p className="text-[9px] text-slate-500 mt-1">Please do not close this window to claim your reward</p>
              </div>
            </div>
          )}

          {adPhase === 'completed' && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400 mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">Full Access Granted!</h3>
              <p className="text-xs text-slate-400 mt-1 px-4 leading-relaxed">
                Thank you for sponsoring WiFi Inspector Pro! You have unlocked Advanced performance analysis permanently for this session.
              </p>
              <div className="mt-5 w-full">
                <button
                  onClick={handleClaimReward}
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 transition-colors font-bold text-xs font-sans text-white shadow-lg flex items-center justify-center space-x-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Reveal Recommendations</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
